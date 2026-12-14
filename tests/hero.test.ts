import { describe, expect, it } from "vitest";
import { drawingFor, HEIGHT, WIDTH } from "@/components/heroDrawings";

describe("headline drawings", () => {
  it.each([null, "construction-recruitment", "accountants"] as const)("keeps every line of %s matched and inside the frame", (niche) => {
    for (const { tidy, loose } of drawingFor(niche).strokes) {
      expect(loose).toHaveLength(tidy.length);
      expect((tidy.length - 2) % 6).toBe(0);
      for (const points of [tidy, loose])
        points.forEach((n, i) => {
          expect(n).toBeGreaterThanOrEqual(0);
          expect(n).toBeLessThanOrEqual(i % 2 ? HEIGHT : WIDTH);
        });
    }
  });
});
