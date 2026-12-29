import { CUBE } from "../data";
import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "cubing",
  title: "Speedcubing",
  dates: "Practice data from May 2025 to November 2026",
  affiliation: "Five official World Cube Association competitions",
  intro: [
    "Speedcubing means solving twisty puzzles like the Rubik's Cube as fast as you can. I have competed in five official World Cube Association competitions.",
    "My records below cover six events. I can solve several other puzzles too, including 3x3 blindfolded.",
  ],
  banner: [],
  sections: [
    {
      title: "My records",
      body: ["These are my personal records, in seconds."],
      table: { head: ["Event", "Single", "Average"], rows: CUBE.map((r) => [...r]) },
    },
    {
      title: "Practice",
      body: [
        "I time practice solves with CubeDesk. My export has 519 timed attempts from May 2025 to November 2026. Most are 3x3, followed by Pyraminx and 2x2.",
        "I finished 335 of my 339 attempts at 3x3. The median was 17.57 seconds and the fastest was 10.44. The other four were DNFs, short for did not finish.",
      ],
      media: {
        src: "practice-3x3.svg",
        alt: "Histogram of 335 finished 3x3 practice solves. Most took between 14 and 20 seconds, with 95 between 16 and 18 seconds and 8 taking 30 seconds or more.",
      },
      details: [
        "The chart groups solve times into bins two seconds wide. Every solve of 30 seconds or more is in the last bar.",
        "Times include the two second penalties, and DNFs are left out.",
      ],
    },
    {
      title: "Other puzzles",
      body: [
        "I can also solve 4x4, 5x5, Square-1, Megaminx, Mirror Cube, 3x3 blindfolded and a lot of shape-shifting puzzles.",
      ],
    },
  ],
  tools: ["CubeDesk"],
};

export default page;
