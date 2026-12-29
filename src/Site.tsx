import { useEffect, useState } from "react";
import "./site.css";
import { Bars } from "./Bars";
import { CUBE, PROJECTS, TKD, MATH, type Project } from "./data";
import { Timeline } from "./Timeline";
import { ProjectPage } from "./ProjectPage";
import { PROJECT_PAGES, pageHref } from "./projects";

const PAGES = [
  ["home", "Home"],
  ["experience", "Experience + Projects"],
  ["duck", "Duck robot"],
  ["taekwondo", "Taekwondo"],
] as const;
type Page = (typeof PAGES)[number][0];
type Route = { page: Page | "project"; id?: string };

// Addresses from earlier versions of the site still work.
const OLD: Record<string, Page> = { awards: "experience", about: "experience", projects: "experience" };
const fromHash = (): Route => {
  const h = window.location.hash.replace("#", "");
  if (h.startsWith("project/")) {
    const id = h.slice("project/".length);
    return Object.prototype.hasOwnProperty.call(PROJECT_PAGES, id) ? { page: "project", id } : { page: "experience" };
  }
  return { page: PAGES.find(([id]) => id === h)?.[0] ?? OLD[h] ?? "home" };
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
const GITHUB = "https://github.com/vihaan-k-mehta";
const BUSSCRIPT = "https://vihaan-k-mehta.github.io/busscript.github.io/";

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

function Tremor() {
  const [f, setF] = useState(6);
  const { raw, smooth } = traces(f);
  return (
    <div className="tremor">
      <span className="readout">tremor {f} Hz | simulated signal, not a test result</span>
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" role="img" aria-label="A shaky simulated hand movement and a much smoother filtered line">
        <path d={raw} fill="none" stroke="#7fb0f0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path className="trace" d={smooth} fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <input aria-label="Tremor speed" type="range" min={3} max={12} step={0.5} value={f} onChange={(e) => setF(Number(e.target.value))} />
    </div>
  );
}

// Bars for the best cube averages: a taller bar is a longer solve.
const CubeBars = () => (
  <div className="cube-bars">
    {CUBE.map(([e, , a]) => (
      <div key={e}>
        <b>{a}</b>
        <i style={{ height: `${(Number(a) / 36) * 100}%` }} />
        <span>{e === "3x3 one-handed" ? "OH" : e.replace("Pyraminx", "Pyra")}</span>
      </div>
    ))}
  </div>
);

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
      <section className="landing">
        <p className="happening">
          <span className="pulse-dot" aria-hidden="true" />
          <b>RIGHT NOW:</b> teaching a <a href="#duck">duck robot</a> to walk <i>|</i> wiring a snack cabinet lock <i>|</i> planning a tremor spoon
        </p>
        <div className="bento">
          <div className="side rise" style={{ animationDelay: ".1s" }}>
            <article className="tile lead">
              <div className="visual"><Tremor /></div>
              <div className="text">
                <h2>{pageHref("spoon") ? <a href={pageHref("spoon")}>Tremor-cancelling spoon</a> : "Tremor-cancelling spoon"}</h2>
                <p>My pick for Science Fair 2027: take out the shake without fighting the movement you meant to make.</p>
              </div>
            </article>
            <div className="duo">
              <a className="tile" href={pageHref("busscript") ?? BUSSCRIPT}>
                <div className="visual figure"><b>CAN</b><span>bus analyzer</span></div>
                <div className="text"><h2>Busscript</h2></div>
              </a>
              <a className="tile" href={pageHref("lock") ?? "#experience"}>
                <div className="visual figure light"><b>12 V</b><span>latch, opened by phone</span></div>
                <div className="text"><h2>Snack cabinet lock</h2></div>
              </a>
            </div>
          </div>

          <section className="me sea rise">
            <img className="portrait" src={media("duck_photo.jpg")} alt="My two-legged robot with a white 3D-printed head and lattice body" />
            <p className="eyebrow">Robotics &amp; Software</p>
            <h1 className="underlined">Vihaan Mehta</h1>
            <p className="blurb">
              Hello! I'm an 8th grader interested in robotics, aerospace and software. I build things to find out how they move,
              and I compete in taekwondo, math and speedcubing. Feel free to take a look.
            </p>
            <div className="actions">
              <a className="btn solid" href="#duck">See the robot</a>
              <a className="btn" href="#experience">Browse projects</a>
              <a className="btn" href={GITHUB}>GitHub</a>
            </div>
          </section>

          <div className="side rise" style={{ animationDelay: ".2s" }}>
            <a className="tile lead" href="#duck">
              <div className="visual">
                <video autoPlay muted loop playsInline poster={media("duck_walk.jpg")} aria-label="The duck robot walking in simulation">
                  <source src={media("duck_walk.mp4")} type="video/mp4" />
                </video>
                <span className="badge">Walking in simulation</span>
              </div>
              <div className="text">
                <p className="eyebrow">Open Duck Mini | 2026</p>
                <h2>Teaching a duck to walk</h2>
              </div>
            </a>
            <article className="tile">
              <div className="visual"><CubeBars /></div>
              <div className="text">
                <p className="eyebrow">Best averages, seconds</p>
                <h2><a href={pageHref("cubing") ?? "#experience"}>Speedcubing</a></h2>
              </div>
            </article>
          </div>
        </div>
        <Bars />
      </section>
      <Timeline />
    </>
  );
}

