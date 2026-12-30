import { useEffect, useState } from "react";
import "./site.css";
import { Airport } from "./Airport";
import { BusScope } from "./BusScope";
import { Heading, Plane } from "./air";
import { CUBE, TKD } from "./data";
import { ExperiencePage, PageHead, ProjectsPage, pick } from "./Pages";
import { GitHubMark } from "./ProjectList";
import { ProjectPage } from "./ProjectPage";
import { PROJECT_PAGES, pageHref } from "./projects";

const PAGES = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["duck", "Duck robot"],
  ["taekwondo", "Taekwondo"],
] as const;
type Page = (typeof PAGES)[number][0];
type Route = { page: Page | "project"; id?: string };

// Addresses from earlier versions of the site still work.
const OLD: Record<string, Page> = { awards: "experience", about: "experience" };
const fromHash = (): Route => {
  const h = window.location.hash.replace("#", "");
  if (h.startsWith("project/")) {
    const id = h.slice("project/".length);
    return Object.prototype.hasOwnProperty.call(PROJECT_PAGES, id) ? { page: "project", id } : { page: "projects" };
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

// A rocket, for badges.
const RocketIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M12 1c3.500 2.500 5 6 5 10v6H7v-6c0-4 1.500-7.500 5-10Zm0 7a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400ZM6 12l-3 5v5l3-3Zm12 0 3 5v5l-3-3ZM9.500 18h5L12 23Z" />
  </svg>
);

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
          <b>FLIGHT STATUS:</b> teaching a <a href="#duck">duck robot</a> to walk <i>|</i> working on SteadySpoon
        </p>
        <div className="bento">
          <div className="side rise" style={{ animationDelay: ".1s" }}>
            <article className="tile lead">
              <div className="visual"><Tremor /></div>
              <div className="text">
                <h2>{pageHref("spoon") ? <a href={pageHref("spoon")}>{pick(["spoon"])[0].name}</a> : pick(["spoon"])[0].name}</h2>
                <p>My Science Fair 2027 project: take out the shake without fighting the movement you meant to make.</p>
              </div>
            </article>
            <div className="duo">
              <a className="tile" href={pageHref("busscript") ?? BUSSCRIPT}>
                <div className="visual"><BusScope /></div>
                <div className="text"><h2>Busscript</h2></div>
              </a>
              <a className="tile" href={pageHref("eduai") ?? "#projects"}>
                <div className="visual"><img className="shot" src={media("eduai/overview.png")} alt="EduAI's home screen for a teacher" /></div>
                <div className="text"><h2>EduAI</h2></div>
              </a>
            </div>
          </div>

          <section className="me sea rise">
            <img className="portrait" src={media("duck_photo.jpg")} alt="My two-legged robot with a white 3D-printed head and lattice body" />
            <p className="eyebrow">Robotics &amp; Software</p>
            <h1>Vihaan Mehta</h1>
            <p className="blurb">
              Hello! I'm an 8th grader interested in robotics, aerospace and software. I build things to find out how they move,
              and I compete in taekwondo, math and speedcubing. Feel free to take a look.
            </p>
            <div className="actions">
              <a className="btn solid" href="#duck">See the robot</a>
              <a className="btn" href="#projects">Browse projects</a>
              <a className="btn" href={GITHUB}>GitHub</a>
            </div>
            <dl className="stats">
              <div><dt>3rd places at Synopsys</dt><dd>2</dd></div>
              <div><dt>Taekwondo black belt</dt><dd>1st Dan</dd></div>
              <div><dt>Cubing competitions</dt><dd>5</dd></div>
            </dl>
          </section>

          <div className="side rise" style={{ animationDelay: ".2s" }}>
            <a className="tile lead" href="#duck">
              <div className="visual">
                <video autoPlay muted loop playsInline poster={media("duck_walk.jpg")} aria-label="The duck robot walking in simulation">
                  <source src={media("duck_walk.mp4")} type="video/mp4" />
                </video>
                <span className="badge"><RocketIcon />Walking in simulation</span>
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
        <Airport />
      </section>
      <CurrentWork />
    </>
  );
}

// The two things on my bench now.
const CurrentWork = () => (
  <section className="now" aria-labelledby="cw">
    <div className="inner">
      <Heading as="h2" id="cw" text="Current work" />
      <div className="pair">
        <a className="panel current" href="#duck">
          <div className="two">
            <figure>
              <img src={media("duck/real.jpg")} alt="My duck robot with its white 3D-printed head and lattice body, seen from the side" />
              <figcaption>Robot</figcaption>
            </figure>
            <figure>
              <video autoPlay muted loop playsInline poster={media("duck_skate.jpg")} aria-label="The duck robot skating in simulation">
                <source src={media("duck_skate.mp4")} type="video/mp4" />
              </video>
              <figcaption>Skating, in simulation</figcaption>
            </figure>
          </div>
          <div>
            <h3>{pick(["duck"])[0].name}</h3>
            <p className="dim">{pick(["duck"])[0].what}</p>
          </div>
        </a>
        <article className="panel current">
          <div className="two">
            <figure>
              <img src={media("spoon/v1-gimbal.jpg")} alt="Version 1 of the spoon: a white geared gimbal with one servo on a black handle" />
              <figcaption>Version 1</figcaption>
            </figure>
            <figure>
              <img src={media("spoon/v2-angle.jpg")} alt="Version 2 of the spoon: a black handle with its wiring, two servos and a black spoon" />
              <figcaption>Version 2</figcaption>
            </figure>
          </div>
          <div>
            <h3>{pick(["spoon"])[0].name}</h3>
            <p className="dim">{pick(["spoon"])[0].what}</p>
            <p className="credit">
              Version 1 gimbal design: Gear Driven 2-DOF Pan-Tilt Servo Gimbal,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
);

const Taekwondo = () => (
  <div className="wrap">
    <PageHead label="Sport" title="Taekwondo">1st Dan black belt. I've trained at Exceed Martial Arts Center since summer 2019 and competed more than 50 times.</PageHead>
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
    <Heading text="Teaching a duck to walk" />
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
            <a key={key} href={`#${key}`} aria-current={page === key || (page === "project" && key === "projects") ? "page" : undefined}>{label}<span className="trail" aria-hidden="true"><i /><Plane /></span></a>
          ))}
          <a className="pill" href={GITHUB}>GitHub ↗</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} key={`${page}/${id ?? ""}`}>
        {page === "home" && <Home />}
        {page === "projects" && <ProjectsPage />}
        {page === "experience" && <ExperiencePage />}
        {page === "taekwondo" && <Taekwondo />}
        {page === "duck" && (PROJECT_PAGES.duck ? <ProjectPage data={PROJECT_PAGES.duck} /> : <Duck />)}
        {page === "project" && <ProjectPage data={PROJECT_PAGES[id!]} />}
      </main>
      {page !== "home" && <Airport />}
      <footer>
        <div className="foot-in">
          <p className="eyebrow marked">Get in touch</p>
          <p className="foot-row">
            <a className="foot-pill" href={BUSSCRIPT}>Busscript</a>
            <a className="foot-icon" href={GITHUB} aria-label="GitHub"><GitHubMark /></a>
          </p>
          <div className="foot-base">
            <span>{new Date().getFullYear()} Vihaan Mehta, San Jose, California</span>
            <nav aria-label="Footer">{PAGES.map(([key, label]) => <a key={key} href={`#${key}`}>{label}</a>)}</nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
