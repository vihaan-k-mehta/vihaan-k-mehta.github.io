import type { ReactNode } from "react";
import { Heading } from "./air";
import { CUBE, MATH, PROJECTS, type Project } from "./data";
import { PROJECT_PAGES, pageHref } from "./projects";
import { Timeline } from "./Timeline";

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const pick = (ids: string[]) => ids.map((id) => PROJECTS.find((p) => p.id === id)!);

// The top of a page: a small label, the title on its banner, and a line under it.
export const PageHead = ({ label, title, children }: { label: string; title: string; children: ReactNode }) => (
  <header className="page-head">
    <p className="eyebrow marked">{label}</p>
    <Heading text={title} />
    <p className="lead">{children}</p>
  </header>
);

const Tags = ({ p }: { p: Project }) => (
  <p className="tags">
    {p.tags.map((t, i) => <span key={t} className={i === p.tags.length - 1 ? `k-${p.kind}` : undefined}>{t}</span>)}
  </p>
);

const CURRENT: [id: string, image: string, steps: [state: "In progress" | "Next", text: string][]][] = [
  ["duck", "duck_photo.jpg", [["In progress", "Training and testing walking in simulation"], ["In progress", "Bench-testing a replacement motion sensor"], ["Next", "Fix the simulated joint limits and retest"]]],
  ["spoon", "spoon/v2-angle.jpg", [["In progress", "Working on it for Science Fair 2027"], ["Next", "Test it on a motorized rig instead of on people"]]],
];

// Pictures beside the project rows. A project without one shows its big number instead.
const THUMB: Record<string, string> = {
  busscript: "busscript/trace.png",
  volt: "volt/start.jpg",
  eduai: "eduai/overview.png",
  asl: "asl/poster.jpg",
  drone: "drone/fair-board.jpg",
  lock: "lock/screens.png", leap: "leapline/home.png",
};
const FAIR = new Set(["asl", "drone"]);

// Newest first. Projects with no date are at the end.
const SOFTWARE = ["busscript", "volt", "eduai", "asl", "drone", "leap"];
const OTHER = ["lock", "tags", "brain", "rocket", "print"];

const Entry = ({ p }: { p: Project }) => {
  const href = pageHref(p.id);
  return (
    <li className="panel entry">
      {THUMB[p.id]
        ? <img className={p.id === "lock" ? "left" : undefined} src={media(THUMB[p.id])} alt="" loading="lazy" />
        : <div className="figure" aria-hidden="true"><b>{p.fact[0]}</b><span>{p.fact[1]}</span></div>}
      <div>
        <p className="eyebrow">{PROJECT_PAGES[p.id]?.dates ?? p.when}</p>
        <h3>
          {FAIR.has(p.id) && <span className="star" role="img" aria-label="Science fair project">★</span>}
          {href ? <a href={href}>{p.name}</a> : p.name}
        </h3>
        <Tags p={p} />
        <p className="dim">{p.what}</p>
        {(href || p.links) && (
          <p className="links">
            {href && <a className="btn solid" href={href}>Read more</a>}
            {p.links?.map(([l, h]) => <a className="btn" key={h} href={h}>{l}</a>)}
          </p>
        )}
      </div>
    </li>
  );
};

