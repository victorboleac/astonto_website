import { describe, expect, it } from "vitest";
import { sceneFor } from "@/components/paper/scenes";

describe("hero paper scenes", () => {
  it.each([null, "construction-recruitment", "accountants"] as const)("draws %s at any moment, with the same pieces once it has landed", (niche) => {
    const scene = sceneFor(niche);
    const moments = [0, 1, scene.settled / 2, scene.settled, 60, 600];
    const broken = moments.flatMap((t) => scene.pieces(t)).filter((p) => ![...p.at, ...p.size, p.bend ?? 0].every(Number.isFinite) || !(Math.abs(Math.hypot(...p.turn) - 1) < 1e-4));
    expect(broken.length).toBe(0);
    expect(scene.pieces(scene.settled).length).toBe(scene.pieces(600).length);
  });
});
