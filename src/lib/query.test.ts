import { describe, expect, it } from "vitest";
import { buildProductQuery } from "./query";

describe("buildProductQuery", () => {
  it("builds a clean query string from active filters", () => {
    expect(
      buildProductQuery({
        search: "watch",
        category: "electronics",
        minPrice: 1000,
        maxPrice: 9000,
        sortBy: "price-asc",
      }),
    ).toBe(
      "?search=watch&category=electronics&minPrice=1000&maxPrice=9000&sortBy=price-asc",
    );
  });
});