export const ProjectsPage = () => (
  <>
    <section className="deep d0">
      <div className="wrap">
        <PageHead label="In the hangar" title="Projects">What I'm working on now, then everything else. A ★ marks a science fair project.</PageHead>
        <Heading as="h2" text="Current" />
        <div className="pair">
          {CURRENT.map(([id, image, steps]) => {
            const p = pick([id])[0];
            const href = pageHref(id);
            return (
              <article className="panel current" key={id}>
                <img src={media(image)} alt="" />
                <div>
                  <p className="eyebrow">{p.when === "Now" ? "2026 to present" : p.when}</p>
                  <h3>{href ? <a className="more" href={href}>{p.name} <span aria-hidden="true">→</span></a> : p.name}</h3>
                  <p className="dim">{p.what}</p>
                  <ul className="steps">
                    {steps.map(([s, t]) => <li key={t} className={s === "Next" ? "next" : ""}><small>{s}</small>{t}</li>)}
                  </ul>
                  <Tags p={p} />
                  {p.links && <p className="links">{p.links.map(([l, h]) => <a className="btn solid" key={h} href={h}>{l}</a>)}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <section className="deep d1">
      <div className="wrap">
        <Heading as="h2" text="Software" />
        <ul className="entries">{pick(SOFTWARE).map((p) => <Entry key={p.id} p={p} />)}</ul>
      </div>
    </section>
    <section className="deep d2">
      <div className="wrap">
        <Heading as="h2" text="Research, aerospace and business" />
        <ul className="entries">{pick(OTHER).map((p) => <Entry key={p.id} p={p} />)}</ul>
      </div>
    </section>
  </>
);

type Line = [what: string, when?: string];

const Honor = ({ kind, field, title, wide, children }: { kind: string; field: string; title: string; wide?: boolean; children: ReactNode }) => (
  <article className={`honor k-${kind}${wide ? " wide" : ""}`}>
    <p className="field">{field}</p>
    <h3>{title}</h3>
    {children}
  </article>
);

// A named list of results, each with its year beside it.
const Lines = ({ name, lines, cloud }: { name?: string; lines: Line[]; cloud?: boolean }) => (
  <>
    {name && <h4>{name}</h4>}
    <ul className={cloud ? "cloud" : undefined}>
      {lines.map(([what, when]) => <li key={what}><span>{what}</span>{when && <em>{when}</em>}</li>)}
    </ul>
  </>
);

// "Honor Roll (7th grade)" becomes the result and its year.
const math: Line[] = MATH.map((m) => {
  const [, what, when] = m.match(/^(.*?)(?: \((.*)\))?$/)!;
  return [what, when];
});

export const ExperiencePage = () => (
  <>
    <section className="deep d0">
      <div className="wrap">
        <PageHead label="Logbook" title="Experience">Awards and skills, then a flight log of when everything happened.</PageHead>
        <div className="honors">
          <Honor kind="software" field="Engineering research" title="Science fair" wide>
            <Lines name="Synopsys Science Fair" lines={[["3rd place, real-time ASL translator", "2026"], ["3rd place, DisasterConnect", "2025"]]} />
            <Lines name="Special award" lines={[["IEEE Electrotechnology Award, ASL translator", "2026"]]} />
          </Honor>
          <Honor kind="sport" field="Sport" title="Taekwondo" wide>
            <Lines name="Rank" lines={[["1st Dan black belt"]]} />
            <Lines name="California State" lines={[["Champion, gold", "2024"], ["Bronze", "2022, 2023, 2025, 2026"]]} />
            <Lines name="AAU Nationals" lines={[["Qualified", "2022 to 2026"], ["5th in poomsae", "2023, 2024, 2025"], ["5th in sparring", "2025"]]} />
            <p className="links"><a className="btn solid" href="#taekwondo">All results</a></p>
          </Honor>
          <Honor kind="other" field="Math" title="Contests">
            <Lines lines={math} />
          </Honor>
          <Honor kind="robot" field="Speedcubing" title="Best times">
            <table>
              <thead><tr><th scope="col">Event</th><th scope="col">Single (s)</th><th scope="col">Average (s)</th></tr></thead>
              <tbody>{CUBE.map(([e, s, a]) => <tr key={e}><th scope="row">{e}</th><td>{s}</td><td>{a}</td></tr>)}</tbody>
            </table>
            <p className="note">Five official World Cube Association competitions. I can also solve 4x4, 5x5, Square-1, Megaminx, Mirror Cube, 3x3 blindfolded and a lot of shape-shifting puzzles.</p>
            {pageHref("cubing") && <p className="links"><a className="btn solid" href={pageHref("cubing")}>Speedcubing page</a></p>}
          </Honor>
          <Honor kind="sport" field="Teaching and teams" title="With other people">
            <Lines name="Taekwondo" lines={[["Helping teach children ages 4 to 6", "Saturdays"]]} />
            <Lines name="ARC rocketry team" lines={[["Design and recovery", "lead"], ["Construction and launch preparation"]]} />
          </Honor>
          <Honor kind="software" field="Code and languages" title="What I write and speak" wide>
            <Lines name="Code" cloud lines={[["Python"], ["Lua"], ["Luau"], ["MIT App Inventor"], ["Java", "learning"]]} />
            <Lines name="Languages" lines={[["English", "fluent"], ["Mandarin Chinese", "conversational"], ["Hindi", "strong listening, conversational speaking"]]} />
          </Honor>
          <Honor kind="robot" field="Interests" title="What I read about" wide>
            <Lines cloud lines={["Aerospace", "Rocketry", "Drones", "Artificial intelligence", "Computer vision", "How people learn", "Psychology", "Engineering design", "Entrepreneurship", "Electric bikes", "Mountain biking", "Automation"].map((t) => [t])} />
          </Honor>
        </div>
      </div>
    </section>
    <Timeline />
  </>
);
