import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "duck",
  title: "Teaching a duck to walk",
  dates: "October 2026 – present",
  links: [
    { intro: "The robot starts from", label: "Open Duck Mini v2 by apirrone", href: "https://github.com/apirrone/Open_Duck_Mini" },
    { intro: "The training code builds on", label: "microduck_rl by Pollen Robotics", href: "https://github.com/pollen-robotics/microduck_rl" },
  ],
  intro: [
    "This is a 3D-printed bipedal robot with fourteen servos and a Raspberry Pi Zero 2 W. It is currently being trained to walk. Rather than manually defining its gait, a small neural network discovers a policy via reinforcement learning in a simulated environment and is deployed on the robot.",
    "The robot is based on the Open Duck Mini v2 design of apirrone, with some modifications. The training code is derived from Pollen's microduck code.",
    "By the end of December 2026 the robot was able to stand up and walk ten seconds without toppling over. It is still tethered to the mains, with a dummy load in the battery compartment.",
  ],
  note: "Shown in the first picture below and in the 'On the real robot' clip is the real robot; all other images and clips are from simulation, or are CAD or bench plots.",
  feature: { src: "stride.mp4", video: true, poster: "stride.jpg", alt: "Simulation of the robot skating by pushing off with one leg, then stopping", caption: "In simulation the robot is shown pushing off with one leg, then skating with both 'skates', and finally coming to a halt." },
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
        "I had >30 SG90 servos lying around, so my initial thought was to create a micro version of Pollen's duck (i.e. using the SG90s). I therefore simulated the design before going to print.",
        "It hardly stepped at all. Reducing the size and mass of the robot had no effect. Steps only started in the simulation when each servo had approximately twice the torque of an SG90.",
        "Hence I used Feetech STS3215 servos and a body designed for these.",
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
        "The Open Duck Mini is available complete with CAD files, so I modified the design. I removed 15 mm from each thigh and shin and 10 mm from the neck, and made the leg and body panels open lattice structures. The knees are continually supporting the mass above them, and a shorter robot does not fall as far when it falls over.",
        "A figure shows the original design on the left and my version on the right (ignoring the neck).",
        "I weighed all the printed components. They put the robot at 1.93 kg, about a quarter more than the model had assumed, so I put the measured weights into the simulation and trained two of the policies further.",
        "By late December, the thighs had grown back 10 mm, as the brace prevented the hips from swinging sufficiently.",
      ],
      media: { src: "shorter.jpg", alt: "Simulator render: the original Open Duck Mini on the left, the shorter lattice version on the right" },
    },
    {
      title: "Measuring a servo",
      body: [
        "Of course a policy is only as good as the simulator's idea of the motors. I made a set-up in which one servo swings a weighted arm and a computer records both the commands given to the servo and the resulting motions. Then a servo model, BAM, from Rhoban is fitted to these data.",
        "In one of the initial tests shown here the servo swung about 850 g at 24 cm from the shaft, and lagged the command more and more as the swings increased in frequency.",
        "Some of that lag was a setting. The servos were initially tested with an acceleration limit applied inside the servo; when this was removed, the servos responded more quickly and uniformly, so I re-fitted the model to the servos tested without this acceleration limit.",
        "A heavier test stripped one servo's gears. Training now penalizes the robot for holding a high torque for long.",
      ],
      media: { src: "bench.svg", alt: "Graph from the bench: the measured angle of one servo lags behind and stays smaller than the commanded angle" },
      links: [{ label: "BAM, the servo model", href: "https://github.com/Rhoban/bam" }],
      details: [
        "It was tested on three servos it had not previously been applied to. The mean error was less than 1 degree, compared with approximately 3.7 degrees for the initial version.",
        "In subsequent training the delay from command is randomly chosen from 5 to 40 ms and the voltage supplied to the robot varies from 9.5 to 12.6 V, thus preventing the policy from relying on one exact robot.",
      ],
    },
    {
      title: "Learning to walk",
      body: [
        "I use the PPO algorithm for training, with 2,048 robots simulated in parallel. Each robot receives a reward for completing the instructed action and remaining upright, and penalties for e.g. issuing discontinuous commands and hitting the ground hard. The final policy outputs 14 joint angles to track, at 50Hz.",
        "Initially the commands simply repeated a previously calculated walking trajectory and the robot shuffled. I switched to mjlab, the simulator microduck trains in. It walked forward there but hardly went sideways or backward.",
        "A reward compared the commanded speed with the actual speed of the robot at that moment and the resultant reward for each step showed more sway than the slow lateral speed I commanded. Using a half second average for the speed comparison worked better.",
        "The clip is from simulation.",
      ],
      media: { src: "walk.mp4", video: true, poster: "walk.jpg", alt: "Simulation of the robot walking forward" },
      details: [
        "61 figures go into the policy: the rate of rotation, gravity vector, position and velocity of each of its 14 joints, the last 14 joint target positions, and the command that it receives.",
        "The training process varies floor friction, the robot's centre(s) of gravity, servo friction, errors in the joint sensors, delays, and battery voltage.",
        "Prior to applying the averaging, it barely moved sideways, i.e. at almost zero speed compared to that asked for. After 1,250 training iterations it was moving at 0.98 of the speed asked for.",
      ],
    },
    {
      title: "Staying up when shoved",
      body: [
        "The robot is pushed every few seconds during training, so it must learn to catch itself.",
        "I initially found that one of my policies performed significantly better than another, based on 64 simulated robots. When I increased the number of robots to 256, the difference almost vanished.",
        "The clip is from simulation.",
      ],
      media: { src: "push.mp4", video: true, poster: "push.jpg", alt: "Simulation of the robot being shoved and keeping its balance" },
    },
    {
      title: "Getting up after a fall",
      body: [
        "It took one day for them to walk. Getting back up from lying flat on the ground took them far longer. They would roll onto their fronts and then just freeze, or sit on the ground with their legs out in front of them.",
        "I looked at how microduck does it, it plants its head on the floor and pushes off as if with a third leg. The neck joint in my simulation never reached its full range, so my simulated duck's head never touched the floor. I extended the range of motion of the neck joint, and after some attempts starting partway through the movement, the robot stood up.",
        "This is a simulation clip, at one quarter of real time.",
      ],
      media: { src: "getup.mp4", video: true, poster: "getup.jpg", alt: "Simulation at quarter speed: the robot gets up from lying face down and from lying face up" },
      details: [
        "Even with servos twice the real ones' strength the robot could not stand up from lying flat.",
        "After I extended the range of the neck joint, I trained with servos two and a half times stronger than real so the move would be easier to find. Then I went back to real strength and kept training.",
      ],
    },
    {
      title: "On the real robot",
      body: [
        "My robot uses an MPU6050 for its motion sensor, the original design uses a BNO055. I had to write a driver and calibrate the MPU6050.",
        "On 25 December, a try to get-up broke a neck bracket that I had printed hollow. I redrew it with a strap twice as wide and fitted the new one that night.",
        "It rose six times out of six (front, back and sides) on 26 December. On 28 December it managed to walk for 10 seconds without falling in five tries out of five. It was asked to walk at 8 cm/sec. It still tends to turn to the right.",
        "That is footage of the actual robot on 24 December, prior to the tests.",
      ],
      media: { src: "real.mp4", video: true, poster: "real.jpg", alt: "The real robot standing on a wooden floor and moving its head" },
      details: [
        "The joints are free to move between the end stops, which are measured by hand, and the robot program ensures that each target remains within these limits.",
        "When it rises, the neck servo(s) can only exert 30% of their torque.",
        "A page loaded on a phone can instruct it to 'wake up' or 'lie down'.",
      ],
    },
    {
      title: "Skating",
      body: [
        "I created a pair of shoes with wheels that slide on in place of the walking soles. I then trained a policy to use them.",
        "On the first two attempts it barely moved on the floor. Applying a light force to set it moving, then increasing the speed it has now skated for 10s without toppling. It has also skated backwards and executed a turn.",
        "The clip is from simulation.",
      ],
      media: { src: "skate.mp4", video: true, poster: "skate.jpg", alt: "Simulation of the robot skating" },
      details: [
        "The motion sensor provides no information on the speed the robot is moving at. Integrating its output gave a drift of several meters per second, so the robot will require a speed sensor on one of its wheels.",
        "A lift stop cuts the motors if someone picks the robot up while it is skating. It has been tested in simulation and with data from previous runs, but not with a physical lift.",
      ],
    },
    {
      title: "A new head and battery layout",
      body: [
        "I have been developing a new head and battery configuration.",
        "In terms of the battery, I have tried two positions in simulation: within the rear cover, and within a front cover on the chest. I did some shove tests and the results were marginally better with the battery in front, but not conclusively so. The rear position was much better for the robot to get up from lying on its back and when walking backwards, so I chose the back.",
      ],
      table: {
        head: ["Simulation test", "Back", "Front"],
        rows: [
          ["Got up from lying face up", "98%", "49%"],
          ["Walking backward, share of the asked speed", "106%", "76%"],
          ["Remained upright after a shove while walking in two directions", "69% and 75%", "75% and 88%"],
        ],
      },
    },
    {
      title: "What is not done",
      body: [
        "I have yet to work out a smooth method of getting it to sit down (or lie back on its back) as of 28 December. It just drops down from the attempts that I have made.",
        "The robot's thighs have been lengthened. It has managed to get up from lying on its front with these, but on its one try from its back it stood up and then fell over. One hip bracket has broken in the process and I have yet to print the stronger one I have designed.",
        "In simulation, a hard shove backwards onto a stationary robot frequently causes it to topple.",
        "There is still the battery, routing the cables and additional safety measures to be done.",
      ],
    },
  ],
  tools: ["Python", "PPO", "mjlab", "MuJoCo", "BAM", "build123d", "Raspberry Pi Zero 2 W", "Feetech STS3215 servos", "MPU6050", "3D printing", "AI coding assistants"],
};

export default page;
