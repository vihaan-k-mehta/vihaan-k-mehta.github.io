import { useEffect, useRef } from "react";

// The Busscript tile: CAN frames on the two bus wires, decoded into messages underneath.
// The frames are samples, but encoded properly: 11-bit ID, bit stuffing and CRC-15.

// OBD-II: a tester asks on 7DF and the engine answers on 7E8.
const MESSAGES: [id: number, data: number[], says: string][] = [
  [0x7df, [0x02, 0x01, 0x0c, 0, 0, 0, 0, 0], "rpm?"],
  [0x7e8, [0x04, 0x41, 0x0c, 0x1a, 0xf8, 0, 0, 0], "1726 rpm"],
  [0x7df, [0x02, 0x01, 0x0d, 0, 0, 0, 0, 0], "speed?"],
  [0x7e8, [0x03, 0x41, 0x0d, 0x38, 0, 0, 0, 0], "56 km/h"],
  [0x7df, [0x02, 0x01, 0x05, 0, 0, 0, 0, 0], "coolant?"],
  [0x7e8, [0x03, 0x41, 0x05, 0x7b, 0, 0, 0, 0], "83 °C"],
];

type Field = "" | "id" | "dlc" | "data" | "crc";
type Bit = { v: number; field: Field };

const num = (value: number, size: number) => Array.from({ length: size }, (_, i) => (value >> (size - 1 - i)) & 1);

const crc15 = (bits: number[]) => bits.reduce((crc, b) => {
  const flip = b ^ ((crc >> 14) & 1);
  const next = (crc << 1) & 0x7fff;
  return flip ? next ^ 0x4599 : next;
}, 0);

function encode(id: number, data: number[]): Bit[] {
  const tag = (values: number[], field: Field) => values.map((v) => ({ v, field }));
  const body = [...tag([0], ""), ...tag(num(id, 11), "id"), ...tag([0, 0, 0, ...num(data.length, 4)], "dlc"), ...tag(data.flatMap((b) => num(b, 8)), "data")];
  const checked = [...body, ...tag(num(crc15(body.map((b) => b.v)), 15), "crc")];
  // After five equal bits the sender slips in the opposite one.
  const sent: Bit[] = [];
  let last = -1, run = 0;
  for (const bit of checked) {
    sent.push(bit);
    run = bit.v === last ? run + 1 : 1;
    last = bit.v;
    if (run === 5) {
      last = 1 - bit.v;
      run = 1;
      sent.push({ v: last, field: bit.field });
    }
  }
  // CRC delimiter, the acknowledge slot, end of frame, then a stretch of quiet bus.
  return [...sent, ...tag([1, 0, 1, ...Array(7).fill(1)], "")];
}

const BITS: Bit[] = [];
const ENDS: number[] = []; // where each frame has fully arrived
for (const [id, data] of MESSAGES) {
  BITS.push(...encode(id, data));
  ENDS.push(BITS.length);
  BITS.push(...Array.from({ length: 16 }, () => ({ v: 1, field: "" as Field })));
}

const hex = (v: number, size = 2) => v.toString(16).toUpperCase().padStart(size, "0");

const BIT = 3.6; // pixels per bit
const SPEED = 95; // pixels per second
const HIGH = "#f2cc2f", LOW = "#7fd1e8", FG = "#e9eff9", DIM = "#93a4bf";
const TINT: Record<Field, string> = { "": "", id: "#7fb0f02e", dlc: "", data: "#f2cc2f1c", crc: "#e4606a33" };
const NAME: Record<Field, string> = { "": "", id: "ID", dlc: "", data: "DATA", crc: "CRC" };
const MONO = 'ui-monospace,"Cascadia Mono",Consolas,monospace';

