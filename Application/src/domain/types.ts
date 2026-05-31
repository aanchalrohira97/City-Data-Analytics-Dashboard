export interface PaymentRow {
  Bien: string;
  FY: number;
  FMonth: number;
  Agy: number;
  Agency: string;
  Object: string;
  Category: string;
  Subobj: string;
  SubCategory: string;
  Vendor: string;
  Amount: number;
}

export interface MonthlySummary {
  month: number;
  monthLabel: string;
  total: number;
}

export interface VendorSummary {
  vendor: string;
  total: number;
  percentage: number;
  subcategories: { name: string; total: number }[];
  monthlyTrend: MonthlySummary[];
}

export interface OverviewSummary {
  totalSpend: number;
  fiscalYear: number;
  agency: string;
  topVendors: VendorSummary[];
  monthlyTrend: MonthlySummary[];
  availableYears: number[];
  availableAgencies: string[];
}

export interface AILogEntry {
  id: string;
  timestamp: string;
  context: {
    fy?: number;
    agency?: string;
    vendor?: string;
  };
  inputSummary: string;
  outputText: string;
  tokenEstimate: number;
}
