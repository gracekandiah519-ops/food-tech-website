"use client";

import { useState, useMemo } from "react";
import { useCompanies } from "@/hooks/useCompanies";
import { uniqueCount } from "@/lib/utils";
import type { Company } from "@/lib/types";
import FilterBar from "./FilterBar";
import KpiStrip from "./KpiStrip";
import TabNav from "./TabNav";
import OverviewCharts from "./OverviewCharts";
import DeepDivePanel from "./DeepDivePanel";
import CompanyDirectory from "./CompanyDirectory";
import MarketPulseNews from "@/components/news/MarketPulseNews";

const TABS = ["overview", "deepdive", "directory", "news"] as const;
type Tab = (typeof TABS)[number];

export default function DashboardClient() {
  const [search, setSearch] = useState("");
  const [ie, setIe] = useState("All");
  const [category, setCategory] = useState("All");
  const [technology, setTechnology] = useState("All");
  const [segment, setSegment] = useState("All");
  const [stage, setStage] = useState("All");
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const { companies, isLoading } = useCompanies({
    search: "",
    ingredientOrEnabler: "All",
    category: "All",
    technology: "All",
    segment: "All",
    stage: "All",
    sortBy: "name",
    sortDir: "asc",
  });

  const allCompanies = companies || [];

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return allCompanies.filter((c) => {
      if (ie !== "All" && c.ingredient_or_enabler !== ie) return false;
      if (category !== "All" && c.category !== category) return false;
      if (technology !== "All" && c.technology !== technology) return false;
      if (segment !== "All" && c.segment !== segment) return false;
      if (stage !== "All" && c.stage !== stage) return false;
      if (
        s &&
        !c.name.toLowerCase().includes(s) &&
        !c.description.toLowerCase().includes(s) &&
        !c.country.toLowerCase().includes(s)
      )
        return false;
      return true;
    });
  }, [allCompanies, search, ie, category, technology, segment, stage]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const key = sortField as keyof Company;
      let av: string | number = a[key] ?? "";
      let bv: string | number = b[key] ?? "";
      if (typeof av === "string") {
        av = av.toLowerCase();
        bv = String(bv).toLowerCase();
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortField, sortDir]);

  const hasFilter =
    ie !== "All" ||
    category !== "All" ||
    technology !== "All" ||
    segment !== "All" ||
    stage !== "All" ||
    search !== "";

  function clearFilters() {
    setSearch("");
    setIe("All");
    setCategory("All");
    setTechnology("All");
    setSegment("All");
    setStage("All");
  }

  function toggleSort(field: string) {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  // KPI stats
  const ingCount = filtered.filter(
    (c) => c.ingredient_or_enabler === "Ingredient"
  ).length;
  const enCount = filtered.filter(
    (c) => c.ingredient_or_enabler === "Enabler"
  ).length;
  const fundedCount = filtered.filter((c) => c.funding_num > 0).length;
  const totalFunding = filtered.reduce((s, c) => s + c.funding_num, 0);
  const countryCount = uniqueCount(filtered, "country");

  return (
    <div>
      {/* Header */}
      <div
        className="px-6 py-8 text-white md:px-10"
        style={{
          background: "linear-gradient(135deg, #1B4332, #2D6A4F)",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                European B2B Food Tech — Early-Stage Startup Dashboard
              </h1>
              <p className="mt-1 text-sm opacity-85">
                Tracking ingredient innovators &amp; enabling technologies
                across Europe
              </p>
            </div>
            <div className="text-right text-sm opacity-80">
              <b className="block text-base opacity-100">
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </b>
              Last scan: {allCompanies.length} companies tracked
            </div>
          </div>

          <KpiStrip
            total={filtered.length}
            totalTracked={allCompanies.length}
            ingredientCount={ingCount}
            enablerCount={enCount}
            countryCount={countryCount}
            totalFunding={totalFunding}
            fundedCount={fundedCount}
          />
        </div>
      </div>

      {/* Tabs */}
      <TabNav activeTab={activeTab} onTabChange={(t) => setActiveTab(t as Tab)} />

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-6 md:px-10">
        {/* Filters */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          ie={ie}
          onIeChange={setIe}
          category={category}
          onCategoryChange={setCategory}
          technology={technology}
          onTechnologyChange={setTechnology}
          segment={segment}
          onSegmentChange={setSegment}
          stage={stage}
          onStageChange={setStage}
          hasFilter={hasFilter}
          onClear={clearFilters}
        />

        {isLoading ? (
          <div className="py-20 text-center text-gray-400">
            Loading companies...
          </div>
        ) : (
          <>
            {activeTab === "overview" && (
              <OverviewCharts companies={filtered} />
            )}
            {activeTab === "deepdive" && (
              <DeepDivePanel companies={filtered} />
            )}
            {activeTab === "directory" && (
              <CompanyDirectory
                companies={sorted}
                totalCount={allCompanies.length}
                sortField={sortField}
                sortDir={sortDir}
                onSort={toggleSort}
              />
            )}
            {activeTab === "news" && <MarketPulseNews />}
          </>
        )}
      </div>
    </div>
  );
}
