import type { NicheKey } from "@content/pages";
import { combine, spin, type Piece, type Quat, type Vec } from "./engine";

/**
 * What the paper does on each page. Every scene is a function of time alone, so any moment can be drawn on its own:
 * the still for reduced motion is simply the scene at `settled`.
 */
export interface Scene {
  /** Seconds until everything has landed. After that only a slow, quiet movement is left. */
  settled: number;
  target: Vec;
  yaw: number;
  pitch: number;
  /** Size beside the headline, and under it on a phone. 1 is about six sheets across. */
  scale: number;
  phone: number;
  /** Moves the camera in as the scene comes together. */
  closer?(t: number): number;
  pieces(t: number): Piece[];
}

const WHITE: Vec = [1, 1, 1];
const TRAY: Vec = [0.56, 0.67, 0.98];
const TINT: Vec = [0.79, 0.85, 1];
const BLUE: Vec = [0.2, 0.36, 0.95];
const SUN: Vec = [1, 0.85, 0.27];
const STEEL: Vec = [0.3, 0.36, 0.5];
const FLAT: Quat = [0, 0, 0, 1];
const THIN = 0.022;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, n: number) => a + (b - a) * n;
const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
/** Quick to leave, slow to land, like paper. */
const land = (n: number) => 1 - (1 - clamp(n)) ** 3;

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** A loose sheet sails in on a wide curve and levels out as it lands. `n` runs from 0 to 1. */
function sail(n: number, from: Vec, to: Vec, end: Quat, tumble: Vec, t: number): Pick<Piece, "at" | "turn" | "bend"> {
  const u = land(n);
  const left = 1 - u;
  /* Two control points: one on the way in, one above the landing spot. */
  const c: Vec = [mix(from[0], to[0], 0.55), Math.max(from[1], to[1]) + 0.6, from[2] * 0.4 - 0.8];
  const d: Vec = [to[0], to[1] + 1.1, to[2]];
  const at = [0, 1, 2].map((k) => left ** 3 * from[k] + 3 * left * left * u * c[k] + 3 * left * u * u * d[k] + u ** 3 * to[k]) as Vec;
  const loose = combine(spin(1, 0, 0, tumble[0] * left), combine(spin(0, 1, 0, tumble[1] * left), spin(0, 0, 1, tumble[2] * left)));
  return { at, turn: combine(loose, end), bend: left * (0.1 + 0.07 * Math.sin(t * 3 + tumble[1] * 5)) };
}

/** Home: the same staircase of paper, paid for twice, folds into one. */
function staircase(): Scene {
  const steps = 46;
  return {
    settled: 6.4,
    target: [0, 1.8, 0],
    yaw: 0.35,
    pitch: 0.5,
    scale: 0.8,
    phone: 0.76,
    closer: (t) => 1 + 0.42 * smooth((t - 2) / 4),
    pieces(t) {
      const turning = t * 0.07;
      const pieces: Piece[] = [];
      for (let i = 0; i < steps; i++) {
        for (const side of [-1, 1]) {
          /* The two close up from the bottom step to the top one. */
          const n = smooth((t - 1.1 - (i / steps) * 2.6) / 2);
          const apart = (1 - n) * 1.6 * side;
          const angle = i * 0.2 + turning + (1 - n) * side * 0.5;
          const reach = 0.78;
          const y = 0.06 + i * 0.078 + (side > 0 ? 0.039 : 0);
          const last = i === steps - 1 && side > 0;
          pieces.push({
            size: [1.7, THIN, 0.62],
            color: last ? SUN : side > 0 ? WHITE : TINT,
            ruled: last ? 0 : 1,
            at: [apart + Math.cos(angle) * reach, y, -Math.sin(angle) * reach],
            turn: spin(0, 1, 0, angle),
            bend: -0.02 - Math.sin(n * Math.PI) * 0.07,
          });
        }
      }
      return pieces;
    },
  };
}

