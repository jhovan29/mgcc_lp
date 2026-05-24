"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { GospelFlow } from "@/components/GospelFlow";
import { Scripture } from "@/components/Scripture";
import { GOSPEL_FLOW, GOSPEL_SLIDES } from "@/lib/data/gospel-slides";

const TOTAL = GOSPEL_SLIDES.length;

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GospelCarousel() {
  const [index, setIndex] = useState(0);
  const [liveMessage, setLiveMessage] = useState("");
  const touchStartX = useRef(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((newIndex: number, announce = false) => {
    const i = ((newIndex % TOTAL) + TOTAL) % TOTAL;
    setIndex(i);
    if (announce) {
      const slide = GOSPEL_SLIDES[i];
      setLiveMessage(`Step ${slide.step} of ${TOTAL}: ${slide.title}`);
    }
  }, []);

  const next = useCallback(() => goTo(index + 1, true), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, true), [goTo, index]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };

    viewport.addEventListener("keydown", onKeyDown);
    return () => viewport.removeEventListener("keydown", onKeyDown);
  }, [next, prev]);

  return (
    <section className="section section--believe" id="salvation" aria-labelledby="believe-heading">
      <div className="container">
        <Reveal as="header" className="believe-header">
          <span className="section__label section__label--light">What We Believe</span>
          <h2 id="believe-heading">The Way of Salvation</h2>
          <p className="believe-header__lead">
            The Gospel Flow — verse by verse. Use the arrows or dots to walk through God&apos;s plan
            to redeem sinners through Jesus Christ.
          </p>
          <GospelFlow steps={GOSPEL_FLOW} variant="banner" />
        </Reveal>

        <Reveal className="gospel-carousel" id="gospel-carousel">
          <div className="gospel-carousel__live sr-only" aria-live="polite">
            {liveMessage}
          </div>

          <div
            className="gospel-carousel__viewport"
            tabIndex={0}
            ref={viewportRef}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].screenX;
              if (Math.abs(diff) > 50) {
                if (diff > 0) next();
                else prev();
              }
            }}
          >
            <div
              className="gospel-carousel__track"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {GOSPEL_SLIDES.map((slide) => (
                <article
                  key={slide.step}
                  className={`gospel-slide${index === slide.step - 1 ? " is-active" : ""}`}
                  data-step={slide.step}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Step ${slide.step} of ${TOTAL}`}
                  aria-hidden={index !== slide.step - 1}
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
              className="carousel-btn carousel-btn--prev"
              aria-label="Previous step"
              onClick={prev}
            >
              <ChevronLeft />
            </button>
            <div className="gospel-carousel__meta">
              <span className="gospel-carousel__counter">
                {index + 1} / {TOTAL}
              </span>
              <div className="gospel-carousel__dots" role="tablist" aria-label="Salvation steps">
                {GOSPEL_SLIDES.map((slide, i) => (
                  <button
                    key={slide.step}
                    type="button"
                    role="tab"
                    className={`gospel-carousel__dot${i === index ? " is-active" : ""}`}
                    aria-label={`Go to step ${slide.step}`}
                    aria-selected={i === index}
                    onClick={() => goTo(i, true)}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              className="carousel-btn carousel-btn--next"
              aria-label="Next step"
              onClick={next}
            >
              <ChevronRight />
            </button>
          </div>

          <nav className="gospel-carousel__thumbs" aria-label="Jump to a step">
            {GOSPEL_SLIDES.map((slide, i) => (
              <button
                key={slide.step}
                type="button"
                className={`gospel-thumb${i === index ? " is-active" : ""}`}
                aria-label={`Step ${slide.step}: ${slide.title}`}
                onClick={() => goTo(i, true)}
              >
                {slide.title.length > 28 ? `${slide.title.slice(0, 25)}…` : slide.title}
              </button>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
