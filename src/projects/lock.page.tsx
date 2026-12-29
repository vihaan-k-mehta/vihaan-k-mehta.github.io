import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "lock",
  title: "Snack cabinet lock",
  dates: "September 2026 – in progress",
  affiliation: "Home project",
  intro: [
    "My mom asked me for a lock on a snack cabinet at home. I wanted my phone to be the key: hold a Galaxy S22 to a small reader, let a Raspberry Pi 3B check a code that keeps changing, and release an electric latch if the code is right.",
    "It is not finished. By 19 September 2026 the phone check had worked from end to end on real hardware, and a small screen was working. The latch was not wired to anything, and the newly soldered reader was not answering.",
    "I wired the reader and the screen to the Pi and tested each step on the real parts. An AI coding assistant (Claude Code) wrote the Android app and the Python code, and worked through the faults with me.",
  ],
  note: "The lock is for a real cabinet at home, so this page leaves out the code and the keys and IDs it uses.",
  banner: [],
  sections: [
    {
      title: "Getting the Pi online",
      body: [
        "The Pi would not join the Wi-Fi on the first day. Its SD card was partly corrupted and one startup file was empty. The network name had also been typed with a letter in the wrong case. The Pi kept warning about low voltage too, and the connection dropped often.",
        "Five days later, after wiring in the screen, I accidentally broke the SD card. Some of the scripts existed only on that card and had to be written again. The fresh card would not join the network either. Low power was one suspect, since it had caused trouble before, but the real cause was the saved Wi-Fi key. Putting the plain password on the card and letting the Pi turn it into a key at startup fixed it.",
      ],
      details: [
        "WPA does not use the password directly. It mixes the password with the network name to make a long key, and the card had been written with a ready-made key. We worked the key out again from the password and both spellings of the name, and neither matched what was on the card.",
      ],
    },
    {
      title: "Making the phone the key",
      body: [
        "The first goal was only to have the reader see a tag. My early plan was a rewritable tag that the phone would update once a day. After the reader was reading tags I changed that: the phone itself would be the card, with a code that changes every few minutes.",
        "Android lets an app answer a reader as if it were a contactless card, which is called Host Card Emulation. My app holds a secret that the Pi also holds. Each side uses it with the current time to work out a six-digit code, the same idea as the codes in an authenticator app. The Pi asks the phone for its code and compares it with its own.",
        "Before the app was on the phone, I held the S22 to the reader and got ACCESS DENIED. That was useful, because it meant the reader could see the phone. The phone turned out to give a new random ID on every tap, so a list of allowed IDs would not have worked for it.",
      ],
      details: [
        "The codes follow TOTP, a standard that scrambles the shared secret together with a time step number and cuts the result down to six digits. The two clocks have to agree closely. The phone keeps its own time and the Pi sets its clock from the network.",
      ],
      links: [{ label: "RFC 6238, the TOTP standard", href: "https://www.rfc-editor.org/rfc/rfc6238" }],
    },
    {
      title: "The library stopped short of the chip",
      media: {
        src: "tap.svg",
        alt: "Diagram of one tap. The reader and the phone app exchange messages: the reader wakes the phone for a longer exchange, asks for the cabinet app, then asks for the current code. The Pi compares the six digits with its own.",
      },
      body: [
        "The reader is a board called the RC522. The Python library normally used with it, mfrc522, handles the lower layer of the card standard, which is enough to read a tag's ID. A phone acting as a card talks one layer higher, called ISO 14443-4. The early plan assumed that needed a different reader, a PN532.",
        "I found an old Stack Overflow question about this reader and an Android phone that had hit the same wall. The limit turned out to be in the library and not in the chip. Sending the activation request by hand got a proper reply from the phone, so no new reader was needed.",
        "The first reads were unreliable. The phone would accept the activation and then often say nothing to the next message, so the test script keeps retrying for a while instead of giving up on the first miss. The phone also had to be awake. On 14 September the Pi printed ACCESS GRANTED for a code read from the phone.",
      ],
      details: [
        "ISO 14443-4 passes messages in numbered blocks. The reader asks what the card supports, the phone replies, and after that each message and reply carries a block number. The phone can also ask for more time, which the reader has to grant before the answer arrives. The code on the Pi does this itself and adds the checksum to each frame.",
      ],
    },
    {
      title: "Sharing the pins with a screen",
      media: {
        src: "header.svg",
        alt: "Diagram of the Raspberry Pi's 40-pin header. Pins 1 to 26 are covered by the screen. Pins 27 to 40 are free and carry the reader on the second SPI bus.",
      },
      body: [
        "The lock also gets a 3.5-inch screen. It plugs straight onto the Pi's header and covers the pins the reader was wired to.",
        "I noticed that the screen leaves the last 14 pins free. The Pi has a second SPI bus on those pins, so the reader moved there. That block has no 3.3 V pin, so the reader's power has to be picked up somewhere else. The pin planned for the latch relay ended up under the screen as well, and had to move.",
      ],
      details: [
        "The second bus is switched on with a device tree overlay, with its chip select moved to a free pin. The phone exchange has only been shown on the first bus, not on this one.",
      ],
    },
    {
      title: "A white screen",
      media: {
        src: "screens.png",
        alt: "Two screen images drawn by the lock's display code on a computer, not photographed. Left, a green screen reading Access Granted, phone keycard. Right, an amber screen reading Reader Offline, with a note to check the reader wiring.",
      },
      body: [
        "The screen is a Kuman panel with an ILI9486 display controller. The first driver we tried loaded without errors and showed plain white. Slowing the connection down did not help. What differed was the set of start-up commands sent to the panel, so we wrote a device tree overlay with the right ones, compiled it on the Pi, and the screen worked.",
        "The program draws one full-screen message at a time. If the reader stops answering, the screen says that instead of showing the usual locked message. The two pictures here come from the same drawing code run on my computer. They are renders, not photos of the panel.",
      ],
      details: [
        "Images are written straight to the Linux framebuffer in 16-bit colour. The framebuffer number is not always the same, so the program looks it up by the panel's name.",
      ],
    },
    {
      title: "One program that starts on its own",
      body: [
        "Next came a single controller that watches the reader and updates the screen. When a code checks out it pulses the pin meant for the relay, although nothing was connected to that pin. It runs as a system service, so it starts when the Pi boots and restarts if it crashes.",
        "With the reader not answering, it shows the offline warning and tries again every ten seconds. It is written to go back to the locked screen on its own once the reader replies.",
      ],
    },
    {
      title: "The latch",
      body: [
        "For the lock itself I bought a 12 V rotary latch of the kind used in lockers. It stays locked with the power off, and a spring pushes the door open a little when it releases. The Pi cannot drive it directly, so it needs its own 12 V supply with a relay in between.",
        "None of that had been wired by 19 September. The cabinet has two doors that meet in the middle with no wall behind them, so where to mount the latch still had to be worked out.",
      ],
    },
    {
      title: "Where it stands",
      body: [
        "This is as of 19 September. Reading the reader's registers directly returned only two values over and over, which points to power or a soldered joint and not to the software. The first thing to check was whether 3.3 V was reaching the board.",
        "Once it answers, the phone check has to be done again on the second SPI bus. After that I can wire the relay and mount the latch.",
      ],
    },
  ],
  tools: ["Raspberry Pi 3B", "RC522 reader", "Samsung Galaxy S22", "Kotlin", "Python", "Pillow", "Linux device tree", "systemd", "Claude Code"],
};

export default page;
