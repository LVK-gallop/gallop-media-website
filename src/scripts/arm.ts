// One robot arm that acts out the four footage labels: drawn as wireframe, standing as filmed, working on its own,
// or following the visitor's pointer. Distances are in units of `u`, measured from the arm's base on the floor.
import { clamp, onVisible, prefersReducedMotion } from './motion';

export type Act = 0 | 1 | 2 | 3; // CGI, real footage, autonomous, teleoperated
type P = [x: number, y: number];

const L1 = 0.4, L2 = 0.4, SHOULDER = 0.14, TOOL = 0.12, BLOCK = 0.085, FLOOR = 0.84;
const PICK = 0.27, DROP = 0.66, LIFT = 0.36, REST: P = [0.46, 0.4];
const GRAB = BLOCK + TOOL - 0.03;

// [seconds, wrist x, wrist y, carrying]. The second half of the loop brings the block back.
const leg = (from: number, to: number): [number, number, number, boolean][] => [
  [0.9, from, LIFT, false], [0.6, from, GRAB, false], [0.3, from, GRAB, true], [0.6, from, LIFT, true],
  [1.1, to, LIFT, true], [0.6, to, GRAB, true], [0.3, to, GRAB, false], [0.6, to, LIFT, false], [0.7, ...REST, false],
];
const routine = [...leg(PICK, DROP), ...leg(DROP, PICK)];
const total = routine.reduce((s, [d]) => s + d, 0);
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function routineAt(time: number): { wrist: P; block: number; held: boolean } {
  let t = time % total;
  let prev: P = REST;
  let block = PICK;
  for (const [d, x, y, held] of routine) {
    if (t <= d) {
      const k = ease(t / d);
      const wrist: P = [prev[0] + (x - prev[0]) * k, prev[1] + (y - prev[1]) * k];
      return { wrist, block: held ? wrist[0] : block, held };
    }
    t -= d;
    prev = [x, y];
    if (held) block = x;
  }
  return { wrist: prev, block, held: false };
}

