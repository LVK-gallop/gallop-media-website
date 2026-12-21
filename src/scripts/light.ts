// Gallop's light: one WebGL renderer paints every <LightField> on the page (a browser allows only a few contexts),
// then copies each frame into that field's own 2D canvas. Only fields on screen are drawn, at most 30 times a second.
// Without WebGL the CSS glow behind the canvas (.stage) stays visible instead.
import { prefersReducedMotion } from './motion';

export const scenes = ['curtain', 'horizon', 'dunes', 'form'] as const;
export type Scene = (typeof scenes)[number];

const MAX_WIDTH = 1280;
const FRAME_MS = 1000 / 30;

const vertex = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const fragment = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform int uScene; uniform float uSeed; uniform float uPointer;

// Black, dark maroon, bright maroon, ember, white heat.
vec3 ramp(float x){
  vec3 c = mix(vec3(.030,.026,.028), vec3(.27,.035,.085), smoothstep(0., .34, x));
  c = mix(c, vec3(.77,.11,.20), smoothstep(.26, .60, x));
  c = mix(c, vec3(1.,.33,.20), smoothstep(.56, .88, x));
  return mix(c, vec3(1.,.84,.70), smoothstep(.90, 1.30, x));
}
float blob(vec2 p, vec2 c, vec2 s){ p = (p - c) / s; return exp(-dot(p, p)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// Light behind reeded glass: each flute bends the glow sideways.
float curtain(vec2 uv, float a){
  float n = floor(clamp(uRes.x / 34., 12., 44.));
  float f = fract(uv.x * n) - .5, id = floor(uv.x * n) + .5;
  float x = (id - f * 2.6) / n + sin(uTime * .25 + id * .5) * .012;
  vec2 q = vec2(x, uv.y);
  float sway = sin(uTime * .17 + uSeed) * .06 + (uPointer - .5) * .16;
  float l = 1.05 * blob(q, vec2(.83 + sway, .58), vec2(.15, .58));
  l += .62 * blob(q, vec2(.66 + sway * .5, .98), vec2(.26, .40));
  l += .55 * blob(q, vec2(1.02, .10), vec2(.30, .34));
  l += .30 * blob(q, vec2(.26, .02), vec2(.30, .30));
  l *= .62 + .46 * cos(f * 3.14159);
  return l + .10 * smoothstep(.40, .5, f) * l;
}
// The lit edge of something very large.
float horizon(vec2 p, float a){
  float R = 1.9 * max(a, .9);
  float d = length(p - vec2(sin(uTime * .1 + uSeed) * .12, -R - .12)) - R;
  float hot = exp(-pow((p.x - .25 * a * sin(uTime * .13 + uSeed)) / (a * .55), 2.));
  float above = exp(-max(d, 0.) * 3.4) * (.34 + .66 * hot) + .62 * exp(-max(d, 0.) * 26.) * hot;
  float below = exp(min(d, 0.) * 11.) * (.30 + .62 * hot);
  return mix(below, above, smoothstep(-1., 1., d * uRes.y * .5));
}
// Ridges lit along their crests: water, sand, steps.
float dunes(vec2 p, float a){
  float l = .10 + .34 * blob(p, vec2(a * .45, .75), vec2(a * .7, .55));
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    float y = .52 - k * .24 + .13 * sin(p.x * (1.1 + k * .16) + k * 1.9 + uSeed + (uPointer - .5) * (.5 + k * .22) + uTime * (.10 + k * .018))
      + .035 * sin(p.x * 3.1 - k * 2.3 + uTime * .16);
    float d = y - p.y;
    float light = .30 + .80 * exp(-pow((p.x - a * (.52 - k * .10)) / (a * .62), 2.));
    float lit = light * (exp(-max(d, 0.) * 6.5) * .86 + .22 * exp(-max(d, 0.) * 70.)) + .02;
    l = mix(l, lit, smoothstep(-1., 1., d * uRes.y * .5));
  }
  return l;
}
// A polished black object turning in the dark, lit only by strip lights.
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float sdf(vec3 p){
  p.xz *= rot(uTime * .16 + uSeed + (uPointer - .5) * 2.2); p.xy *= rot(.55 + sin(uTime * .11) * .12);
  vec3 q = abs(p) - vec3(.62, .40, .17);
  float body = length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - .13;
  float lens = max(length(p.xy - vec2(.26, .06)) - .25, abs(p.z) - .40) - .035;
  float bore = length(p - vec3(.26, .06, .50)) - .235;
  return max(min(body, lens), -bore);
}
float strips(vec3 d){
  float l = 1.15 * smoothstep(.17, .02, abs(d.x - .62 + d.y * .25)) * smoothstep(-.75, .1, d.y);
  l += .85 * smoothstep(.10, .0, abs(d.y - .72));
  l += .55 * smoothstep(.16, .02, abs(d.x + .80));
  return l + .10 * smoothstep(-.2, 1., d.x);
}
float form(vec2 p, float a){
  p.x -= a > 1.3 ? a * .22 : 0.;
  vec3 ro = vec3(0., 0., 3.1), rd = normalize(vec3(p * .52, -1.));
  float t = 1.4; bool hit = false;
  for (int i = 0; i < 56; i++) { float d = sdf(ro + rd * t); if (d < .002) { hit = true; break; } t += d * .9; if (t > 5.) break; }
  float back = .42 * blob(p, vec2(.75, -.55), vec2(1.0, .55)) + .10 * blob(p, vec2(0.), vec2(1.6));
  if (!hit) return back;
  vec3 q = ro + rd * t; vec2 e = vec2(.003, 0.);
  vec3 n = normalize(vec3(sdf(q + e.xyy) - sdf(q - e.xyy), sdf(q + e.yxy) - sdf(q - e.yxy), sdf(q + e.yyx) - sdf(q - e.yyx)));
  float fres = pow(1. - max(dot(n, -rd), 0.), 3.);
  return strips(reflect(rd, n)) * (.48 + .75 * fres) + fres * .30 * smoothstep(-.4, .8, n.x);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; float a = uRes.x / uRes.y;
  vec2 p = (uv * 2. - 1.) * vec2(a, 1.);
  float l = uScene == 0 ? curtain(uv, a) : uScene == 1 ? horizon(p, a) : uScene == 2 ? dunes(p, a) : form(p, a);
  vec3 c = ramp(l) + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .045;
  gl_FragColor = vec4(c, 1.);
}`;

type Field = { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; scene: number; seed: number; still: boolean; visible: boolean; drawn: boolean; pointer: number; target: number };

function createRenderer() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('Light shader unavailable:', gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uRes', 'uTime', 'uScene', 'uSeed', 'uPointer'].map((n) => [n, gl.getUniformLocation(program, n)]));

  return (field: Field, seconds: number) => {
    const { canvas: out, ctx } = field;
    const scale = Math.min(1, MAX_WIDTH / Math.max(1, out.clientWidth));
    const w = Math.round(out.clientWidth * scale),
      h = Math.round(out.clientHeight * scale);
    if (gl.isContextLost()) return false;
    if (!w || !h) return true;
    if (out.width !== w || out.height !== h) {
      out.width = w;
      out.height = h;
    }
    // The shared buffer only ever grows, so fields of different sizes do not force a reallocation each frame.
    if (canvas.width < w) canvas.width = w;
    if (canvas.height < h) canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u.uRes, w, h);
    gl.uniform1f(u.uTime, seconds);
    gl.uniform1i(u.uScene, field.scene);
    gl.uniform1f(u.uSeed, field.seed);
    gl.uniform1f(u.uPointer, field.pointer);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, w, h);
    field.drawn = true;
    out.dataset.lit = 'true';
    return true;
  };
}

export function mountLights() {
  const canvases = [...document.querySelectorAll<HTMLCanvasElement>('canvas[data-light]')];
  if (!canvases.length) return;
  let render = createRenderer();
  let renewed = 0;

  const reduced = prefersReducedMotion();
  const fields = new Map<Element, Field>();
  let last = 0,
    frame = 0;

  const loop = (now: number) => {
    frame = 0;
    if (now - last >= FRAME_MS - 2) {
      last = now;
      for (const f of fields.values()) {
        if (!f.visible || (f.still && f.drawn)) continue;
        f.pointer += (f.target - f.pointer) * 0.06;
        if (render?.(f, f.still ? 8 : now / 1000)) continue;
        // The browser refused or took back the graphics context: ask for a new one, at most every two seconds.
        if (now - renewed < 2000) break;
        renewed = now;
        render = createRenderer();
      }
    }
    schedule();
  };
  const schedule = () => {
    if (!frame && [...fields.values()].some((f) => f.visible && !(f.still && f.drawn))) frame = requestAnimationFrame(loop);
  };

  const seen = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (fields.get(e.target)!.visible = e.isIntersecting));
      schedule();
    },
    { rootMargin: '120px' },
  );
  const sized = new ResizeObserver((entries) => {
    entries.forEach((e) => (fields.get(e.target)!.drawn = false));
    schedule();
  });

  canvases.forEach((canvas) => {
    const field: Field = {
      canvas,
      ctx: canvas.getContext('2d', { alpha: false })!,
      scene: scenes.indexOf(canvas.dataset.light as Scene),
      seed: Number(canvas.dataset.seed ?? 0),
      still: reduced || canvas.hasAttribute('data-still'),
      visible: false,
      drawn: false,
      pointer: 0.5,
      target: 0.5,
    };
    fields.set(canvas, field);
    seen.observe(canvas);
    sized.observe(canvas);
    if (!field.still)
      canvas.parentElement!.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        field.target = (e.clientX - r.left) / r.width;
      });
  });
}
