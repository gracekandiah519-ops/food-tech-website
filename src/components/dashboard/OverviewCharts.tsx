"use client";

import dynamic from "next/dynamic";
import { countBy } from "@/lib/utils";
import { IE_COLORS } from "@/lib/constants";
import type { Company } from "@/lib/types";

const DoughnutChart = dynamic(() => import("@/components/ui/DoughnutChart"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] items-center justify-center text-gray-300">
      Loading chart...
    </div>
  ),
});

const HBarChart = dynamic(() => import("@/components/ui/HBarChart"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[200px] items-center justify-center text-gray-300">
      Loading chart...
    </div>
  ),
});

interface Props {
  companies: Company[];
}

export default function OverviewCharts({ companies }: Props) {
  const ieData = countBy(companies, "ingredient_or_enabler");
  const catData = countBy(companies, "category");
  const techData = countBy(companies, "technology");
  const segData = countBy(companies, "segment");
  const countryData = countBy(companies, "country");
  const industryData = countBy(companies, "industry");
  const stageData = countBy(companies, "stage");

  if (companies.length === 0) {
    return (
      <div className="py-20 text-center text-gray-400">
        No companies match the current filters.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Row 1: IE doughnut + Category bar */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            Ingredient vs Enabler
          </h3>
          <div className="mx-auto max-w-[280px]">
            <DoughnutChart
              data={ieData}
              colorFn={(d) => IE_COLORS[d.name] || "#1B4332"}
            />
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            By Category
          </h3>
          <HBarChart data={catData} />
        </div>
      </div>

      {/* Row 2: Tech bar + Segment bar */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            By Technology Type
          </h3>
          <HBarChart data={techData} />
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            By Segment
          </h3>
          <HBarChart data={segData} />
        </div>
      </div>

      {/* Row 3: Country + Industry + Stage doughnuts */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            By Country
          </h3>
          <div className="mx-auto max-w-[280px]">
            <DoughnutChart data={countryData} />
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            By Industry
          </h3>
          <div className="mx-auto max-w-[280px]">
            <DoughnutChart data={industryData} />
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">By Stage</h3>
          <div className="mx-auto max-w-[280px]">
            <DoughnutChart data={stageData} />
          </div>
        </div>
      </div>
    </div>
  );
}
