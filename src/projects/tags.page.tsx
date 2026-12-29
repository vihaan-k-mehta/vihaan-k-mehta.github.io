import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "tags",
  title: "Custom dog tags",
  dates: "Started 2022",
  affiliation: "Small business, co-founded with my older sister",
  intro: [
    "In 2022 my older sister and I started a small business making custom dog tags. They are personalized metal tags, engraved on a CNC machine.",
    "The business has made over $100 in revenue. That money is how my Taekwondo team got the helmets it needed for Nationals.",
  ],
  banner: [],
  sections: [
    {
      title: "Helmets at Nationals",
      body: [
        "During the 2022 Taekwondo Nationals, our team found out that we needed red and blue sparring helmets instead of white ones. Without them we risked being disqualified.",
        "Money the business had earned paid for the helmets, and the whole team kept competing.",
      ],
    },
  ],
  tools: ["CNC engraving"],
};

export default page;
