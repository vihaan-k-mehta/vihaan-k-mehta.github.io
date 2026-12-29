import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "arm",
  title: "Voice-controlled robot arm",
  dates: "Started October 2026",
  affiliation: "Independent project, with an AI coding assistant",
  intro: [
    "The arm I set out to make was a big 3D-printed one that could sit on my desk or ride on my right shoulder like part of a backpack, and still reach out in front of me. It was supposed to come out when I said its name and pick up whatever I pointed at. I also wanted it to talk, and to have its own light. In backpack mode I could ask it to hold my water for a second.",
    "I am not there yet. So far I have worked on the part that sees and listens, and run a first test of the motors. On 14 November the controller board died in the middle of that motor work.",
    "I decided what the arm should do, then wired and tested things on my desk. An AI coding assistant wrote the code, and drew a small test rig when I asked it for CAD. The listening and hand tracking are built on open-source projects, listed at the bottom of the page.",
  ],
  note: "This page covers work from October and November 2026.",
  banner: [
    { src: "bench.jpg", alt: "A red RAMPS stepper board with green motor drivers and coloured wires on a table" },
    { src: "desk-grid.jpg", alt: "A desk seen from above with four hand-drawn square markers and a computed grid drawn between them" },
    { src: "testbed-cad.png", alt: "CAD render of a small test rig with a box base, a round turntable and one flat arm link" },
    { src: "console.jpg", alt: "The web console for the arm, with a saved desk picture, question buttons and controls for five joints" },
  ],
  sections: [
    {
      title: "Asking it about things",
      body: [
        "You say \"Hey Jarvis\" and then ask something like \"what's that?\". The PC catches the wake word, turns the question into text, and gives it to a vision model along with a picture from the camera. The model runs on the PC itself, and the answer is read out loud.",
        "If I am pointing, the code draws a yellow line on the picture, running the way my finger points, before the model sees it, so it knows which thing I mean.",
        "The wake word also fired on \"hey john\". The fix was to check the transcribed words for something close to \"jarvis\" before answering.",
        "By 23 October the vision part was working, though only semi-decently.",
        "The screenshot shows the control page, opened with no camera or arm connected. A saved desk picture stands in for the video.",
      ],
      details: [
        "The wake word comes from openWakeWord's \"hey jarvis\" model, which scores sound in 80 millisecond pieces. Speech is turned into text by Whisper (the small English model) running through faster-whisper on the PC's processor. Recording stops after about 0.9 seconds of quiet, or after 10 seconds at the most.",
        "The vision model is Qwen2.5-VL 7B, run with Ollama.",
      ],
      media: { src: "console.jpg", alt: "The console page, opened with no live camera or arm. A saved desk picture stands where the video goes, next to question buttons and joint controls" },
    },
    {
      title: "Why the PC does the thinking",
      body: [
        "I started with a Raspberry Pi 3B because I had one. It was too slow for the heavy jobs.",
        "In the first demo the Pi sent the camera and microphone to the PC, which sent answers and arm commands back. Later I moved the webcam to the PC as well, because I thought it was drawing too much power from the Pi.",
      ],
      table: {
        head: ["Job", "What the Pi 3B managed"],
        rows: [
          ["Listening for \"Hey Jarvis\"", "About 92 ms to check 80 ms of sound, so it fell behind"],
          ["Tracking a hand (lighter model)", "About 190 ms for each picture"],
          ["Sending video over its Wi-Fi", "30 frames a second only at 480×272"],
        ],
      },
      details: [
        "The newest releases of MediaPipe, the hand-tracking library, would not run on the Pi because its processor lacks the AES instructions they need. An older release did run, in its own Python 3.11 setup. The Pi also kept warning that its power supply was too weak.",
      ],
      media: { src: "split.svg", alt: "Diagram of the first demo. The desktop PC does the wake word, speech to text, hand tracking and vision model. The Raspberry Pi 3B sends it video and sound, gets answers and arm commands back, and connects to an Arduino board over USB" },
    },
    {
      title: "Finding where my finger points",
      body: [
        "Hand tracking gives the position of each joint in my hand. If my index finger is straight and the last three are curled, that counts as pointing. The code carries the line of the finger down to the desk and gets a spot in centimetres.",
        "For that it has to know where the desk is, which it works out from four square ArUco markers near the corners. I had no paper printer, so I drew them by hand from a guide the code generates.",
        "The webcam is a wide-angle one, so the code has to allow for the curve of its lens. When I tried pointing on the real desk, the guess landed too far forward. I do not have an accuracy number yet.",
        "The picture is a saved frame from the desk camera with the calibration grid drawn over it. The lines are meant to be 5 cm apart.",
      ],
      details: [
        "A single camera cannot see depth directly, so the code uses the size of the hand. MediaPipe estimates the hand as a 3D shape in metres, and the code solves for how far away that shape has to be to land on the pixels it saw. The finger's ray is then intersected with the flat desk.",
        "The code can fit the marker spacing, lens distortion and field of view from one picture, using the measured size of a marker. The math was also checked on a computer-made scene with a known answer. That check says nothing about accuracy on a real desk.",
      ],
      media: { src: "desk-grid.jpg", alt: "Saved camera frame of a white desk with four hand-drawn markers at the corners and a grid drawn between them by the calibration code" },
    },
    {
      title: "Motors and drivers",
      body: [
        "The arm is meant to run on stepper motors. I had some NEMA 17s, but they were in other projects, so at first the motor code ran on an Arduino Nano with nothing attached.",
        "In November I changed to an Arduino Mega with a RAMPS 1.4 shield, a board made for 3D printers. A motor turned on 2 November. Right after that I asked for a fun mode, where a clap starts or stops the motor and a held peace sign speeds it up.",
        "On 14 November I wired up all five motors with DRV8825 drivers. They turned one at a time and then together, half a turn out and back. No limit switches were fitted, so the code that finds a starting position is still untested.",
        "The render shows a test rig with a turning base and one arm link, with the motors left out. It is a CAD drawing, not a photo.",
      ],
      details: [
        "The board takes short text commands over USB, such as jog, drive, home and stop, and ramps each move up and down in speed. The drivers were set to 1/8 microstepping, which makes 1600 steps one full turn, and to a reference voltage of about 0.5 V, or roughly 1 A.",
        "In the fun mode the PC has to keep repeating its run command. If the board hears nothing for 1.5 seconds it stops the motor.",
      ],
      media: { src: "testbed-cad.png", alt: "CAD render, not a photo: an open box base, a round turntable, an upright motor plate and one long flat arm link" },
    },
    {
      title: "The board that died",
      body: [
        "Next came the gripper servo, and it would not move. My multimeter showed no 5 V on the row of pins that should have powered it. One set of readings had 12 V there and a later set had 0 V, so I am not sure what that row carries. The photo is from that evening, while I was looking for the right pins.",
        "Then the Mega went dark, with no light on USB or on 12 V and nothing on its 5 V pin. It had dropped off the PC once earlier, after I plugged in the third motor, and come back. This time it did not.",
        "I do not know what killed it. I had been moving the servo plug between pins while testing, probably with the board still powered, and that may be part of it. The shield seems to be fine, though I have not checked it with a meter.",
        "For the next board, nothing gets plugged in or moved while the power is on. The servo pins get measured before the servo goes near them, and the servo gets its own 5 V supply with a shared ground.",
      ],
      media: { src: "bench.jpg", alt: "Close view of the RAMPS shield on the table, showing the pin block marked SERVOS, three stepper drivers and coloured motor wires" },
    },
    {
      title: "What comes next",
      body: [
        "A new Mega comes first. It gets tested by itself on USB before the shield goes back on, and then every motor gets run again. The gripper, the lamp and the homing are all still untested.",
        "Picking things up is still the goal. It needs a finished arm and code I do not have yet, which works out how far each joint has to turn to reach a spot on the desk. The pointing code is meant to supply the spot.",
      ],
    },
  ],
  tools: [
    "Python",
    "Raspberry Pi 3B",
    "Arduino Mega 2560 and Nano",
    "RAMPS 1.4",
    "DRV8825",
    "openWakeWord",
    "faster-whisper",
    "MediaPipe",
    "OpenCV ArUco",
    "Ollama",
    "Qwen2.5-VL",
    "espeak-ng",
    "SolidCraft",
    "AI coding assistant",
  ],
};

export default page;
