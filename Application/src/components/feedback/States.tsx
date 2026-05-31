import { Loader2, AlertCircle, FileX } from "lucide-react";

export function LoadingState({ message = "Loading…" }: { message?: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        padding: "60px 0",
        color: "var(--text-muted)",
      }}
    >
      <Loader2
        size={28}
        style={{ animation: "spin 1s linear infinite" }}
        color="var(--accent)"
      />
      <span style={{ fontSize: "0.875rem", fontFamily: "var(--font-mono)" }}>
        {message}
      </span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: "48px 24px",
        color: "var(--danger)",
        textAlign: "center",
      }}
    >
      <AlertCircle size={28} />
      <p style={{ fontSize: "0.875rem", maxWidth: 480 }}>{message}</p>
    </div>
  );
}

export function EmptyState({ message = "No data loaded." }: { message?: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: "60px 24px",
        color: "var(--text-muted)",
        textAlign: "center",
      }}
    >
      <FileX size={28} />
      <p style={{ fontSize: "0.875rem" }}>{message}</p>
    </div>
  );
}