/** Construction: loose paperwork sails in and becomes the floors of a building. The crane brings the last sheet, checked. */
function building(): Scene {
  const r = random(11);
  const floors = 8;
  const rise = 0.42;
  const slabs: { to: Vec; size: Vec; from: Vec; tumble: Vec; start: number; level: number; tint: boolean }[] = [];
  for (let level = 0; level < floors; level++) {
    for (const bay of [0, 1, 2]) {
      if (level >= [floors, 6, 3][bay]) continue;
      slabs.push({
        to: [-1.25 + bay * 1.25, 0.05 + level * rise, 0],
        size: [1.17, THIN, 1.6],
        from: [5 + r() * 2.5, 2.5 + r() * 2.5, -3 + r() * 4],
        tumble: [(r() - 0.5) * 7, (r() - 0.5) * 6, (r() - 0.5) * 7],
        start: 0.1 + level * 0.5 + bay * 0.22 + r() * 0.15,
        level,
        tint: (level + bay) % 4 === 1,
      });
    }
  }
  const rod = (a: Vec, b: Vec, w: number, color: Vec = STEEL): Piece => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const l = Math.hypot(d[0], d[1], d[2]) || 0.001;
    /* Turn a rod that lies along x to point from a to b. */
    const turn = combine(spin(0, 1, 0, Math.atan2(-d[2], d[0])), spin(0, 0, 1, Math.asin(d[1] / l)));
    return { size: [l, w, w], color, at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], turn };
  };
  const top = 0.05 + floors * rise;
  return {
    settled: 8.6,
    target: [0.1, 2.35, 0],
    yaw: -0.5,
    pitch: 0.34,
    scale: 0.9,
    phone: 0.8,
    pieces(t) {
      const pieces: Piece[] = [];
      for (const s of slabs) {
        const n = (t - s.start) / 2.3;
        pieces.push({ size: s.size, color: s.tint ? TINT : WHITE, ruled: 1, ...sail(n, s.from, s.to, FLAT, s.tumble, t) });
        const up = smooth((n - 0.85) / 0.35);
        const roof = s.level === [floors, 6, 3][Math.round((s.to[0] + 1.25) / 1.25)] - 1;
        if (up > 0 && !(roof && s.to[0] > -1))
          for (const x of [-0.5, 0.5]) for (const z of [-0.7, 0.7]) pieces.push(rod([s.to[0] + x, s.to[1], s.to[2] + z], [s.to[0] + x, s.to[1] + rise * up, s.to[2] + z], 0.028));
      }
      /* The crane */
      const x = 1.95;
      const z = -1.35;
      const high = 4.75;
      const w = 0.13;
      for (const [a, b] of [[-w, -w], [w, -w], [w, w], [-w, w]]) pieces.push(rod([x + a, 0, z + b], [x + a, high, z + b], 0.028, BLUE));
      for (let i = 0; i < 12; i++) {
        const y = (i * high) / 12;
        const s = i % 2 ? 1 : -1;
        pieces.push(rod([x - w * s, y, z + w], [x + w * s, y + high / 12, z + w], 0.016, BLUE), rod([x - w, y, z - w * s], [x - w, y + high / 12, z + w * s], 0.016, BLUE));
      }
      const dock: Vec = [-1.25, top + 0.02, 0];
      const reach = Math.hypot(dock[0] - x, dock[2] - z);
      const home = Math.atan2(-(dock[2] - z), dock[0] - x);
      const swing = smooth((t - 3.6) / 2.8);
      const angle = home - (1 - swing) * 1.5;
      const along = (d: number, y: number, off = 0): Vec => [x + Math.cos(angle) * d + Math.sin(angle) * off, y, z - Math.sin(angle) * d + Math.cos(angle) * off];
      const arm = 4;
      pieces.push(rod(along(-1.25, high), along(arm, high), 0.04, BLUE), rod(along(-1.25, high + 0.24), along(arm, high + 0.04), 0.022, BLUE), rod(along(0, high), along(0, high + 0.62), 0.035, BLUE));
      pieces.push(rod(along(0, high + 0.6), along(arm * 0.72, high + 0.06), 0.012, BLUE), rod(along(0, high + 0.6), along(-1.2, high + 0.2), 0.012, BLUE));
      for (let i = 0; i < 14; i++) pieces.push(rod(along(-1.2 + i * 0.37, high), along(-1.02 + i * 0.37, high + 0.22 - i * 0.012), 0.014, BLUE));
      pieces.push({ size: [0.4, 0.34, 0.26], color: STEEL, at: along(-1.1, high - 0.16), turn: spin(0, 1, 0, angle) });
      const drop = smooth((t - 6) / 1.9);
      const y = mix(high - 0.8, dock[1], drop);
      const hook = along(reach, y + 0.42);
      pieces.push(rod(along(reach, high), hook, 0.012, STEEL));
      const turn = spin(0, 1, 0, (angle - home) * 1.2);
      for (const a of [-0.5, 0.5]) for (const b of [-0.7, 0.7]) {
        const c = angle - home;
        pieces.push(rod(hook, [hook[0] + a * Math.cos(c * 1.2) + b * Math.sin(c * 1.2), y, hook[2] - a * Math.sin(c * 1.2) + b * Math.cos(c * 1.2)], 0.009, STEEL));
      }
      pieces.push({ size: [1.17, THIN, 1.6], color: SUN, tick: smooth((t - 7.7) / 0.8), at: [hook[0], y, hook[2]], turn, bend: -0.03 * (1 - drop) });
      return pieces;
    },
  };
}