export function BusScope() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0, seen = false, began: number | undefined;
    // Start one full loop in, so the wires and the list are already busy.
    let sent = BITS.length * BIT + 260;

    const mod = (n: number, m: number) => ((n % m) + m) % m;

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const rows = height >= 150 ? 3 : height >= 112 ? 2 : height >= 84 ? 1 : 0;
      const list = height - rows * 17 - 6;
      const top = 33, bottom = list - 8, mid = (top + bottom) / 2;

      ctx.fillStyle = "#7fb0f017";
      for (let y = top; y <= bottom; y += (bottom - top) / 4) ctx.fillRect(0, Math.round(y), width, 1);

      // Bit i left the sender at i * BIT; the newest one is at the right edge.
      const first = Math.floor((sent - width) / BIT), last = Math.floor(sent / BIT);
      const left = (i: number) => width - (sent - i * BIT);
      ctx.font = `700 9px ${MONO}`;
      ctx.textBaseline = "alphabetic";
      for (let i = first - 80, from = i; i <= last; i++) {
        const { field } = BITS[mod(i, BITS.length)];
        if (BITS[mod(i - 1, BITS.length)].field !== field) from = i;
        // Shade each field in one piece, once its last bit is reached.
        if (!TINT[field] || (i < last && BITS[mod(i + 1, BITS.length)].field === field)) continue;
        ctx.fillStyle = TINT[field];
        ctx.fillRect(left(from), top - 4, (i + 1 - from) * BIT, bottom - top + 8);
        ctx.fillStyle = DIM;
        ctx.fillText(NAME[field], left(from) + 2, top - 7);
      }
      // A 0 pulls the two wires apart; a 1 lets them rest together.
      for (const [color, out, rest] of [[HIGH, top, mid - 1.5], [LOW, bottom, mid + 1.5]] as const) {
        ctx.beginPath();
        for (let i = first; i <= last; i++) {
          const y = BITS[mod(i, BITS.length)].v ? rest : out;
          if (i === first) ctx.moveTo(left(i), y);
          else ctx.lineTo(left(i), y);
          ctx.lineTo(Math.min(width, left(i + 1)), y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = color;
        ctx.shadowBlur = 5;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      ctx.font = `600 10px ${MONO}`;
      ctx.fillStyle = FG;
      const title = width < 200 ? "CAN bus | sample" : "CAN bus analyzer | sample frames";
      ctx.fillText(title, 9, 14);

      // The list: the last few frames that have arrived, newest at the bottom.
      const loops = Math.floor(last / BITS.length), within = mod(last, BITS.length);
      const done = loops * ENDS.length + ENDS.filter((e) => e <= within).length;
      ctx.font = `600 11px ${MONO}`;
      ctx.textBaseline = "middle";
      for (let row = 0; row < rows; row++) {
        const n = done - rows + row;
        if (n < 0) continue;
        const k = mod(n, MESSAGES.length);
        const [id, data, says] = MESSAGES[k];
        const y = list + row * 17 + 9;
        const age = (sent - (Math.floor(n / ENDS.length) * BITS.length + ENDS[k]) * BIT) / SPEED;
        if (age < 0.6) {
          ctx.fillStyle = `rgba(127,176,240,${0.35 * (1 - age / 0.6)})`;
          ctx.fillRect(4, y - 8, width - 8, 16);
        }
        ctx.fillStyle = HIGH;
        ctx.fillText(hex(id, 3), 9, y);
        ctx.textAlign = "right";
        ctx.fillStyle = FG;
        ctx.fillText(says, width - 9, y);
        ctx.textAlign = "left";
        // As many data bytes as fit. Ones that changed since this ID last spoke are lit.
        const space = width - ctx.measureText(says).width - 46;
        const step = ctx.measureText("00 ").width;
        const before = MESSAGES[mod(k - 2, MESSAGES.length)][1];
        for (let b = 0; b < Math.min(5, Math.floor(space / step)); b++) {
          ctx.fillStyle = data[b] === before[b] ? DIM : LOW;
          ctx.fillText(hex(data[b]), 38 + b * step, y);
        }
      }
    }

    function fit() {
      const scale = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }

    function tick(now: number) {
      const dt = began === undefined ? 0 : Math.min((now - began) / 1000, 0.05);
      began = now;
      if (seen) {
        sent += dt * SPEED;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    const size = new ResizeObserver(fit);
    size.observe(canvas);
    const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; });
    view.observe(canvas);
    fit();
    if (!still.matches) frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); };
  }, []);

  return <canvas ref={ref} className="bus" role="img" aria-label="Sample CAN bus frames drawn as signals and decoded into messages" />;
}
