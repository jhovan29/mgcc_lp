import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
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
      <Gallery />
      <News />
      <GospelCarousel />
      <Hope />
      <Summary />
      <Contact />
    </main>
  );
}
