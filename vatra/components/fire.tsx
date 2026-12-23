"use client";

import { useEffect, useRef } from "react";

const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/**
 * Flames from two layers of drifting noise. The first layer bends the second, which gives
 * the licking motion. Ridged noise makes the bright filaments. Height follows a slow wave,
 * plus a swell around the pointer.
 */
const fragment = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 pointer; // x: 0..1 across, y: strength 0..1

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / size;
  float aspect = size.x / size.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  float bend = fbm(vec2(p.x * 2.2, p.y * 1.5 - time * .45));
  vec2 q = vec2(p.x * 4.2 + (bend - .5) * 2.6 * (.3 + uv.y), p.y * 1.9 - time * 1.05);
  float body = fbm(q);
  float ridge = 1. - abs(2. * fbm(q * 1.35 + 7.) - 1.);

  float reach = .24 + .24 * noise(vec2(p.x * 1.7 + 3., time * .22));
  float d = (uv.x - pointer.x) * aspect;
  reach += .16 * pointer.y * exp(-d * d * 9.);

  float fall = uv.y / reach;
  float heat = body * .95 + pow(ridge, 7.) * .75 - fall * .62 - .20;
  heat = clamp(heat * 1.45, 0., 1.2);
  heat *= smoothstep(1.6, .4, fall);

  vec3 color = mix(vec3(.30, .03, .0), vec3(.93, .30, .05), smoothstep(.05, .48, heat));
  color = mix(color, vec3(1., .66, .25), smoothstep(.50, .95, heat));
  color = mix(color, vec3(1., .86, .55), smoothstep(.92, 1.15, heat));
  color *= smoothstep(0., .3, heat);

  // Sparks: one per grid cell, drifting up and winking out.
  for (int i = 0; i < 2; i++) {
    float s = 9. + float(i) * 6.;
    vec2 g = vec2(p.x * s + sin(time * .7 + p.y * 5.) * .5, p.y * s - time * (1.5 + float(i)));
    vec2 id = floor(g); float r = hash(id + float(i) * 17.);
    vec2 c = vec2(.2 + .6 * hash(id + 3.), .2 + .6 * hash(id + 9.));
    float spark = smoothstep(.09, .0, length(fract(g) - c)) * step(.86, r);
    color += vec3(1., .55, .18) * spark * smoothstep(.95, .25, uv.y) * (.5 + .5 * sin(time * 6. + r * 40.));
  }
  gl_FragColor = vec4(color, 1.);
}`;

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const size = uniform("size");
  const time = uniform("time");
  const pointer = uniform("pointer");

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: 0.5, target: 0.5, power: 0, targetPower: 0 };
  let frame = 0;
  let visible = true;

  const draw = (now: number) => {
    mouse.x += (mouse.target - mouse.x) * 0.06;
    mouse.power += (mouse.targetPower - mouse.power) * 0.04;
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, still.matches ? 12 : 12 + ((now / 1000) % 600));
    gl.uniform2f(pointer, mouse.x, mouse.power);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (still.matches) draw(0);
    else if (visible) frame = requestAnimationFrame(loop);
  };

  // Fire is soft, so half resolution looks the same and costs a quarter as much.
  const resize = new ResizeObserver(([entry]) => {
    canvas.width = Math.max(1, Math.round(entry.contentRect.width / 2));
    canvas.height = Math.max(1, Math.round(entry.contentRect.height / 2));
    gl.viewport(0, 0, canvas.width, canvas.height);
    update();
  });
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    mouse.target = (e.clientX - box.left) / box.width;
    mouse.targetPower = e.clientY < box.bottom ? 1 : 0;
  };
  const leave = () => (mouse.targetPower = 0);

  resize.observe(canvas);
  seen.observe(canvas);
  still.addEventListener("change", update);
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    still.removeEventListener("change", update);
    removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
  };
}

export function Fire({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? start(canvas.current) : undefined), []);
  return <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
