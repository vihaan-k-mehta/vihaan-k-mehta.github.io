import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "leap",
  title: "Leapline",
  dates: "November 2026",
  affiliation: "Independent",
  links: [
    { intro: "You can use it in a browser at", label: "vihaan-k-mehta.github.io/leapline", href: "https://vihaan-k-mehta.github.io/leapline/" },
    { intro: "All code can be found here:", label: "github.com/vihaan-k-mehta/leapline", href: "https://github.com/vihaan-k-mehta/leapline" },
  ],
  intro: [
    "Leapline is a web app that measures how high you can jump and gives you a training plan to jump higher. It runs in a phone's browser and can be added to the home screen.",
    "It is modeled on Hops, a paid iPhone app for the same job. Leapline is free and has no account. What you enter stays on the phone, and videos are not stored or uploaded.",
  ],
  note: "The pictures show the app set up with sample entries, before any jump has been measured.",
  banner: [
    { src: "test.png", alt: "Two Leapline screens: the home screen waiting for a first standing jump, and the instructions for a live jump test" },
    { src: "plan.png", alt: "Two Leapline screens: the check-in before a training session, and the progress page with no jumps yet" },
    { src: "setup.png", alt: "Two Leapline screens: setting a goal jump height, and the settings page" },
  ],
  sections: [
    {
      title: "Two ways to test",
      body: [
        "In the live test you prop the phone up and step into view. A voice tells you to move back or hold still, then to jump, and the app finds your takeoff and landing on its own.",
        "The other way is a slow-motion video. The app looks for the takeoff and landing, and you can step one frame at a time to correct them. Standing jumps and jumps with a run-up are kept apart, each with its own goal.",
      ],
    },
    {
      title: "Height from time in the air",
      body: [
        "The height comes from flight time: the longer you are off the ground, the higher you went. The formula is h = g·t²/8, where g is gravity and t is the time in the air.",
        "Body tracking is done on the phone by MediaPipe Pose, a library from Google.",
      ],
      details: [
        "Takeoff is found by fitting the curve the feet follow once they leave the floor. Gravity is known, so the moment can fall between two video frames.",
        "Air time is taken as twice the time from takeoff to the highest point of the hips. This avoids the lag in tracking at landing and the effect of landing with bent knees.",
      ],
    },
    {
      title: "The training plan",
      body: [
        "The plan runs for 6 to 16 weeks with two to four sessions a week, and every fourth week is lighter. It moves through phases called Foundation, Power and Elastic.",
        "Before each session it asks how your legs feel, how much time you have, where you are training and whether a game is close. The session changes to match, and if something hurts the plan holds.",
      ],
    },
    {
      title: "How far to trust the number",
      body: [
        "The tests use computer-made jump videos where the time in the air is known. They show the app can read those clips, not how close it comes on a real jump, so treat the height as an estimate. It is not medical advice.",
      ],
    },
  ],
  tools: ["JavaScript", "MediaPipe Pose", "Progressive web app", "AI coding assistant"],
};

export default page;
