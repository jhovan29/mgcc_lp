import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/data/site";

const HERO_IMAGES = [
  { label: "Sunday worship", variant: "a" as const },
  { label: "Bible study", variant: "b" as const },
  { label: "Fellowship", variant: "c" as const },
  { label: "Outreach", variant: "d" as const },
];

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <Reveal className="hero__content">
          <p className="hero__eyebrow">Welcome Home</p>
          <h1>
            Molave Grace
            <br />
            Church of Christ
          </h1>
          <p className="hero__tagline">{SITE.tagline}</p>
          <div className="hero__actions">
            <Link href="#salvation" className="btn btn--primary">
              What We Believe
            </Link>
            <Link href="#contact" className="btn btn--outline">
              Get in Touch
            </Link>
          </div>
        </Reveal>

        <Reveal className="hero__media" delay={1}>
          <div className="hero__mosaic" aria-label="Church photos">
            {HERO_IMAGES.map((img) => (
              <figure
                key={img.variant}
                className={`hero__photo hero__photo--${img.variant}`}
              >
                <img
                  src={`/images/hero-${img.variant}.svg`}
                  alt={img.label}
                  loading="eager"
                />
                <figcaption>{img.label}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
