import type { PaymentRow, MonthlySummary, VendorSummary, OverviewSummary } from "./types";

const MONTH_LABELS: Record<number, string> = {
  1: "Jan", 2: "Feb", 3: "Mar", 4: "Apr",
  5: "May", 6: "Jun", 7: "Jul", 8: "Aug",
  9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec",
};

export function getAvailableYears(rows: PaymentRow[]): number[] {
  return [...new Set(rows.map((r) => r.FY))].sort((a, b) => b - a);
}

export function getAvailableAgencies(rows: PaymentRow[]): string[] {
  return [...new Set(rows.map((r) => r.Agency))].sort();
}

export function filterRows(
  rows: PaymentRow[],
  fy: number,
  agency: string | null
): PaymentRow[] {
  return rows.filter(
    (r) => r.FY === fy && (agency === null || r.Agency === agency)
  );
}

export function computeMonthlyTrend(rows: PaymentRow[]): MonthlySummary[] {
  const map: Record<number, number> = {};
  for (const r of rows) {
    map[r.FMonth] = (map[r.FMonth] || 0) + r.Amount;
  }
  return Object.entries(map)
    .map(([m, total]) => ({
      month: Number(m),
      monthLabel: MONTH_LABELS[Number(m)] ?? `M${m}`,
      total,
    }))
    .sort((a, b) => a.month - b.month);
}

export function computeTopVendors(
  rows: PaymentRow[],
  topN = 10
): VendorSummary[] {
  const totalSpend = rows.reduce((s, r) => s + r.Amount, 0);
  const vendorMap: Record<string, PaymentRow[]> = {};
  for (const r of rows) {
    if (!vendorMap[r.Vendor]) vendorMap[r.Vendor] = [];
    vendorMap[r.Vendor].push(r);
  }

  return Object.entries(vendorMap)
    .map(([vendor, vRows]) => {
      const total = vRows.reduce((s, r) => s + r.Amount, 0);
      const subcatMap: Record<string, number> = {};
      for (const r of vRows) {
        subcatMap[r.SubCategory] = (subcatMap[r.SubCategory] || 0) + r.Amount;
      }
      const subcategories = Object.entries(subcatMap)
        .map(([name, t]) => ({ name, total: t }))
        .sort((a, b) => b.total - a.total);

      return {
        vendor,
        total,
        percentage: totalSpend > 0 ? (total / totalSpend) * 100 : 0,
        subcategories,
        monthlyTrend: computeMonthlyTrend(vRows),
      };
    })
    .sort((a, b) => b.total - a.total)
    .slice(0, topN);
}

export function buildOverviewSummary(
  rows: PaymentRow[],
  fy: number,
  agency: string | null,
  allRows: PaymentRow[]
): OverviewSummary {
  const filtered = filterRows(rows, fy, agency);
  return {
    totalSpend: filtered.reduce((s, r) => s + r.Amount, 0),
    fiscalYear: fy,
    agency: agency ?? "All Agencies",
    topVendors: computeTopVendors(filtered),
    monthlyTrend: computeMonthlyTrend(filtered),
    availableYears: getAvailableYears(allRows),
    availableAgencies: getAvailableAgencies(allRows),
  };
}
