import { About } from "@/components/about";
import { Doneness } from "@/components/doneness";
import { Hero } from "@/components/hero";
import { Menu } from "@/components/menu";
import { Footer, Visit } from "@/components/visit";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Doneness />
        <Menu />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
