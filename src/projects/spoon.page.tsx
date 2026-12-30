import type { ProjectPageData } from "./types";

const spoon: ProjectPageData = {
  id: "spoon",
  title: "SteadySpoon: a tremor-cancelling spoon",
  dates: "September 2026 – present",
  affiliation: "Independent project, planned for a 2027 science fair",
  intro: [
    "I am building a spoon for people with essential tremor, a condition that makes the hands shake. A motion sensor in the handle feels the shaking, and two small servos tilt the spoon the other way. The goal is to take out the fast shaking and leave alone the slower movement of lifting food to your mouth.",
    "I began researching the idea in September 2026 and was wiring a first version in October. By late December a 3D-printed version was running. I have not measured how much it helps, so there are no results on this page.",
    "A teacher agreed to sponsor the project. My dad soldered the pins onto a new Arduino after I fried the first one. An AI coding assistant did a large part of the work, including the research, the CAD scripts, the firmware and the simulation. I printed and assembled the parts and told it what did not work.",
  ],
  banner: [
    { src: "parts.png", alt: "CAD render of the newest printed parts: the bracket for the second servo, two small clamp plates and a one-piece spoon with a round bowl." },
    { src: "cad-closed.png", alt: "CAD render of the version 2 design with the handle closed, the two-servo gimbal at the front and an earlier flat spoon." },
    { src: "wiring.png", alt: "Solder diagram for the Arduino Nano, motion sensor, two servos, voltage regulator, capacitor and power jack." },
  ],
  sections: [
    {
      title: "Why a spoon",
      body: [
        "Shaking hands make eating hard. In a 2021 online survey answered by 2,864 people on an essential tremor foundation's list, 67% said tremor affected eating and 68% said it affected drinking. A 2021 review estimated that about 1.3% of people have essential tremor, and 5.8% of people 65 and older.",
      ],
      links: [
        { label: "Gupta and others, 2021: survey of people with essential tremor", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8710410/" },
        { label: "Louis and McCreary, 2021: how common essential tremor is", href: "https://tremorjournal.org/articles/10.5334/tohm.632" },
      ],
    },
    {
      title: "What already exists",
      body: [
        "Liftware is a powered spoon that moves against the shaking. A 2014 pilot study had 15 people use it. The device's own sensors, read for 11 of them, showed 71% to 76% less tremor with it switched on.",
        "GyroGlove works on the hand instead, as a stabilizing glove. Engadget listed its price as $5,899 in January 2024. I want to build a spoon from hobby parts where the filtering code can be read and changed, so that different filters can be compared.",
      ],
      links: [
        { label: "Pathak and others, 2014: pilot study of the powered spoon", href: "https://pubmed.ncbi.nlm.nih.gov/24375570/" },
        { label: "Engadget, 2024: GyroGlove", href: "https://www.engadget.com/gyroglove-is-a-hand-stabilizing-glove-for-people-with-tremors-223816688.html" },
      ],
    },
    {
      title: "Two servos and a filter",
      body: [
        "The spoon sits on a two-axis gimbal. One MG90S hobby servo rolls it and another pitches it. An MPU-6050 motion sensor sits in the handle, and an Arduino Nano runs the control loop 200 times a second.",
        "The code first removes slow movement. Then it fits a wave between 3 and 10 times a second to what is left, and sends the servos to where that wave is about to be. It has to aim ahead because a hobby servo takes a moment to move.",
        "Level mode holds the bowl flat against tilt. Tremor-only mode is meant to let you tip the spoon and cancel just the shaking.",
      ],
      media: { src: "filter.svg", alt: "Diagram of the filter: read the handle tilt, remove slow movement, fit a wave, aim ahead of the wave, then tilt two servos the other way." },
      details: [
        "Two high-pass stages at 2 Hz strip out slow movement.",
        "For roll and for pitch the code fits a sine wave and tracks its frequency between 3 and 10 Hz. Knowing the frequency, it undoes the timing shift that the high-pass added.",
        "It reads the wave 42 ms into the future. That number is a starting guess for a typical MG90S, not a measurement.",
        "When the detected tremor is very small, around 0.3 degrees or less, the correction fades out so the servos do not buzz.",
        "The same controller file can be compiled on a PC and tested against a model of a servo. The model's delay and speed are assumptions, so anything it shows is simulation.",
        "My October code subtracted a slow average and pushed back against the rest. In the simulation it helped less as the tremor got faster, and at 8 Hz it made it worse.",
      ],
    },
    {
      title: "Version 1 and version 2",
      body: [
        "Version 1 has the white gimbal with gears. Version 2 is the black one.",
        "The gimbal in version 1 is not my design. It is a downloaded one called Gear Driven 2-DOF Pan-Tilt Servo Gimbal, shared under CC BY-SA 4.0.",
      ],
      links: [{ label: "The CC BY-SA 4.0 licence", href: "https://creativecommons.org/licenses/by-sa/4.0/" }],
      media: { src: "v1-gimbal.jpg", alt: "Close photo of version 1: a white gimbal with printed gears and an MG90S servo on a black handle." },
    },
    {
      title: "The handle and the wiring",
      body: [
        "The handle holds the Arduino, the motion sensor, a 5 V regulator, a capacitor and a barrel jack for power. The roll servo sits at its front end.",
        "My earlier handle had problems. I had no way to get the power jack into it, and the pins on the boards kept them from sitting flush. I had also joined the wires with tape. Version 2 is drawn for wires soldered straight into the boards, and it has its own solder diagram.",
        "The render shows version 2 as first drawn. The spoon and its holder have since become one printed part.",
      ],
      media: { src: "cad-open.png", alt: "CAD render of the version 2 handle with the lid lifted, showing the boards, power jack and roll servo inside, and the gimbal with an earlier flat spoon." },
    },
    {
      title: "What broke and what changed",
      body: [
        "On the first day with hardware I fried an Arduino Nano. That evening a servo spun as soon as it was connected and ignored the motion sensor. By the next day both servos worked.",
        "In December the servo horns would not mount on the new printed parts. I held them on with double-sided tape, and they moved. The fix was a long pocket that the horn arm drops into, with a small plate screwed down beside it. The first slot was too small and had to be widened.",
        "The code also had roll and pitch swapped, and pitch ran the wrong way. Both were fixed in the firmware. When I powered it from the barrel jack, the pitch servo drove far down and kept going, although it behaved on USB.",
        "The newest spoon is one piece with its servo mount, and its bowl went from 10 mm deep to about 19 mm, to keep things in it during a quick jerk that the gimbal cannot cancel.",
      ],
      media: { src: "one-piece-spoon.png", alt: "CAD render of the new one-piece spoon, with a long slot for the servo horn arm, two clamp screw holes and a deep round bowl." },
      details: [
        "The horn pocket is 24 mm long so that horns of different lengths fit.",
        "The clamp screw holes were enlarged, from 2.7 to 2.8 mm in the part and from 3.4 to 3.8 mm through the plate.",
        "My first handle was designed to fit the mounting holes of a gimbal model I had downloaded, published under a CC BY-SA 4.0 licence.",
      ],
    },
    {
      title: "How it will be tested",
      body: [
        "The tests in my plan do not use people. A motor with an off-center cam will shake a 3D-printed hand that holds the spoon, and a second motion sensor on the bowl will record how much shaking gets through.",
        "I plan to shake it at 4, 6, 8 and 10 times a second, with two sizes of shake, and compare the spoon with and without correction.",
      ],
      media: { src: "rig.svg", alt: "Sketch of the planned test: a motor with an off-center cam shakes a 3D-printed hand that holds the spoon, with a second motion sensor on the bowl." },
    },
    {
      title: "What I have not measured",
      body: [
        "I have no numbers yet for how much shaking reaches the bowl with the gimbal on. The 42 ms servo delay is a guess, and I have not recorded a weight. It still runs from a cable, not a battery.",
        "It can only cancel tilt. If your whole hand moves up and down or side to side, the spoon moves with it.",
        "This is a prototype and not a medical device. It is not waterproof, and the printed plastic is not a food-safe surface.",
      ],
    },
  ],
  gallery: [
    { src: "v1-top.jpg", alt: "Photo of version 1 from above: an empty black handle with a servo and white geared gimbal on the end." },
    { src: "v2-angle.jpg", alt: "Photo of version 2: the black handle with its wiring, two servos and the black spoon." },
    { src: "v2-gimbal.jpg", alt: "Close photo of the two servos in version 2, one for roll and one for pitch." },
    { src: "v2-top.jpg", alt: "Photo of version 2 from above, showing the Arduino Nano and motion sensor in the open handle." },
  ],
  tools: ["Arduino Nano", "MPU-6050", "MG90S servos", "C++", "CadQuery", "3D printing", "AI coding assistant"],
};

export default spoon;
