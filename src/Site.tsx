import { useEffect, useState } from "react";
import "./site.css";
import { Airport } from "./Airport";
import { BusScope } from "./BusScope";
import { Heading, Plane } from "./air";
import { CUBE, PROJECTS, TKD } from "./data";
import { ExperiencePage, PageHead, ProjectsPage, pick } from "./Pages";
import { ProjectPage } from "./ProjectPage";
import { PROJECT_PAGES, pageHref } from "./projects";

const PAGES = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["speedcubing", "Speedcubing"],
  ["taekwondo", "Taekwondo"],
] as const;
type Page = (typeof PAGES)[number][0];
type Route = { page: Page | "project"; id?: string };

// Addresses from earlier versions of the site still work.
const OLD: Record<string, Page> = { awards: "experience", about: "experience" };
const RESUME = `${import.meta.env.BASE_URL}Vihaan_Mehta_Resume.pdf`;
const EMAIL = "vihaanmehta3102@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/vihaankmehta";
const fromHash = (): Route => {
  const h = window.location.hash.replace("#", "");
  if (h === "duck") return { page: "project", id: "duck" };
  if (h === "project/cubing") return { page: "speedcubing" };
  if (h.startsWith("project/")) {
    const id = h.slice("project/".length);
    return Object.prototype.hasOwnProperty.call(PROJECT_PAGES, id) ? { page: "project", id } : { page: "projects" };
  }
  return { page: PAGES.find(([id]) => id === h)?.[0] ?? OLD[h] ?? "home" };
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
const GITHUB = "https://github.com/vihaankmehta";
const BUSSCRIPT = "https://vihaankmehta.github.io/busscript.github.io/";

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

function Home() {
  return (
    <>
      <section className="landing">
        <div className="bento">
          <div className="side rise" style={{ animationDelay: ".1s" }}>
            <article className="tile lead">
              <div className="visual"><img className="shot cover" src={media("spoon/v2-angle.jpg")} alt="The SteadySpoon prototype" /></div>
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
              <a className="tile" href={pageHref("asl") ?? "#projects"}>
                <div className="visual"><img className="shot left" src={media("asl/interface.png")} alt="Gestura's sign to text screen, with a camera view and a vocabulary of 2,700+ signs" /></div>
                <div className="text"><h2>Gestura</h2></div>
              </a>
            </div>
          </div>

          <section className="me sea rise">
            <img className="portrait" src={media("me.jpg")} alt="Vihaan Mehta" />
            <p className="eyebrow">Robotics &amp; Software</p>
            <h1>Vihaan Mehta</h1>
            <p className="blurb">
              Hello! I'm a rising high schooler interested in robotics, aerospace and software. I also compete in taekwondo,
              math and speedcubing. Feel free to take a look!
            </p>
            <div className="actions">
              <a className="btn solid" href="#projects">Browse projects</a>
              <a className="btn" href={RESUME} download>Download resume</a>
            </div>
            <dl className="stats">
              <div><dt>Independent projects</dt><dd>{PROJECTS.filter((p) => p.id !== "eduai" && p.id !== "brain").length}</dd></div>
              <div><dt>Research awards</dt><dd>3</dd></div>
            </dl>
          </section>

          <div className="side rise" style={{ animationDelay: ".2s" }}>
            <a className="tile lead" href="#project/duck">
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
                <h2><a href="#speedcubing">Speedcubing</a></h2>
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
        <a className="panel current" href="#project/duck">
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
    <PageHead label="Sport" title="Taekwondo">1st Dan black belt. I've trained at Exceed Martial Arts Center since summer 2019, and competed over 50 times. I also assist the youngest class, aged 4-6.</PageHead>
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
          <a className="pill" href={RESUME} download>Resume ↓</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} key={`${page}/${id ?? ""}`}>
        {page === "home" && <Home />}
        {page === "projects" && <ProjectsPage />}
        {page === "experience" && <ExperiencePage />}
        {page === "taekwondo" && <Taekwondo />}
        {page === "speedcubing" && <ProjectPage data={PROJECT_PAGES.cubing} top />}
        {page === "project" && <ProjectPage data={PROJECT_PAGES[id!]} />}
      </main>
      {page !== "home" && <Airport />}
      <footer>
        <div className="foot-in">
          <p className="eyebrow">Get in touch</p>
          <ul className="foot-links">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={LINKEDIN}>linkedin.com/in/vihaankmehta</a></li>
            <li><a href={GITHUB}>github.com/vihaankmehta</a></li>
          </ul>
          <div className="foot-base">
            <span>Vihaan Mehta | San Jose, California</span>
            <nav aria-label="Footer">{PAGES.map(([key, label]) => <a key={key} href={`#${key}`}>{label}</a>)}</nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
