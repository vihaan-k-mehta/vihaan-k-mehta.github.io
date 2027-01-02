// Site content, taken from the "stats" tab of my master sheet plus the previous version of this site.
export type Link = [label: string, href: string];
export type Kind = "robot" | "software" | "research" | "business";
export type Project = { id: string; when: string; name: string; kind: Kind; fact: [big: string, small: string]; tags: string[]; what: string; links?: Link[] };

const GH = "https://github.com/vihaankmehta/";

export const PROJECTS: Project[] = [
  { id: "duck", when: "Now", name: "Open Duck Mini walking robot", kind: "robot", fact: ["14", "joints, driven 50 times a second"], tags: ["Robotics", "Machine learning"],
    what: "A 3D-printed two-legged robot. I'm training and testing its walking in simulation and bench-testing a replacement motion sensor." },
  { id: "spoon", when: "Science Fair 2027", name: "SteadySpoon: Band-Pass PID Stabilization of a Handheld Utensil", kind: "robot", fact: ["2027", "science fair pick"], tags: ["Biomedical engineering", "Robotics"],
    what: "My Science Fair 2027 project: a spoon for people with essential tremor, to be tested on a motorized rig instead of on people." },
  { id: "busscript", when: "Oct 2026", name: "Busscript", kind: "software", fact: ["6", "recording formats it imports"], tags: ["Automotive software"],
    what: "A CAN bus analyzer in the style of Vector CANalyzer, with its own scripting language, REST and MCP servers, OBD-II, UDS and J1939 support, and imports for MF4, ASC, BLF, candump, TRC and CSV. Packaged as a single Windows app.",
    links: [["Download page", "https://vihaankmehta.github.io/busscript.github.io/"]] },
  { id: "lock", when: "Sep 2026", name: "Phone-unlocked snack cabinet", kind: "robot", fact: ["12 V", "latch, opened by a phone"], tags: ["Embedded systems", "Security"],
    what: "A custom Android app sends a rotating six-digit code to an RC522 card reader. Phone unlock is proven on real hardware, and I wrote the controller for the reader, a 3.5-inch display and a 12 V latch." },
  { id: "asl", when: "Science fair", name: "Real-time ASL translator", kind: "software", fact: ["2,700+", "words"], tags: ["Computer vision", "Accessibility"],
    what: "Computer vision that turns American Sign Language into speech across more than 2,700 words, with reverse translation as animated signing. 3rd place at Synopsys and an IEEE Electrotechnology Award.",
    links: [["Code", GH + "asl-translator"]] },
  { id: "drone", when: "Science fair", name: "DisasterConnect emergency messaging", kind: "software", fact: ["9/10", "trials reached all three phones"], tags: ["Communications", "Emergency response"],
    what: "Two phone apps built in MIT App Inventor. Someone who is stuck sends their needs and location to a rescuer's phone over Bluetooth, with no internet. 3rd place at Synopsys." },
  { id: "eduai", when: "2025", name: "EduAI", kind: "software", fact: ["7th", "grade, when I built it"], tags: ["AI", "Education"],
    what: "A web app for teachers that suggests grades against a rubric and writes lesson plans. Built by a team of four at a school AI hackathon.", links: [["Code", GH + "eduai-app"]] },
  { id: "brain", when: "2026", name: "Video games and the adolescent brain", kind: "research", fact: ["Brain", "and video games"], tags: ["Psychology", "Neuroscience"],
    what: "A case study on brain development, motivation, emotion regulation and video game addiction, built from peer-reviewed sources." },
  { id: "volt", when: "Early project", name: "VoltForge", kind: "software", fact: ["3D", "e-bike builder"], tags: ["Web development", "E-bikes"],
    what: "A browser app for putting an emoto together in 3D: pick parts, see the price and get a warning when two do not match.", links: [["Code", GH + "voltforge"]] },
  { id: "leap", when: "Web app", name: "Leapline", kind: "software", fact: ["Jump", "trainer and tester"], tags: ["Computer vision", "Sports"],
    what: "A free vertical jump trainer and tester.", links: [["Code", GH + "leapline"]] },
];

export const TKD: [year: string, results: string[]][] = [
  ["2026", ["California State: bronze", "AAU qualifiers: bronze", "AAU Nationals: qualified"]],
  ["2025", ["California State: bronze", "Regional qualifiers: sparring bronze", "AAU Nationals: qualified", "Nationals: 5th in poomsae, 5th in sparring", "10+ local gold medals"]],
  ["2024", ["California State champion: gold", "Regional qualifiers: sparring silver", "AAU Nationals: qualified", "Nationals: 5th in poomsae", "15+ local gold medals"]],
  ["2023", ["California State: bronze", "Regional qualifiers: sparring bronze", "AAU Nationals: qualified", "Nationals: 5th in poomsae", "10+ local gold medals"]],
  ["2022", ["California State: bronze", "National qualifiers: bronze", "AAU Nationals: qualified", "10+ local gold medals"]],
];

export const MATH = [
  "MathCounts Chapter Competition, school representative (2026)",
  "Noetic Learning Math Contest: Honor Roll (2025–26)",
  "Noetic Learning Math Contest: Honorable Mention, fall and spring (2024–25)",
  "ASMA top scorer in school math club (2026)",
  "Perfect scores on MathCounts Showcase (2026)",
];

export const CUBE: [event: string, single: string, average: string][] = [
  ["3x3", "10.13", "13.59"],
  ["2x2", "4.04", "5.70"],
  ["3x3 one-handed", "29.61", "35.55"],
  ["Clock", "16.56", "20.05"],
  ["Pyraminx", "9.56", "11.10"],
  ["Skewb", "18.50", "25.36"],
];
