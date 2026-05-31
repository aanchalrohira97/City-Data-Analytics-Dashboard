import { describe, it, expect } from "vitest";
import { formatCurrency, formatPercent, formatNumber } from "../domain/formatters";

describe("formatCurrency", () => {
  it("formats billions", () => {
    expect(formatCurrency(1_500_000_000)).toBe("$1.50B");
  });

  it("formats millions", () => {
    expect(formatCurrency(2_300_000)).toBe("$2.30M");
  });

  it("formats thousands", () => {
    expect(formatCurrency(53803)).toBe("$53.8K");
  });

  it("formats small amounts", () => {
    expect(formatCurrency(79.6)).toBe("$79.60");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });
});

describe("formatPercent", () => {
  it("formats with one decimal", () => {
    expect(formatPercent(12.567)).toBe("12.6%");
  });

  it("formats zero", () => {
    expect(formatPercent(0)).toBe("0.0%");
  });

  it("formats 100", () => {
    expect(formatPercent(100)).toBe("100.0%");
  });
});

describe("formatNumber", () => {
  it("formats with commas", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
  });

  it("rounds decimals", () => {
    expect(formatNumber(1234.9)).toBe("1,235");
  });
});
