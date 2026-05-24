export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/church-1.svg",
    alt: "Church fellowship gathering",
    caption: "Fellowship & worship",
  },
  {
    src: "/images/church-2.svg",
    alt: "Bible study and prayer",
    caption: "Bible study & prayer",
  },
  {
    src: "/images/church-3.svg",
    alt: "Community outreach activity",
    caption: "Community outreach",
  },
  {
    src: "/images/church-4.svg",
    alt: "Church building exterior",
    caption: "Our church family",
  },
];

