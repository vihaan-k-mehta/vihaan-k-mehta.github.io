import type { Media, ProjectPageData } from "./types";

const tagApp: Media = {
  src: "tag-app.png",
  alt: "The tag app in App Inventor's screen designer, with checkboxes for Food, Water, Evacuate me and Location Bypass, Ask For Help and Clear buttons, and a status table.",
};
const blocks: Media = {
  src: "blocks-send.png",
  alt: "App Inventor blocks from the tag app. One group waits for a Bluetooth connection and resets a timer. The other sends the needs and location once the connection is accepted.",
};
const chart: Media = {
  src: "chart-speed.png",
  alt: "Line graph of the time taken by each of three phones over 10 trials. Most points are between 1.5 and 2.7 seconds, and the highest is about 3.2.",
};
const screens: Media = {
  src: "sketch-screens.png",
  alt: "My sketches of the tag app screen before and after. The second adds Manual Location and a note that reverse location search was removed.",
};
const board: Media = {
  src: "fair-board.jpg",
  alt: "Part of my fair board: printed screens of the tag app and tracker app above two sheets of App Inventor blocks.",
};

const page: ProjectPageData = {
  id: "drone",
  title: "DisasterConnect",
  dates: "October 2024 – March 2025",
  affiliation: "6th grade engineering project, shown at the 2025 Synopsys Science Fair",
  intro: [
    "DisasterConnect is a pair of phone apps for after a disaster, when cellular and Wi-Fi may be down. Someone who is stuck opens the tag app and ticks what they need. A rescuer's phone running the tracker app connects over Bluetooth and receives that list with the person's location.",
    "Hurricanes and tornadoes can trap people with no way to ask for help. A large disaster can overwhelm rescue teams, and debris slows the search. I wanted the request to come straight from the person who needs it, without either phone using the internet.",
    "Before testing I set targets. Messages should get through 90% of the time with no internet and arrive within 3 seconds, and that 90% should still hold with the phones 10 metres apart. When I walked among the tag phones the apps got there, apart from two messages that took just over 3 seconds. At 10 metres they did not.",
  ],
  banner: [chart, tagApp, screens, blocks, board],
  sections: [
    {
      title: "Bluetooth or satellite",
      body: [
        "I drew two ways of doing it. In one the two phones talk to each other over Bluetooth. In the other the message goes up to a satellite and back down.",
        "I chose Bluetooth. The satellite version looked much harder to build and not very practical.",
        "I also wanted it to be cheap and easy on the battery, so a stuck person's phone would last longer. The tests in my report do not measure battery use.",
      ],
      media: {
        src: "sketch-designs.png",
        alt: "My two design sketches. The top one joins two phones by Bluetooth. The bottom one joins a tag phone and a tracker phone through a satellite.",
      },
    },
    {
      title: "Two apps",
      body: [
        "I built both in MIT App Inventor, where a program is made by snapping blocks together.",
        "The tag app is for the person who needs help. They tick Food, Water or Evacuate me and press Ask For Help. The rescuer presses Scan in the tracker app, and the two phones connect.",
        "Under the buttons the tag app shows its status, the text it is sending, the size of that text in bytes and how long it took.",
      ],
      media: tagApp,
    },
    {
      title: "What gets sent",
      body: [
        "Once the phones connect, the tag app sends one line of text: the needs, then a | mark, then the location.",
        "The location is the latitude and longitude from the phone's own location sensor. Ticking Location Bypass sends whatever the person types in the box instead. If the sensor reads zero and zero, the app asks them to turn location on.",
      ],
      media: blocks,
      details: [
        "The tag phone waits as a Bluetooth server and the tracker phone connects to it. The blocks use App Inventor's BluetoothServer component, which is classic Bluetooth, not Bluetooth Low Energy.",
        "Ticking a need adds its name to the message and then locks the box, so it cannot be added twice. Clear unlocks the boxes and empties the list.",
        "The app does its own timing. The counter goes back to zero when Ask For Help is pressed and is read when the connection is accepted, so each time includes the wait for the two phones to connect.",
      ],
    },
    {
      title: "Testing with the internet off",
      body: [
        "I put three tag phones on the ground at least 2 metres apart, turned the internet off so only Bluetooth was on, and walked around holding the tracker phone.",
        "All three got through in 9 of 10 trials. In the last one a runtime error stopped one phone's message.",
        "In a separate speed test I logged 30 times, ten for each phone. They ran from 1.45 to 3.18 seconds, and 16 of the 30 took longer than 2 seconds.",
      ],
      table: {
        head: ["Test", "Target", "Result"],
        rows: [
          ["Trials where all 3 phones got through", "90%", "9 of 10"],
          ["Speed test times within the limit", "3 seconds", "29 of 30"],
        ],
      },
      media: chart,
    },
    {
      title: "At 10 metres",
      body: [
        "Next I put a tag phone and the tracker phone on the ground 10 metres apart, and tried three times with each of three tag phones.",
        "7 of the 9 messages arrived, which is 78% against a target of 90%. The ones that arrived took 5.0 to 6.8 seconds, far longer than the 3 seconds I wanted.",
        "My report puts the two misses down to interference or the phones themselves, and says more testing is needed.",
      ],
      table: {
        head: ["Tag phone", "Try 1", "Try 2", "Try 3"],
        rows: [
          ["Phone 1", "6.8 s", "6.5 s", "No message"],
          ["Phone 2", "6.6 s", "6.7 s", "5.9 s"],
          ["Phone 3", "No message", "5.0 s", "6.8 s"],
        ],
      },
    },
    {
      title: "Removing the address lookup",
      body: [
        "My first version could turn the tag phone's coordinates into a street address. That needs map data from the internet, which broke my main rule, so I took it out.",
        "The new design has a box for typing in a location by hand.",
        "I then ran the speed test again. All 30 times were under 3 seconds, from 1.54 to 2.68.",
      ],
      media: screens,
    },
    {
      title: "At the fair",
      body: [
        "I showed DisasterConnect at the 2025 Synopsys Science Fair, entered in Software Engineering. It won 3rd place.",
        "The board had both app screens and two sheets of blocks next to my test results.",
        "My parents paid for the project, and my teacher gave me feedback that improved it.",
      ],
      media: board,
    },
    {
      title: "Where it stops",
      body: [
        "10 metres is the farthest distance in my report, and the apps missed my target there. The report says reliability at a distance and steadier timing are what need work.",
        "All the tests in it were phone to phone. I wrote that the apps could later be used with drones to relay what people need, but none of the tests used a drone.",
      ],
    },
  ],
  tools: ["MIT App Inventor", "Bluetooth (classic)", "Phone location sensor"],
};

export default page;
