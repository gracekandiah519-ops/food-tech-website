export interface Company {
  id: string;
  name: string;
  country: string;
  stage: string;
  funding: string;
  funding_num: number;
  ingredient_or_enabler: "Ingredient" | "Enabler";
  category: string;
  technology: string;
  segment: string;
  industry: string;
  description: string;
  date_added: string;
  created_at?: string;
  updated_at?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  summary: string;
  tags: string[];
  source: string;
  source_url: string;
  created_at?: string;
}

export interface MarketSignal {
  id: string;
  direction: "up" | "down" | "neutral";
  text: string;
  sort_order: number;
  active: boolean;
  created_at?: string;
}

export interface ScanLog {
  id: string;
  scan_date: string;
  new_companies_found: number;
  total_companies_after: number;
  new_articles_found: number;
  status: string;
  error_message?: string;
  created_at?: string;
}

export interface Stats {
  totalCompanies: number;
  ingredientCount: number;
  enablerCount: number;
  countryCount: number;
  disclosedFundingTotal: number;
  fundedCompanyCount: number;
  latestScanDate: string;
}
