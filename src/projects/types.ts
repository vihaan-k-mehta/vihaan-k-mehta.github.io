export type Media = { src: string; alt: string; video?: boolean; poster?: string };
export type Section = {
  title: string;
  body: string[];
  media?: Media;
  details?: string[];
  table?: { head: string[]; rows: string[][] };
  links?: { label: string; href: string }[];
};
export type ProjectPageData = {
  id: string; // same as the id in data.ts ("cubing" for Speedcubing)
  title: string;
  dates: string; // "September 2025 – December 2025"
  affiliation?: string; // "Independent", "Team of four", an event
  links?: { intro: string; label: string; href: string }[];
  intro: string[]; // 2 or 3 paragraphs
  note?: string;
  banner: Media[]; // 3 to 6, or empty for a plain header
  feature?: Media & { caption: string }; // one looping clip shown beside the title, above the banner
  sections: Section[]; // sides alternate automatically
  gallery?: Media[];
  tools: string[];
  other?: { title: string; body: string[]; images?: Media[]; tools?: string[] }[];
};
// Every `src` and `poster` is a file name inside public/media/<id>/.
