import * as XLSX from "xlsx";
import type { PaymentRow } from "../domain/types";

const REQUIRED_COLUMNS = ["FY", "FMonth", "Agency", "Category", "SubCategory", "Vendor", "Amount"];

export function parseExcelFile(file: File): Promise<PaymentRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const raw: Record<string, unknown>[] = XLSX.utils.sheet_to_json(sheet, {
          defval: "",
        });

        if (raw.length === 0) {
          reject(new Error("Sheet is empty."));
          return;
        }

        const headers = Object.keys(raw[0]);
        const missing = REQUIRED_COLUMNS.filter((c) => !headers.includes(c));
        if (missing.length > 0) {
          reject(
            new Error(
              `Missing columns: ${missing.join(", ")}. Found: ${headers.join(", ")}`
            )
          );
          return;
        }

        const rows: PaymentRow[] = raw
          .filter((r) => r["Amount"] !== "" && r["Vendor"] !== "")
          .map((r) => ({
            Bien: String(r["Bien"] ?? ""),
            FY: Number(r["FY"]),
            FMonth: Number(r["FMonth"]),
            Agy: Number(r["Agy"] ?? 0),
            Agency: String(r["Agency"]),
            Object: String(r["Object"] ?? ""),
            Category: String(r["Category"]),
            Subobj: String(r["Subobj"] ?? ""),
            SubCategory: String(r["SubCategory"]),
            Vendor: String(r["Vendor"]),
            Amount: Number(r["Amount"]),
          }))
          .filter((r) => !isNaN(r.Amount) && !isNaN(r.FY));

        resolve(rows);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsArrayBuffer(file);
  });
}
