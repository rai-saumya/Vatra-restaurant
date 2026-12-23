"use client";

import { useState } from "react";
import { doneness } from "@/lib/content";

const MIN = 46;
const MAX = 74;
const SLAB =
  "M44 62C96 22 250 34 352 26c110-8 196 10 214 66 14 46-6 96-48 122-52 32-176 20-282 24C130 242 60 244 34 196 14 158 10 90 44 62z";

type Rgb = [number, number, number];
/** Colour of beef at a core temperature in °C. */
const stops: [number, Rgb][] = [
  [44, [122, 16, 36]],
  [51, [168, 24, 44]],
  [56, [199, 58, 66]],
  [61, [212, 112, 104]],
  [66, [190, 134, 114]],
  [72, [142, 102, 82]],
  [90, [104, 70, 52]],
];

function meat(temp: number) {
  const next = Math.max(1, stops.findIndex(([t]) => t >= temp));
  const [t0, a] = stops[next - 1];
  const [t1, b] = stops[next];
  const k = Math.min(1, Math.max(0, (temp - t0) / (t1 - t0)));
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;
}

export function Doneness() {
  const [temp, setTemp] = useState(57);
  const level = doneness.find((d) => temp <= d.upTo)!;
  // Heat comes from both faces, so the edges always run ahead of the centre.
  const layers = [0, 0.12, 0.28, 0.5, 0.72, 0.88, 1].map((y) => ({
    y,
    color: meat(temp + Math.pow(Math.abs(y - 0.5) * 2, 3) * 24),
  }));

  return (
    <section className="bg-glaze text-white">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
        <div>
          <svg viewBox="0 0 600 260" className="w-full" role="img" aria-label={`Cross-section of a steak cooked ${level.name.toLowerCase()}`}>
            <defs>
              <linearGradient id="meat" x1="0" y1="0" x2="0" y2="1">
                {layers.map((l) => (
                  <stop key={l.y} offset={l.y} stopColor={l.color} />
                ))}
              </linearGradient>
              <filter id="soften">
                <feGaussianBlur stdDeviation="5" />
              </filter>
              <filter id="grain">
                <feTurbulence type="fractalNoise" baseFrequency=".014 .075" numOctaves="4" seed="4" />
                <feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 .85  2.6 0 0 0 -1" />
              </filter>
              <clipPath id="slab">
                <path d={SLAB} />
              </clipPath>
            </defs>
            <g clipPath="url(#slab)">
              <rect width="600" height="260" fill="url(#meat)" />
              <rect width="600" height="260" filter="url(#grain)" className="mix-blend-soft-light" />
              <path d={SLAB} fill="none" stroke="#3a1c10" strokeWidth="26" filter="url(#soften)" />
              <path d={SLAB} fill="none" stroke="#1b0d08" strokeWidth="9" />
              {[110, 200, 290, 380, 470].map((x) => (
                <ellipse key={x} cx={x} cy="30" rx="13" ry="13" fill="#120805" filter="url(#soften)" />
              ))}
            </g>
          </svg>
          <label className="mt-8 block">
            <span className="sr-only">Core temperature</span>
            <input
              type="range"
              className="heat"
              min={MIN}
              max={MAX}
              value={temp}
              aria-valuetext={`${temp} degrees, ${level.name}`}
              onChange={(e) => setTemp(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="lg:min-h-[23rem]">
          <h2 className="title">How far would you take it?</h2>
          <p className="mt-8 font-display text-4xl leading-none text-flame sm:text-5xl">
            {level.name}, {temp}°C
          </p>
          <p className="mt-4 max-w-[42ch] text-xl">{level.text}</p>
        </div>
      </div>
    </section>
  );
}
