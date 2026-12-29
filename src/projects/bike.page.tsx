import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "bike",
  title: "Plan: suspension lockout and trail vibration",
  dates: "Plan written August 2026",
  affiliation: "8th grade research paper, in planning",
  intro: [
    "This page is a plan. I have not run the study, so there are no measurements and no results here.",
    "The question: if I lock out a mountain bike's front fork, does the vibration that reaches the rider change on the same rough stretch of trail? And does the answer change with speed? The idea came out of my interest in mountain biking and e-bikes.",
  ],
  note: "Status: not yet run.",
  banner: [],
  sections: [
    {
      title: "How I would test it",
      body: [
        "One bike, one rider and one short rough section that can be ridden the same way each time. I would ride it several times with the fork locked and several times with it open, switching back and forth so that tiredness and changes in the trail affect both.",
        "A phone fixed rigidly to the handlebar or stem would record acceleration with an app such as Phyphox.",
        "I would keep tire pressure the same and speed about the same, or log speed with GPS and account for it. Sessions would need similar weather and trail moisture.",
      ],
    },
    {
      title: "What I would compare",
      body: [
        "Peak acceleration, RMS acceleration (a measure of the typical size of the shaking) and the main frequency of the vibration. I would compare the locked and open averages with a paired t-test, and plot one typical run of each.",
      ],
    },
    {
      title: "What it still needs",
      body: [
        "A bike with a lockout on the front fork, a rigid phone mount, a fixed test section, a spreadsheet or Python for the statistics, and an adult mentor.",
      ],
    },
  ],
  tools: ["Phyphox (planned)", "Python or Google Sheets (planned)"],
};

export default page;
