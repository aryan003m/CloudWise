import { describe, expect, it } from "vitest";
import { calculateBreakEven } from "./breakEvenCalculator";

describe("break-even calculator", () => {
  it("returns one month when on-premise is already cheaper monthly", () => {
    expect(calculateBreakEven(5000, 6000)).toBe(1);
  });

  it("returns null when cloud cost is zero", () => {
    expect(calculateBreakEven(5000, 0)).toBeNull();
  });
});
