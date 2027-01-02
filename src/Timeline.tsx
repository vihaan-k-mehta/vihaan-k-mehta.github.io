import { useEffect, useRef, useState } from "react";
import { pageHref } from "./projects";
import { Heading, Plane } from "./air";

type Band = "software" | "robot" | "other";
type Item = { id: string; band: Band; name: string; when: string; from: number; to: number; note: string; hold?: boolean };

const NOW = 2027;

// Dates come from my master sheet. School-year entries are placed by grade (8th grade is 2026-27),
// and software without a date in the sheet uses the month its GitHub repository was created.
const ITEMS: Item[] = [
  { id: "tkd", band: "other", name: "Taekwondo", when: "2019 to present", from: 2019.5, to: NOW,
    note: "Training at Exceed Martial Arts Center. 1st Dan black belt, more than 50 competitions, and I assist the youngest class on Saturdays." },
  { id: "math", band: "other", name: "Math contests", when: "2024 to present", from: 2024.65, to: NOW,
    note: "MathCounts school representative and Noetic Learning Honor Roll." },
  { id: "brain", band: "other", name: "Video games study", when: "2026", from: 2026.3, to: 2026.37,
    note: "A case study on how video games affect the adolescent brain." },
  { id: "drone", band: "software", name: "DisasterConnect", when: "2024 – 2025", from: 2024.75, to: 2025.2,
    note: "Two phone apps that send a stranded person's needs and location over Bluetooth. 3rd place at Synopsys." },
  { id: "asl", band: "software", name: "ASL translator", when: "2025", from: 2025.67, to: 2025.99,
    note: "Sign language to speech across more than 2,700 words. 3rd place at Synopsys and an IEEE Electrotechnology Award." },
  { id: "eduai", band: "software", name: "EduAI", when: "2025", from: 2025.92, to: 2026,
    note: "A web app for teachers, built by a team of four at a school AI hackathon." },
  { id: "volt", band: "software", name: "VoltForge", when: "2026", from: 2026.33, to: 2026.5,
    note: "A browser app for putting an emoto together in 3D." },
  { id: "bus", band: "software", name: "Busscript", when: "2026", from: 2026.75, to: 2026.83,
    note: "A CAN bus analyzer with its own scripting language, packaged as a Windows app." },
  { id: "leap", band: "software", name: "Leapline", when: "2026", from: 2026.83, to: 2026.92,
    note: "A free vertical jump trainer and tester." },
  { id: "lock", band: "robot", name: "Snack cabinet lock", when: "2026", from: 2026.67, to: NOW,
    note: "A Raspberry Pi lock meant to open when my phone taps the reader. The phone check has worked on real hardware." },
  { id: "spoon", band: "robot", name: "SteadySpoon", when: "2026 to present", from: 2026.67, to: NOW,
    note: "A spoon designed to counteract hand shaking for people with essential tremor." },
  { id: "duck", band: "robot", name: "Duck robot", when: "2026 to present", from: 2026.75, to: NOW,
    note: "A two-legged robot learning to walk in simulation." },
];

const BANDS: [Band, string][] = [
  ["other", "Other"],
  ["software", "Software"],
  ["robot", "Robotics"],
];

// Where each year sits, in percent of the chart. From 2024 on every year is the same width.
// 2019 to 2024 is cut short, for taekwondo, and the scale marks the break.
const STOPS: [year: number, at: number][] = [[2019, 0], [2024, 10], [NOW, 100]];
const between = (v: number, from: 0 | 1, to: 0 | 1) => {
  const n = Math.max(1, STOPS.findIndex((s) => v <= s[from]));
  const a = STOPS[n - 1], b = STOPS[n];
  return a[to] + ((v - a[from]) / (b[from] - a[from])) * (b[to] - a[to]);
};
const x = (t: number) => between(t, 0, 1);
const yearAt = (p: number) => Math.floor(between(p, 1, 0));

