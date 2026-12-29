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
    "I built it with Claude, an AI coding assistant, which is listed as co-author on 17 of the 20 commits. The first commit is from 17 May 2026 and the last is from 7 June 2026.",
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
        "The catalog has eight frames, three motors, four batteries, three controllers and one seat. Each card shows the maker and the price, and most show what the part has to match: a mount type, a voltage or a plug.",
        "Picking a part adds it to the 3D view and to the running total. The build is remembered in the browser, so the parts are still selected after a reload.",
        "The list is written into the code and the project notes call it mock data, so the prices are sample values. Sixteen of the nineteen parts have a 3D model file. The other three are drawn as plain boxes.",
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
        "Each time a part changes, one short function looks over the build and lists what does not match.",
        "With the parts in the list now, every battery is inside every controller's voltage range, so the voltage error never appears. Four of the eight frames (Ebox, Macfox, Tuttio and Yozma) have no motor with a matching mount.",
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
        "I set the models one by one and copied the numbers into the parts file. The scale values ended up anywhere from 0.009 to 10.",
        "Each part has one fixed position in the scene that is not measured from the frame, so a motor placed for one frame will not line up on another. The repository has a written plan for mount points on each frame. It is not built.",
      ],
      details: [
        "The Sur-Ron frame file was 112 MB, over GitHub's limit of 100 MB. It was left out of the repository and then lost while the Git history was being rewritten, so for a few days that frame showed as a placeholder. It came back as a compressed file of about 7 MB.",
        "Three other models were compressed with Draco. The Talaria frame went from 11 MB to 827 KB.",
        "The 3D view loads a lighting image from a remote server. At first a slow or blocked download could leave the whole view blank. Now the scene draws with its own lamps while that image loads.",
        "Two frames, the Talaria X3 and the Yozma, carry a note in the app that their models have geometry problems.",
      ],
      media: {
        src: "position-tool.jpg",
        alt: "The Position Tool panel, with sliders and number boxes for the position, rotation and scale of the Macfox frame model.",
      },
    },
    {
      title: "Speed estimates are not built",
      body: [
        "VoltForge does not work out how fast a build would go. That is on the project roadmap and there is no code for it.",
        "The roadmap's plan is to multiply a motor's KV (RPM per volt) by the battery voltage to get its no-load RPM, then use the gear ratio and wheel size to turn that into a speed. The motors in the app's list do not store a KV value, and there are no wheel or gear parts.",
      ],
    },
    {
      title: "What is unfinished",
      body: [
        "Log In and Sign Up are mock-ups that make no account. The Community Builds page says coming soon. A database schema is in the repository, but the app never calls it.",
        "Brakes, suspension and wheels are named in the code with no parts behind them. One of the three motors, the Sotion, is placed below the floor of the 3D scene, so it cannot be seen.",
        "After a reload the chosen parts come back, but their warnings do not until a part is changed. At phone width the 3D view is squeezed into a thin strip and the top bar runs off the side.",
      ],
    },
  ],
  tools: ["TypeScript", "Next.js", "React", "Three.js", "react-three-fiber", "Zustand", "Tailwind CSS", "Claude"],
};

export default page;
