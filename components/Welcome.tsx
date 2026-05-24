import { Reveal } from "@/components/Reveal";
import { WELCOME_CARDS } from "@/lib/data/site";

export function Welcome() {
  return (
    <section className="section section--welcome" id="welcome">
      <div className="container">
        <Reveal className="section__intro">
          <span className="section__label">Who We Are</span>
          <h2>Grace, Truth, and Fellowship</h2>
          <p>
            At Molave Grace Church of Christ, we gather as a family of believers to worship God,
            study His Word, and share the good news of Jesus Christ. Whether you are visiting for
            the first time or seeking a church home, you are warmly welcome among us.
          </p>
        </Reveal>
        <div className="welcome-cards">
          {WELCOME_CARDS.map((card, i) => (
            <Reveal
              key={card.title}
              as="article"
              className="welcome-card"
              delay={(Math.min(i + 1, 3) as 1 | 2 | 3)}
            >
              <div className="welcome-card__icon" aria-hidden="true">
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
