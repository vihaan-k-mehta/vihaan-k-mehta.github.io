import { useEffect, useState, type ReactNode } from "react";
import "./site.css";

const PAGES = [
  ["home", "Home"],
  ["duck", "Duck robot"],
  ["projects", "Projects"],
  ["awards", "Awards"],
  ["about", "About"],
] as const;
type Page = (typeof PAGES)[number][0];

const fromHash = (): Page => {
  const h = window.location.hash.replace("#", "");
  return PAGES.some(([id]) => id === h) ? (h as Page) : "home";
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

type Project = { name: string; status: string; what: string; link?: [string, string] };

const PROJECT_GROUPS: [string, Project[]][] = [
  ["Robotics and assistive technology", [
    { name: "SteadySpoon", status: "In development, Science Fair 2027", what: "A spoon designed to counter hand tremor with a motion sensor and filtered PID control. The plan is to test it on a motorized rig, not on people." },
    { name: "Walking duck robot", status: "Current project", what: "A 3D-printed two-legged robot with walking behavior trained by reinforcement learning in simulation." },
    { name: "Voice-controlled robot arm", status: "In progress", what: "A 3D-printed arm that listens and watches, built around a Raspberry Pi and a desktop computer. Picking things up is the next goal." },
    { name: "Real-time ASL translator", status: "3rd place, Synopsys Science Fair. IEEE Electrotechnology Award", what: "Computer vision that turns American Sign Language into speech across about 2,200 words, with reverse translation as animated signing.", link: ["Code", "https://github.com/vihaan-k-mehta/asl-translator"] },
    { name: "Emergency drone communication", status: "3rd place, Synopsys Science Fair", what: "A Bluetooth Low Energy system, built in MIT App Inventor, that lets people send their needs and location to responders through a drone in under two seconds." },
  ]],
  ["Software and electronics", [
    { name: "Busscript", status: "October 2026", what: "A CAN bus analyzer in the style of Vector CANalyzer: Python core, React interface, its own scripting language, REST and MCP servers, OBD-II, UDS and J1939 support, packaged as a Windows app.", link: ["Download page", "https://busscript.github.io/"] },
    { name: "Phone-unlocked snack cabinet", status: "In progress", what: "A Raspberry Pi cabinet lock that reads a rotating six-digit code from a custom Android app over NFC, with a small display and a 12 V latch." },
    { name: "EduAI", status: "7th grade", what: "An AI-powered app designed to help students learn more effectively." },
    { name: "VoltForge", status: "Early project", what: "A 3D e-bike design and simulation platform: build a bike visually, check part compatibility and predict speed for a rider.", link: ["Code", "https://github.com/vihaan-k-mehta/voltforge"] },
    { name: "Leapline", status: "Web app", what: "A free vertical jump trainer and tester.", link: ["Code", "https://github.com/vihaan-k-mehta/leapline"] },
  ]],
  ["Aerospace, research and business", [
    { name: "Suspension lockout and trail vibration", status: "Research study", what: "An original study of how front-suspension lockout changes the vibration a mountain bike rider feels on rough trail, logged with a handlebar-mounted accelerometer, analyzed statistically and written up as a paper. The goals are the Synopsys Science & Technology Championship and then a peer-reviewed youth research journal. My interest in trail riding and e-bike motors, batteries and drivetrains is where it started." },
    { name: "ARC rocketry", status: "Competition team", what: "Helped design and build the rocket, prepare launches and recover it." },
    { name: "Video games and the adolescent brain", status: "Research paper", what: "A psychology and neuroscience case study on brain development, motivation, emotion regulation and video game addiction, built from peer-reviewed sources." },
    { name: "3D printing business", status: "Over $200 in revenue", what: "Designed, made and sold printed gadgets and toys, handling orders, production and inventory." },
    { name: "Custom dog tags", status: "Since 2022. Over $100 in revenue", what: "A CNC-engraved tag business co-founded with my sister. The profit bought the red and blue helmets our taekwondo team needed to stay eligible at Nationals." },
  ]],
];

const TKD: [string, string][] = [
  ["2026", "California State bronze. Bronze at AAU qualifiers. AAU National qualifier."],
  ["2025", "California State bronze. Regional qualifier sparring bronze. 5th nationally in poomsae and in sparring. 10+ local golds."],
  ["2024", "California State champion (gold). Regional qualifier sparring silver. 5th nationally in poomsae. 15+ local golds."],
  ["2023", "California State bronze. Regional qualifier sparring bronze. 5th nationally in poomsae. 10+ local golds."],
  ["2022", "California State bronze. AAU National qualifier, bronze at qualifiers. 10+ local golds."],
];

const MATH = [
  "MathCounts Chapter Competition, school representative",
  "Math Olympiad throughout middle school",
  "Noetic Learning Math Contest: Honor Roll (7th grade)",
  "Noetic Learning Math Contest: Honorable Mention, fall and spring (6th grade)",
  "Consistent ASMA top scorer in school math club",
  "Consistent perfect scores on MathCounts Showcase",
];

const CUBE: [string, string, string][] = [
  ["3x3", "10.13", "13.59"],
  ["2x2", "4.04", "5.70"],
  ["3x3 one-handed", "29.61", "35.55"],
  ["Clock", "16.56", "20.05"],
  ["Pyraminx", "9.56", "11.10"],
  ["Skewb", "18.50", "25.36"],
];

function traces(f: number) {
  const fs = 100, w = Math.tan((Math.PI * 2) / fs), n = 1 / (1 + Math.SQRT2 * w + w * w);
  const b0 = w * w * n, a1 = 2 * (w * w - 1) * n, a2 = (1 - Math.SQRT2 * w + w * w) * n;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, raw = "", smooth = "";
  for (let i = -300; i <= 500; i++) {
    const t = i / fs;
    const x = 62 * Math.sin(2 * Math.PI * 0.35 * t) + 34 * Math.sin(2 * Math.PI * f * t);
    const y = b0 * x + 2 * b0 * x1 + b0 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    if (i >= 0) {
      const c = `${i === 0 ? "M" : "L"}${i * 2} `;
      raw += c + (130 - x).toFixed(1);
      smooth += c + (130 - y).toFixed(1);
    }
  }
  return { raw, smooth };
}

function Spoon() {
  const [f, setF] = useState(6);
  const { raw, smooth } = traces(f);
  return (
    <figure className="scope">
      <div className="scope-bar">
        <label htmlFor="freq">
          Tremor speed
          <input id="freq" type="range" min={3} max={12} step={0.5} value={f} onChange={(e) => setF(Number(e.target.value))} />
          <span>{f} shakes per second</span>
        </label>
        <p><span className="thin">Thin line: shaking hand</span> <span className="thick">Thick line: after filtering</span></p>
      </div>
      <svg viewBox="0 0 1000 260" role="img" aria-label="Two simulated traces: a shaky hand movement and a much smoother line after filtering">
        <path d="M0 130H1000" stroke="#33376e" fill="none" />
        <path d={raw} fill="none" stroke="#9aa6ff" strokeWidth="2" />
        <path className="trace" d={smooth} fill="none" stroke="#ffc53d" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <figcaption>A simulation on a made-up signal. It ignores how slow real motors are and is not a test result.</figcaption>
    </figure>
  );
}

function Clip({ name, label }: { name: string; label: string }) {
  return (
    <figure className="clip">
      <video controls muted loop playsInline preload="none" poster={media(`duck_${name}.jpg`)} aria-label={label}>
        <source src={media(`duck_${name}.mp4`)} type="video/mp4" />
      </video>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function Split({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="split">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

const DuckPhoto = () => (
  <img className="photo" src={media("duck_photo.jpg")} width={520} height={660}
    alt="A small two-legged robot with a white 3D-printed head, lattice body and black feet" />
);

export function Site() {
  const [page, setPage] = useState<Page>(fromHash);
  useEffect(() => {
    const on = () => { setPage(fromHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const titles: Record<Page, string> = { home: "", duck: "Teaching a duck to walk", projects: "Projects", awards: "Awards", about: "About me" };

  return (
    <div className="site">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      <div className="band">
        <div className="wrap">
          <header>
            <a className="name" href="#home">Vihaan Mehta</a>
            <nav aria-label="Pages">
              {PAGES.map(([id, label]) => (
                <a key={id} href={`#${id}`} aria-current={page === id ? "page" : undefined}>{label}</a>
              ))}
            </nav>
          </header>
          {page === "home" ? (
            <div className="hero">
              <h1>I build machines to understand how things move.</h1>
              <div className="hero-row">
                <p>I'm an 8th grader into biomechanics, aerospace and robotics. I also compete in taekwondo, which is where my questions about balance started.</p>
                <a className="btn" href="#projects">See my projects</a>
              </div>
            </div>
          ) : (
            <div className="page-title"><h1>{titles[page]}</h1></div>
          )}
        </div>
      </div>

      <main id="main" tabIndex={-1} className="wrap">
        {page === "home" && (
          <>
            <section className="feature">
              <DuckPhoto />
              <div>
                <h2>The duck</h2>
                <p>I printed and assembled a small two-legged robot, and I'm training it to walk, get up and even skate in simulation.</p>
                <a className="btn dark" href="#duck">See how it moves</a>
              </div>
            </section>
            <section className="stack">
              <h2>SteadySpoon</h2>
              <p>A spoon I'm developing for people with hand tremor. The hard part is removing the shake without fighting the movement you meant to make. Drag the slider to see the idea.</p>
              <Spoon />
            </section>
            <section className="callout">
              <h2>Off the bench, I spar, ride and solve cubes.</h2>
              <p>1st Dan black belt, mountain biking, and official speedcubing with a best 3x3 solve of 10.13 seconds.</p>
              <a className="btn dark" href="#awards">See awards</a>
            </section>
          </>
        )}

        {page === "duck" && (
          <>
            <section className="feature">
              <DuckPhoto />
              <div>
                <h2>The robot</h2>
                <p>It started from the open-source <a href="https://github.com/apirrone/Open_Duck_Mini">Open Duck Mini v2</a> by apirrone. I've been working on a new head and a battery layout, with help from an AI coding assistant.</p>
                <p>It runs on 14 joint targets sent 50 times a second.</p>
              </div>
            </section>
            <Split title="How it learns">
              <p>Training uses PPO, a standard reinforcement learning method, with 2,048 simulated robots practicing at once. The software is built on <a href="https://github.com/pollen-robotics/microduck_rl">microduck_rl</a> by Pollen Robotics.</p>
              <p>The simulated motors use a fitted model of the servo, with random delay and battery voltage, so the policy doesn't depend on a perfect robot.</p>
            </Split>
            <section className="clips" aria-label="Simulation videos">
              <Clip name="walk" label="Walking forward, in simulation" />
              <Clip name="push" label="Keeping balance when shoved, in simulation" />
              <Clip name="skate" label="Skating, in simulation" />
            </section>
            <Split title="What's not done">
              <p>These videos are simulations. The simulated joints can still move farther than the real ones, so those limits have to be fixed and retested before the policies are trusted on the robot. A new battery mount, cable routing and safety behaviors are also still on my list.</p>
            </Split>
          </>
        )}

        {page === "projects" && PROJECT_GROUPS.map(([group, items]) => (
          <Split key={group} title={group}>
            {items.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p className="status">{p.status}</p>
                <p>{p.what}{p.link && <> <a href={p.link[1]}>{p.link[0]}</a></>}</p>
              </article>
            ))}
          </Split>
        ))}

        {page === "awards" && (
          <>
            <Split title="Science">
              <p>Real-time ASL translator: 3rd place, Synopsys Science Fair, and IEEE Electrotechnology Award.</p>
              <p>Emergency drone communication system: 3rd place, Synopsys Science Fair.</p>
            </Split>
            <Split title="Taekwondo">
              <p>1st Dan black belt. Training since summer 2019, with more than 50 competitions.</p>
              <dl>{TKD.map(([y, t]) => <div key={y}><dt>{y}</dt><dd>{t}</dd></div>)}</dl>
            </Split>
            <Split title="Math"><ul>{MATH.map((m) => <li key={m}>{m}</li>)}</ul></Split>
            <Split title="Speedcubing">
              <p>Five official World Cube Association competitions.</p>
              <div className="table-box">
                <table>
                  <thead><tr><th scope="col">Event</th><th scope="col">Single (s)</th><th scope="col">Average (s)</th></tr></thead>
                  <tbody>{CUBE.map(([e, s, a]) => <tr key={e}><th scope="row">{e}</th><td>{s}</td><td>{a}</td></tr>)}</tbody>
                </table>
              </div>
              <p>I can also solve 4x4, 5x5, Square-1, Megaminx, Mirror Cube, 3x3 blindfolded and a lot of shape-shifting puzzles.</p>
            </Split>
          </>
        )}

        {page === "about" && (
          <>
            <Split title="What I care about">
              <p><strong>Building</strong> things that solve real problems. <strong>Competing</strong> in taekwondo and math. <strong>Learning</strong> across engineering, psychology and languages. <strong>Mentoring</strong> younger students.</p>
              <p>Next I want to keep building, do more for my community and take on harder science and engineering.</p>
            </Split>
            <Split title="Interests">
              <p>Aerospace, rocketry, drones, biomechanics, artificial intelligence, computer vision, how people learn, psychology, engineering design, entrepreneurship, e-bikes, mountain biking, speedcubing, math and automation.</p>
            </Split>
            <Split title="Languages and code">
              <p>English (fluent), Mandarin Chinese (conversational), Hindi (strong listening, conversational speaking).</p>
              <p>Python, Lua, Luau, MIT App Inventor, and learning Java.</p>
            </Split>
            <Split title="Community">
              <p>I help teach young taekwondo students every week, showing technique and cheering them on. I hope to add STEM, coding, cubing or math mentoring.</p>
            </Split>
          </>
        )}

        <footer><p>Vihaan Mehta, San Jose, CA</p><a href="https://github.com/vihaan-k-mehta">My code on GitHub</a></footer>
      </main>
    </div>
  );
}
