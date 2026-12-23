import Image from "next/image";
import { nav, site, steak } from "@/lib/content";
import { Fire } from "./fire";
import { BookingBar } from "./booking-bar";

export function Logo() {
  return (
    <a href="#top" className="font-display text-4xl leading-none">
      {site.name}
    </a>
  );
}

export function Hero() {
  return (
    <header id="top">
      <div className="relative isolate flex bg-soot min-h-[calc(100svh-6.75rem)] flex-col overflow-hidden max-lg:min-h-svh">
        <div className="absolute right-0 bottom-0 -z-20 h-[72%] w-full max-md:bottom-[15%] max-md:mask-t-from-55% max-md:mask-b-from-85% md:h-full md:w-[56%] md:mask-l-from-65%">
          <Image
            src={steak}
            alt="Grilled fillet sliced open beside a glass of red wine"
            fill
            preload
            sizes="(min-width:768px) 56vw, 100vw"
            className="object-cover object-[60%_88%] max-md:object-bottom"
          />
        </div>
        <Fire className="absolute inset-0 -z-10 size-full mix-blend-screen" />

        <div className="wrap flex items-center justify-between py-6">
          <Logo />
          <nav aria-label="Main" className="flex gap-5 sm:gap-9">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="underline-offset-8 hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="wrap pt-6 md:my-auto md:pt-0 md:pb-44">
          <h1 className="max-w-[8ch] font-display text-[clamp(4.25rem,8.5vw,9rem)] leading-[0.88] text-white">
            Dinner from the fire
          </h1>
          <p className="mt-7 max-w-[34ch] text-xl text-white">
            One oak fire, lit at noon. Everything we serve has been over it, under it or beside it.
          </p>
        </div>
      </div>
      <BookingBar />
    </header>
  );
}