const CURRENT: [id: string, image: string | null, steps: [state: "In progress" | "Next", text: string][]][] = [
  ["duck", "duck_photo.jpg", [["In progress", "Training and testing walking in simulation"], ["In progress", "Bench-testing a replacement motion sensor"], ["Next", "Fix the simulated joint limits and retest"]]],
  ["lock", null, [["In progress", "Controller for the reader, display and 12 V latch"], ["Next", "Finish the cabinet"]]],
];

const Tags = ({ p }: { p: Project }) => (
  <p className="tags">
    {p.tags.map((t, i) => <span key={t} className={i === p.tags.length - 1 ? `k-${p.kind}` : undefined}>{t}</span>)}
  </p>
);

const Links = ({ p }: { p: Project }) =>
  p.links ? <p className="links">{p.links.map(([l, h]) => <a className="btn solid" key={h} href={h}>{l}</a>)}</p> : null;

// The title links to the project page, when there is one, and the link stretches over the whole card.
const Title = ({ p }: { p: Project }) => {
  const href = pageHref(p.id);
  return <h3>{href ? <a className="more" href={href}>{p.name} <span aria-hidden="true">→</span></a> : p.name}</h3>;
};

const Card = ({ p }: { p: Project }) => (
  <article className="panel card">
    <p className="eyebrow">{p.when}</p>
    <Title p={p} />
    <p className="dim">{p.what}</p>
    <Tags p={p} />
    <Links p={p} />
  </article>
);

const pick = (ids: string[]) => ids.map((id) => PROJECTS.find((p) => p.id === id)!);

const More = () => (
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
      {pageHref("cubing") && <p><a className="btn solid" href={pageHref("cubing")}>Speedcubing page</a></p>}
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

const Experience = () => (
  <>
    <section className="deep d0">
      <div className="wrap">
        <h1 className="underlined">Experience + Projects</h1>
        <h2>Current</h2>
        <div className="pair">
          {CURRENT.map(([id, image, steps]) => {
            const p = pick([id])[0];
            return (
              <article className="panel current" key={id}>
                {image
                  ? <img src={media(image)} alt="" />
                  : <div className="figure"><b>{p.fact[0]}</b><span>{p.fact[1]}</span></div>}
                <div>
                  <p className="eyebrow">{p.when === "Now" ? "2026 to present" : `${p.when} to present`}</p>
                  <Title p={p} />
                  <p className="dim">{p.what}</p>
                  <ul className="steps">
                    {steps.map(([s, t]) => <li key={t} className={s === "Next" ? "next" : ""}><small>{s}</small>{t}</li>)}
                  </ul>
                  <Tags p={p} />
                  <Links p={p} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <section className="deep d1">
      <div className="wrap">
        <h2>Software</h2>
        <div className="grid">{pick(["busscript", "asl", "drone", "eduai", "volt", "leap"]).map((p) => <Card key={p.id} p={p} />)}</div>
      </div>
    </section>
    <section className="deep d2">
      <div className="wrap">
        <h2>Research, aerospace and business</h2>
        <div className="grid">{pick(["spoon", "arm", "bike", "brain", "rocket", "print", "tags"]).map((p) => <Card key={p.id} p={p} />)}</div>
      </div>
    </section>
    <section className="deep d3">
      <div className="wrap">
        <h2>Awards and skills</h2>
        <More />
      </div>
    </section>
  </>
);

const Taekwondo = () => (
  <div className="wrap">
    <h1 className="underlined">Taekwondo</h1>
    <p className="lead">1st Dan black belt. I've trained at Exceed Martial Arts Center since summer 2019 and competed more than 50 times.</p>
    <ol className="years">
      {TKD.map(([y, r]) => (
        <li key={y}>
          <h2>{y}</h2>
          <ul>{r.map((x) => <li key={x}>{x}</li>)}</ul>
        </li>
      ))}
    </ol>
  </div>
);

const Duck = () => (
  <div className="wrap duck">
    <h1 className="underlined">Teaching a duck to walk</h1>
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
  const [{ page, id }, setRoute] = useState<Route>(fromHash);
  useEffect(() => {
    const on = () => { setRoute(fromHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  return (
    <div className={page === "home" ? "site" : "site sea"}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
      <header className="nav">
        <a className="name" href="#home">Vihaan Mehta</a>
        <nav aria-label="Pages">
          {PAGES.map(([key, label]) => (
            <a key={key} href={`#${key}`} aria-current={page === key || (page === "project" && key === "experience") ? "page" : undefined}>{label}</a>
          ))}
          <a className="pill" href={GITHUB}>GitHub ↗</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} key={`${page}/${id ?? ""}`}>
        {page === "home" && <Home />}
        {page === "experience" && <Experience />}
        {page === "taekwondo" && <Taekwondo />}
        {page === "duck" && (PROJECT_PAGES.duck ? <ProjectPage data={PROJECT_PAGES.duck} /> : <Duck />)}
        {page === "project" && <ProjectPage data={PROJECT_PAGES[id!]} />}
      </main>
      {page !== "home" && <Bars />}
      <footer>
        <span className="eyebrow">Find me:</span>
        <a href={GITHUB}>GitHub</a>
        <a href={BUSSCRIPT}>Busscript</a>
        <span>Vihaan Mehta, San Jose, California</span>
      </footer>
    </div>
  );
}
