import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { GospelFlow } from "@/components/GospelFlow";
import { Scripture } from "@/components/Scripture";
import { SUMMARY_FLOW } from "@/lib/data/gospel-slides";

export function Summary() {
  return (
    <section className="section section--summary" id="summary">
      <div className="container">
        <Reveal className="summary-box">
          <span className="section__label">Summary of the Gospel</span>
          <h2>Christ Died, Was Buried, and Rose Again</h2>
          <GospelFlow
            steps={SUMMARY_FLOW}
            variant="large"
            label="Gospel summary flow"
          />
          <Scripture
            centered
            text='"For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day according to the scriptures."'
            reference="1 Corinthians 15:3–4"
          />
          <Link href="#contact" className="btn btn--primary">
            We Would Love to Hear From You
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
