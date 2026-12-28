// The logo's three marks. Each is the same six pieces, so one mark can reshape into the next.
// Piece: [path, stroke width]. Pieces 0 to 3 are ink, 4 and 5 take the mark's own colour.
type Piece = [string, number];
type Point = { x: number; y: number };
export type MarkName = "shop" | "tick" | "parcel";

const stripe = (x: number): Piece => [`M${x} 8h22v26a11 11 0 0 1-22 0z`, 0];
const face = { left: ["M8 27L45 54V95L8 68z", 4] as Piece, right: ["M92 27L55 54V95L92 68z", 4] as Piece };
const post = { left: ["M14 90V24z", 17] as Piece, right: ["M86 90V58z", 17] as Piece };
const top: Piece = ["M14 9H86L50 36z", 4];
const check: Piece = ["M32 42L50 62L88 16L50 62z", 17];

export const marks: Record<MarkName, Piece[]> = {
  shop: [
    ["M10 54H50.3V94H44V76a10 10 0 0 0-20 0V94H10z", 0],
    ["M90 54H49.7V94H56V76a10 10 0 0 1 20 0V94H90z", 0],
    stripe(6),
    stripe(50),
    stripe(28),
    stripe(72),
  ],
  tick: [post.left, post.right, post.left, post.right, check, check],
  parcel: [face.left, face.right, face.left, face.right, top, top],
};

const GOLD = [212, 175, 55];
const GREEN = [62, 207, 107]; // the tick means paid
const colours: Record<MarkName, number[]> = { shop: GOLD, tick: GREEN, parcel: GOLD };

function paint(path: SVGPathElement, colour: number[]) {
  const value = `rgb(${colour.map(Math.round).join(" ")})`;
  path.style.fill = value;
  path.style.stroke = value;
}

const COUNT = 120;

function sample(d: string): Point[] {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const length = path.getTotalLength();
  return Array.from({ length: COUNT }, (_, i) => path.getPointAtLength((length * i) / COUNT));
}

/** Same outline, centred and scaled to 1, so shapes are matched by form and not by position. */
function normalise(points: Point[]): Point[] {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [x, y] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - x, Math.max(...ys) - y];
  const size = Math.max(w, h) || 1;
  return points.map((p) => ({ x: (p.x - x - w / 2) / size, y: (p.y - y - h / 2) / size }));
}

/** Reorders `to` so each point travels the shortest way from `from`. */
function align(from: Point[], to: Point[]): Point[] {
  const a = normalise(from);
  let best = Infinity;
  let result = to;
  for (const points of [to, [...to].reverse()]) {
    const b = normalise(points);
    for (let shift = 0; shift < COUNT; shift++) {
      let sum = 0;
      for (let i = 0; i < COUNT && sum < best; i += 3) {
        const q = b[(i + shift) % COUNT];
        sum += (a[i].x - q.x) ** 2 + (a[i].y - q.y) ** 2;
      }
      if (sum < best) {
        best = sum;
        result = points.map((_, i) => points[(i + shift) % COUNT]);
      }
    }
  }
  return result;
}

export function showMark(paths: SVGPathElement[], name: MarkName) {
  marks[name].forEach(([d, width], i) => {
    paths[i].setAttribute("d", d);
    paths[i].setAttribute("stroke-width", String(width));
    if (i > 3) paint(paths[i], colours[name]);
  });
}

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Reshapes the six path elements from one mark into another. Resolves early if `signal` is aborted. */
export function morph(paths: SVGPathElement[], from: MarkName, to: MarkName, signal: AbortSignal, ms = 650) {
  const pairs = marks[from].map(([d], i) => {
    const start = sample(d);
    return [start, align(start, sample(marks[to][i][0]))];
  });
  return new Promise<void>((resolve) => {
    let began: number | undefined;
    const frame = (now: number) => {
      if (signal.aborted) return resolve();
      began ??= now;
      const t = Math.min(1, (now - began) / ms);
      const e = ease(t);
      paths.forEach((path, i) => {
        const [d, width] = marks[to][i];
        const [a, b] = pairs[i];
        const startWidth = marks[from][i][1];
        path.setAttribute("stroke-width", String(startWidth + (width - startWidth) * e));
        if (i > 3) paint(path, colours[from].map((c, k) => c + (colours[to][k] - c) * e));
        path.setAttribute(
          "d",
          t === 1
            ? d
            : `M${a.map((p, j) => `${(p.x + (b[j].x - p.x) * e).toFixed(2)} ${(p.y + (b[j].y - p.y) * e).toFixed(2)}`).join("L")}z`
        );
      });
      if (t === 1) resolve();
      else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}
