import { useEffect, useRef } from "react";

// A small airport in pixels. Planes cross the sky, one takes off or lands on the runway,
// and the rocket on the pad launches now and then.
const PX = 2; // screen pixels per art pixel
const H = 56; // strip height in art pixels
const BASE = H - 9; // where things stand: the top edge of the runway

const WHITE = "#e9edf2", GREY = "#8e9cb8", SHADE = "#66758f", DARK = "#2b3a55", BLACK = "#05080d", GLASS = "#7fd1e8";
const RED = "#e4606a", GOLD = "#f2cc2f", ORANGE = "#f0913f", GREEN = "#4cc274";
const PAINT = [RED, "#5a9bf0", GOLD, GREEN, ORANGE, "#d878b8"];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const whole = (n: number) => Math.floor(Math.random() * n);

export type Dot = (x: number, y: number, color: string, w?: number, h?: number) => void;

export const art = (...rows: string[]) => {
  const w = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => r.padEnd(w, "."));
};

// All face right. b body, c paint, w window, g wing, k wheel.
const AIRLINER = art(
  "cc",
  "ccc",
  ".cccc",
  "..bbbbbbbbbbbbbbbbbb",
  ".bbbbbwbwbwbwbwbbwwbb",
  ".cccccccccccccccccccccc",
  "..bbbbbbggggggbbbbbbb",
  ".........ggggg",
  "...........ggg",
);
const PROP = art(
  "c",
  "cc...ggggg",
  "ccc....g",
  "ccccccccwwcc",
  ".cccccccccccc",
  "....ggggg",
  "......k...k",
);
const JET = art(
  "cc",
  "cccc",
  "gggggggggggww",
  "gggggggggggggggg",
  "ggggggggggggggggg",
  "....ccccccc",
  "......ccc",
);
const DRONE = art(
  "ggggg.....ggggg",
  "..k.........k",
  "..kccccccccck",
  ".....cwwwc",
  "......ccc",
);
const SATELLITE = art("gg...gg", "ggbbbgg", "gg.b.gg");
const ROCKET = art(
  "....c",
  "...ccc",
  "..ccccc",
  "..bbbbb",
  "..bbbbb",
  "..bqqqb",
  "..bqqqb",
  "..bbbbb",
  "..ccccc",
  "..bbbbb",
  "..bbbbb",
  "..bbbbb",
  ".cbbbbbc",
  "ccbbbbbcc",
  "cc.ggg.cc",
  "c..ggg..c",
);
const TRUCK = art(
  "......ccc",
  "bbbbb.cww",
  "bbbbbbcccc",
  "bbbbbbccccc",
  ".kk....kk",
);

// Draws a sprite, mirrored for planes heading left. A tilt raises the nose.
export function blit(dot: Dot, rows: string[], x: number, y: number, ink: Record<string, string>, flip = false, tilt = 0) {
  const w = rows[0].length;
  rows.forEach((row, dy) => {
    for (let dx = 0; dx < w; dx++) {
      const c = ink[row[flip ? w - 1 - dx : dx]];
      if (c) dot(x + dx, y + dy - Math.round((dx - w / 2) * tilt), c);
    }
  });
}

export const livery = (paint: string) => ({ b: WHITE, c: paint, w: DARK, g: GREY, k: BLACK, q: GLASS });

type Kind = { art: string[]; speed: [number, number]; high: [number, number]; trail: number; prop?: boolean; flame?: boolean };
const FLEET: Kind[] = [
  { art: AIRLINER, speed: [8, 12], high: [3, 18], trail: 9 },
  { art: PROP, speed: [7, 10], high: [8, 24], trail: 0, prop: true },
  { art: JET, speed: [22, 30], high: [2, 14], trail: 14, flame: true },
  { art: DRONE, speed: [3, 5], high: [14, 28], trail: 0 },
];
type Flyer = { kind: Kind; paint: string; x: number; y: number; vx: number; phase: number };

const flyer = (x: number, kind = FLEET[whole(FLEET.length)]): Flyer => ({
  kind, x, y: rand(...kind.high), phase: rand(0, 6.3), paint: PAINT[whole(PAINT.length)],
  vx: rand(...kind.speed) * (Math.random() < 0.5 ? -1 : 1),
});

