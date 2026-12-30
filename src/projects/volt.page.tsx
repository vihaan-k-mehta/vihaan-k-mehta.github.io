import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "volt",
  title: "VoltForge",
  dates: "May 2026 – June 2026",
  affiliation: "Independent",
  links: [
    { intro: "All code can be found here:", label: "github.com/vihaan-k-mehta/voltforge", href: "https://github.com/vihaan-k-mehta/voltforge" },
  ],
  intro: [
    "VoltForge is a browser app for putting together an emoto on screen before buying any parts. An emoto is a small electric bike somewhere between an e-bike and a dirt bike. You choose parts from a list, they appear in a 3D view, the price adds up, and a warning shows when two of them do not match.",
    "I ride on gravel, dirt paths and trails, and in March 2026 I was planning an emoto of my own. I wrote out a parts list with prices, then started a second version around a second-hand frame. What I wanted to understand was how the motor and battery you choose trade off against cost and weight, and VoltForge grew out of that.",
    "The first commit is from 17 May 2026, and the app was built up to 7 June 2026. In December 2026 the faults and gaps I had listed were worked on with Claude Code, as described below.",
  ],
  note: "Where a picture shows the 3D view, it has only the simple stand-in shapes the app draws when there is no model to show.",
  banner: [
    { src: "start.jpg", alt: "VoltForge before any part is picked: dark stand-in shapes in the 3D view and the parts catalog on the right." },
    { src: "lists.jpg", alt: "The battery and controller lists, with price, voltage and plug type on each card." },
    { src: "app.jpg", alt: "VoltForge with a battery and a controller chosen, drawn as a red box and a green box, and a total price of 3,150 dollars." },
  ],
  sections: [
    {
      title: "Picking parts",
      body: [
        "The catalog has eight frames, three motors, four batteries, three controllers and one seat, plus two sample choices each of brakes, suspension and wheels. Each card shows the maker and the price, and most show what the part has to match: a mount type, a voltage or a plug.",
        "Picking a part adds it to the running total, and a frame, motor, battery, controller or seat also shows in the 3D view. The build is remembered in the browser, so the parts and their warnings are still there after a reload. Saved builds are listed on a My Builds page, and the app fits a phone screen.",
        "The list is written into the code and the project notes call it mock data, so the prices are sample values. Sixteen parts have a 3D model file. Two batteries and one controller are drawn as plain boxes. The brakes, suspension and wheels are made-up sample parts and are not drawn.",
      ],
      media: {
        src: "builder.mp4",
        poster: "builder-poster.jpg",
        video: true,
        alt: "Screen recording of VoltForge: a battery and a controller are chosen, colored boxes appear in the 3D view, the total price counts up, and the build is saved and then cleared.",
      },
    },
    {
      title: "Compatibility checks",
      body: [
        "Each time a part changes, and again after a reload, one short function looks over the build and lists what does not match.",
        "With the parts in the list now, every battery is inside every controller's voltage range, so the voltage error never appears. Four of the eight frames (Ebox, Macfox, Tuttio and Yozma) have no motor with a matching mount, and the motor list now says so when one of them is picked.",
        "The checks compare names and numbers. They know nothing about physical size, so a build can pass and still not fit together.",
      ],
      table: {
        head: ["Check", "When it shows", "Shown as"],
        rows: [
          ["Motor mount", "Frame and motor have different mount types", "Error"],
          ["Voltage", "Battery is above the controller's maximum or below its minimum", "Error"],
          ["Plug", "Controller does not list the battery's connector", "Warning, an adapter may be needed"],
        ],
      },
      media: {
        src: "warnings.jpg",
        alt: "The parts panel with a red motor mount error for a Macfox frame with a Sotion motor, and a yellow connector warning for an XT90 battery with a Supco controller.",
      },
    },
    {
      title: "Getting the 3D models to line up",
      body: [
        "The model files did not agree on units or orientation, so parts loaded at their own sizes and angles. To fix that I added a panel with sliders for position, rotation and scale, and later number boxes for finer values. It only shows while developing the app.",
        "I first set the models one by one and copied the numbers into the parts file. The scale values now run from 0.0065 to 5.",
        "In December 2026 each frame got its own mount points, so the motor, battery, controller and seat move to suit the frame they are on, and the frames stand on the floor at similar sizes. That includes the Sotion motor, which used to sit below the floor. The mount points were set by eye on the models, not measured from real bikes, so parts can overlap a frame. On the Yozma frame the battery and controller sit inside the bodywork and cannot be seen.",
      ],
      details: [
        "The Sur-Ron frame file was 112 MB, over GitHub's limit of 100 MB. It was left out of the repository and then lost while the Git history was being rewritten, so for a few days that frame showed as a placeholder. It came back as a compressed file of about 7 MB.",
        "Three other models were compressed with Draco. The Talaria frame went from 11 MB to 827 KB.",
        "The 3D view loads a lighting image from a remote server. At first a slow or blocked download could leave the whole view blank. Now the scene draws with its own lamps while that image loads.",
        "Two frames, the Talaria X3 and the Yozma, used to carry a note in the app that their models had geometry problems. Both were looked over on screen at their new size and the note was removed. The Yozma model's surface is still rough in places.",
      ],
      media: {
        src: "position-tool.jpg",
        alt: "The Position Tool panel, with sliders and number boxes for the position, rotation and scale of the Macfox frame model.",
      },
    },
    {
      title: "Estimated top speed",
      body: [
        "With a motor and a battery picked, VoltForge shows an estimated top speed. It multiplies the motor's RPM per volt by the battery voltage, divides by the gear ratio and uses the tire size to turn that into miles per hour.",
        "No maker's figure for RPM per volt or gearing was found for the motors in the list, so both start as assumed round numbers that can be changed on screen, and the result is labelled an estimate. It is a no-load speed, so a real bike would be slower. It has not been compared with any real bike.",
      ],
    },
    {
      title: "What is unfinished",
      body: [
        "There are no accounts, so a saved build stays in the browser it was made in and cannot be shared. The mock Log In and Sign Up buttons were taken out. A database schema is in the repository, but the app never calls it.",
        "The brakes, suspension and wheels need real parts, prices and 3D models in place of the samples.",
      ],
    },
  ],
  tools: ["TypeScript", "Next.js", "React", "Three.js", "react-three-fiber", "Zustand", "Tailwind CSS", "Claude"],
};

export default page;
