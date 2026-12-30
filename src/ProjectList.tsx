import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from "react";
import { Heading, Plane } from "./air";
import { PROJECTS, type Project } from "./data";
import { PROJECT_PAGES, pageHref } from "./projects";

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
const GITHUB = "https://github.com/vihaan-k-mehta";
const BUSSCRIPT = "https://vihaan-k-mehta.github.io/busscript.github.io/";

export const GitHubMark = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.360.09 2 .27c1.530-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const Out = ({ href, children, ...rest }: { href: string; children: ReactNode; className?: string; "aria-label"?: string }) => (
  <a href={href} {...(href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })} {...rest}>{children}</a>
);

type Pill = [label: string, href: string];
type Row = { id: string; repo?: string; picture?: string; contain?: boolean; at?: string; pills?: Pill[] };

// Newest first. The featured one leads whatever its date, and projects with no date are at the end.
const ROWS: Row[] = [
  { id: "asl", repo: "asl-translator", picture: "asl/poster.jpg", contain: true, pills: [["Poster", media("asl/poster.jpg")]] },
  { id: "leap", repo: "leapline", picture: "leapline/home.png", at: "0 0" },
  { id: "busscript", picture: "busscript/trace.png", at: "0 0", pills: [["Download", BUSSCRIPT]] },
  { id: "lock", picture: "lock/screens.png", contain: true },
  { id: "volt", repo: "voltforge", picture: "volt/start.jpg" },
  { id: "eduai", repo: "eduai-app", picture: "eduai/overview.png", at: "0 0" },
  { id: "drone", picture: "drone/fair-board.jpg", at: "50% 0", pills: [["Fair board", media("drone/fair-board.jpg")]] },
  { id: "tags" },
  { id: "brain" },
  { id: "rocket" },
  { id: "print" },
];
const STARS = new Set(["asl", "drone"]);

const text = (p: Project) => {
  const mark = "more than 2,700 words";
  const [before, after] = p.what.split(mark);
  return after === undefined ? p.what : <>{before}<mark>{mark}</mark>{after}</>;
};

// Hovering or focusing the rocketry row turns the page to night. A tap on a phone must not.
const night = (on: boolean) => (e: SyntheticEvent<HTMLElement>) => {
  if (window.matchMedia("(hover: hover)").matches) e.currentTarget.closest(".site")?.classList.toggle("pl-night", on);
};
const NIGHT = { tabIndex: 0, onMouseEnter: night(true), onMouseLeave: night(false), onFocus: night(true), onBlur: night(false) };

const ProjectRow = ({ row, feature }: { row: Row; feature: boolean }) => {
  const p = PROJECTS.find((x) => x.id === row.id)!;
  const page = pageHref(row.id);
  const pills: Pill[] = [...(page ? [["Project page", page] as Pill] : []), ...(row.pills ?? [])];
  return (
    <li className={`pl-row${feature ? " is-feature" : ""}${row.repo ? " has-repo" : ""}`} data-id={row.id} {...(row.id === "rocket" ? NIGHT : {})}>
      {row.picture
        ? <img className={`pl-thumb${row.contain ? " is-contain" : ""}`} style={row.at ? { objectPosition: row.at } : undefined} src={media(row.picture)} alt="" loading="lazy" />
        : <div className="pl-thumb pl-number" aria-hidden="true"><b>{p.fact[0]}</b><span>{p.fact[1]}</span></div>}
      <div className="pl-body">
        <p className="pl-date">{PROJECT_PAGES[p.id]?.dates ?? p.when}</p>
        <h3>
          {STARS.has(p.id) && <span className="star" role="img" aria-label="Science fair project" title="Science fair project">★</span>}
          {page ? <a href={page}>{p.name}</a> : p.name}
        </h3>
        <p className="pl-badges">
          {p.tags.map((t, i) => <span key={t} className={`pl-badge${i === p.tags.length - 1 ? ` k-${p.kind}` : ""}`}>{t}</span>)}
        </p>
        <p className="pl-text">{text(p)}</p>
        {pills.length > 0 && (
          <p className="pl-links">
            {pills.map(([label, href], i) => <Out key={label} className={`pl-link${feature && i === 0 ? " is-main" : ""}`} href={href}>{label} →</Out>)}
          </p>
        )}
      </div>
      {row.repo && <Out className="pl-repo" href={`${GITHUB}/${row.repo}`} aria-label={`View ${p.name} on GitHub`}><GitHubMark /></Out>}
    </li>
  );
};

export function ProjectList() {
  const list = useRef<HTMLUListElement>(null);

  // Rows slide in as they are scrolled to. With reduced motion none is ever hidden.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = [...list.current!.querySelectorAll(".pl-row")];
    const view = new IntersectionObserver((seen) => seen.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.remove("pl-wait");
      view.unobserve(e.target);
    }), { threshold: 0.12 });
    rows.forEach((r) => { r.classList.add("pl-wait"); view.observe(r); });
    return () => { view.disconnect(); rows.forEach((r) => r.classList.remove("pl-wait")); };
  }, []);

  // Leaving the page does not fire mouseleave, so take the night away here.
  useEffect(() => () => { document.querySelector(".site")?.classList.remove("pl-night"); }, []);

  return (
    <>
      <ul className="pl-list" ref={list}>{ROWS.map((row, i) => <ProjectRow key={row.id} row={row} feature={i === 0} />)}</ul>
      <p className="pl-key"><span className="star" aria-hidden="true">★</span>= science fair project</p>
    </>
  );
}

