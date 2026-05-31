import type { VendorSummary } from "../../domain/types";
import { formatCurrency, formatPercent } from "../../domain/formatters";

interface Props {
  vendors: VendorSummary[];
  onSelect?: (v: VendorSummary) => void;
  selectedVendor?: string | null;
}

export function TopVendorsTable({ vendors, onSelect, selectedVendor }: Props) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "20px 24px",
        boxShadow: "var(--shadow)",
        overflow: "auto",
      }}
    >
      <div
        style={{
          fontSize: "0.7rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        Top Recipients — Click to Drill Down
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
        <thead>
          <tr>
            {["#", "Vendor", "Total Paid", "% of Spend"].map((h) => (
              <th
                key={h}
                style={{
                  textAlign: h === "#" || h === "Total Paid" || h === "% of Spend" ? "right" : "left",
                  padding: "6px 10px",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  borderBottom: "1px solid var(--border)",
                  fontWeight: 500,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {vendors.map((v, i) => {
            const isSelected = selectedVendor === v.vendor;
            return (
              <tr
                key={v.vendor}
                onClick={() => onSelect?.(v)}
                style={{
                  cursor: onSelect ? "pointer" : "default",
                  background: isSelected ? "var(--accent-glow)" : "transparent",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!isSelected)
                    (e.currentTarget as HTMLTableRowElement).style.background =
                      "var(--surface2)";
                }}
                onMouseLeave={(e) => {
                  if (!isSelected)
                    (e.currentTarget as HTMLTableRowElement).style.background =
                      "transparent";
                }}
              >
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    color: "var(--text-dim)",
                    fontFamily: "var(--font-mono)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {i + 1}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    color: isSelected ? "var(--accent)" : "var(--text)",
                    fontWeight: isSelected ? 600 : 400,
                    borderBottom: "1px solid var(--border)",
                    maxWidth: 300,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {v.vendor}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    fontFamily: "var(--font-mono)",
                    color: "var(--text)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {formatCurrency(v.total)}
                </td>
                <td
                  style={{
                    padding: "8px 10px",
                    textAlign: "right",
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent3)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {formatPercent(v.percentage)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
