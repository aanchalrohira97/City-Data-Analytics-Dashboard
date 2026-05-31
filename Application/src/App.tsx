import { useState } from "react";
import "./index.css";
import { AppShell } from "./components/layout/AppShell";
import { UploadPage } from "./pages/UploadPage";
import { OverviewPage } from "./pages/OverviewPage";
import type { PaymentRow } from "./domain/types";

export default function App() {
  const [rows, setRows] = useState<PaymentRow[] | null>(null);

  return (
    <AppShell>
      {rows === null ? (
        <UploadPage onLoaded={setRows} />
      ) : (
        <OverviewPage rows={rows} onReset={() => setRows(null)} />
      )}
    </AppShell>
  );
}
