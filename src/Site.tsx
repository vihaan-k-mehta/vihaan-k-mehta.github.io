import { useEffect, useState } from "react";
import "./site.css";
import { CUBE, MATH, PROJECTS, TKD, type Project } from "./data";

const PAGES = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["taekwondo", "Taekwondo"],
  ["duck", "Duck robot"],
] as const;
type Page = (typeof PAGES)[number][0];

// Addresses from the previous version of the site still work.
const OLD: Record<string, Page> = { awards: "experience", about: "experience" };
const fromHash = (): Page => {
  const h = window.location.hash.replace("#", "");
  return PAGES.find(([id]) => id === h)?.[0] ?? OLD[h] ?? "home";
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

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
    <div className="scope">
      <label htmlFor="freq">Tremor speed: {f} shakes a second</label>
      <input id="freq" type="range" min={3} max={12} step={0.5} value={f} onChange={(e) => setF(Number(e.target.value))} />
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" role="img" aria-label="A shaky simulated hand movement and a much smoother filtered line">
        <path d={raw} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d={smooth} fill="none" stroke="currentColor" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="small">Thin line: shaking hand. Thick line: after filtering. A simulation on a made-up signal, not a test result.</p>
    </div>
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

const DuckPhoto = () => (
  <img className="photo" src={media("duck_photo.jpg")} width={520} height={660}
    alt="A small two-legged robot with a white 3D-printed head, lattice body and black feet" />
);

function Home() {
  return (
    <>
      <p className="news">
        <strong>Right now:</strong> teaching a <a href="#duck">duck robot</a> to walk, finishing a snack cabinet lock, and planning a tremor spoon for 2027.
      </p>
      <div className="cube">
        <section className="piece me white">
          <DuckPhoto />
          <div>
            <h1>Vihaan Mehta</h1>
            <p>I'm an 8th grader who builds robots and software, mostly to find out how things move. I also spar in taekwondo and solve cubes against a clock.</p>
            <p><a href="#projects">All my projects</a><br /><a href="https://github.com/vihaan-k-mehta">My code on GitHub</a></p>
          </div>
        </section>
        <a className="piece tkd red" href="#taekwondo">
          <b>1st Dan</b>
          <span>black belt. California State champion in 2024.</span>
        </a>
        <section className="piece times orange">
          <h2>3x3 cube</h2>
          <p><b>10.13</b> <span>seconds, best single</span></p>
          <p><b>13.59</b> <span>seconds, best average</span></p>
        </section>
        <section className="piece spoon yellow">
          <h2>Tremor spoon</h2>
          <p>Removing the shake without fighting the movement you meant to make is the hard part.</p>
          <Spoon />
        </section>
        <a className="piece bus blue" href="https://vihaan-k-mehta.github.io/busscript.github.io/">
          <h2>Busscript</h2>
          <span>Reads the CAN bus that car parts talk over. I made it a Windows app you can download.</span>
        </a>
        <a className="piece asl blue" href="#projects">
          <b>2,200</b>
          <span>words of sign language, turned into speech. 3rd place at Synopsys.</span>
        </a>
        <a className="piece math green" href="#experience">
          <h2>Math</h2>
          <span>MathCounts school representative and Math Olympiad.</span>
        </a>
      </div>
    </>
  );
}

function Feature({ p }: { p: Project }) {
  return (
    <li className="row">
      <div className={`fact ${p.kind}`}>
        <b>{p.fact[0]}</b>
        <span>{p.fact[1]}</span>
      </div>
      <div>
        <h3>{p.name}</h3>
        <p className="meta">{[p.when, ...p.tags].join(" / ")}</p>
        <p>{p.what}</p>
        {p.links && <p>{p.links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</p>}
      </div>
    </li>
  );
}

const Projects = () => (
  <>
    <ul className="key">
      <li className="robot">Robots and hardware</li>
      <li className="software">Software</li>
      <li className="research">Research and aerospace</li>
      <li className="business">Business</li>
    </ul>
    <ul className="list">{PROJECTS.map((p) => <Feature key={p.id} p={p} />)}</ul>
  </>
);

const Experience = () => (
  <div className="columns">
    <section>
      <h2>Science fair</h2>
      <p>Real-time ASL translator: 3rd place, Synopsys Science Fair, and IEEE Electrotechnology Award.</p>
      <p>Emergency drone communication: 3rd place, Synopsys Science Fair.</p>
    </section>
    <section>
      <h2>Math</h2>
      <ul>{MATH.map((m) => <li key={m}>{m}</li>)}</ul>
    </section>
    <section>
      <h2>Speedcubing</h2>
      <p>Five official World Cube Association competitions.</p>
      <table>
        <thead><tr><th scope="col">Event</th><th scope="col">Single (s)</th><th scope="col">Average (s)</th></tr></thead>
        <tbody>{CUBE.map(([e, s, a]) => <tr key={e}><th scope="row">{e}</th><td>{s}</td><td>{a}</td></tr>)}</tbody>
      </table>
      <p>I can also solve 4x4, 5x5, Square-1, Megaminx, Mirror Cube, 3x3 blindfolded and a lot of shape-shifting puzzles.</p>
    </section>
    <section>
      <h2>Teaching and teams</h2>
      <p>Every Saturday I help teach taekwondo to children ages 4 to 6.</p>
      <p>On my ARC rocketry team I worked on design, construction, launch preparation and recovery.</p>
    </section>
    <section>
      <h2>Code and languages</h2>
      <p>Python, Lua, Luau, MIT App Inventor, and learning Java.</p>
      <p>English (fluent), Mandarin Chinese (conversational), Hindi (strong listening, conversational speaking).</p>
    </section>
    <section>
      <h2>Interests</h2>
      <p>Aerospace, rocketry, drones, artificial intelligence, computer vision, how people learn, psychology, engineering design, entrepreneurship, electric bikes, mountain biking, automation.</p>
    </section>
  </div>
);

const Taekwondo = () => (
  <>
    <p className="lead">1st Dan black belt. I've trained at Exceed Martial Arts Center since summer 2019 and competed more than 50 times.</p>
    <ol className="years">
      {TKD.map(([y, r]) => (
        <li key={y}>
          <h2>{y}</h2>
          <ul>{r.map((x) => <li key={x}>{x}</li>)}</ul>
        </li>
      ))}
    </ol>
  </>
);

const Duck = () => (
  <div className="duck">
    <div className="duck-top">
      <DuckPhoto />
      <div>
        <p>It started from the open-source <a href="https://github.com/apirrone/Open_Duck_Mini">Open Duck Mini v2</a> by apirrone. I've been working on a new head and a battery layout, with help from my dad.</p>
        <p>It runs on 14 joint targets sent 50 times a second.</p>
        <h2>How it learns</h2>
        <p>Training uses PPO, a standard reinforcement learning method, with 2,048 simulated robots practicing at once. The software is built on <a href="https://github.com/pollen-robotics/microduck_rl">microduck_rl</a> by Pollen Robotics.</p>
        <p>The simulated motors use a fitted model of the servo, with random delay and battery voltage, so the policy doesn't depend on a perfect robot.</p>
      </div>
    </div>
    <div className="clips">
      <Clip name="walk" label="Walking forward, in simulation" />
      <Clip name="push" label="Keeping balance when shoved, in simulation" />
      <Clip name="skate" label="Skating, in simulation" />
    </div>
    <h2>What's not done</h2>
    <p>These videos are simulations. The simulated joints can still move farther than the real ones, so those limits have to be fixed and retested before the policies are trusted on the robot. A new battery mount, cable routing and safety behaviors are also still on my list.</p>
  </div>
);

export function Site() {
  const [page, setPage] = useState<Page>(fromHash);
  useEffect(() => {
    const on = () => { setPage(fromHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  return (
    <div className="site">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      <header>
        <a className="name" href="#home">Vihaan Mehta</a>
        <nav aria-label="Pages">
          {PAGES.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={page === id ? "page" : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        {page !== "home" && <h1>{page === "duck" ? "Teaching a duck to walk" : PAGES.find(([id]) => id === page)![1]}</h1>}
        {page === "home" && <Home />}
        {page === "projects" && <Projects />}
        {page === "experience" && <Experience />}
        {page === "taekwondo" && <Taekwondo />}
        {page === "duck" && <Duck />}
      </main>
      <footer>
        <p>Vihaan Mehta, San Jose, California. The code for my projects is on <a href="https://github.com/vihaan-k-mehta">GitHub</a>.</p>
      </footer>
    </div>
  );
}
