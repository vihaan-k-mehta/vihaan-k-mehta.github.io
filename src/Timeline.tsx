import { useState } from "react";
import { pageHref } from "./projects";

type Band = "sport" | "software" | "robot" | "other";
type Item = { id: string; band: Band; name: string; when: string; from: number; to: number; note: string };

const NOW = 2027;

// Dates come from my master sheet. School-year entries are placed by grade (8th grade is 2026-27),
// and software without a date in the sheet uses the month its GitHub repository was created.
const ITEMS: Item[] = [
  { id: "tkd", band: "sport", name: "Taekwondo", when: "2019 to present", from: 2019.5, to: NOW,
    note: "Training at Exceed Martial Arts Center. 1st Dan black belt, more than 50 competitions, and I help teach the youngest class on Saturdays." },
  { id: "math", band: "other", name: "Math contests", when: "6th grade to present", from: 2024.65, to: NOW,
    note: "MathCounts school representative, Math Olympiad, and Noetic Learning Honor Roll in 7th grade." },
  { id: "tags", band: "other", name: "Dog tag business", when: "Since 2022", from: 2022, to: NOW,
    note: "A CNC-engraved tag business co-founded with my older sister. The profit bought our taekwondo team's sparring helmets for Nationals." },
  { id: "eduai", band: "software", name: "EduAI", when: "7th grade", from: 2025.93, to: 2026.4,
    note: "A web app for teachers, built by a team of four at a school AI hackathon." },
  { id: "asl", band: "software", name: "ASL translator", when: "2026", from: 2026.17, to: 2026.4,
    note: "Sign language to speech across more than 2,700 words. 3rd place at Synopsys and an IEEE Electrotechnology Award." },
  { id: "volt", band: "software", name: "VoltForge", when: "2026", from: 2026.42, to: 2026.65,
    note: "A browser app for putting an emoto together in 3D." },
  { id: "bus", band: "software", name: "Busscript", when: "October 2026", from: 2026.75, to: 2026.86,
    note: "A CAN bus analyzer with its own scripting language, packaged as a Windows app." },
  { id: "lock", band: "robot", name: "Snack cabinet lock", when: "September 2026 to present", from: 2026.67, to: NOW,
    note: "A Raspberry Pi lock that opens when a custom Android app on a phone taps the reader." },
  { id: "duck", band: "robot", name: "Duck robot", when: "2026 to present", from: 2026.55, to: NOW,
    note: "A two-legged robot learning to walk in simulation." },
];

const BANDS: [Band, string][] = [
  ["sport", "Sport"],
  ["software", "Software"],
  ["robot", "Robotics"],
  ["other", "Math and business"],
];

// The early years are compressed so the recent ones have room.
const x = (t: number) => (t < 2024 ? ((t - 2019) / 5) * 24 : 24 + ((t - 2024) / (NOW - 2024)) * 76);

export function Timeline() {
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState<Item | null>(null);
  return (
    <section className="timeline" aria-labelledby="tl">
      <div className="inner">
        <header className="tl-head">
          <h2 id="tl" className="underlined">Timeline</h2>
          <button className="btn" onClick={() => setRun(run + 1)}>Replay</button>
        </header>
        <p className="dim">What I've worked on and when. Pick a bar to learn more.</p>
        <div className="chart-scroll">
          <div className="chart" key={run}>
            {BANDS.map(([band, label]) => (
              <div className={`band k-${band}`} key={band}>
                <p className="field">{label}</p>
                <div>
                  {ITEMS.filter((i) => i.band === band).map((i) => {
                    const left = x(i.from), right = x(i.to);
                    return (
                      <div className="row" key={i.id}>
                        <span className="label" style={left > 65 ? { right: `${100 - right}%` } : { left: `${left}%` }}>
                          <b>{i.name}</b> <small>{i.when}</small>
                        </span>
                        <button className="bar" aria-expanded={open?.id === i.id} aria-label={`${i.name}, ${i.when}`}
                          onClick={() => setOpen(open?.id === i.id ? null : i)}
                          style={{ left: `${left}%`, width: `${right - left}%`, animationDelay: `${(left / 100) * 1.6}s` }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="scale" aria-hidden="true">
              {[2019, 2024, 2025, 2026, 2027].map((y) => (
                <span key={y} style={{ left: `${x(y)}%` }}>{y === NOW ? "now" : y}</span>
              ))}
            </div>
          </div>
        </div>
        {open && (
          <div className="panel detail" role="status">
            <button className="close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <p className="eyebrow">{open.when}</p>
            <h3>{open.name}</h3>
            <p className="dim">{open.note}</p>
            {pageHref(open.id === "bus" ? "busscript" : open.id) && (
              <p className="links"><a className="btn solid" href={pageHref(open.id === "bus" ? "busscript" : open.id)}>Read more</a></p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
