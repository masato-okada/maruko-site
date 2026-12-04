import { useEffect, useRef } from 'react';

/**
 * The page's one effect: hairline contour lines over a slowly breathing field, like a site survey
 * or a pressure map, drawn from the page's own blues. Pauses when off screen or when motion is reduced.
 */

const VERT = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_bg;
uniform vec3 u_line;
uniform vec3 u_index;
uniform vec3 u_high;
uniform float u_dpr;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, amp = 0.55;
  for (int i = 0; i < 4; i++) {
    s += amp * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(5.3, 1.9);
    amp *= 0.5;
  }
  return s;
}
float field(vec2 fc, float t){
  vec2 p = (fc - 0.5 * u_res) / u_res.y * 1.9;
  vec2 w = vec2(noise(p * 0.5 + vec2(t, 2.0)), noise(p * 0.5 + vec2(-1.0, 3.0 - t)));
  p += (w - 0.5) * 0.5;
  return fbm(p) * 22.0;
}
void main(){
  float t = u_time * 0.03;
  float f = field(gl_FragCoord.xy, t);
  float fx = field(gl_FragCoord.xy + vec2(1.0, 0.0), t) - f;
  float fy = field(gl_FragCoord.xy + vec2(0.0, 1.0), t) - f;
  float g = max(length(vec2(fx, fy)), 1e-4);
  float idx = floor(f + 0.5);
  float d = abs(f - idx) / g;           // distance to the nearest contour in device px
  float w = 0.6 * u_dpr;
  float line = 1.0 - smoothstep(w, w + 1.2 * u_dpr, d);
  float isIndex = step(0.5, 1.0 - step(0.5, mod(idx, 5.0)));
  // elevation tint between the lines
  float h = smoothstep(4.0, 20.0, f);
  vec3 col = mix(u_bg, u_high, h * 0.55);
  vec3 ink = mix(u_line, u_index, isIndex);
  float a = line * mix(0.35, 0.75, isIndex);
  // fade toward the frame's edge
  vec2 uv = gl_FragCoord.xy / u_res;
  float edge = smoothstep(0.0, 0.18, uv.x) * smoothstep(0.0, 0.18, 1.0 - uv.x) * smoothstep(0.0, 0.18, uv.y) * smoothstep(0.0, 0.18, 1.0 - uv.y);
  col = mix(col, ink, a * (0.35 + 0.65 * edge));
  gl_FragColor = vec4(col, 1.0);
}
`;

function hex(h: string): [number, number, number] {
  const n = parseInt(h.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type Props = { className?: string };

export default function ContourField({ className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const styles = getComputedStyle(document.documentElement);
    const tok = (n: string) => hex(styles.getPropertyValue(n).trim());
    gl.uniform3fv(u('u_bg'), tok('--surface-dark'));
    gl.uniform3fv(u('u_line'), tok('--muted-dark'));
    gl.uniform3fv(u('u_index'), tok('--ink-dark'));
    gl.uniform3fv(u('u_high'), tok('--accent'));

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    gl.uniform1f(u('u_dpr'), dpr);
    const uRes = u('u_res');
    const uTime = u('u_time');

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    let raf = 0;
    const start = performance.now();
    const frame = () => {
      raf = 0;
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };
    frame();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) raf = requestAnimationFrame(frame);
    });
    ro.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
