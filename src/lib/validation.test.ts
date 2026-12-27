import { describe, expect, it } from "vitest";
import { validateWorkload } from "./validation";

const validWorkload = {
  name: "Campus ERP",
  users: 800,
  workloadType: "College ERP",
  storageGb: 100,
  dataTransferGb: 200,
  requiresOsControl: false,
  dataMustStayOnCampus: false,
  trafficCurve: Array(24).fill(0),
};

describe("workload validation", () => {
  it("accepts a complete workload", () => {
    expect(validateWorkload(validWorkload)).toEqual({});
  });

  it.each([null, [], "bad request", { ...validWorkload, trafficCurve: null }])(
    "returns validation errors instead of throwing for malformed input",
    (input) => {
      expect(() => validateWorkload(input)).not.toThrow();
      expect(Object.keys(validateWorkload(input)).length).toBeGreaterThan(0);
    }
  );
});