type ShowcaseProps = {
  mirrored?: boolean; cover: string; alt: string; hint: string; eyebrow: string; title: string; text: string;
  button: string; small?: ReactNode; bar: string; open: string; children: ReactNode;
};

// A tilted picture beside a few words. Either opens a viewer over the page.
function Showcase({ mirrored, cover, alt, hint, eyebrow, title, text, button, small, bar, open, children }: ShowcaseProps) {
  const viewer = useRef<HTMLDialogElement>(null);
  const show = () => viewer.current?.showModal();
  const close = () => viewer.current?.close();
  return (
    <div className={`pl-feature${mirrored ? " is-mirrored" : ""}`}>
      <button type="button" className="pl-cover" onClick={show}>
        <img src={media(cover)} alt={alt} loading="lazy" />
        <span className="pl-hint" aria-hidden="true">{hint}</span>
      </button>
      <div className="pl-feature-text">
        <p className="eyebrow marked">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <button type="button" className="btn pl-open" onClick={show}>{button}</button>
        {small}
      </div>
      {/* A click on the backdrop lands on the dialog itself. */}
      <dialog className="pl-viewer" ref={viewer} aria-label={bar} onClick={(e) => e.target === viewer.current && close()}>
        <div className="pl-bar">
          <span>{bar}</span>
          <a href={open} target="_blank" rel="noreferrer">Open in new tab ↗</a>
          <button type="button" className="pl-close" aria-label="Close" onClick={close}>×</button>
        </div>
        <div className="pl-view">{children}</div>
      </dialog>
    </div>
  );
}

const Shot = ({ src, alt }: { src: string; alt: string }) => <img src={media(src)} alt={alt} loading="lazy" />;

const POSTER = "My science fair poster for Gestura, a two-way ASL system: purpose, background, design goal, system diagrams, hand measurements, results and conclusion";

export const Showcases = () => (
  <>
    <Showcase
      cover="asl/poster.jpg" alt={POSTER} hint="Click to read →" eyebrow="Science fair" title="ASL translator poster"
      text="The board from my real-time ASL translator project: 3rd place at the Synopsys Science Fair and the IEEE Electrotechnology Award."
      button="Read the poster" bar="Gestura, science fair poster" open={media("asl/poster.jpg")}
      small={<p className="pl-small">More on the <a href="#project/asl">project page</a>.</p>}>
      <Shot src="asl/poster.jpg" alt={POSTER} />
    </Showcase>
    <Showcase
      mirrored cover="busscript/banner-trace.png" alt="Busscript's main screen on the demo bus, with the message list, bus statistics, signal table and a graph of engine speed"
      hint="← Click to view" eyebrow="CAN bus" title="Busscript screens"
      text="A CAN bus analyzer in the style of Vector CANalyzer, with its own scripting language."
      button="View screens" bar="Busscript screens" open={BUSSCRIPT}>
      <Shot src="busscript/trace.png" alt="The Trace pane listing EngineData and VehicleSpeed frames, with one frame decoded into engine speed, coolant temperature, throttle position and gear" />
      <Shot src="busscript/banner-graph.png" alt="The graph pane plotting engine speed, throttle position and vehicle speed from the demo bus" />
      <Shot src="busscript/scripts.png" alt="A script that repeats two send commands five times, above a list of the ten messages it sent and the time of each" />
      <Shot src="busscript/diagnostics.png" alt="Diagnostic messages from a made-up sample recording written out in words, including two fault codes and a refused security request" />
    </Showcase>
  </>
);

// Line drawings made from the CAD files, the way they sit on the bench.
export const Bench = () => (
  <div className="pl-bench">
    <Heading as="h2" text="On the bench" />
    <div className="pl-library">
      <figure className="pl-fig">
        <span className="pl-bubble" aria-hidden="true">3D PRINTED!</span>
        <img src={media("library/duck.png")} alt="Line drawing of the Open Duck Mini robot standing on two legs" loading="lazy" />
        <figcaption><b>Duck robot</b><span>2026, Open Duck Mini by apirrone</span></figcaption>
      </figure>
      <figure className="pl-fig">
        <img src={media("library/spoon-open.png")} alt="Line drawing from CAD of the SteadySpoon v3 design with its handle open, showing the electronics, two servos and the spoon" loading="lazy" />
        <figcaption><b>SteadySpoon v3</b><span>CAD design, handle open</span></figcaption>
      </figure>
      <figure className="pl-fig">
        <img src={media("library/spoon-closed.png")} alt="Line drawing from CAD of the SteadySpoon v3 design with the lid on its handle" loading="lazy" />
        <figcaption><b>SteadySpoon v3, lid on</b><span>CAD design, handle closed</span></figcaption>
      </figure>
    </div>
    <p className="pl-strip">
      <Out href={GITHUB}>GitHub</Out>
      <Out href={BUSSCRIPT}>Busscript download page</Out>
      <Out href="#project/cubing">Speedcubing</Out>
      <Out href="#taekwondo">Taekwondo results</Out>
    </p>
  </div>
);

// Night sky: stars that twinkle and a few planes crossing, seen only while the page is dark.
export const Sky = () => (
  <div className="pl-sky" aria-hidden="true">
    {Array.from({ length: 70 }, (_, i) => (
      <i key={i} style={{ left: `${(i * 61.8 + 3) % 100}%`, top: `${(i * 37.3 + 11) % 100}%`, animationDelay: `${(i % 9) * 0.27}s` }} />
    ))}
    {[[88, 8, 0], [62, 30, 1.3], [96, 52, 2.1]].map(([left, top, wait]) => (
      <b key={left} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${wait}s` } as CSSProperties}><Plane /></b>
    ))}
  </div>
);
