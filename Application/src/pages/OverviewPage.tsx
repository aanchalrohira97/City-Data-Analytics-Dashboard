import { useState, useMemo } from "react";
import { DollarSign, Building2, TrendingUp, ArrowLeft } from "lucide-react";
import type { PaymentRow, VendorSummary } from "../domain/types";
import { buildOverviewSummary } from "../domain/aggregations";
import { formatCurrency, formatNumber } from "../domain/formatters";
import { FilterBar } from "../components/layout/FilterBar";
import { SummaryCard } from "../components/summary/SummaryCard";
import { MonthlyTrendChart } from "../components/charts/MonthlyTrendChart";
import { TopVendorsChart } from "../components/charts/TopVendorsChart";
import { TopVendorsTable } from "../components/tables/TopVendorsTable";
import { ExplanationPanel } from "../components/ai/ExplanationPanel";
import { explainOverview, explainVendor } from "../services/explanationService";
import { CategoryBreakdownChart } from "../components/charts/CategoryBreakdownChart";

interface Props {
  rows: PaymentRow[];
  onReset: () => void;
}

export function OverviewPage({ rows, onReset }: Props) {
  const years = useMemo(() => [...new Set(rows.map((r) => r.FY))].sort((a, b) => b - a), [rows]);
  const agencies = useMemo(() => [...new Set(rows.map((r) => r.Agency))].sort(), [rows]);

  const [selectedYear, setSelectedYear] = useState<number>(years[0] ?? 2022);
  const [selectedAgency, setSelectedAgency] = useState<string | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<VendorSummary | null>(null);

  const summary = useMemo(
    () => buildOverviewSummary(rows, selectedYear, selectedAgency, rows),
    [rows, selectedYear, selectedAgency]
  );

  const vendorExplanationKey = selectedVendor
    ? `${selectedVendor.vendor}-${selectedYear}`
    : null;

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <button
          onClick={onReset}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 12px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 6,
            color: "var(--text-muted)",
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
          }}
          title="Load different file"
        >
          <ArrowLeft size={12} /> New File
        </button>
        <span style={{ color: "var(--text-dim)", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>
          {formatNumber(rows.length)} rows loaded
        </span>
      </div>

      <FilterBar
        years={years}
        agencies={agencies}
        selectedYear={selectedYear}
        selectedAgency={selectedAgency}
        onYearChange={(y) => { setSelectedYear(y); setSelectedVendor(null); }}
        onAgencyChange={(a) => { setSelectedAgency(a); setSelectedVendor(null); }}
      />

      {/* Summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <SummaryCard
          label="Total Spend"
          value={formatCurrency(summary.totalSpend)}
          sub={`FY ${summary.fiscalYear}`}
          icon={<DollarSign size={12} />}
        />
        <SummaryCard
          label="Unique Vendors"
          value={formatNumber(summary.topVendors.length > 0 ? summary.topVendors.length : 0)}
          sub="in top 10 shown"
          accent="var(--accent2)"
          icon={<Building2 size={12} />}
        />
        <SummaryCard
          label="Top Vendor Share"
          value={
            summary.topVendors[0]
              ? `${summary.topVendors[0].percentage.toFixed(1)}%`
              : "—"
          }
          sub={summary.topVendors[0]?.vendor ?? "No data"}
          accent="var(--accent3)"
          icon={<TrendingUp size={12} />}
        />
      </div>

      {/* AI explanation for overview */}
      <div style={{ marginBottom: 20 }}>
        <ExplanationPanel
          context={`FY ${summary.fiscalYear} · ${summary.agency}`}
          onGenerate={() => explainOverview(summary)}
        />
      </div>

      {/* Charts row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <MonthlyTrendChart data={summary.monthlyTrend} />
        <TopVendorsChart
          vendors={summary.topVendors}
          onSelect={setSelectedVendor}
          selectedVendor={selectedVendor?.vendor}
        />
      </div>

      {/* Vendor table */}
      <div style={{ marginBottom: 20 }}>
        <TopVendorsTable
          vendors={summary.topVendors}
          onSelect={setSelectedVendor}
          selectedVendor={selectedVendor?.vendor}
        />
      </div>

      {/* Vendor drill-down */}
      {selectedVendor && (
        <div
          key={vendorExplanationKey}
          className="animate-in"
          style={{
            border: "1px solid var(--border2)",
            borderRadius: "var(--radius-lg)",
            padding: "24px",
            background: "var(--surface)",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "0.65rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: 4,
                }}
              >
                Vendor Detail
              </div>
              <h2 style={{ fontSize: "1rem", fontWeight: 700 }}>{selectedVendor.vendor}</h2>
            </div>
            <button
              onClick={() => setSelectedVendor(null)}
              style={{
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                color: "var(--text-muted)",
                padding: "4px 10px",
                fontSize: "0.75rem",
                fontFamily: "var(--font-mono)",
              }}
            >
              ✕ Close
            </button>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}
          >
            <CategoryBreakdownChart data={selectedVendor.subcategories} />
            <MonthlyTrendChart
              data={selectedVendor.monthlyTrend}
              title={`${selectedVendor.vendor} — Monthly Trend`}
              color="#10b981"
            />
          </div>

          <ExplanationPanel
            context={`Vendor: ${selectedVendor.vendor}`}
            onGenerate={() =>
              explainVendor(selectedVendor, summary.fiscalYear, summary.agency)
            }
          />
        </div>
      )}
    </div>
  );
}
