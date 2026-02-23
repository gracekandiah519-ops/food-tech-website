"use client";

import useSWR from "swr";
import type { NewsArticle } from "@/lib/types";

interface NewsFilters {
  tag?: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useNews(filters: NewsFilters = {}) {
  const params = new URLSearchParams();

  if (filters.tag) params.set("tag", filters.tag);

  const queryString = params.toString();
  const url = `/api/news${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading } = useSWR<{ data: NewsArticle[]; count: number }>(
    url,
    fetcher
  );

  return {
    articles: data?.data ?? [],
    count: data?.count ?? 0,
    isLoading,
    error,
  };
}
