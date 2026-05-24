import { Contact } from "@/components/Contact";
import { GospelCarousel } from "@/components/GospelCarousel";
import { Hero } from "@/components/Hero";
import { Hope } from "@/components/Hope";
import { News } from "@/components/News";
import { Summary } from "@/components/Summary";
import { Welcome } from "@/components/Welcome";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Welcome />
      {/* <News /> */}
      <GospelCarousel />
      <Hope />
      <Summary />
      <Contact />
    </main>
  );
}
