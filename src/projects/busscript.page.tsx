import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "busscript",
  title: "Busscript",
  dates: "October 2026",
  affiliation: "Independent",
  links: [
    { intro: "You can download it from the", label: "Busscript page", href: "https://vihaan-k-mehta.github.io/busscript.github.io/" },
    { intro: "All code can be found in the", label: "GitHub repository", href: "https://github.com/vihaan-k-mehta/busscript.github.io" },
  ],
  intro: [
    "Busscript is a CAN bus analyzer in the style of Vector CANalyzer, with its own scripting language, REST and MCP servers, OBD-II, UDS and J1939 support, and imports for MF4, ASC, BLF, candump, TRC and CSV. It is packaged as a single Windows app.",
    "It shows the messages on a CAN bus, records them and can send its own. It is not connected to Vector and uses none of their code, pictures or text.",
  ],
  note: "The pictures on this page show Busscript running on its built-in demo bus or opening the sample files that come with it. None of them comes from a real vehicle.",
  banner: [
    { src: "banner-trace.png", alt: "Busscript's main screen on the demo bus, with the message list, bus statistics, signal table and a graph of engine speed" },
    { src: "banner-graph.png", alt: "The graph pane plotting engine speed, throttle position and vehicle speed from the demo bus" },
    { src: "banner-scripts.png", alt: "The Scripts tab running an example that steps the vehicle speed up and down" },
    { src: "banner-diagnostics.png", alt: "The Diagnostics tab showing fault codes and engine speed from a sample recording" },
  ],
  sections: [
    {
      title: "What a CAN bus is",
      body: [
        "A CAN bus is a pair of wires that the computers in a vehicle or a machine share to pass short messages to each other. Each message is an ID number and a few bytes of data, and it takes a database file (a DBC) to say which bytes are engine speed or coolant temperature.",
      ],
    },
    {
      title: "The analyzer",
      body: [
        "The Trace lists frames as they arrive, with names from the DBC file, and clicking a row shows the decoded values. Beside it are a graph, where up to four signals each get their own axis, and a table of signals with their lowest and highest values. There are also panes for bus statistics and a log.",
        "On the first run it starts on a demo bus that makes up engine and speed messages, and a banner says the data is synthetic. Channels for a real adapter start as listen-only, so nothing is sent by accident.",
        "Frames can be filtered by ID, sent once or on a timer, logged to a file and replayed.",
      ],
      media: { src: "trace.png", alt: "The Trace pane listing EngineData and VehicleSpeed frames, with one frame decoded into engine speed, coolant temperature, throttle position and gear" },
      details: [
        "The core is written in Python. python-can talks to the adapters, cantools reads the database files, and a FastAPI server passes frames over a WebSocket to a React interface.",
        "The server only listens on the computer it runs on, and requests need a private token. The .exe is packed with PyInstaller and shows the interface in Windows' WebView2 engine, so it opens in its own window instead of a browser tab.",
        "Everything the screen does can also be done from another program through a REST API. There is a command line too, which can read and convert recordings without opening the window.",
      ],
    },
    {
      title: "Scripts",
      body: [
        "A script is a short list of steps, one per line: send a value, wait, repeat, or wait until a signal passes a limit. A script can also react each time a chosen message arrives, or pass frames from one channel to another. There are ready-made examples, and what happened is listed next to the time it happened.",
        "The language is small on purpose. A script cannot run other code on the computer, it follows the same listen-only rule as the rest of the program, and it stops by itself after 30 minutes. A mistake is reported with its line number.",
      ],
      media: { src: "scripts.png", alt: "A script that repeats two send commands five times, above a list of the ten messages it sent and the time of each" },
    },
    {
      title: "What an AI assistant can do with it",
      body: [
        "MCP (Model Context Protocol) is a standard way to give an AI assistant tools. Busscript's MCP server has 17 of them. It stays off until you switch it on. Sending frames has a second switch, also off at the start, and is capped at 20 frames a second.",
        "Every call goes into a log, including the ones that are refused. The log in the picture is from a test program calling the tools, not from a chat with an assistant. A button copies a prompt that tells an assistant how to connect.",
      ],
      media: { src: "mcp-log.png", alt: "The log of MCP calls: four that worked, one refused because MCP was off and one refused because sending was off" },
      table: {
        head: ["Job", "Tools"],
        rows: [
          ["Look at the live bus", "list_channels, get_recent_frames, read_signal, get_statistics"],
          ["Set up and run", "load_dbc, start_measurement, stop_measurement"],
          ["Record and replay", "start_logging, stop_logging, start_replay, stop_replay"],
          ["Read a recording", "list_files, open_file, file_overview, file_signal"],
          ["Send (off by default)", "send_frame, send_signal"],
        ],
      },
      details: [
        "Whatever is on the wires was written by some other device. Busscript hands it to the assistant as structured data, and the setup prompt says to treat it as data and never as instructions. A file an assistant names has to be inside Busscript's own data folder.",
      ],
    },
    {
      title: "Opening recordings",
      body: [
        "Drag a file onto the window and Busscript opens it. It reads MF4, ASC, BLF, candump, TRC, CSV and SQLite logs. You can filter by message or jump to a time, and a signal can be plotted across the whole recording.",
        "The Analyze tab shows how regularly each message arrives and finds frames that match a condition. It can also save all or part of a recording as CSV, ASC, BLF or MF4.",
        "Recordings from real heavy trucks turned up problems. Logs saved as .txt were refused, and only 16 of the 76 kinds of message in them had names. Those files open now and more messages are named. Real data also showed that Busscript could not reopen a CSV file it had saved, which is fixed.",
      ],
      media: { src: "recording.png", alt: "A sample MF4 recording open in Busscript: the frame list, a summary of the file and engine speed plotted over 30 seconds" },
    },
    {
      title: "Diagnostics",
      body: [
        "Cars answer diagnostic questions over CAN using protocols called OBD-II and UDS. The Diagnostics tab writes those exchanges out in words, such as an engine speed or a stored fault code. A refused request shows its reason, and answers split across several frames are joined first.",
        "J1939 is used on trucks. For it, Busscript names the common messages and shows which address sent each one. It cannot reprogram a module or work out security keys.",
      ],
      media: { src: "diagnostics.png", alt: "Diagnostic messages from a made-up sample recording written out in words, including two fault codes and a refused security request" },
    },
    {
      title: "Testing and what is missing",
      body: [
        "The project has 185 tests for the Python code and 97 that click through the interface in a browser. In December 2026 all of them passed on Windows: 185 of 185 and 97 of 97. The Python tests also pass on Linux, in Ubuntu under WSL.",
        "It has not been tried on real CAN hardware, only on the built-in virtual bus. MF4 reading is tested with files Busscript wrote and with two recordings from one kind of data logger, CANedge, and no others.",
        "The download is for Windows, and it has not been used on a Linux desktop. The .exe is not code-signed, so Windows may say the publisher is unknown.",
        "A check against an old CANalyzer user guide lists what is still not there. LIN and FlexRay are not supported, and the graph has no measurement cursors.",
        "Send timing was measured on one Windows PC on the virtual bus. Sending every 10 ms, 99% of gaps were within 0.5 ms of that and the worst was off by 1.4 ms. It has not been measured on hardware.",
      ],
    },
  ],
  tools: ["Python", "python-can", "cantools", "asammdf", "FastAPI", "React", "TypeScript", "uPlot", "PyInstaller", "Playwright", "Claude Code"],
};

export default page;