// The plane using the runway, taking off and landing by turns.
type Run = { mode: "takeoff" | "landing" | "wait"; next: "takeoff" | "landing"; x: number; y: number; v: number; wait: number; paint: string };
const GEAR = BASE - 9; // its height while rolling

const CYCLE = 18; // seconds between launches

export function Airport() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ground = document.createElement("canvas");
    let width = 0, flyers: Flyer[] = [], frame = 0, last = 0, clock = 7.5; // first launch comes soon
    let stars: [x: number, y: number, phase: number][] = [];
    let spot = { pad: 6, tower: 0, sock: 0, radar: 0 };
    const run: Run = { mode: "wait", next: "landing", x: -30, y: GEAR, v: 0, wait: 0.5, paint: RED };

    const painter = (g: CanvasRenderingContext2D): Dot => (x, y, color, w = 1, h = 1) => {
      g.fillStyle = color;
      g.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const dot = painter(ctx);

    function hangar(d: Dot, x: number) {
      for (let i = 0; i < 34; i++) {
        const t = (i - 16.5) / 17;
        const h = Math.round(9 + 8 * Math.sqrt(1 - t * t));
        d(x + i, BASE - h, "#4b5b7d", 1, h);
        d(x + i, BASE - h, GREY);
      }
      d(x + 5, BASE - 11, "#0e1626", 24, 11);
      // A plane parked inside.
      d(x + 11, BASE - 9, RED, 2, 3);
      d(x + 11, BASE - 6, WHITE, 13, 3);
      d(x + 24, BASE - 5, WHITE, 2, 2);
      d(x + 16, BASE - 4, GREY, 5, 2);
    }

    function terminal(d: Dot, x: number) {
      d(x, BASE - 11, "#566689", 54, 11);
      d(x - 1, BASE - 13, GREY, 56, 2);
      for (let i = 3; i < 50; i += 5) {
        d(x + i, BASE - 9, Math.random() < 0.7 ? "#f6d86b" : DARK, 3, 3);
        d(x + i, BASE - 4, DARK, 3, 3);
      }
    }

    function tower(d: Dot, x: number) {
      d(x + 5, BASE - 28, GREY, 7, 28);
      d(x + 10, BASE - 28, SHADE, 2, 28);
      for (let y = BASE - 23; y < BASE - 4; y += 7) d(x + 7, y, DARK, 2, 3);
      d(x + 1, BASE - 29, DARK, 15, 2);
      d(x + 2, BASE - 35, GLASS, 13, 6);
      for (let i = 0; i <= 12; i += 4) d(x + 2 + i, BASE - 35, DARK, 1, 6);
      d(x + 1, BASE - 37, "#c9d3e6", 15, 2);
      d(x + 4, BASE - 39, GREY, 9, 2);
      d(x + 8, BASE - 44, GREY, 1, 5);
    }

    function launchPad(d: Dot, x: number) {
      d(x - 2, BASE - 2, SHADE, 22, 2);
      for (let y = BASE - 22; y < BASE - 2; y++) {
        d(x, y, RED);
        d(x + 5, y, RED);
        const k = (y - BASE + 22) % 5;
        d(x + k, y, "#a9545a");
        d(x + 5 - k, y, "#a9545a");
      }
      d(x, BASE - 23, RED, 6, 1);
      d(x + 6, BASE - 16, GREY, 4, 1);
    }

    // Buildings and runway do not move, so they are drawn once per size.
    function build() {
      ground.width = width;
      ground.height = H;
      const d = painter(ground.getContext("2d")!);
      const roomy = width >= 320;
      const at = (f: number) => Math.round(width * f);
      spot = {
        pad: Math.max(6, at(0.06)),
        tower: at(roomy ? 0.64 : 0.6),
        sock: at(roomy ? 0.53 : 0.84),
        radar: roomy ? at(0.36) + 42 : -20,
      };
      launchPad(d, spot.pad);
      hangar(d, at(roomy ? 0.19 : 0.24));
      if (roomy) {
        terminal(d, at(0.36));
        hangar(d, at(0.78));
        // Fuel tanks.
        for (const i of [0, 11]) {
          d(at(0.9) + i, BASE - 9, "#c9d3e6", 9, 9);
          d(at(0.9) + i + 1, BASE - 10, "#c9d3e6", 7, 1);
          d(at(0.9) + i + 6, BASE - 9, GREY, 3, 9);
        }
      }
      tower(d, spot.tower);

      d(0, BASE, GREY, width, 1);
      d(0, BASE + 1, "#2b3240", width, 6);
      for (let x = 4; x < width; x += 14) d(x, BASE + 3, WHITE, 7, 1);
      for (const x of [10, width - 24]) for (let i = 0; i < 5; i++) d(x + i * 3, BASE + 5, WHITE, 2, 2);
      d(0, BASE + 7, "#1c4a36", width, 2);
      for (let x = 0; x < width; x += 3) if (Math.random() < 0.4) d(x + whole(3), BASE + 7 + whole(2), "#2e6b4d");

      stars = Array.from({ length: Math.round(width / 11) }, () => [whole(width), whole(26), rand(0, 6.3)]);
    }

    function drawFlyer(f: Flyer, time: number) {
      const w = f.kind.art[0].length, right = f.vx > 0;
      const x = Math.round(f.x), y = Math.round(f.y + Math.sin(time * 1.3 + f.phase));
      for (let i = 0; i < f.kind.trail; i++) {
        ctx.globalAlpha = 0.5 * (1 - i / f.kind.trail);
        dot(right ? x - 3 - i * 4 : x + w + 1 + i * 4, y + 5, "#9fb6d8", 2, 1);
      }
      ctx.globalAlpha = 1;
      blit(dot, f.kind.art, x, y, livery(f.paint), !right);
      if (f.kind.prop) {
        const tall = Math.floor(time * 14) % 2;
        dot(right ? x + w : x - 1, y + (tall ? 1 : 3), GREY, 1, tall ? 7 : 3);
      }
      if (f.kind.flame) {
        const long = 2 + (Math.floor(time * 16) % 3);
        dot(right ? x - long : x + w, y + 3, ORANGE, long, 2);
        dot(right ? x - 1 : x + w, y + 3, GOLD, 1, 2);
      }
      if (Math.floor(time * 1.6 + f.phase) % 2) dot(x + Math.floor(w / 2), y + 2, right ? GREEN : RED);
    }

    function flame(x: number, y: number, time: number) {
      const long = 4 + (Math.floor(time * 18) % 4);
      dot(x + 3, y, ORANGE, 3, long);
      dot(x + 4, y, GOLD, 1, long - 1);
    }

    function smoke(x: number, age: number) {
      for (let i = 0; i < 14; i++) {
        const side = i % 2 ? 1 : -1, reach = ((i * 7) % 13) * Math.min(1.6, age);
        ctx.globalAlpha = Math.max(0, 0.75 - age * 0.14);
        dot(x + 3 + side * reach, BASE - 3 - (i % 4), "#c9d3e6", 3 + (i % 3), 3);
      }
      ctx.globalAlpha = 1;
    }

    function drawRocket(time: number) {
      const t = clock % CYCLE, x = spot.pad + 9, stand = BASE - 2 - ROCKET.length;
      const ink = livery(RED);
      if (t < 10) {
        blit(dot, ROCKET, x, stand, ink);
        if (Math.floor(time * 3) % 3 === 0) dot(x + 1, BASE - 4, "#c9d3e655", 2, 2);
      } else if (t < 14) {
        const up = Math.max(0, t - 11.2), y = stand - 8 * up * up;
        smoke(x, t - 10);
        blit(dot, ROCKET, x, Math.round(y), ink);
        flame(x, Math.round(y) + ROCKET.length, time);
      } else if (t >= 16) {
        ctx.globalAlpha = (t - 16) / 2;
        blit(dot, ROCKET, x, stand, ink);
        ctx.globalAlpha = 1;
      }
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, width, H);
      for (const [x, y, phase] of stars) dot(x, y, Math.sin(time * 1.7 + phase) > 0.7 ? "#dbe6fb" : "#47587a");
      blit(dot, SATELLITE, Math.round(((time * 4 + width * 0.45) % (width + 20)) - 10), 1, livery(RED));
      for (const f of flyers) drawFlyer(f, time);
      ctx.drawImage(ground, 0, 0);

      // Beacon on the tower.
      dot(spot.tower + 8, BASE - 46, Math.floor(time * 1.5) % 2 ? RED : "#5a2a35", 1, 2);
      // Turning radar dish.
      const span = 1 + Math.round(9 * Math.abs(Math.cos(time * 2)));
      dot(spot.radar, BASE - 18, GREY, 1, 5);
      dot(spot.radar - Math.floor(span / 2), BASE - 20, "#c9d3e6", span, 2);
      // Windsock.
      dot(spot.sock, BASE - 15, GREY, 1, 15);
      for (let i = 0; i < 4; i++) {
        const lift = Math.round(Math.sin(time * 3 - i * 0.9) * i * 0.4);
        dot(spot.sock + 1 + i * 3, BASE - 15 + lift, i % 2 ? WHITE : ORANGE, 3, 5 - i);
      }
      drawRocket(time);
      blit(dot, TRUCK, Math.round(((time * 7 + width * 0.3) % (width + 60)) - 30), BASE - 5, { b: GOLD, c: "#c9a24a", w: GLASS, k: BLACK });

      // Runway lights, running toward the far end.
      for (let x = 8, i = 0; x < width; x += 16, i++) dot(x, BASE, (((time * 9 - i) % 9) + 9) % 9 < 1.5 ? "#ffd36b" : "#6b5a2c", 2, 1);

      if (run.mode !== "wait") {
        const x = Math.round(run.x), y = Math.round(run.y), rolling = y >= GEAR;
        const tilt = rolling ? 0 : run.mode === "takeoff" ? 0.22 : -0.1;
        blit(dot, AIRLINER, x, y, livery(run.paint), false, tilt);
        if (rolling) for (const wheel of [6, 17]) dot(x + wheel, y + 9, BLACK, 2, 1);
      }
    }

    function moveRunway(dt: number) {
      if (run.mode === "wait") {
        run.wait -= dt;
        if (run.wait > 0) return;
        const landing = run.next === "landing";
        Object.assign(run, { mode: run.next, x: -26, y: landing ? 1 : GEAR, v: landing ? 34 : 8, paint: PAINT[whole(PAINT.length)] });
        return;
      }
      run.x += run.v * dt;
      if (run.mode === "takeoff") {
        run.v = Math.min(70, run.v + 16 * dt);
        const past = run.x - width * 0.26;
        if (past > 0) run.y -= Math.min(26, past * 0.3) * dt;
      } else {
        const touch = width * 0.28;
        if (run.x < touch) run.y = 1 + (GEAR - 1) * Math.max(0, (run.x + 26) / (touch + 26));
        else {
          run.y = GEAR;
          run.v = Math.max(16, run.v - 8 * dt);
        }
      }
      if (run.x > width || run.y < -12) Object.assign(run, { mode: "wait", next: run.mode === "takeoff" ? "landing" : "takeoff", wait: rand(2, 4) });
    }

    function tick(now: number) {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      if (width > 0 && !still.matches) {
        clock += dt;
        flyers = flyers.map((f) => {
          f.x += f.vx * dt;
          const gone = f.x > width + 60 || f.x < -70;
          if (!gone) return f;
          const next = flyer(0);
          next.x = next.vx > 0 ? -next.kind.art[0].length : width;
          return next;
        });
        moveRunway(dt);
        draw(now / 1000);
      }
      frame = requestAnimationFrame(tick);
    }

    function fit() {
      const next = Math.floor(canvas.parentElement!.clientWidth / PX);
      if (next === width || next === 0) return;
      width = next;
      canvas.width = width;
      canvas.height = H;
      canvas.style.width = `${next * PX}px`;
      build();
      const count = Math.max(3, Math.min(7, Math.round(width / 110)));
      flyers = Array.from({ length: count }, (_, i) => flyer((i + rand(0.1, 0.7)) * (width / count), FLEET[i % FLEET.length]));
      if (still.matches) Object.assign(run, { mode: "takeoff", x: width * 0.44, y: GEAR });
      draw(0);
    }

    const watch = new ResizeObserver(fit);
    watch.observe(canvas.parentElement!);
    fit();
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); };
  }, []);

  return (
    <div className="airport">
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
