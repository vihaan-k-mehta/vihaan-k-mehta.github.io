import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "brain",
  title: "Video games and the adolescent brain",
  dates: "April 2026 – May 2026",
  affiliation: "School case study",
  links: [
    { intro: "You can read the", label: "full paper on Google Docs", href: "https://docs.google.com/document/d/1BXGR2RNvC0uGM7g1rUypSyxW4hQFd8h8T6D30CvQQkQ/view" },
  ],
  intro: [
    "This case study looks at how video games affect a developing brain. It follows a made-up 14-year-old who starts playing Fortnite to deal with stress from school.",
    "I looked at brain development, motivation, emotion regulation and video game addiction, and listed my sources at the end of the paper.",
  ],
  banner: [],
  sections: [
    {
      title: "The brain at that age",
      body: [
        "The prefrontal cortex, which handles decisions and self-control, is still developing. The amygdala, which handles emotion, develops faster. That gap helps explain mood swings and choices a teenager may regret later.",
      ],
    },
    {
      title: "What video games change",
      body: [
        "The research points both ways. In moderation, games can help with focus, quick decisions and spatial skills. Heavy play overstimulates the brain's reward system, which can weaken self-control and add to stress.",
      ],
    },
    {
      title: "A plan for stress",
      body: [
        "The study ends with a plan for handling test stress: a study schedule with gaming as the reward, deep breathing before a test, and writing in a journal.",
      ],
    },
  ],
  tools: [],
};

export default page;