export function mountArm(stage: HTMLElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const reduced = prefersReducedMotion();
  const css = getComputedStyle(document.documentElement);
  const token = (n: string) => css.getPropertyValue(`--color-${n}`).trim();
  const [paper, ember, bright, dark, black] = ['paper', 'ember', 'bright-maroon', 'dark-maroon', 'black'].map(token);

  let act: Act = 0, w = 0, h = 0, u = 1, ox = 0, oy = 0;
  let wrist: P = [...REST], block = PICK, height = 0, clock = 0.9, solid = 0, last = 0, frame = 0, visible = false;
  let pointer: P | null = null;

  const X = (x: number) => ox + x * u;
  const Y = (y: number) => oy - y * u;

  function bones(): { s: P; e: P; w: P } {
    const dx = wrist[0], dy = wrist[1] - SHOULDER;
    const d = clamp(Math.hypot(dx, dy), 0.12, L1 + L2 - 0.005);
    const a = Math.atan2(dy, dx) + Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    return { s: [0, SHOULDER], e: [Math.cos(a) * L1, SHOULDER + Math.sin(a) * L1], w: wrist };
  }

  // A tapered limb from a to b; ra and rb are its radii.
  function limb(a: P, b: P, ra: number, rb: number) {
    const ang = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0]));
    ctx.beginPath();
    ctx.arc(X(a[0]), Y(a[1]), ra * u, ang + Math.PI / 2, ang - Math.PI / 2);
    ctx.arc(X(b[0]), Y(b[1]), rb * u, ang - Math.PI / 2, ang + Math.PI / 2);
    ctx.closePath();
  }
  // Light comes from the upper right, so each limb is lit along that edge only.
  function lit(a: P, b: P, r: number) {
    let nx = Y(b[1]) - Y(a[1]), ny = -(X(b[0]) - X(a[0]));
    const len = Math.hypot(nx, ny) || 1;
    nx /= len; ny /= len;
    if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
    const mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, R = r * u;
    const g = ctx.createLinearGradient(mx - nx * R, my - ny * R, mx + nx * R, my + ny * R);
    g.addColorStop(0, black); g.addColorStop(0.45, '#1a0c10'); g.addColorStop(0.76, dark); g.addColorStop(0.93, bright); g.addColorStop(1, ember);
    return g;
  }
  function joint(p: P, r: number, wire: boolean) {
    ctx.beginPath();
    ctx.arc(X(p[0]), Y(p[1]), r * u, 0, 7);
    if (wire) return ctx.stroke();
    ctx.fillStyle = lit([p[0] - 0.01, p[1] + 0.008], [p[0] + 0.01, p[1] - 0.008], r);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(X(p[0]), Y(p[1]), r * 0.5 * u, 0, 7);
    ctx.fillStyle = black;
    ctx.fill();
  }

  function arm(wire: boolean) {
    const b = bones();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = paper;
    const paint = (a: P, c: P, r: number) => {
      if (wire) return ctx.stroke();
      ctx.fillStyle = lit(a, c, r);
      ctx.fill();
    };
    // Block
    const bx = X(block - BLOCK / 2), by = Y(height + BLOCK), bs = BLOCK * u;
    ctx.beginPath();
    ctx.roundRect(bx, by, bs, bs, 3);
    if (wire) { ctx.moveTo(bx, by); ctx.lineTo(bx + bs, by + bs); ctx.moveTo(bx + bs, by); ctx.lineTo(bx, by + bs); ctx.stroke(); }
    else { ctx.fillStyle = paper; ctx.fill(); }
    // Base
    ctx.beginPath();
    ctx.moveTo(X(-0.12), Y(0)); ctx.lineTo(X(-0.07), Y(SHOULDER)); ctx.lineTo(X(0.07), Y(SHOULDER)); ctx.lineTo(X(0.12), Y(0));
    ctx.closePath();
    paint([0, 0], [0, SHOULDER], 0.12);
    // Tool: a palm and two fingers, always pointing down
    const [tx, ty] = b.w;
    for (const side of [-1, 1]) {
      const f = side * 0.052;
      limb([tx + f, ty - 0.05], [tx + f, ty - TOOL], 0.011, 0.008);
      paint([tx + f, ty - 0.05], [tx + f, ty - TOOL], 0.011);
    }
    limb([tx - 0.045, ty - 0.048], [tx + 0.045, ty - 0.048], 0.016, 0.016);
    paint([tx - 0.045, ty - 0.048], [tx + 0.045, ty - 0.048], 0.016);
    limb(b.e, b.w, 0.046, 0.03); paint(b.e, b.w, 0.046);
    limb(b.s, b.e, 0.062, 0.05); paint(b.s, b.e, 0.062);
    joint(b.s, 0.078, wire); joint(b.e, 0.06, wire); joint(b.w, 0.038, wire);
    if (wire) {
      // Construction marks: each limb's reach and centre line.
      ctx.setLineDash([3, 6]);
      ctx.globalAlpha *= 0.45;
      for (const [p, r] of [[b.s, L1], [b.e, L2]] as const) { ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), r * u, 0, 7); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(X(b.s[0]), Y(b.s[1])); ctx.lineTo(X(b.e[0]), Y(b.e[1])); ctx.lineTo(X(b.w[0]), Y(b.w[1])); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function floor(wire: boolean) {
    if (wire) {
      ctx.strokeStyle = paper; ctx.lineWidth = 1;
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      for (let i = -14; i <= 14; i++) { ctx.moveTo(w / 2 + i * w * 0.045, oy); ctx.lineTo(w / 2 + i * w * 0.12, h); }
      for (const k of [0, 0.18, 0.48, 0.95]) { const y = oy + (h - oy) * k; ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();
      ctx.globalAlpha = 1;
      return;
    }
    ctx.save();
    ctx.beginPath(); ctx.rect(0, oy, w, h - oy); ctx.clip();
    ctx.translate(0, oy * 2); ctx.scale(1, -1);
    ctx.globalAlpha = 0.14;
    arm(false);
    ctx.restore();
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, 'transparent'); g.addColorStop(0.35, dark); g.addColorStop(0.6, ember); g.addColorStop(0.8, dark); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, oy, w, 1.5);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // Between drawing and footage an edge wipes across the frame, as if the shot were being rendered.
    const edge = w * ease(solid);
    const layer = (wire: boolean, x: number, width: number) => {
      if (width <= 0) return;
      ctx.save();
      ctx.beginPath(); ctx.rect(x, 0, width, h); ctx.clip();
      floor(wire); arm(wire);
      ctx.restore();
    };
    layer(false, 0, edge);
    layer(true, edge, w - edge);
    if (act === 3 && pointer) {
      // The operator's line to the machine.
      const [px, py] = pointer;
      ctx.strokeStyle = paper; ctx.lineWidth = 1.25;
      ctx.setLineDash([2, 6]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(X(wrist[0]), Y(wrist[1])); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(px, py, 13, 0, 7); ctx.stroke();
    }
  }

  function advance(dt: number) {
    solid = clamp(solid + (act === 0 ? -dt : dt) / 0.7);
    let goal: P = REST;
    if (act === 0 || act === 2) {
      clock += dt;
      const r = routineAt(clock);
      goal = r.wrist;
      block = r.block;
      height = r.held ? Math.max(0, r.wrist[1] - GRAB) : 0;
    } else {
      height = Math.max(0, height - dt * 1.6);
      if (act === 3 && pointer) goal = [clamp((pointer[0] - ox) / u, 0.16, 0.72), clamp((oy - pointer[1]) / u, GRAB, 0.62)];
    }
    const k = 1 - Math.exp(-dt * (act === 3 ? 7 : 16));
    wrist = [wrist[0] + (goal[0] - wrist[0]) * k, wrist[1] + (goal[1] - wrist[1]) * k];
  }

  const tick = (t: number) => {
    frame = 0;
    if (!visible) return;
    advance(Math.min(0.05, (t - last) / 1000));
    last = t;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w) return;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    u = Math.min(h * 1.12, w * 0.95);
    ox = w / 2 - u * 0.34;
    oy = h * FLOOR;
    draw();
  };
  new ResizeObserver(size).observe(canvas);
  size();
  if (!reduced) {
    onVisible(stage, (v) => {
      visible = v;
      if (v && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    }, 0.1);
    const track = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = [e.clientX - r.left, e.clientY - r.top];
    };
    stage.addEventListener('pointermove', track);
    stage.addEventListener('pointerdown', track);
    stage.addEventListener('pointerleave', () => (pointer = null));
  }
  return (next: Act) => {
    act = next;
    if (reduced) { solid = act === 0 ? 0 : 1; draw(); }
  };
}
