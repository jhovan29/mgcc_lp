import { Reveal } from "@/components/Reveal";
import { GALLERY_IMAGES } from "@/lib/data/gallery";

export function Gallery() {
  return (
    <section className="section section--gallery" id="gallery" aria-label="Photos and moments">
      <div className="container">
        <Reveal className="section__intro">
          <span className="section__label">A Glimpse</span>
          <h2>Photos &amp; Moments</h2>
          <p>
            Use this space to share your church family—services, Bible studies, outreach, and
            special events. Replace the image files in <code>public/images</code> anytime.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, i) => (
            <Reveal
              key={img.src}
              as="article"
              className="gallery-card"
              delay={(Math.min((i % 3) + 1, 3) as 1 | 2 | 3)}
            >
              {/* Using <img> keeps it simple; swap to next/image later if you prefer */}
              <img className="gallery-card__img" src={img.src} alt={img.alt} loading="lazy" />
              {(img.caption || "").length > 0 && (
                <figcaption className="gallery-card__cap">{img.caption}</figcaption>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

