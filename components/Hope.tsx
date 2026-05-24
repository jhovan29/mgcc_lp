import { Reveal } from "@/components/Reveal";
import { HOPE_VERSES } from "@/lib/data/gospel-slides";

export function Hope() {
  return (
    <section className="section section--hope" id="hope">
      <div className="container">
        <Reveal className="hope-header">
          <span className="section__label">The Hope Given in the Gospel</span>
          <h2>Eternal Life, Peace, and Resurrection</h2>
          <p>The Gospel gives eternal life, peace with God, and the promise of resurrection.</p>
        </Reveal>
        <div className="hope-grid">
          {HOPE_VERSES.map((verse, i) => (
            <Reveal
              key={verse.reference}
              as="blockquote"
              className="hope-card"
              delay={(Math.min(i + 1, 3) as 1 | 2 | 3)}
            >
              <p>{verse.text}</p>
              <cite>— {verse.reference} (KJV)</cite>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
