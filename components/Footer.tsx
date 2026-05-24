import Link from "next/link";
import { SITE } from "@/lib/data/site";

const FOOTER_LINKS = [
  { href: "#welcome", label: "Welcome" },
  { href: "#news", label: "News & Events" },
  { href: "#salvation", label: "What We Believe" },
  { href: "#hope", label: "The Hope" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-brand__mark" aria-hidden="true">
            ✝
          </span>
          <p className="footer-brand__name">{SITE.name}</p>
          <p className="footer-brand__tagline">
            Preaching Christ crucified, risen, and coming again.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="footer-verse">
          <p>&quot;Believe on the Lord Jesus Christ, and thou shalt be saved.&quot;</p>
          <cite>— Acts 16:31 (KJV)</cite>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
