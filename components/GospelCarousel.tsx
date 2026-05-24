"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { GospelFlow } from "@/components/GospelFlow";
import { Scripture } from "@/components/Scripture";
import { GOSPEL_FLOW, GOSPEL_SLIDES } from "@/lib/data/gospel-slides";

const TOTAL = GOSPEL_SLIDES.length;

function IconPrev() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconNext() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GospelCarousel() {
  const [index, setIndex] = useState(0);
  const active = GOSPEL_SLIDES[index];
  const viewportRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((newIndex: number) => {
    setIndex(((newIndex % TOTAL) + TOTAL) % TOTAL);
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section className="section section--believe" id="salvation" aria-labelledby="believe-heading">
      <div className="container">
        <Reveal as="header" className="believe-header">
          <span className="section__label">What We Believe</span>
          <h2 id="believe-heading">The Way of Salvation</h2>
          <p className="believe-header__lead">
            The Gospel Flow — verse by verse. Use the arrows or step buttons to walk through
            God&apos;s plan to redeem sinners through Jesus Christ.
          </p>
          <GospelFlow steps={GOSPEL_FLOW} variant="banner" />
        </Reveal>

        <Reveal className="gospel-carousel">
          <div className="gospel-carousel__shell">
            <div className="gospel-carousel__viewport" tabIndex={0} ref={viewportRef}>
              <div
                className="gospel-carousel__track"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {GOSPEL_SLIDES.map((slide, i) => (
                  <article
                    key={slide.step}
                    className={`gospel-slide${i === index ? " is-active" : ""}`}
                    aria-hidden={i !== index}
                  >
                    <div className="gospel-slide__card">
                      <span className="gospel-slide__badge">
                        Step {slide.step} of {TOTAL}
                      </span>
                      <h3>{slide.title}</h3>
                      <p className="gospel-slide__summary">{slide.summary}</p>
                      <div className="gospel-slide__scriptures">
                        {slide.scriptures.map((verse) => (
                          <Scripture
                            key={verse.reference}
                            text={verse.text}
                            reference={verse.reference}
                            emphasis={verse.emphasis}
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="gospel-carousel__controls">
              <button
                type="button"
                className="carousel-btn"
                aria-label="Previous step"
                onClick={prev}
              >
                <IconPrev />
              </button>

              <div className="gospel-carousel__meta">
                <span className="gospel-carousel__counter" aria-live="polite">
                  {index + 1} / {TOTAL} — {active.title}
                </span>
                <div className="gospel-carousel__steps" role="tablist" aria-label="Salvation steps">
                  {GOSPEL_SLIDES.map((slide, i) => (
                    <button
                      key={slide.step}
                      type="button"
                      role="tab"
                      className={`gospel-carousel__step-btn${i === index ? " is-active" : ""}`}
                      aria-selected={i === index}
                      aria-label={`Step ${slide.step}: ${slide.title}`}
                      onClick={() => goTo(i)}
                    >
                      {slide.step}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="carousel-btn"
                aria-label="Next step"
                onClick={next}
              >
                <IconNext />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
