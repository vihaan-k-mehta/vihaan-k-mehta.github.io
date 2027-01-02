import type { ReactNode } from "react";
import { Heading } from "./air";
import { CUBE, MATH, PROJECTS, type Project } from "./data";
import { pageHref } from "./projects";
import { ProjectList } from "./ProjectList";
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
    {p.tags.map((t, i) => <span key={t} className={i === 0 ? `k-${p.kind}` : undefined}>{t}</span>)}
  </p>
);

const CURRENT: [id: string, image: string, when: string][] = [
  ["duck", "duck_photo.jpg", "To present in 2026"],
  ["spoon", "spoon/v2-angle.jpg", "Science Fair 2027"],
];

export const ProjectsPage = () => (
  <>
    <header className="pl-wrap pl-head">
      <Heading text="Projects" />
    </header>
    <section className="pl-sec">
      <div className="pl-wrap">
        <h2 className="pl-sub">Current</h2>
        <div className="pair">
          {CURRENT.map(([id, image, when]) => {
            const p = pick([id])[0];
            const href = pageHref(id);
            return (
              <article className="panel current" key={id}>
                <img src={media(image)} alt="" />
                <div>
                  <p className="eyebrow">{when}</p>
                  <h3>{p.name}</h3>
                  <p className="dim">{p.what}</p>
                  <Tags p={p} />
                  {href && <p className="links"><a className="btn solid" href={href}>Project page</a></p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <section className="pl-sec pl-last">
      <div className="pl-wrap"><ProjectList /></div>
    </section>
  </>
);

type Line = [what: string, when?: string];

const Honor = ({ kind, field, title, wide, full, tint, children }: { kind: string; field: string; title?: string; wide?: boolean; full?: boolean; tint?: boolean; children: ReactNode }) => (
  <article className={`honor k-${kind}${wide ? " wide" : ""}${full ? " full" : ""}${tint ? " tint" : ""}`}>
    <p className="field">{field}</p>
    {title && <h3>{title}</h3>}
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
    <Timeline />
    <section className="deep d0">
      <div className="wrap">
        <div className="honors">
          <div className="stack">
            <Honor kind="software" field="Engineering research">
              <Lines name="Synopsys Science Fair" lines={[["3rd place, real-time ASL translator", "2026"], ["3rd place, DisasterConnect", "2025"]]} />
              <Lines name="Special award" lines={[["IEEE Electrotechnology Award, ASL translator", "2026"]]} />
            </Honor>
            <Honor kind="other" field="ARC rocketry team | 2026">
              <Lines cloud lines={[["Design and recovery lead"], ["Construction and launch preparation"]]} />
            </Honor>
          </div>
          <Honor kind="other" field="Math contests">
            <Lines lines={math} />
          </Honor>
          <Honor kind="software" field="Code and languages" title="What I write and speak" wide>
            <Lines name="Code" cloud lines={[["Python"], ["Lua"], ["Luau"], ["MIT App Inventor"], ["Java", "learning"]]} />
            <Lines name="Languages" lines={[["English", "fluent"], ["Mandarin Chinese", "conversational"], ["Hindi", "strong listening, conversational speaking"]]} />
          </Honor>
          <Honor kind="robot" field="Interests" title="What I read about" wide>
            <Lines cloud lines={["Aerospace", "Rocketry", "Drones", "Artificial intelligence", "Computer vision", "How people learn", "Psychology", "Engineering design", "Entrepreneurship", "Electric bikes", "Mountain biking", "Automation"].map((t) => [t])} />
          </Honor>
          <Honor kind="robot" field="Speedcubing best times" full tint>
            <table>
              <thead><tr><th scope="col">Event</th><th scope="col">Single (s)</th><th scope="col">Average (s)</th></tr></thead>
              <tbody>{CUBE.map(([e, s, a]) => <tr key={e}><th scope="row">{e}</th><td>{s}</td><td>{a}</td></tr>)}</tbody>
            </table>
            <p className="note">I have competed in 5 official World Cube Association competitions. I can also solve 4x4, 5x5, Square-1, Megaminx, Mirror Cube, 3x3 blindfolded and a handful of shape-shifting puzzles.</p>
            <p className="links"><a className="btn solid" href="#speedcubing">Speedcubing page</a></p>
          </Honor>
          <Honor kind="sport" field="Taekwondo" full>
            <Lines name="Rank" lines={[["1st Dan black belt", "2019 to present"]]} />
            <Lines name="California State" lines={[["Champion, gold", "2024"], ["Bronze", "2022, 2023, 2025, 2026"]]} />
            <Lines name="AAU Nationals" lines={[["Qualified", "2022 to 2026"], ["5th in poomsae", "2023, 2024, 2025"], ["5th in sparring", "2025"]]} />
            <p className="links"><a className="btn solid" href="#taekwondo">All results</a></p>
          </Honor>
        </div>
      </div>
    </section>
  </>
);
