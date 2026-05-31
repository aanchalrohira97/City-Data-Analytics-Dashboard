import { useState } from "react";
import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { AiBadge } from "./AiBadge";

interface Props {
  onGenerate: () => Promise<string>;
  context: string;
}

export function ExplanationPanel({ onGenerate, context }: Props) {
  const [text, setText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const result = await onGenerate();
      setText(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid rgba(139,92,246,0.25)",
        borderRadius: "var(--radius-lg)",
        padding: "20px 24px",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: text && !collapsed ? 14 : 0,
        }}
      >
        <AiBadge />
        <span
          style={{
            flex: 1,
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          {context}
        </span>

        {text && (
          <button
            onClick={() => setCollapsed((c) => !c)}
            style={{
              background: "none",
              color: "var(--text-muted)",
              padding: 4,
              borderRadius: 4,
            }}
          >
            {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 14px",
            background: loading ? "var(--surface2)" : "rgba(139,92,246,0.2)",
            border: "1px solid rgba(139,92,246,0.4)",
            borderRadius: 6,
            color: loading ? "var(--text-muted)" : "#a78bfa",
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
        >
          <Sparkles size={12} />
          {loading ? "Generating…" : text ? "Regenerate" : "Explain This"}
        </button>
      </div>

      {!collapsed && text && (
        <p
          className="animate-in"
          style={{
            fontSize: "0.875rem",
            color: "var(--text)",
            lineHeight: 1.7,
            padding: "14px 16px",
            background: "rgba(139,92,246,0.06)",
            borderRadius: "var(--radius)",
            borderLeft: "3px solid rgba(139,92,246,0.4)",
          }}
        >
          {text}
        </p>
      )}

      {error && (
        <p
          style={{
            marginTop: 10,
            fontSize: "0.8rem",
            color: "var(--danger)",
            fontFamily: "var(--font-mono)",
          }}
        >
          Error: {error}
        </p>
      )}
    </div>
  );
}
