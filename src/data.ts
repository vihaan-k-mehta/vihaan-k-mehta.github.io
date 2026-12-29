// Site content, taken from the "stats" tab of my master sheet plus the previous version of this site.
export type Link = [label: string, href: string];
export type Kind = "robot" | "software" | "research" | "business";
export type Project = { id: string; when: string; name: string; kind: Kind; fact: [big: string, small: string]; tags: string[]; what: string; links?: Link[] };

const GH = "https://github.com/vihaan-k-mehta/";

export const PROJECTS: Project[] = [
  { id: "duck", when: "Now", name: "Open Duck Mini walking robot", kind: "robot", fact: ["14", "joints, driven 50 times a second"], tags: ["Robotics", "Reinforcement learning"],
    what: "A 3D-printed two-legged robot. I'm training and testing its walking in simulation and bench-testing a replacement motion sensor.",
    links: [["See how it moves", "#duck"]] },
  { id: "spoon", when: "Science Fair 2027", name: "SteadySpoon: Band-Pass PID Stabilization of a Handheld Utensil", kind: "robot", fact: ["2027", "science fair pick"], tags: ["In progress", "Biological Science and Engineering", "Biomedical Engineering"],
    what: "My Science Fair 2027 project: a spoon for people with essential tremor, to be tested on a motorized rig instead of on people." },
  { id: "busscript", when: "Oct 2026", name: "Busscript", kind: "software", fact: ["6", "recording formats it imports"], tags: ["Done", "Python", "React"],
    what: "A CAN bus analyzer in the style of Vector CANalyzer, with its own scripting language, REST and MCP servers, OBD-II, UDS and J1939 support, and imports for MF4, ASC, BLF, candump, TRC and CSV. Packaged as a single Windows app.",
    links: [["Download page", "https://vihaan-k-mehta.github.io/busscript.github.io/"]] },
  { id: "lock", when: "Sep 2026", name: "Phone-unlocked snack cabinet", kind: "robot", fact: ["12 V", "latch, opened by a phone"], tags: ["On hold", "Raspberry Pi 3B", "NFC"],
    what: "A custom Android app sends a rotating six-digit code to an RC522 card reader. Phone unlock is proven on real hardware, and I wrote the controller for the reader, a 3.5-inch display and a 12 V latch." },
  { id: "asl", when: "Science fair", name: "Real-time ASL translator", kind: "software", fact: ["2,700+", "words"], tags: ["3rd place, Synopsys", "IEEE Electrotechnology Award"],
    what: "Computer vision that turns American Sign Language into speech across more than 2,700 words, with reverse translation as animated signing.",
    links: [["Code", GH + "asl-translator"]] },
  { id: "drone", when: "Science fair", name: "DisasterConnect emergency messaging", kind: "software", fact: ["9/10", "trials reached all three phones"], tags: ["3rd place, Synopsys", "Bluetooth"],
    what: "Two phone apps built in MIT App Inventor. Someone who is stuck sends their needs and location to a rescuer's phone over Bluetooth, with no internet." },
  { id: "eduai", when: "7th grade", name: "EduAI", kind: "software", fact: ["7th", "grade, when I built it"], tags: ["Done", "AI"],
    what: "A web app for teachers that suggests grades against a rubric and writes lesson plans. Built by a team of four at a school AI hackathon.", links: [["Code", GH + "eduai-app"]] },
  { id: "brain", when: "Research", name: "Video games and the adolescent brain", kind: "research", fact: ["Brain", "and video games"], tags: ["Done", "Psychology"],
    what: "A case study on brain development, motivation, emotion regulation and video game addiction, built from peer-reviewed sources." },
  { id: "rocket", when: "Team", name: "ARC rocketry", kind: "research", fact: ["ARC", "rocketry team"], tags: ["Aerospace"],
    what: "Lead on design and recovery. I also helped build the rocket and prepare launches." },
  { id: "print", when: "Business", name: "3D printing business", kind: "business", fact: ["$200+", "in printed gadgets"], tags: ["Over $200 in revenue"],
    what: "Designed, made and sold printed gadgets and toys, handling orders, production and inventory." },
  { id: "tags", when: "Business", name: "Custom dog tags", kind: "business", fact: ["$100+", "in revenue"], tags: ["Over $100 in revenue"],
    what: "A CNC-engraved tag business co-founded with my older sister. The profit bought the red and blue helmets our taekwondo team needed to stay eligible at Nationals." },
  { id: "volt", when: "Early project", name: "VoltForge", kind: "software", fact: ["3D", "e-bike builder"], tags: ["E-bikes"],
    what: "A browser app for putting an emoto together in 3D: pick parts, see the price and get a warning when two do not match.", links: [["Code", GH + "voltforge"]] },
  { id: "leap", when: "Web app", name: "Leapline", kind: "software", fact: ["Jump", "trainer and tester"], tags: ["Fitness"],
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
  "MathCounts Chapter Competition, school representative",
  "Math Olympiad throughout middle school",
  "Noetic Learning Math Contest: Honor Roll (7th grade)",
  "Noetic Learning Math Contest: Honorable Mention, fall and spring (6th grade)",
  "Consistent ASMA top scorer in school math club",
  "Consistent perfect scores on MathCounts Showcase",
];

export const CUBE: [event: string, single: string, average: string][] = [
  ["3x3", "10.13", "13.59"],
  ["2x2", "4.04", "5.70"],
  ["3x3 one-handed", "29.61", "35.55"],
  ["Clock", "16.56", "20.05"],
  ["Pyraminx", "9.56", "11.10"],
  ["Skewb", "18.50", "25.36"],
];
