import { useId, useState } from "react";
import { Heading } from "./air";
import type { Media, ProjectPageData, Section } from "./projects/types";

function Figure({ id, item, decorative }: { id: string; item: Media; decorative?: boolean }) {
  const url = (f: string) => `${import.meta.env.BASE_URL}media/${id}/${f}`;
  if (!item.video) return <img src={url(item.src)} alt={decorative ? "" : item.alt} />;
  return (
    <video controls={!decorative} muted loop playsInline preload="none" aria-label={decorative ? undefined : item.alt}
      poster={item.poster ? url(item.poster) : undefined}>
      <source src={url(item.src)} type="video/mp4" />
    </video>
  );
}

function Details({ text }: { text: string[] }) {
  const [open, setOpen] = useState(false);
  const region = useId();
  return (
    <div className="pj-details">
      <button type="button" aria-expanded={open} aria-controls={region} onClick={() => setOpen(!open)}>
        <span aria-hidden="true" className="chevron">▾</span> Technical details
      </button>
      <div id={region} className={open ? "fold open" : "fold"}>
        <div>{text.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
    </div>
  );
}

function Block({ id, s, i }: { id: string; s: Section; i: number }) {
  return (
    <section className={`pj-section${s.media ? (i % 2 ? " left" : " right") : " plain"}`}>
      {s.media && <div className="pj-media"><Figure id={id} item={s.media} /></div>}
      <div className="pj-text">
        <h2>{s.title}</h2>
        {s.body.map((t) => <p key={t}>{t}</p>)}
        {s.table && (
          <div className="pj-table">
            <table>
              <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r.join("|")}>{r.map((c, n) => (n ? <td key={n}>{c}</td> : <th key={n} scope="row">{c}</th>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {s.links && <ul className="pj-refs">{s.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
        {s.details && <Details text={s.details} />}
      </div>
    </section>
  );
}

export function ProjectPage({ data, top }: { data: ProjectPageData; top?: boolean }) {
  const { id, banner, feature } = data;
  const url = (f: string) => `${import.meta.env.BASE_URL}media/${id}/${f}`;
  const back = !top && <a className="pj-top-back plain" href="#projects">← Projects</a>;
  const head = (
    <>
      <Heading text={data.title} />
      <p className="pj-meta">{data.dates}</p>
      {data.affiliation && <p className="pj-meta">{data.affiliation}</p>}
    </>
  );
  const words = (
    <>
      {data.links && (
        <div className="pj-links">
          {data.links.map((l) => <p key={l.href}>{l.intro} <a href={l.href}>{l.label}</a></p>)}
        </div>
      )}
      <div className="pj-intro">{data.intro.map((t) => <p key={t}>{t}</p>)}</div>
      {data.note && <p className="pj-note">{data.note}</p>}
    </>
  );
  const strip = banner.length > 0 && (
    <div className="pj-banner">
      <div className="track">
        {[0, 1].map((run) => (
          <div className="run" key={run} aria-hidden={run === 1 || undefined}>
            {banner.map((m) => <Figure key={m.src} id={id} item={m} decorative={run === 1} />)}
          </div>
        ))}
      </div>
      {!feature && <a className="pj-top-back" href="#projects">← Projects</a>}
    </div>
  );
  return (
    <article className="pj">
      {feature ? (
        <>
          <div className="pj-body">{back}</div>
          <div className="pj-body pj-hero">
            <div className="pj-head">{head}</div>
            <figure className="pj-feature">
              <video autoPlay muted loop playsInline controls poster={feature.poster ? url(feature.poster) : undefined} aria-label={feature.alt}>
                <source src={url(feature.src)} type="video/mp4" />
              </video>
              <figcaption>{feature.caption}</figcaption>
            </figure>
            <div className="pj-words">{words}</div>
          </div>
          {strip}
        </>
      ) : (
        <>
          {strip || <div className="pj-body">{back}</div>}
          <div className="pj-body">{head}{words}</div>
        </>
      )}
      <div className="pj-body">

        {data.sections.map((s, i) => <Block key={s.title} id={id} s={s} i={i} />)}

        {data.gallery && data.gallery.length > 0 && (
          <div className="pj-gallery">{data.gallery.map((m) => <div key={m.src}><Figure id={id} item={m} /></div>)}</div>
        )}
        {data.tools.length > 0 && <p className="pj-tools"><b>Tools:</b> {data.tools.join(" · ")}</p>}

        {data.other && data.other.length > 0 && (
          <div className="pj-other">
            {data.other.map((o) => (
              <section key={o.title} className={o.images ? "pj-row" : "pj-row plain"}>
                <div>
                  <h2>{o.title}</h2>
                  {o.body.map((t) => <p key={t}>{t}</p>)}
                  {o.tools && <p className="pj-tools"><b>Tools:</b> {o.tools.join(" · ")}</p>}
                </div>
                {o.images && <div className="pj-images">{o.images.map((m) => <Figure key={m.src} id={id} item={m} />)}</div>}
              </section>
            ))}
          </div>
        )}
        {!top && <a className="pj-back" href="#projects">← Back to projects</a>}
      </div>
    </article>
  );
}
