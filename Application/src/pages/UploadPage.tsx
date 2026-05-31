import { useRef, useState } from "react";
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react";
import type { PaymentRow } from "../domain/types";
import { parseExcelFile } from "../services/paymentsRepository";

interface Props {
  onLoaded: (rows: PaymentRow[]) => void;
}

export function UploadPage({ onLoaded }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setLoading(true);
    setError(null);
    try {
      const rows = await parseExcelFile(file);
      onLoaded(rows);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to parse file.");
    } finally {
      setLoading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div
      style={{
        minHeight: "calc(100vh - 56px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        padding: 24,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <h1
          style={{
            fontSize: "1.6rem",
            fontWeight: 700,
            marginBottom: 10,
            color: "var(--text)",
          }}
        >
          City Spend Analytics
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
          Upload your city payments Excel file to explore spending patterns,
          top vendors, and AI-powered explanations.
        </p>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          width: "100%",
          maxWidth: 520,
          border: `2px dashed ${dragging ? "var(--accent)" : "var(--border2)"}`,
          borderRadius: "var(--radius-lg)",
          padding: "48px 32px",
          textAlign: "center",
          cursor: loading ? "wait" : "pointer",
          background: dragging ? "var(--accent-glow)" : "var(--surface)",
          transition: "all 0.2s",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <FileSpreadsheet size={40} color="var(--accent)" style={{ opacity: 0.7 }} />
        <div>
          <p style={{ fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>
            {loading ? "Parsing file…" : "Drop your Excel file here"}
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            or click to browse — .xlsx, .xls supported
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        {!loading && (
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 18px",
              background: "var(--accent)",
              color: "#fff",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: "0.85rem",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Upload size={14} />
            Browse File
          </button>
        )}
      </div>

      {error && (
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            padding: "14px 18px",
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: "var(--radius)",
            maxWidth: 520,
            width: "100%",
          }}
        >
          <AlertCircle size={16} color="var(--danger)" style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ fontSize: "0.8rem", color: "var(--danger)", lineHeight: 1.6 }}>{error}</p>
        </div>
      )}

      <div
        style={{
          maxWidth: 520,
          width: "100%",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "16px 20px",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            fontFamily: "var(--font-mono)",
            color: "var(--text-muted)",
            marginBottom: 10,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Required Columns
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["FY", "FMonth", "Agency", "Category", "SubCategory", "Vendor", "Amount"].map(
            (col) => (
              <code
                key={col}
                style={{
                  padding: "2px 8px",
                  background: "var(--surface2)",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent)",
                }}
              >
                {col}
              </code>
            )
          )}
        </div>
      </div>
    </div>
  );
}
