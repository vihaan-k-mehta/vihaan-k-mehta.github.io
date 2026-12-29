import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "duck",
  title: "Teaching a duck to walk",
  dates: "October 2026 – present",
  affiliation: "Home project, with my dad",
  links: [
    { intro: "The robot starts from", label: "Open Duck Mini v2 by apirrone", href: "https://github.com/apirrone/Open_Duck_Mini" },
    { intro: "The training code builds on", label: "microduck_rl by Pollen Robotics", href: "https://github.com/pollen-robotics/microduck_rl" },
  ],
  intro: [
    "This is a small two-legged robot with a 3D-printed body. Fourteen servos move it and a Raspberry Pi Zero 2 W runs it. I'm teaching it to walk. Its steps are not programmed by hand. A policy, which is a small neural network, learns them by trial and error in simulation and then runs on the robot.",
    "The design is Open Duck Mini v2 by apirrone, which we changed. The training software comes from Pollen Robotics' microduck project.",
    "By late December 2026 the real robot could get up off the floor on its own and walk for ten seconds without falling. It still runs on a power cable, with a weight sitting where the battery will go.",
  ],
  note: "The first banner picture and the clip under On the real robot show the real robot. The other clips and pictures come from simulation, CAD or bench logs.",
  feature: { src: "stride.mp4", video: true, poster: "stride.jpg", alt: "Simulation of the robot skating by pushing off with one leg, then stopping", caption: "In simulation: pushing off with one leg, switching to both skates, then stopping." },
  banner: [
    { src: "photo.jpg", alt: "Photo of the real robot with a white 3D-printed head, a lattice body and black feet" },
    { src: "walk.jpg", alt: "Simulation of the robot walking on a checkered floor" },
    { src: "shorter.jpg", alt: "Simulator render of the original duck and the shorter version side by side" },
    { src: "jig.jpg", alt: "CAD render of the shorter duck standing in a blue and orange jig" },
    { src: "skate.jpg", alt: "Simulation of the robot on skates" },
  ],
  sections: [
    {
      title: "Small servos were not enough",
      body: [
        "We already had more than 30 SG90 hobby servos, so the first idea was a version of microduck, Pollen's small duck robot, built around them. We tried it in simulation before printing anything.",
        "It barely stepped. Making the robot smaller and lighter did not save it. In the simulation, real steps began only when each servo had about twice the torque of an SG90.",
        "So we moved to Feetech STS3215 servos and to a body designed for them.",
      ],
      table: {
        head: ["Servos in the simulated robot", "Score after 300 training rounds"],
        rows: [
          ["XL330, the original design", "about 83"],
          ["SG90 only", "about 36"],
          ["STS3215 on six leg joints, SG90 on the rest", "62"],
        ],
      },
    },
    {
      title: "A shorter duck",
      body: [
        "Open Duck Mini comes with its CAD files, so we could change it. We took 15 mm out of each thigh and shin and 10 mm out of the neck, and turned the solid leg and body covers into open lattice. The knee servos have to hold up everything above them, and a tall robot falls from higher.",
        "The picture shows the original on the left and ours on the right, in a viewer that does not draw the neck.",
        "We weighed the printed parts. They put the robot at 1.93 kg, about a quarter more than the model had assumed, so we put the measured weights into the simulation and trained two of the policies further.",
        "In late December the thighs grew back by 10 mm, because a brace stopped the hips from swinging far enough.",
      ],
      media: { src: "shorter.jpg", alt: "Simulator render: the original Open Duck Mini on the left, the shorter lattice version on the right" },
    },
    {
      title: "Measuring a servo",
      body: [
        "A policy is only as good as the simulator's idea of the motors. We built a bench where one servo swings a weighted arm while a computer logs what it was told to do and what it did. A servo model called BAM, by Rhoban, is then fitted to those logs.",
        "The graph is one of the early runs, with about 850 g swinging 24 cm from the shaft. The servo trails the command and falls further behind as the swings speed up.",
        "Part of that lag was a setting. Our first measurements, this one included, were made with an acceleration limit switched on inside the servo. With it off the servos answered sooner and all eleven we tested behaved alike, so we fitted the model again.",
        "A heavier test stripped one servo's gears. Training now penalizes the robot for holding a high torque for long.",
      ],
      media: { src: "bench.svg", alt: "Graph from the bench: the measured angle of one servo lags behind and stays smaller than the commanded angle" },
      links: [{ label: "BAM, the servo model", href: "https://github.com/Rhoban/bam" }],
      details: [
        "The new fit was checked on three servos it had not been fitted to. Its average error was under 1 degree, against about 3.7 degrees for the first model.",
        "In later training the command delay is picked at random between 5 and 40 ms, and the supply voltage between 9.5 and 12.6 V, so a policy cannot count on one exact robot.",
      ],
    },
    {
      title: "Learning to walk",
      body: [
        "Training uses PPO, a standard reinforcement learning method, with 2,048 simulated robots practicing at once. They earn points for doing what they are asked and staying upright, and lose points for things like jerky commands or hard landings. The finished policy sends 14 joint targets 50 times a second.",
        "The first setup copied a pre-computed walking pattern, and the robot shuffled. We switched to mjlab, the simulator microduck trains in. It walked forward there but hardly went sideways or backward.",
        "The reward compared the asked speed with the speed at that instant, and the sway inside each step was bigger than the slow sideways speed we asked for. Averaging the speed over half a second fixed it.",
        "The clip is from simulation.",
      ],
      media: { src: "walk.mp4", video: true, poster: "walk.jpg", alt: "Simulation of the robot walking forward" },
      details: [
        "The policy reads 61 numbers: how fast it is turning, which way gravity points, the angle and speed of all 14 joints, its previous 14 targets, and what it is being asked to do.",
        "Training also changes floor friction, balance points, servo friction, joint reading errors, delay and battery voltage from one simulated robot to the next.",
        "Before the averaging fix it moved sideways at close to none of the asked speed. 1,250 training rounds after it, it reached 0.98 of the asked speed.",
      ],
    },
    {
      title: "Staying up when shoved",
      body: [
        "Training shoves the robot every few seconds, so a policy has to learn to catch itself.",
        "An early result seemed to show that one of our policies stayed up much better than another. It came from 64 simulated robots. With 256, the difference nearly disappeared.",
        "The clip is from simulation.",
      ],
      media: { src: "push.mp4", video: true, poster: "push.jpg", alt: "Simulation of the robot being shoved and keeping its balance" },
    },
    {
      title: "Getting up after a fall",
      body: [
        "Walking came in a day. Getting up from lying flat took far longer. The robot learned to roll onto its front and then froze, or sat on the floor with its legs stuck out.",
        "We watched how microduck does it. It plants its head on the floor and pushes off it like a third leg. Our simulated neck stopped well short of what the design allows, so our duck's head never reached the floor. We widened the limit, let some practice runs start partway through the move, and it stood up.",
        "The clip is from simulation, at a quarter of real speed.",
      ],
      media: { src: "getup.mp4", video: true, poster: "getup.jpg", alt: "Simulation at quarter speed: the robot gets up from lying face down and from lying face up" },
      details: [
        "Servos twice as strong as the real ones did not get it up from flat, so strength was not the missing piece.",
        "Once the neck was widened, we trained with servos two and a half times stronger than real so the move would be easier to find. Then we went back to real strength and kept training.",
      ],
    },
    {
      title: "On the real robot",
      body: [
        "The original design uses a BNO055 motion sensor. Ours uses an MPU6050, which needed its own driver and calibration.",
        "A get-up try on 25 December snapped a bracket in the neck, which had printed hollow. We redrew it with a strap twice as wide and fitted the new one that night.",
        "On 26 December it got up six times out of six, from its front, back and sides. On 28 December it walked for 10 seconds without falling in five tries out of five, asked to move at 8 cm per second. It still tends to turn to the right.",
        "The clip is the real robot on 24 December, before those tests.",
      ],
      media: { src: "real.mp4", video: true, poster: "real.jpg", alt: "The real robot standing on a wooden floor and moving its head" },
      details: [
        "The end stops of the joints are measured by hand, and the program on the robot keeps every target inside them.",
        "While it gets up, the neck servos are limited to 30% of their torque.",
        "A web page on a phone can tell it to wake up or to lie down.",
      ],
    },
    {
      title: "Skating",
      body: [
        "We made shoes with wheels that slide onto the feet in place of the walking soles, and trained a policy for them.",
        "The first two runs on the floor barely moved. With a light push to start and a higher speed setting it got going, and it has since skated for 10 seconds without falling. It has also skated backwards and turned around.",
        "The clip is from simulation.",
      ],
      media: { src: "skate.mp4", video: true, poster: "skate.jpg", alt: "Simulation of the robot skating" },
      details: [
        "The motion sensor cannot tell how fast the robot is rolling. Adding up its readings drifted by several meters per second, so measuring speed will need a sensor on a wheel.",
        "A lift stop is there to cut the motors if someone picks the robot up while it skates. So far it has been checked in simulation and against recorded runs, not with a real lift.",
      ],
    },
    {
      title: "A new head and battery layout",
      body: [
        "I've been working on a new head and a battery layout, with help from my dad.",
        "For the battery we compared two spots in simulation, inside the back cover and inside a front cover on the chest. Shove tests slightly favored the front, but they were too small to be sure. The back was far better at getting up from lying face up and at walking backward, so we chose the back.",
      ],
      table: {
        head: ["Simulation test", "Back", "Front"],
        rows: [
          ["Got up from lying face up", "98%", "49%"],
          ["Walking backward, share of the asked speed", "106%", "76%"],
          ["Stayed up after a shove while walking, two directions", "69% and 75%", "75% and 88%"],
        ],
      },
    },
    {
      title: "What is not done",
      body: [
        "As of 28 December we have not found a gentle way for it to sit down or to lie back onto its back. The tries so far end in a drop.",
        "The robot has longer thighs now. With them it has got up from its front, but on the one try from its back it stood up and then tipped over. One hip bracket has also broken, and the stronger one we drew is not printed yet.",
        "In simulation, a hard backward shove while it stands still often knocks it over.",
        "The battery itself, cable routing and more safety stops are still on the list.",
      ],
    },
  ],
  tools: ["Python", "PPO", "mjlab", "MuJoCo", "BAM", "build123d", "Raspberry Pi Zero 2 W", "Feetech STS3215 servos", "MPU6050", "3D printing", "AI coding assistants"],
};

export default page;
