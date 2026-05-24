export const SITE = {
  name: "Molave Grace Church of Christ",
  shortName: "Molave Grace",
  description:
    "A warm fellowship centered on Christ and the Gospel — Molave Grace Church of Christ.",
  tagline:
    "A warm fellowship where Christ is preached, Scripture is honored, and every soul is invited to know the Savior.",
  location: "Molave, Zamboanga del Sur, Philippines",
  email: "info@molavegracechurch.org",
  phone: "+63 900 000 0000",
  phoneHref: "tel:+639000000000",
  serviceNote: "Sunday Worship — inquire for schedule",
} as const;

export const NAV_LINKS = [
  { href: "#welcome", label: "Welcome" },
  { href: "#news", label: "News & Events" },
  { href: "#salvation", label: "What We Believe" },
  { href: "#hope", label: "The Hope" },
  { href: "#contact", label: "Contact Us", cta: true },
] as const;

export const WELCOME_CARDS = [
  {
    icon: "📖",
    title: "Rooted in Scripture",
    description:
      "We believe the Bible is God's inspired Word — sufficient for faith, doctrine, and life.",
  },
  {
    icon: "✝",
    title: "Centered on Christ",
    description:
      "Jesus Christ is our Lord and Savior. His death, burial, and resurrection are the heart of our message.",
  },
  {
    icon: "🤝",
    title: "Open to All",
    description:
      "Come as you are. We desire every person to hear the Gospel and find eternal life in Christ.",
  },
] as const;
