import { describe, expect, it } from "vitest";
import { formatCurrency } from "./format";

describe("formatCurrency", () => {
  it("formats values in INR currency", () => {
    expect(formatCurrency(2499)).toContain("2,499");
    expect(formatCurrency(2499)).toContain("₹");
  });
});
