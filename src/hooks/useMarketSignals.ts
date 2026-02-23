"use client";

import useSWR from "swr";
import type { MarketSignal } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useMarketSignals() {
  const { data, error, isLoading } = useSWR<{ data: MarketSignal[] }>(
    "/api/market-signals",
    fetcher
  );

  return {
    signals: data?.data ?? [],
    isLoading,
    error,
  };
}
