import { useLayoutEffect, useRef, type ReactNode } from "react";
import { PROJECTS, type Project } from "./data";
import { PROJECT_PAGES, pageHref } from "./projects";

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
const GITHUB = "https://github.com/vihaankmehta";
const BUSSCRIPT = "https://vihaankmehta.github.io/busscript.github.io/";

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
  { id: "brain", pills: [["Paper", "https://docs.google.com/document/d/1BXGR2RNvC0uGM7g1rUypSyxW4hQFd8h8T6D30CvQQkQ/view"]] },
];
const STARS = new Set(["asl", "drone"]);

const text = (p: Project) => {
  const mark = "more than 2,700 words";
  const [before, after] = p.what.split(mark);
  return after === undefined ? p.what : <>{before}<mark>{mark}</mark>{after}</>;
};

const ProjectRow = ({ row, feature }: { row: Row; feature: boolean }) => {
  const p = PROJECTS.find((x) => x.id === row.id)!;
  const page = pageHref(row.id);
  const pills: Pill[] = [...(page ? [["Project page", page] as Pill] : []), ...(row.pills ?? [])];
  return (
    <li className={`pl-row${feature ? " is-feature" : ""}${row.repo ? " has-repo" : ""}`} data-id={row.id}>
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
          {p.tags.map((t, i) => <span key={t} className={`pl-badge${i === 0 ? ` k-${p.kind}` : ""}`}>{t}</span>)}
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

  return (
    <>
      <ul className="pl-list" ref={list}>{ROWS.map((row, i) => <ProjectRow key={row.id} row={row} feature={i === 0} />)}</ul>
      <p className="pl-key"><span className="star" aria-hidden="true">★</span>= science fair project</p>
    </>
  );
}

