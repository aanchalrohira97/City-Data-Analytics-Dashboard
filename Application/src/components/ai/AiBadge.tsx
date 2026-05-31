import { Sparkles } from "lucide-react";

export function AiBadge() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        background: "rgba(139, 92, 246, 0.15)",
        border: "1px solid rgba(139, 92, 246, 0.3)",
        borderRadius: 99,
        fontSize: "0.65rem",
        fontFamily: "var(--font-mono)",
        color: "#a78bfa",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      <Sparkles size={10} />
      AI Generated
    </span>
  );
}
