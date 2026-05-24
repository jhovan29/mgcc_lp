"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/data/site";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const form = e.currentTarget;
    setTimeout(() => {
      form.reset();
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="section section--contact" id="contact">
      <div className="container contact-grid">
        <Reveal className="contact-info">
          <span className="section__label">Contact Us</span>
          <h2>Visit or Reach Out</h2>
          <p>
            We would be honored to welcome you. Send us a message, ask about service times, or let
            us know you would like prayer.
          </p>
          <ul className="contact-details">
            <li>
              <strong>Location</strong>
              <span>{SITE.location}</span>
            </li>
            <li>
              <strong>Email</strong>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <strong>Phone</strong>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <strong>Service</strong>
              <span>{SITE.serviceNote}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="contact-form" delay={1}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                placeholder="Full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone (optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                placeholder="+63 ..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="How can we pray for you or help you?"
              />
            </div>
            <button type="submit" className="btn btn--primary btn--full" disabled={submitted}>
              {submitted ? "Message Sent — Thank You!" : "Send Message"}
            </button>
            <p className="form-note">
              This form is for demonstration. Connect it to your email service when ready.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
