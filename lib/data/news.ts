export type NewsTag = "worship" | "study" | "outreach" | "announce";

export type NewsItem = {
  id: string;
  tag: NewsTag;
  tagLabel: string;
  date: string;
  dateIso: string;
  title: string;
  description: string;
  location: string;
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "sunday-worship",
    tag: "worship",
    tagLabel: "Worship",
    date: "May 25, 2026",
    dateIso: "2026-05-25",
    title: "Sunday Worship Service",
    description:
      "Join us for praise, prayer, and the preaching of God's Word. All are welcome — come early for fellowship.",
    location: "Church sanctuary · 9:00 AM",
  },
  {
    id: "bible-study",
    tag: "study",
    tagLabel: "Bible Study",
    date: "June 1, 2026",
    dateIso: "2026-06-01",
    title: "Midweek Bible Study & Prayer",
    description:
      "An evening of Scripture study and united prayer. Bring your Bible and a heart open to God's teaching.",
    location: "Fellowship hall · 6:30 PM",
  },
  {
    id: "outreach",
    tag: "outreach",
    tagLabel: "Outreach",
    date: "June 15, 2026",
    dateIso: "2026-06-15",
    title: "Community Gospel Outreach",
    description:
      "We will visit neighborhoods in Molave to share the Gospel and offer prayer. Volunteers and prayer partners needed.",
    location: "Meet at church · 8:00 AM",
  },
  {
    id: "orientation",
    tag: "announce",
    tagLabel: "Announcement",
    date: "May 20, 2026",
    dateIso: "2026-05-20",
    title: "New Members & Visitors Orientation",
    description:
      "Learn about our beliefs, ministries, and how to become part of the church family. Light refreshments served.",
    location: "After Sunday service",
  },
];
