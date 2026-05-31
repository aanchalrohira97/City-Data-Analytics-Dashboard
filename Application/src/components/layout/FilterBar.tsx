interface Props {
  years: number[];
  agencies: string[];
  selectedYear: number;
  selectedAgency: string | null;
  onYearChange: (y: number) => void;
  onAgencyChange: (a: string | null) => void;
}

export function FilterBar({
  years,
  agencies,
  selectedYear,
  selectedAgency,
  onYearChange,
  onAgencyChange,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        flexWrap: "wrap",
        marginBottom: 24,
        padding: "14px 16px",
        background: "var(--surface)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border)",
      }}
    >
      <span
        style={{
          fontSize: "0.7rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Filters
      </span>

      <select
        value={selectedYear}
        onChange={(e) => onYearChange(Number(e.target.value))}
        style={{ minWidth: 130 }}
      >
        {years.map((y) => (
          <option key={y} value={y}>
            FY {y}
          </option>
        ))}
      </select>

      <select
        value={selectedAgency ?? ""}
        onChange={(e) => onAgencyChange(e.target.value || null)}
        style={{ minWidth: 220 }}
      >
        <option value="">All Agencies</option>
        {agencies.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>
    </div>
  );
}
