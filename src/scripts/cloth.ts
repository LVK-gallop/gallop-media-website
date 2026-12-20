// The opening's cloth: white fabric with the page's own headline printed on it, the horse galloping underneath. As the
// visitor scrolls the cloth is drawn off to the left, taking the words with it, and the number horse is left running.
// One full-screen shader does the drawing. If it cannot run, the section falls back to its plain stacked layout (data-flat).
import { poses } from '../components/horse/poses';
import { clamp, prefersReducedMotion } from './motion';

const COUNT = poses.length;
// Size of one text-art character and of the whole drawing, in the units of the designer's SVG.
const CHAR = 2.3, ROW = 3.8333, ART_W = 234.6, ART_H = 118.83;
// Relief map: one padded cell per pose, stacked.
const PAD = 24, CELL_W = 256 + PAD * 2, CELL_H = 130 + PAD * 2, SCALE = 256 / ART_W;
const DIGITS_W = 1176, DIGITS_H = Math.round((DIGITS_W * ART_H) / ART_W);

const vertex = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const fragment = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R, M; uniform float T, PULL, F, ON; uniform vec4 H; uniform sampler2D A, D, X;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec2 horse(vec2 p){ return (p - H.xy) / H.zw; }
// The pressed shape of one pose: rounded body in r, the halo where cloth bridges its gaps in g.
vec2 relief(vec2 p, float f){
  vec2 u = (horse(p) * vec2(256., 130.) + ${PAD}.) / vec2(${CELL_W}., ${CELL_H}.);
  if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return vec2(0.);
  u = clamp(u, .004, .996);
  return textureLod(A, vec2(u.x, (f + u.y) / ${COUNT}.), 0.).rg;
}
vec2 press(vec2 p){
  float f = floor(F);
  return mix(relief(p, mod(f, ${COUNT}.)), relief(p, mod(f + 1., ${COUNT}.)), smoothstep(.15, 1., fract(F)));
}
// Where the cloth ends at height y: past the right edge at rest, off the left edge once pulled.
float rest(){ return R.x / R.y + .06; }
float edge(float y){
  float w = sin(PULL * 3.14159);
  return mix(rest(), -.55, PULL) + w * (.16 * (noise(vec2(y * 2.2, T * .9)) - .5) + .05 * sin(y * 9. + T * 3.) + .22 * (y - .4));
}
// Screen to fabric. The print and the folds live on the fabric, so they travel with it and bunch up as it gathers.
vec2 fabric(vec2 p){
  float b = mix(rest(), -.55, PULL), e = edge(p.y), d = max(e - p.x, 0.);
  return vec2(p.x + (rest() - b) * mix(.42, 1., exp(-d * 1.5)) - (e - b) * exp(-d * 1.6), p.y);
}
// Height of the cloth: taut over the horse, streaming backwards where nothing holds it.
float cloth(vec2 p){
  vec2 q = press(p), w = fabric(p);
  float body = q.x, halo = q.y, loose = 1. - smoothstep(0., .6, halo + body * .5);
  float a = noise(vec2(w.x * .8 + T * .30, p.y * 1.5)), b = noise(vec2(w.x * 1.7 + T * .55, p.y * 2.6 + 9.));
  // Quieter under the headline until the pull begins.
  float calm = 1. - .45 * smoothstep(.40, .66, p.y) * (1. - PULL);
  float ph = p.y * 15. - w.x * 3.2 + a * 8.5 + b * 2.2;
  float fold = .5 + .5 * sin(ph); fold = fold * fold * (3. - 2. * fold);
  float h = loose * calm * (.021 * fold * (.35 + .9 * b) + .050 * a + .006 * sin(ph * 2.3 + b * 6.));
  h += (.115 * body + .075 * halo) * clamp(H.z / 1.1, .3, 1.);
  // Strain lines between the body and the air.
  h += .0010 * smoothstep(.04, .3, halo) * (1. - smoothstep(.05, .5, body)) * sin((p.y * .9 + p.x * .35) * 95. + a * 10.);
  // The pointer lifts it a little.
  float d = length(p - M); h += ON * .030 * exp(-d * d * 38.);
  // Gathers near the edge as it is drawn away.
  float e = edge(p.y) - p.x;
  return h + sin(PULL * 3.14159) * exp(-max(e, 0.) * 3.2) * (.030 * sin(e * 46. + a * 5.) + .022 * sin(e * 21. - T * 2.));
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y) / R.y;
  float px = 1. / R.y, e = edge(p.y) - p.x;
  vec4 c4 = vec4(0.);
  vec2 u = horse(p);
  if (u.x > 0. && u.x < 1. && u.y > .005 && u.y < .995) {
    float f = mod(floor(F + .35), ${COUNT}.), lod = max(0., log2(${DIGITS_W}. / (H.z * R.y)) - .2);
    c4 = vec4(.961, .961, .949, 1.) * textureLod(D, vec2(u.x, (f + u.y) / ${COUNT}.), lod).a;
  }
  // The cloth's shadow falls on whatever it has just uncovered.
  float sh = .8 * exp(-max(-e, 0.) * 8.) * step(.001, PULL);
  c4 = vec4(c4.rgb * (1. - sh), c4.a + (1. - c4.a) * sh);
  if (e > -px * 2.) {
    const float s = .0045;
    float h = cloth(p);
    vec2 slope = vec2(cloth(p + vec2(s, 0)) - h, cloth(p + vec2(0, s)) - h) / s;
    vec3 N = normalize(vec3(-slope, .95)), L = normalize(vec3(-.55, -.72, .62));
    float lambert = dot(N, L), sheen = pow(clamp(dot(N, normalize(L + vec3(0, 0, 1))), 0., 1.), 22.);
    float occ = clamp((cloth(p + vec2(-.030, -.042)) - h) * 6., 0., .38);
    float l = clamp(.355 + .40 * clamp(lambert * .5 + .5, 0., 1.) + .33 * clamp(lambert, 0., 1.) - occ * .55, 0., 1.);
    vec3 c = mix(vec3(.25, .235, .235), vec3(.965, .96, .945), l) + .05 * sheen;
    // Ink lies on the slope of the fabric, so letters stretch over the horse and pinch in the folds.
    vec2 m = fabric(p) - clamp(slope, -1.2, 1.2) * .0030; m.x *= R.y / R.x;
    float ink = m.x > 0. && m.x < 1. && m.y > 0. && m.y < 1. ? textureLod(X, m, 0.).a : 0.;
    c = mix(c, vec3(.030) + .15 * pow(l, 2.5) + .07 * sheen, ink * .97);
    c += (hash(gl_FragCoord.xy) - .5) * .012;
    c *= mix(1., .80 + .20 * smoothstep(0., .012, e), step(.001, PULL));
    c4 = mix(c4, vec4(c, 1.), smoothstep(-px, px, e));
  }
  o = c4;
}`;

/** Box blur of one relief cell, both directions, with a running sum. */
function blur(src: Float32Array, r: number) {
  let from = src;
  for (const [len, lines, step, jump] of [[CELL_W, CELL_H, 1, CELL_W], [CELL_H, CELL_W, CELL_W, 1]]) {
    const to = new Float32Array(src.length);
    for (let l = 0; l < lines; l++) {
      const at = l * jump;
      let sum = 0;
      for (let i = 0; i < r; i++) sum += from[at + i * step];
      for (let i = 0; i < len; i++) {
        if (i + r < len) sum += from[at + (i + r) * step];
        if (i - r - 1 >= 0) sum -= from[at + (i - r - 1) * step];
        to[at + i * step] = sum / (2 * r + 1);
      }
    }
    from = to;
  }
  return from;
}

/** The horse's silhouette as something solid under fabric: its distance to the outline, rounded off and softened. */
function reliefs() {
  const out = new Float32Array(CELL_W * CELL_H * COUNT * 4);
  poses.forEach(({ body }, pose) => {
    let mask = new Float32Array(CELL_W * CELL_H);
    const at = (n: number) => Math.round(n * SCALE) + PAD;
    body.split('\n').forEach((line, row) =>
      [...line].forEach((char, col) => {
        if (!char.trim()) return;
        for (let y = at(row * ROW); y < Math.min(CELL_H, at((row + 1) * ROW)); y++)
          for (let x = at(col * CHAR); x < Math.min(CELL_W, at((col + 1) * CHAR)); x++) mask[y * CELL_W + x] = 1;
      }),
    );
    mask = blur(blur(mask, 2), 1).map((v) => (v > 0.45 ? 1 : 0));
    const dist = mask.map((v) => (v ? 99 : 0));
    const near = (i: number, way: number) => {
      const up = i + way * CELL_W;
      dist[i] = Math.min(dist[i], dist[i + way] + 1, dist[up] + 1, dist[up - 1] + Math.SQRT2, dist[up + 1] + Math.SQRT2);
    };
    for (let y = 1; y < CELL_H - 1; y++) for (let x = 1; x < CELL_W - 1; x++) near(y * CELL_W + x, -1);
    for (let y = CELL_H - 2; y > 0; y--) for (let x = CELL_W - 2; x > 0; x--) near(y * CELL_W + x, 1);
    const round = blur(blur(blur(dist.map((v) => Math.sqrt(1 - (1 - Math.min(1, v / 27)) ** 2)), 3), 2), 2);
    const halo = blur(blur(blur(mask, 9), 9), 6);
    for (let i = 0; i < mask.length; i++) {
      const o = (pose * mask.length + i) * 4;
      out[o] = round[i];
      out[o + 1] = halo[i];
      out[o + 3] = 1;
    }
  });
  return out;
}

/** Every pose as white characters, one under the other. */
function digits() {
  const cv = document.createElement('canvas');
  cv.width = DIGITS_W;
  cv.height = DIGITS_H * COUNT;
  const ctx = cv.getContext('2d')!;
  const row = (ROW * DIGITS_W) / ART_W;
  ctx.fillStyle = '#fff';
  ctx.font = `600 ${row}px "Geist Mono Variable", monospace`;
  ctx.textBaseline = 'top';
  poses.forEach(({ body }, pose) => body.split('\n').forEach((line, i) => ctx.fillText(line, 0, pose * DIGITS_H + i * row)));
  return cv;
}

/** Draws the headline letter by letter where the browser has set it, so the print always matches the page's own type. */
function print(heading: HTMLElement, frame: HTMLElement, cv: HTMLCanvasElement, density: number) {
  const box = frame.getBoundingClientRect();
  cv.width = Math.round(box.width * density);
  cv.height = Math.round(box.height * density);
  const ctx = cv.getContext('2d')!;
  ctx.scale(density, density);
  const walk = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT), range = document.createRange();
  while (walk.nextNode()) {
    const node = walk.currentNode as Text, css = getComputedStyle(node.parentElement!);
    ctx.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText('x');
    for (let i = 0; i < node.data.length; i++) {
      if (!node.data[i].trim()) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect();
      ctx.fillText(node.data[i], r.left - box.left, r.top - box.top + (r.height - up - down) / 2 + up);
    }
  }
}

// Both are worked out once and kept, so a lost graphics context can be rebuilt quickly.
let shapes: Float32Array | undefined, marks: HTMLCanvasElement | undefined;

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);

  const at = Object.fromEntries(['R', 'M', 'T', 'PULL', 'F', 'ON', 'H', 'A', 'D', 'X'].map((n) => [n, gl.getUniformLocation(program, n)]));
  const textures = ['A', 'D', 'X'].map((name, unit) => {
    const texture = gl.createTexture();
    gl.uniform1i(at[name], unit);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, name === 'D' ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    return texture;
  });
  const upload = (unit: number, source: HTMLCanvasElement) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, CELL_W, CELL_H * COUNT, 0, gl.RGBA, gl.FLOAT, (shapes ??= reliefs()));
  upload(1, (marks ??= digits()));
  gl.generateMipmap(gl.TEXTURE_2D);
  return { gl, at, setPrint: (source: HTMLCanvasElement) => upload(2, source) };
}

export async function mountCloth(section: HTMLElement) {
  let canvas = section.querySelector('canvas')!;
  const face = section.querySelector<HTMLElement>('[data-cloth-face]')!;
  const heading = section.querySelector<HTMLElement>('[data-cloth-print]')!;
  const still = prefersReducedMotion();
  await Promise.all(
    ['600 20px "Geist Mono Variable"', '500 40px "Geist Variable"', 'italic 400 40px "Instrument Serif"'].map((f) => document.fonts.load(f)),
  ).catch(() => {});
  let made: ReturnType<typeof renderer> = null, tries = 0, retry = 0;
  const ink = document.createElement('canvas');

  let density = Math.min(devicePixelRatio || 1, 1.5), stale = true, running = false, frame = 0;
  let last = 0, lastY = scrollY, speed = 0, stride = 0, pull = -1, slow = 0, counted = 0;
  const pointer = { x: 0, y: 0, on: 0, toX: 0, toY: 0, toOn: 0 };

  const draw = (now: number) => {
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (!made || !W || !H) return;
    const { gl, at, setPrint } = made;
    const gap = now - last, dt = Math.min(0.05, gap / 1000), ease = Math.min(1, dt * 7);
    last = now;
    if (stale) {
      stale = false;
      canvas.width = Math.round(W * density);
      canvas.height = Math.round(H * density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      print(heading, face, ink, density);
      setPrint(ink);
    }
    const goal = still ? 0 : clamp(-section.getBoundingClientRect().top / H - 0.05);
    pull = pull < 0 ? goal : pull + (goal - pull) * ease;
    pointer.x += (pointer.toX - pointer.x) * ease;
    pointer.y += (pointer.toY - pointer.y) * ease;
    pointer.on += (pointer.toOn - pointer.on) * ease * 0.6;
    // It gallops a little faster while the visitor scrolls.
    speed += (Math.min(5, Math.abs(scrollY - lastY) * 0.12) - speed) * 0.1;
    lastY = scrollY;
    if (!still) stride = (stride + dt * (6.5 + speed)) % COUNT;

    // The horse, in units of the screen's height: beside the headline on wide screens, above it on tall ones.
    const a = W / H, tall = a < 0.952;
    const width = tall ? a * 0.92 : Math.min(a * 0.64, 1.15);
    gl.uniform2f(at.R, canvas.width, canvas.height);
    gl.uniform2f(at.M, pointer.x, pointer.y);
    gl.uniform1f(at.ON, pointer.on);
    gl.uniform1f(at.T, still ? 3 : (now / 1000) % 3600);
    gl.uniform1f(at.PULL, pull);
    gl.uniform1f(at.F, stride);
    gl.uniform4f(at.H, tall ? a * 0.035 : a - width - 0.07, tall ? 0.115 : 0.075, width, (width * ART_H) / ART_W);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    section.dataset.live = '';
    delete section.dataset.flat;

    // Slower graphics get fewer pixels rather than fewer frames.
    if (still || gap > 200) return;
    slow += gap;
    if (++counted < 45) return;
    if (slow / counted > 24 && density > 0.75) {
      density = density > 1 ? 1 : 0.75;
      stale = true;
    }
    slow = counted = 0;
  };
  const loop = (now: number) => {
    frame = 0;
    if (!running || !made) return;
    draw(now);
    frame = requestAnimationFrame(loop);
  };

  // A browser may refuse a graphics context or take it back (many tabs, sleep, a graphics reset). A fresh canvas gets a new
  // one. Only after several refusals does the section fall back to its stacked layout, and it tries again on return.
  const begin = () => {
    clearTimeout(retry);
    if (made || document.hidden) return;
    const mine = canvas;
    made = renderer(mine);
    if (made) {
      mine.addEventListener('webglcontextlost', () => {
        if (mine !== canvas) return;
        made = null;
        renew();
        retry = window.setTimeout(begin);
      });
      tries = 0;
      stale = true;
      last = performance.now();
      draw(last);
      if (running) frame ||= requestAnimationFrame(loop);
      return;
    }
    renew();
    delete section.dataset.live;
    if (tries < 4) retry = window.setTimeout(begin, 200 * 2 ** tries++);
    else section.dataset.flat = '';
  };
  const renew = () => {
    const fresh = canvas.cloneNode() as HTMLCanvasElement;
    canvas.replaceWith(fresh);
    canvas = fresh;
  };
  begin();
  document.addEventListener('visibilitychange', begin);
  new ResizeObserver(() => {
    stale = true;
    if (still) draw(performance.now());
  }).observe(face);
  if (still) return;
  face.parentElement!.addEventListener('pointermove', (e) => {
    const box = canvas.getBoundingClientRect();
    pointer.toX = (e.clientX - box.left) / box.height;
    pointer.toY = (e.clientY - box.top) / box.height;
    pointer.toOn = e.pointerType === 'mouse' ? 1 : 0;
  });
  face.parentElement!.addEventListener('pointerleave', () => (pointer.toOn = 0));
  new IntersectionObserver(([entry]) => {
    running = entry.isIntersecting;
    last = performance.now();
    if (running) frame ||= requestAnimationFrame(loop);
  }).observe(face);
}
