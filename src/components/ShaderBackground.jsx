import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils';

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

// Domain warping com fBm: fluido orgânico em ciano/roxo que reage ao mouse
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main() {
  float s = min(u_res.x, u_res.y);
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / s;
  vec2 m = (u_mouse - 0.5 * u_res) / s;
  float t = u_time * 0.07;

  vec2 q = vec2(fbm(p * 2.0 + t), fbm(p * 2.0 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 2.0 + 4.0 * q + vec2(1.7, 9.2) + t * 1.5),
                fbm(p * 2.0 + 4.0 * q + vec2(8.3, 2.8) - t * 1.2));

  float glow = exp(-length(p - m) * 3.2);
  float f = fbm(p * 2.0 + 4.0 * r + glow * 1.6);

  vec3 cyan = vec3(0.0, 0.95, 1.0);
  vec3 purple = vec3(0.74, 0.0, 1.0);
  vec3 col = mix(cyan, purple, clamp(r.x * 1.5 + uv.x * 0.3, 0.0, 1.0));

  float intensity = smoothstep(0.30, 0.90, f) * 0.95 + glow * 0.45;
  vec3 c = vec3(0.018) + col * intensity * 0.85;
  c *= 1.0 - 0.45 * length(uv - 0.5);
  gl_FragColor = vec4(c, 1.0);
}
`;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/** Fundo WebGL (sem libs). Se algo falhar, não renderiza nada e o gradiente CSS por baixo assume. */
const ShaderBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    // resolução reduzida: o ruído é suave, o custo cai ~4x
    const SCALE = window.innerWidth < 768 ? 0.35 : 0.5;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = Math.max(2, Math.floor(w * SCALE));
      canvas.height = Math.max(2, Math.floor(h * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const target = { x: canvas.width * 0.7, y: canvas.height * 0.6 };
    const mouse = { ...target };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      target.x = (e.clientX - r.left) * SCALE;
      target.y = (r.bottom - e.clientY) * SCALE; // y invertido no GL
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const reduced = prefersReducedMotion();
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const draw = (now) => {
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;
      gl.uniform1f(uTime, reduced ? 12 : (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => { if (!reduced && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop); };
    const pause = () => { cancelAnimationFrame(raf); raf = 0; };

    draw(start);
    play();

    // pausa fora da tela e com a aba oculta: zero custo de GPU quando ninguém vê
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : pause(); });
    io.observe(canvas);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onVis);

    const onLost = (e) => { e.preventDefault(); pause(); };
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
};

export default ShaderBackground;
