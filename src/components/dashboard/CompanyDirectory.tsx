"use client";

import type { Company } from "@/lib/types";
import { stageBadgeClass } from "@/lib/utils";

const TABLE_COLS = [
  { key: "name", label: "Company" },
  { key: "country", label: "Country" },
  { key: "stage", label: "Stage" },
  { key: "funding_num", label: "Funding" },
  { key: "ingredient_or_enabler", label: "Type" },
  { key: "category", label: "Category" },
  { key: "technology", label: "Technology" },
  { key: "segment", label: "Segment" },
  { key: "industry", label: "Industry" },
];

interface Props {
  companies: Company[];
  totalCount: number;
  sortField: string;
  sortDir: "asc" | "desc";
  onSort: (field: string) => void;
}

export default function CompanyDirectory({
  companies,
  totalCount,
  sortField,
  sortDir,
  onSort,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              {TABLE_COLS.map((col) => {
                const arrow =
                  sortField === col.key
                    ? sortDir === "asc"
                      ? " ↑"
                      : " ↓"
                    : "";
                return (
                  <th
                    key={col.key}
                    onClick={() => onSort(col.key)}
                    className="sticky top-0 cursor-pointer select-none whitespace-nowrap bg-[#1B4332] px-3 py-3 text-left text-[11px] font-semibold tracking-wide text-white hover:bg-[#2D6A4F]"
                  >
                    {col.label}
                    {arrow}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {companies.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="py-10 text-center text-sm text-gray-400"
                >
                  No companies match the current filters.
                </td>
              </tr>
            ) : (
              companies.map((c) => (
                <tr
                  key={c.name}
                  className="transition-colors even:bg-[#F0FAF5] hover:bg-[#d8f3dc88]"
                >
                  <td className="px-3 py-2.5">
                    <div className="font-semibold text-[#1B4332]">{c.name}</div>
                    <div className="mt-0.5 max-w-[220px] truncate text-[10px] text-gray-400">
                      {c.description}
                    </div>
                  </td>
                  <td className="px-3 py-2.5">{c.country}</td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${stageBadgeClass(c.stage)}`}
                    >
                      {c.stage}
                    </span>
                  </td>
                  <td
                    className="px-3 py-2.5"
                    style={{ fontWeight: c.funding_num > 0 ? 600 : 400 }}
                  >
                    {c.funding}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="flex items-center gap-1">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{
                          background:
                            c.ingredient_or_enabler === "Ingredient"
                              ? "#2D6A4F"
                              : "#5FA8D3",
                        }}
                      />
                      {c.ingredient_or_enabler}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[11px]">{c.category}</td>
                  <td className="px-3 py-2.5">
                    <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-700">
                      {c.technology}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      {c.segment}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[11px]">{c.industry}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between border-t border-gray-200 px-4 py-3 text-xs text-gray-400">
        <span>
          Showing {companies.length} of {totalCount} companies
        </span>
        <span>Click column headers to sort</span>
      </div>
    </div>
  );
}
