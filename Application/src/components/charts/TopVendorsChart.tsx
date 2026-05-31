import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import type { VendorSummary } from "../../domain/types";
import { formatCurrency } from "../../domain/formatters";

interface Props {
  vendors: VendorSummary[];
  onSelect?: (v: VendorSummary) => void;
  selectedVendor?: string | null;
}

export function TopVendorsChart({ vendors, onSelect, selectedVendor }: Props) {
  const data = vendors.slice(0, 10).map((v) => ({
    name: v.vendor.length > 28 ? v.vendor.slice(0, 26) + "…" : v.vendor,
    fullName: v.vendor,
    total: v.total,
  }));

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "20px 24px",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        style={{
          fontSize: "0.7rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        Top 10 Vendors by Spend
      </div>
      {data.length === 0 ? (
        <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", padding: "32px 0", textAlign: "center" }}>
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
            onClick={(e: Record<string, unknown>) => {
              const payload = (e?.activePayload as {payload: {fullName: string}}[])?.[0]?.payload;
              if (payload && onSelect) {
                const found = vendors.find((v) => v.vendor === payload.fullName);
                if (found) onSelect(found);
              }
            }}
          >
            <XAxis
              type="number"
              tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-mono)" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrency(v)}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={180}
              tick={{ fill: "var(--text-muted)", fontSize: 10, fontFamily: "var(--font-mono)" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius)",
                fontSize: 12,
                fontFamily: "var(--font-mono)",
                color: "var(--text)",
              }}
              formatter={(v) => [formatCurrency(Number(v)), "Spend"]}
            />
            <Bar dataKey="total" radius={[0, 4, 4, 0]} cursor={onSelect ? "pointer" : "default"}>
              {data.map((entry) => (
                <Cell
                  key={entry.fullName}
                  fill={
                    selectedVendor === entry.fullName
                      ? "var(--accent2)"
                      : "var(--accent)"
                  }
                  opacity={
                    selectedVendor && selectedVendor !== entry.fullName ? 0.45 : 1
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