/** Accountants: records arrive from everywhere and file themselves. Then someone flicks through and finds the right one. */
function cardIndex(): Scene {
  const r = random(29);
  const rows = 3;
  const each = 22;
  const cards = Array.from({ length: rows * each }, (_, i) => {
    const row = i % rows;
    const n = Math.floor(i / rows);
    return {
      row,
      n,
      to: [-1.55 + row * 1.55, 0.5, 1.9 - n * 0.18] as Vec,
      from: [(r() - 0.25) * 9, 3.5 + r() * 2.5, -3.5 + r() * 5] as Vec,
      tumble: [(r() - 0.5) * 8, (r() - 0.5) * 6, (r() - 0.5) * 8] as Vec,
      start: 0.1 + (each - n) * 0.13 + r() * 0.5,
      tint: r() > 0.8,
    };
  });
  const found = { row: 1, n: 9 };
  return {
    settled: 7.6,
    target: [0, 0.75, 0],
    yaw: -0.55,
    pitch: 0.5,
    scale: 0.94,
    phone: 0.92,
    pieces(t) {
      const pieces: Piece[] = [];
      for (const c of cards) {
        /* A hand running along the row: cards ahead of it lean back, cards behind it lean forward. */
        const hand = (((t - 4.6) * 5 + c.row * 9) % 60) - 6;
        const near = t > 4.6 ? Math.exp(-(((c.n - hand) / 2.6) ** 2)) : 0;
        const pick = c.row === found.row && c.n === found.n;
        const up = pick ? smooth((t - 5.6) / 1.1) : 0;
        const open = c.row === found.row ? smooth((t - 5.2) / 1) * Math.exp(-(((c.n - found.n) / 3) ** 2)) * Math.sign(c.n - found.n) : 0;
        const lean = -0.2 - near * 0.28 * (pick ? 0 : 1) - open * 0.2;
        const end = spin(1, 0, 0, Math.PI / 2 + (pick ? mix(-0.2, -0.12, up) : lean));
        const to: Vec = [c.to[0], c.to[1] + up * 0.62, c.to[2] - Math.max(0, open) * 0.12 + Math.max(0, -open) * 0.12];
        const n = (t - c.start) / 2.2;
        const s = sail(n, c.from, to, end, c.tumble, t);
        pieces.push({ size: [1.36, THIN, 0.98], color: pick ? SUN : c.tint ? TINT : WHITE, ruled: pick ? 0 : 1, tick: pick ? smooth((t - 6.6) / 0.8) : 0, ...s });
      }
      for (let row = 0; row < rows; row++) {
        const x = -1.55 + row * 1.55;
        pieces.push({ size: [1.5, 0.03, 4.3], color: TRAY, at: [x, 0.016, -0.02], turn: FLAT });
        for (const side of [-1, 1]) pieces.push({ size: [0.025, 0.3, 4.3], color: TRAY, at: [x + side * 0.737, 0.15, -0.02], turn: FLAT });
        for (const end of [-1, 1]) pieces.push({ size: [1.5, 0.3, 0.025], color: end > 0 ? BLUE : TRAY, at: [x, 0.15, -0.02 + end * 2.14], turn: FLAT });
      }
      return pieces;
    },
  };
}

const makers: Partial<Record<NicheKey, () => Scene>> = { "construction-recruitment": building, accountants: cardIndex };
export const sceneFor = (niche: NicheKey | null) => ((niche && makers[niche]) || staircase)();
