import Image from "next/image";
import { seasoning, table } from "@/lib/content";

function Seal() {
  return (
    <svg viewBox="0 0 200 200" className="size-full" aria-hidden="true">
      <defs>
        <path id="ring" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
      </defs>
      <text className="fill-soot font-display" fontSize="23">
        <textPath href="#ring" textLength="495">
          Lit at noon, out by midnight, six days a week.
        </textPath>
      </text>
      <path
        d="M100 58c4 24 32 32 32 60a32 32 0 0 1-64 0c0-16 12-20 16-36 8 4 12 12 12 20 4-12 8-24 4-44z"
        className="fill-ember"
      />
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="bg-ash text-soot">
      <div className="wrap grid items-center gap-16 py-20 lg:grid-cols-2 lg:gap-24 lg:py-36">
        <div>
          <h2 className="title">We cook with one fire and no gas</h2>
          <div className="mt-8 max-w-[56ch] space-y-5">
            <p>
              The kitchen at Vatra is a brick hearth four metres long. At one end the oak is burning high. At the
              other it has fallen to white ash. The cooks move food along it the way you would turn a dial.
            </p>
            <p>
              Steak goes over the flames, peppers go straight into the coals, and beans sit in the ashes until
              morning. Salt, herbs and a spoon of something sharp go on last, at the pass, where you can watch.
            </p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[6/7] w-full max-w-[36rem]">
          <div className="absolute top-0 left-0 h-[62%] w-[52%]">
            <Image src={table} alt="Table laid with salads, wine and flowers in low light" fill sizes="(min-width:1024px) 20rem, 52vw" className="object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 h-[82%] w-[60%] outline-8 outline-ash">
            <Image
              src={seasoning}
              alt="Chef scattering chopped peppers and herbs over grilled beef"
              fill
              sizes="(min-width:1024px) 22rem, 60vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[35%]">
            <Seal />
          </div>
        </div>
      </div>
    </section>
  );
}
