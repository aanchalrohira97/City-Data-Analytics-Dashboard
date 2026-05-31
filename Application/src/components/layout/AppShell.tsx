import React from "react";
import { BarChart3 } from "lucide-react";

interface Props {
  children: React.ReactNode;
}

export function AppShell({ children }: Props) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
          height: 56,
          display: "flex",
          alignItems: "center",
          gap: 12,
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <BarChart3 size={20} color="var(--accent)" />
        <span
          style={{
            fontWeight: 700,
            fontSize: "0.95rem",
            letterSpacing: "0.02em",
            color: "var(--text)",
          }}
        >
          City Spend Analytics
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          DECISION SUPPORT TOOL
        </span>
      </header>
      <main style={{ flex: 1, padding: "24px", maxWidth: 1280, width: "100%", margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
}
