"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { courses } from "@/lib/content";

export function Menu() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + courses.length) % courses.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="menu" className="grid lg:min-h-[52rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-20 sm:px-8 lg:py-28 lg:pr-20 lg:pl-[max(3rem,calc((100vw-82rem)/2+3rem))]">
        <h2 className="sr-only">Menu</h2>
        <div role="tablist" aria-label="Menu" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col items-start">
          {courses.map((course, i) => (
            <button
              key={course.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${course.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${course.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`py-1 text-left font-display text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.05] transition-colors ${
                i === active ? "text-ember" : "text-ash/65 hover:text-white"
              }`}
            >
              {course.title}
            </button>
          ))}
        </div>

        <div className="mt-10 grid border-t border-ash/30 pt-4">
          {courses.map((course, i) => (
            <ul
              key={course.id}
              role="tabpanel"
              id={`panel-${course.id}`}
              aria-labelledby={`tab-${course.id}`}
              inert={i !== active}
              className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === active ? "" : "opacity-0"}`}
            >
              {course.dishes.map((dish) => (
                <li key={dish.name} className="flex justify-between gap-6 py-3">
                  <div>
                    <p className="text-xl text-white">{dish.name}</p>
                    <p className="text-base">{dish.note}</p>
                  </div>
                  <p className="text-xl text-white tabular-nums">€{dish.price}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="relative min-h-[26rem] overflow-hidden max-lg:order-first">
        {courses.map((course, i) => (
          <Image
            key={course.id}
            src={course.photo}
            alt={i === active ? course.alt : ""}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            style={{
              objectPosition: course.focus,
              scale: course.zoom?.scale,
              transformOrigin: course.zoom?.origin,
            }}
            className={`object-cover transition-opacity duration-700 ${i === active ? "" : "opacity-0"}`}
          />
        ))}
      </div>
    </section>
  );
}
