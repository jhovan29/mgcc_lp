import { Reveal } from "@/components/Reveal";
import { NEWS_ITEMS, type NewsTag } from "@/lib/data/news";

const TAG_CLASS: Record<NewsTag, string> = {
  worship: "news-card__tag--worship",
  study: "news-card__tag--study",
  outreach: "news-card__tag--outreach",
  announce: "news-card__tag--announce",
};

export function News() {
  return (
    <section className="section section--news" id="news">
      <div className="container">
        <Reveal className="section__intro">
          <span className="section__label">Stay Connected</span>
          <h2>Latest News &amp; Events</h2>
          <p>
            Gatherings, outreach, and announcements from our church family. Join us as we worship,
            learn, and serve together.
          </p>
        </Reveal>
        <div className="news-grid">
          {NEWS_ITEMS.map((item, i) => (
            <Reveal
              key={item.id}
              as="article"
              className="news-card"
              delay={(Math.min((i % 3) + 1, 3) as 1 | 2 | 3)}
            >
              <div className="news-card__meta">
                <span className={`news-card__tag ${TAG_CLASS[item.tag]}`}>{item.tagLabel}</span>
                <time dateTime={item.dateIso}>{item.date}</time>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="news-card__where">{item.location}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
