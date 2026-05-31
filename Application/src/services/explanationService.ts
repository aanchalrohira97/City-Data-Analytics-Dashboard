import type { OverviewSummary, VendorSummary, AILogEntry } from "../domain/types";
import { formatCurrency, formatPercent } from "../domain/formatters";

const LOG_KEY = "ai_interaction_log";

function saveLog(entry: AILogEntry) {
  try {
    const existing: AILogEntry[] = JSON.parse(
      sessionStorage.getItem(LOG_KEY) || "[]"
    );
    existing.push(entry);
    sessionStorage.setItem(LOG_KEY, JSON.stringify(existing));
  } catch {
    /* non-critical */
  }
}

export function getAILog(): AILogEntry[] {
  try {
    return JSON.parse(sessionStorage.getItem(LOG_KEY) || "[]");
  } catch {
    return [];
  }
}

export async function explainOverview(summary: OverviewSummary): Promise<string> {
  const top3 = summary.topVendors
    .slice(0, 3)
    .map(
      (v, i) =>
        `${i + 1}. ${v.vendor}: ${formatCurrency(v.total)} (${formatPercent(v.percentage)})`
    )
    .join("; ");

  const inputSummary = `FY${summary.fiscalYear} | ${summary.agency} | Total: ${formatCurrency(summary.totalSpend)} | Top 3: ${top3}`;

  const prompt = `You are a public finance analyst. Explain this government spending data to a non-technical city councilmember or journalist. Be factual, clear, and reference the numbers provided. Do not invent any numbers.

Data: ${inputSummary}

Provide a 3-4 sentence plain-English summary covering: total scale, top recipients, and any notable concentration of spending. End with one sentence about what a councilmember might want to investigate further.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const text =
    data.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Unable to generate explanation.";

  saveLog({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    context: { fy: summary.fiscalYear, agency: summary.agency },
    inputSummary,
    outputText: text,
    tokenEstimate: data.usage?.output_tokens ?? 0,
  });

  return text;
}

export async function explainVendor(
  vendor: VendorSummary,
  fy: number,
  agency: string
): Promise<string> {
  const subcatList = vendor.subcategories
    .slice(0, 4)
    .map((s) => `${s.name}: ${formatCurrency(s.total)}`)
    .join("; ");

  const inputSummary = `Vendor: ${vendor.vendor} | FY${fy} | ${agency} | Total: ${formatCurrency(vendor.total)} (${formatPercent(vendor.percentage)}) | Subcategories: ${subcatList}`;

  const prompt = `You are a public finance analyst. Explain this vendor's spending profile to a non-technical user. Be concise, factual, and reference the numbers. Do not invent any numbers.

Data: ${inputSummary}

Provide 2-3 sentences explaining what this vendor appears to do, the scale of payments, and what questions a journalist or councilmember might ask about this spending.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const text =
    data.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Unable to generate explanation.";

  saveLog({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    context: { fy, agency, vendor: vendor.vendor },
    inputSummary,
    outputText: text,
    tokenEstimate: data.usage?.output_tokens ?? 0,
  });

  return text;
}
