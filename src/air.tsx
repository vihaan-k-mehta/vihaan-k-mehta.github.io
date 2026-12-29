import { useEffect, useRef } from "react";
import { art, blit, livery, type Dot } from "./Airport";

// An airliner from above, nose to the right.
export const PLANE = "M23 12c0 .9-1 1.5-2.2 1.5H15L9.5 22H7l2.8-8.500H5.500L3.500 16H1.800L3 12 1.800 8h1.700l2 2.500h4.300L7 2h2.500L15 10.500h5.800c1.200 0 2.200.6 2.200 1.500Z";

export const Plane = () => (
  <svg className="plane" viewBox="0 0 24 24" aria-hidden="true">
    <path d={PLANE} />
  </svg>
);

// Sizes in art pixels. The CSS keeps BRIDLE + TOW + the plane free to the right of the words.
const BRIDLE = 6, TOW = 6;
const BLEED = 5; // room above and below the cloth for it to flap
const RED = "#e4606a", GREY = "#8e9cb8";

// The airport's prop plane, seen closer up. Faces right; same color letters as the other sprites.
const TUG = art(
  "cc",
  "ccc.......ggggggggg",
  "cccc.........g...g",
  "cccc......cccwwwwc",
  "ccccccccccccccwwwccccc",
  "gggggcccccccccccccccccc",
  ".....cccccccccccccccccc",
  ".........cccccccccccc",
  "............k.....k",
  "...........kkk...kkk",
);

// A title on a banner, towed past by the little prop plane from the airport.
export function Heading({ text, as: Tag = "h1", id }: { text: string; as?: "h1" | "h2"; id?: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  const sheet = useRef<HTMLCanvasElement>(null);
  const words = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const title = root.current!, canvas = sheet.current!, label = words.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let px = 3, cloth = "", rope = "", frame = 0, drawn = 0, seen = false;

    const dot: Dot = (x, y, color, w = 1, h = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) dot(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, rope);
    };

    function draw(time: number) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const long = Math.floor(label.offsetWidth / px), tall = Math.floor(label.offsetHeight / px);
      const half = tall >> 1, mid = BLEED + half;
      const notch = Math.min(9, half);

      // The cloth, column by column. It is held still at the pole and flaps most at the loose end.
      for (let x = 0; x < long; x++) {
        const loose = 1 - x / long, phase = x * 0.15 + time * 7;
        const y = BLEED + Math.round(Math.sin(phase) * 2 * loose);
        dot(x, y, cloth, 1, tall);
        if (Math.cos(phase) > 0.6) {
          ctx.globalAlpha = 0.22 * loose;
          dot(x, y, "#5a7396", 1, tall);
          ctx.globalAlpha = 1;
        }
        dot(x, y, RED);
        dot(x, y + tall - 1, RED);
        if (x < notch) {
          const cut = Math.ceil(((notch - x) / notch) * tall * 0.26);
          ctx.clearRect(x, y + half - cut, 1, cut * 2);
        }
      }

      // Pole, the two lines that meet, then the tow rope to the plane.
      const bob = Math.round(Math.sin(time * 2.4) * 1.4);
      const knot = long + BRIDLE, nose = knot + TOW;
      dot(long, BLEED - 1, rope, 1, tall + 2);
      line(long + 1, BLEED, knot, mid);
      line(long + 1, BLEED + tall - 1, knot, mid);
      line(knot, mid, nose, mid + bob);
      blit(dot, TUG, nose, mid + bob - 4, livery(RED));
      const spin = Math.floor(time * 14) % 2;
      dot(nose + TUG[0].length, mid + bob + (spin ? -3 : 0), GREY, 1, spin ? 9 : 3);
    }

    function fit() {
      const tow = canvas.parentElement!, css = getComputedStyle(title);
      px = parseFloat(css.getPropertyValue("--px")) || 3;
      cloth = css.getPropertyValue("--fg").trim();
      rope = css.getPropertyValue("--dim").trim();
      canvas.width = Math.floor(tow.offsetWidth / px);
      canvas.height = Math.floor(tow.offsetHeight / px) + BLEED * 2;
      canvas.style.width = `${canvas.width * px}px`;
      canvas.style.height = `${canvas.height * px}px`;
      draw(0);
    }

    function tick(now: number) {
      if (seen && now - drawn > 60) {
        drawn = now;
        draw(now / 1000);
      }
      frame = requestAnimationFrame(tick);
    }

    const size = new ResizeObserver(fit);
    size.observe(canvas.parentElement!);
    // The banner flies in the first time its title is scrolled to.
    const view = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) title.classList.add("go");
    });
    view.observe(title);
    fit();
    if (!still.matches) frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); };
  }, [text]);

  return (
    <Tag id={id} ref={root} className="banner">
      <span className="tow">
        <canvas ref={sheet} aria-hidden="true" />
        <span className="words" ref={words}>{text}</span>
      </span>
    </Tag>
  );
}
