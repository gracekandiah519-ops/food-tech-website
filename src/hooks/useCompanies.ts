"use client";

import useSWR from "swr";
import type { Company } from "@/lib/types";

interface CompanyFilters {
  search?: string;
  ingredientOrEnabler?: string;
  category?: string;
  technology?: string;
  segment?: string;
  stage?: string;
  sortBy?: string;
  sortDir?: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useCompanies(filters: CompanyFilters = {}) {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.ingredientOrEnabler) params.set("ingredientOrEnabler", filters.ingredientOrEnabler);
  if (filters.category) params.set("category", filters.category);
  if (filters.technology) params.set("technology", filters.technology);
  if (filters.segment) params.set("segment", filters.segment);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.sortBy) params.set("sortBy", filters.sortBy);
  if (filters.sortDir) params.set("sortDir", filters.sortDir);

  const queryString = params.toString();
  const url = `/api/companies${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading } = useSWR<{ data: Company[]; count: number }>(
    url,
    fetcher
  );

  return {
    companies: data?.data ?? [],
    count: data?.count ?? 0,
    isLoading,
    error,
  };
}
