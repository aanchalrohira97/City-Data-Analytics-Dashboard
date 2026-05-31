import { describe, it, expect } from "vitest";
import {
  getAvailableYears,
  getAvailableAgencies,
  filterRows,
  computeMonthlyTrend,
  computeTopVendors,
  buildOverviewSummary,
} from "../domain/aggregations";
import { sampleRows } from "./fixtures";

describe("getAvailableYears", () => {
  it("returns unique years sorted descending", () => {
    const years = getAvailableYears(sampleRows);
    expect(years).toEqual([2023, 2022]);
  });

  it("returns empty for empty input", () => {
    expect(getAvailableYears([])).toEqual([]);
  });
});

describe("getAvailableAgencies", () => {
  it("returns unique agencies sorted alphabetically", () => {
    const agencies = getAvailableAgencies(sampleRows);
    expect(agencies).toContain("Health Care Authority");
    expect(agencies).toContain("Agriculture");
    expect(agencies[0]).toBe("Agriculture"); // sorted
  });
});

describe("filterRows", () => {
  it("filters by FY only", () => {
    const filtered = filterRows(sampleRows, 2022, null);
    expect(filtered.every((r) => r.FY === 2022)).toBe(true);
    expect(filtered.length).toBeGreaterThan(0);
  });

  it("filters by FY and agency", () => {
    const filtered = filterRows(sampleRows, 2022, "Agriculture");
    expect(filtered.every((r) => r.Agency === "Agriculture")).toBe(true);
    expect(filtered.length).toBe(2);
  });

  it("returns empty when no match", () => {
    const filtered = filterRows(sampleRows, 9999, null);
    expect(filtered).toHaveLength(0);
  });
});

describe("computeMonthlyTrend", () => {
  it("aggregates amounts by month", () => {
    const fy2022 = filterRows(sampleRows, 2022, null);
    const trend = computeMonthlyTrend(fy2022);
    expect(trend.length).toBeGreaterThan(0);
    const monthNums = trend.map((t) => t.month);
    expect(monthNums).toContain(1);
    expect(monthNums).toContain(2);
  });

  it("sorts by month ascending", () => {
    const fy2022 = filterRows(sampleRows, 2022, null);
    const trend = computeMonthlyTrend(fy2022);
    for (let i = 1; i < trend.length; i++) {
      expect(trend[i].month).toBeGreaterThan(trend[i - 1].month);
    }
  });

  it("correctly sums amounts per month", () => {
    const fy2022 = filterRows(sampleRows, 2022, "Health Care Authority");
    const trend = computeMonthlyTrend(fy2022);
    const month1 = trend.find((t) => t.month === 1);
    expect(month1).toBeDefined();
    // Month 1: 1698.61 + 53803.03 + 69103.27 = 124604.91
    expect(month1!.total).toBeCloseTo(124604.91, 1);
  });

  it("returns empty for empty input", () => {
    expect(computeMonthlyTrend([])).toHaveLength(0);
  });
});

describe("computeTopVendors", () => {
  it("sorts vendors by total descending", () => {
    const fy2022 = filterRows(sampleRows, 2022, null);
    const vendors = computeTopVendors(fy2022);
    for (let i = 1; i < vendors.length; i++) {
      expect(vendors[i].total).toBeLessThanOrEqual(vendors[i - 1].total);
    }
  });

  it("calculates percentage relative to total spend", () => {
    const fy2022 = filterRows(sampleRows, 2022, null);
    const totalSpend = fy2022.reduce((s, r) => s + r.Amount, 0);
    const vendors = computeTopVendors(fy2022);
    const totalPercent = vendors.reduce((s, v) => s + v.percentage, 0);
    expect(totalPercent).toBeLessThanOrEqual(100.01);
    expect(vendors[0].percentage).toBeCloseTo((vendors[0].total / totalSpend) * 100, 1);
  });

  it("limits to topN vendors", () => {
    const vendors = computeTopVendors(sampleRows, 3);
    expect(vendors.length).toBeLessThanOrEqual(3);
  });

  it("includes subcategory breakdown per vendor", () => {
    const fy2022 = filterRows(sampleRows, 2022, null);
    const vendors = computeTopVendors(fy2022);
    vendors.forEach((v) => {
      expect(v.subcategories).toBeDefined();
      expect(v.subcategories.length).toBeGreaterThan(0);
    });
  });
});

describe("buildOverviewSummary", () => {
  it("returns correct total spend", () => {
    const fy2022Rows = filterRows(sampleRows, 2022, null);
    const expected = fy2022Rows.reduce((s, r) => s + r.Amount, 0);
    const summary = buildOverviewSummary(sampleRows, 2022, null, sampleRows);
    expect(summary.totalSpend).toBeCloseTo(expected, 1);
  });

  it("returns availableYears from allRows", () => {
    const summary = buildOverviewSummary(sampleRows, 2022, null, sampleRows);
    expect(summary.availableYears).toContain(2023);
    expect(summary.availableYears).toContain(2022);
  });

  it("uses All Agencies when agency is null", () => {
    const summary = buildOverviewSummary(sampleRows, 2022, null, sampleRows);
    expect(summary.agency).toBe("All Agencies");
  });

  it("uses agency name when provided", () => {
    const summary = buildOverviewSummary(sampleRows, 2022, "Agriculture", sampleRows);
    expect(summary.agency).toBe("Agriculture");
  });
});
