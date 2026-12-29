// Plain bars along the bottom of the page. Heights and timing are fixed so every visit looks the same.
const BARS = Array.from({ length: 96 }, (_, i) => ({
  h: 14 + ((i * 37) % 41),
  d: 2.2 + ((i * 13) % 17) / 10,
  c: ["var(--b1)", "var(--b2)", "var(--b3)"][(i * 7) % 3],
}));

export const Bars = () => (
  <div className="bars" aria-hidden="true">
    {BARS.map((b, i) => (
      <i key={i} style={{ height: b.h, background: b.c, animationDuration: `${b.d}s`, animationDelay: `${-(i % 11) / 4}s` }} />
    ))}
  </div>
);