const AWARDS: Item = { id: "asl-awards", band: "software", name: "Science fair awards", when: "ASL translator", from: 2026.17, to: 2026.17,
  note: "3rd place at the Synopsys Science Fair and the IEEE Electrotechnology Award, for the ASL translator." };

// Flights are numbered in order of starting date.
const NUMBER = new Map([...ITEMS].sort((a, b) => a.from - b.from).map((i, n) => [i.id, n + 1]));

export function Timeline() {
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState<Item | null>(null);
  const [head, setHead] = useState(100); // how far along the chart the playhead is, in percent
  const chart = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  // Picking a flight scrolls down to what it says.
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) detail.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  }, [open]);
  // Plays once when the chart first comes into view, and again on Replay.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const play = () => {
      let began: number | undefined;
      const tick = (t: number) => {
        began ??= t;
        const p = Math.min(1, (t - began) / 4200);
        const at = (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2) * 100;
        setHead(at);
        // On narrow screens the chart scrolls sideways: keep the playhead in view.
        const scroller = chart.current?.parentElement;
        if (scroller && scroller.scrollWidth > scroller.clientWidth)
          scroller.scrollLeft = 144 + (at / 100) * (scroller.scrollWidth - 166) - scroller.clientWidth * 0.6;
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      play();
    }, { threshold: 0.35 });
    if (run) play();
    else seen.observe(chart.current!);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [run]);
  return (
    <section className="timeline" aria-labelledby="tl">
      <div className="inner">
        <header className="tl-head">
          <Heading id="tl" text="Flight log" />
          <button className="btn" onClick={() => setRun(run + 1)}>Replay</button>
        </header>
        <p className="dim">What I've worked on and when. Pick a flight to learn more!</p>
        <div className="chart-scroll">
          <div className="chart" ref={chart}>
            {BANDS.map(([band, label]) => (
              <div className={`band k-${band}`} key={band}>
                <p className="field">{label}</p>
                <div>
                  {ITEMS.filter((i) => i.band === band).map((i) => {
                    const left = x(i.from), right = x(i.to);
                    const born = head >= left - 0.001;
                    const shown = Math.max(0, Math.min(right, head) - left);
                    return (
                      <div className={born ? "row" : "row waiting"} key={i.id}>
                        <span className="label" style={left > 65 ? { right: `${100 - right}%` } : { left: `${left}%` }}>
                          <b>{i.name}</b> <small>{i.when}</small>
                        </span>
                        <button className={i.hold ? "flight hold" : i.to === NOW ? "flight live" : "flight"} aria-expanded={open?.id === i.id} aria-label={`${i.name}, ${i.when}`}
                          onClick={() => setOpen(open?.id === i.id ? null : i)} style={{ left: `${left}%`, width: `${shown}%` }}>
                          <b /><i /><Plane />
                          {i.to === NOW && !i.hold && <u />}
                        </button>
                        {i.id === "asl" && (
                          <button className="award" aria-expanded={open?.id === AWARDS.id} aria-label="Science fair awards for the ASL translator"
                            onClick={() => setOpen(open?.id === AWARDS.id ? null : AWARDS)} style={{ left: `${x(AWARDS.from)}%` }}>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1-6.4-3.5-6.4 3.5 1.4-7.1-5.3-5 7.2-.9Z" />
                            </svg>
                            <small>2 awards</small>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="scale" aria-hidden="true">
              <span style={{ left: `${x(2024) / 2}%` }}>//</span>
              {[2019, 2024, 2025, 2026, 2027].map((y) => (
                <span key={y} style={{ left: `${x(y)}%` }}>{y === NOW ? "now" : y}</span>
              ))}
            </div>
            {head < 100 && <div className="playhead" aria-hidden="true"><span style={{ left: `${head}%` }}>{yearAt(head)}</span></div>}
          </div>
        </div>
        {open && (
          <div className="panel detail" role="status" ref={detail}>
            <button className="close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <p className="eyebrow">{NUMBER.has(open.id) ? `Flight ${NUMBER.get(open.id)} | ${open.when}` : open.when}</p>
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
