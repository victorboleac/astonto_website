import type { NicheKey } from "@content/pages";

/**
 * The line drawings beside the headlines. Each one is the same idea in the reader's own terms:
 * loose and doubled lines sort themselves out, and every doubled line lands on its twin.
 *
 * A stroke is a run of points, x then y, read as one start point and then cubic curves.
 * `tidy` is the finished drawing and `loose` is the muddle before it. Both need the same number of points.
 */
export interface Stroke {
  tidy: number[];
  loose: number[];
  /** Light lines are the ruling and the ground. They stay put. */
  faint?: boolean;
}
export interface Drawing {
  strokes: Stroke[];
  /** Yellow, where two became one. They appear once the lines are in place. */
  marks: { x: number; y: number; w: number; h: number; r: number }[];
  /** Blue, drawn last: the job done. */
  finish: string[];
}

export const WIDTH = 560;
export const HEIGHT = 420;

/** Fixed pseudo-random numbers from -1 to 1, so the server and the browser draw the same muddle. */
function scatter(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s / 2147483647) * 2 - 1;
  };
}

/** A straight line as a curve, so it can bend on the way. */
const line = (x1: number, y1: number, x2: number, y2: number) => [x1, y1, x1 + (x2 - x1) / 3, y1 + (y2 - y1) / 3, x1 + ((x2 - x1) * 2) / 3, y1 + ((y2 - y1) * 2) / 3, x2, y2];

const EDGE = 12;
/** How far to move a run of numbers so all of them sit inside the frame. */
const inward = (ns: number[], size: number) => Math.max(0, EDGE - Math.min(...ns)) - Math.max(0, Math.max(...ns) - (size - EDGE));

/** The same line turned and moved away from its place, but never out of the frame. */
function knocked(points: number[], dx: number, dy: number, turn: number) {
  const n = points.length;
  const cx = (points[0] + points[n - 2]) / 2;
  const cy = (points[1] + points[n - 1]) / 2;
  const moved = points.map((_, i) => {
    const k = i - (i % 2);
    const x = points[k] - cx;
    const y = points[k + 1] - cy;
    return i % 2 ? cy + dy + x * Math.sin(turn) + y * Math.cos(turn) : cx + dx + x * Math.cos(turn) - y * Math.sin(turn);
  });
  const sideways = inward(moved.filter((_, i) => i % 2 === 0), WIDTH);
  const down = inward(moved.filter((_, i) => i % 2 === 1), HEIGHT);
  return moved.map((n, i) => n + (i % 2 ? down : sideways));
}

/** Home: ten tangled threads, two for every job, become five clean ones. */
function threads(): Drawing {
  const r = scatter(41);
  const rows = [70, 140, 210, 280, 350];
  const strokes: Stroke[] = [];
  const order = [7, 2, 9, 4, 0, 6, 1, 8, 3, 5];
  rows.forEach((y, j) => {
    for (const side of [-1, 1]) {
      const i = strokes.length;
      const start = y + side * 17;
      const end = 52 + order[i] * 35;
      /* The middle point sits halfway between its handles, so the thread never kinks. */
      const before = 210 + r() * 185;
      const after = 210 + r() * 185;
      strokes.push({
        tidy: [30, start, 120, start, 130, y, 220, y, 320, y, 420, y, 530, y],
        loose: [30, start, 130, start + r() * 60, 120, before, 230, (before + after) / 2, 340, after, 400, end + r() * 70, 530, end].map((n, k) => (k % 2 ? Math.min(HEIGHT - EDGE, Math.max(EDGE, n)) : n)),
      });
    }
  });
  return {
    strokes,
    marks: rows.map((y) => ({ x: 214, y: y - 6, w: 12, h: 12, r: 6 })),
    finish: ["M30 193 C120 193 130 210 220 210 L530 210", "M30 227 C120 227 130 210 220 210"],
  };
}

/** Construction: loose poles become a scaffold, and the papers end up ticked on it. */
function scaffold(): Drawing {
  const r = scatter(97);
  const x = [80, 213, 346, 480];
  const ground = 372;
  const tops = [158, 48, 48, 248];
  const poles: number[][] = [];
  x.forEach((px, i) => {
    poles.push(line(px, tops[i], px, ground), line(px, tops[i], px, ground));
  });
  const lifts: [number, number, number][] = [[282, 0, 3], [192, 0, 2], [102, 1, 2]];
  for (const [y, from, to] of lifts) for (let b = from; b < to; b++) poles.push(line(x[b] - 14, y, x[b + 1] + 14, y));
  poles.push(line(x[0], ground, x[1], 282), line(x[1], 282, x[2], 192), line(x[2], ground, x[3], 282), line(x[1], 192, x[2], 102));
  const card = (cx: number, base: number) => ({ x: cx - 19, y: base - 54, w: 38, h: 50, r: 3 });
  const marks = [card(146, 192), card(280, 102), card(413, 282)];
  return {
    strokes: [
      { tidy: line(30, ground, 530, ground), loose: line(30, ground, 530, ground), faint: true },
      ...poles.map((p) => ({ tidy: p, loose: knocked(p, r() * 60, r() * 46, r() * 1.25) })),
    ],
    marks,
    finish: marks.map((m) => `M${m.x + 10} ${m.y + 26} l6 7 l12 -15`),
  };
}

/** Accountants: entries written down twice settle into one ledger, ticked off and ruled with a double line. */
function ledger(): Drawing {
  const r = scatter(23);
  const rows = [84, 126, 168, 210, 252, 294];
  const names = [120, 86, 138, 104, 74, 126];
  const first = [44, 58, 36, 52, 62, 40];
  const second = [56, 40, 62, 46, 36, 58];
  const entries: number[][] = [];
  rows.forEach((y, i) => {
    const name = line(84, y, 84 + names[i], y);
    const figure = line(360 - first[i], y, 360, y);
    const twin = line(490 - second[i], y, 490, y);
    entries.push(name, name, figure, figure, twin);
  });
  const fixed = (p: number[]): Stroke => ({ tidy: p, loose: p, faint: true });
  return {
    strokes: [
      fixed(line(40, 48, 520, 48)),
      fixed(line(260, 48, 260, 372)),
      fixed(line(390, 48, 390, 372)),
      ...entries.map((p) => ({ tidy: p, loose: knocked(p, r() * 78, r() * 62, r() * 0.75) })),
      { tidy: line(420, 322, 490, 322), loose: knocked(line(420, 322, 490, 322), 14, 24, -0.5) },
    ],
    marks: [{ x: 420, y: 333, w: 70, h: 18, r: 2 }],
    finish: [...rows.map((y) => `M50 ${y} l5 6 l10 -13`), "M420 359 L490 359", "M420 366 L490 366"],
  };
}

const home = threads();
const drawings: Partial<Record<NicheKey, Drawing>> = { "construction-recruitment": scaffold(), accountants: ledger() };

export const drawingFor = (niche: NicheKey | null) => (niche && drawings[niche]) || home;
