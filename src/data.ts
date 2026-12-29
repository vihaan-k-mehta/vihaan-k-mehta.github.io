// Site content, taken from the "stats" tab of my master sheet plus the previous version of this site.
export type Link = [label: string, href: string];
export type Kind = "robot" | "software" | "research" | "business";
export type Project = { id: string; when: string; name: string; kind: Kind; fact: [big: string, small: string]; tags: string[]; what: string; links?: Link[] };

const GH = "https://github.com/vihaan-k-mehta/";

export const PROJECTS: Project[] = [
  { id: "duck", when: "Now", name: "Open Duck Mini walking robot", kind: "robot", fact: ["14", "joints, driven 50 times a second"], tags: ["Robotics", "Reinforcement learning"],
    what: "A 3D-printed two-legged robot. I'm training and testing its walking in simulation, with help from an AI coding assistant, and bench-testing a replacement motion sensor.",
    links: [["See how it moves", "#duck"]] },
  { id: "spoon", when: "Science Fair 2027", name: "Tremor-cancelling spoon", kind: "robot", fact: ["2027", "science fair pick"], tags: ["Planning", "Assistive technology"],
    what: "My top choice for next year: a spoon for people with essential tremor, to be tested on a motorized rig instead of on people." },
  { id: "arm", when: "Now", name: "Voice-controlled robot arm", kind: "robot", fact: ["Pi + PC", "node and brain"], tags: ["Robotics", "In progress"],
    what: "A 3D-printed arm that listens and watches, built around a Raspberry Pi and a desktop computer. Picking things up is the next goal." },
  { id: "busscript", when: "Oct 2026", name: "Busscript", kind: "software", fact: ["6", "recording formats it imports"], tags: ["Done", "Python", "React"],
    what: "A CAN bus analyzer in the style of Vector CANalyzer, with its own scripting language, REST and MCP servers, OBD-II, UDS and J1939 support, and imports for MF4, ASC, BLF, candump, TRC and CSV. Packaged as a single Windows app.",
    links: [["Download page", "https://vihaan-k-mehta.github.io/busscript.github.io/"]] },
  { id: "lock", when: "Sep 2026", name: "Phone-unlocked snack cabinet", kind: "robot", fact: ["12 V", "latch, opened by a phone"], tags: ["In progress", "Raspberry Pi 3B", "NFC"],
    what: "A custom Android app sends a rotating six-digit code to an RC522 card reader. Phone unlock is proven on real hardware, and I wrote the controller for the reader, a 3.5-inch display and a 12 V latch." },
  { id: "asl", when: "Science fair", name: "Real-time ASL translator", kind: "software", fact: ["2,200", "words, approximately"], tags: ["3rd place, Synopsys", "IEEE Electrotechnology Award"],
    what: "Computer vision that turns American Sign Language into speech across about 2,200 words, with reverse translation as animated signing.",
    links: [["Code", GH + "asl-translator"]] },
  { id: "drone", when: "Science fair", name: "Emergency drone communication", kind: "software", fact: ["<2 s", "to send a call for help"], tags: ["3rd place, Synopsys", "Bluetooth Low Energy"],
    what: "Built in MIT App Inventor. Victims send their needs and location to first responders through a drone, with data delivered in under two seconds." },
  { id: "eduai", when: "7th grade", name: "EduAI", kind: "software", fact: ["7th", "grade, when I built it"], tags: ["Done", "AI"],
    what: "An AI-powered app designed to help students learn more effectively.", links: [["Code", GH + "eduai-app"]] },
  { id: "bike", when: "Research", name: "Suspension lockout and trail vibration", kind: "research", fact: ["On/off", "fork lockout, compared"], tags: ["Research study", "Mountain biking"],
    what: "A study of how front-suspension lockout changes the vibration a rider feels on rough trail, logged with a handlebar-mounted accelerometer. The goals are Synopsys and then a peer-reviewed youth journal." },
  { id: "brain", when: "Research", name: "Video games and the adolescent brain", kind: "research", fact: ["Brain", "and video games"], tags: ["Done", "Psychology"],
    what: "A case study on brain development, motivation, emotion regulation and video game addiction, built from peer-reviewed sources." },
  { id: "rocket", when: "Team", name: "ARC rocketry", kind: "research", fact: ["ARC", "rocketry team"], tags: ["Aerospace"],
    what: "Helped design and build the rocket, prepare launches and recover it." },
  { id: "print", when: "Business", name: "3D printing business", kind: "business", fact: ["$200+", "in printed gadgets"], tags: ["Over $200 in revenue"],
    what: "Designed, made and sold printed gadgets and toys, handling orders, production and inventory." },
  { id: "tags", when: "Business", name: "Custom dog tags", kind: "business", fact: ["$100+", "spent on team helmets"], tags: ["Over $100 in revenue"],
    what: "A CNC-engraved tag business co-founded with my older sister. The profit bought the red and blue helmets our taekwondo team needed to stay eligible at Nationals." },
  { id: "volt", when: "Early project", name: "VoltForge", kind: "software", fact: ["3D", "e-bike builder"], tags: ["E-bikes"],
    what: "A 3D e-bike design and simulation platform: build a bike visually, check part compatibility and predict speed for a rider.", links: [["Code", GH + "voltforge"]] },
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
