import Image from "next/image";
import { nav, site, table } from "@/lib/content";
import { Logo } from "./hero";

export function Visit() {
  return (
    <section id="visit" className="bg-ash text-soot">
      <div className="wrap grid py-20 lg:grid-cols-12 lg:py-36">
        <div className="relative aspect-[4/3] lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:aspect-[16/11]">
          <Image src={table} alt="Two places laid with wine glasses on a wooden table" fill sizes="(min-width:1024px) 55rem, 100vw" className="object-cover object-[50%_45%]" />
        </div>
        <div className="relative bg-soot p-6 text-ash max-lg:-mt-12 max-lg:ml-4 sm:p-14 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-40 lg:-mb-16">
          <h2 className="title text-white">Pull up a chair</h2>
          <p className="mt-7 text-xl">
            14 Oakyard Lane
            <br />
            Behind the old timber market
          </p>
          <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 [&_dd]:whitespace-nowrap">
            <dt>Tuesday to Thursday</dt>
            <dd className="text-white">18:00 to 23:00</dd>
            <dt>Friday, Saturday</dt>
            <dd className="text-white">18:00 to 00:00</dd>
            <dt>Sunday</dt>
            <dd className="text-white">13:00 to 21:00</dd>
            <dt>Monday</dt>
            <dd className="text-white">Closed</dd>
          </dl>
          <a href="#book" className="btn mt-9">
            Book a table
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-10">
      <Logo />
      <nav aria-label="Footer" className="flex gap-7">
        {nav.map((item) => (
          <a key={item.href} href={item.href} className="underline-offset-8 hover:underline">
            {item.label}
          </a>
        ))}
      </nav>
      <p className="text-base">
        Concept restaurant. Designed and built by{" "}
        <a href={site.credit.href} className="link text-white">
          {site.credit.name}
        </a>
      </p>
    </footer>
  );
}
