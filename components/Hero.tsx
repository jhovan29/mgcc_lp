import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/data/site";

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__overlay" />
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
          <Link href="#contact" className="btn btn--ghost">
            Get in Touch
          </Link>
        </div>
      </Reveal>
      <Link href="#welcome" className="hero__scroll" aria-label="Scroll to welcome section">
        <span>Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </Link>
    </section>
  );
}
