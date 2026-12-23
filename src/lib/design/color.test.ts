import { describe, expect, it } from "vitest";
import { oklchToHex } from "./color";

describe("oklchToHex", () => {
  it("converts known reference colors", () => {
    expect(oklchToHex("oklch(1 0 0)")).toBe("#ffffff");
    expect(oklchToHex("oklch(0 0 0)")).toBe("#000000");
    expect(oklchToHex("oklch(0.628 0.2577 29.23)")).toBe("#ff0000");
  });

  it("rejects colors it cannot parse", () => {
    expect(() => oklchToHex("#ff0000")).toThrow("Unsupported color");
  });
});
