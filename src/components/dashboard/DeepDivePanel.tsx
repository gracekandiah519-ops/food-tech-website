"use client";

import { countBy } from "@/lib/utils";
import { IE_COLORS } from "@/lib/constants";
import type { Company } from "@/lib/types";

interface Props {
  companies: Company[];
}

export default function DeepDivePanel({ companies }: Props) {
  const types = ["Ingredient", "Enabler"] as const;

  // Matrix data
  const cats = [...new Set(companies.map((c) => c.category))];
  const techs = [...new Set(companies.map((c) => c.technology))];

  return (
    <div className="space-y-6">
      {/* Ingredient / Enabler cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {types.map((type) => {
          const items = companies.filter(
            (c) => c.ingredient_or_enabler === type
          );
          const techBreakdown = countBy(items, "technology");
          const color = IE_COLORS[type];
          return (
            <div
              key={type}
              className="rounded-xl border-2 bg-white p-6 shadow-sm"
              style={{ borderColor: `${color}22` }}
            >
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ background: color }}
                />
                <h3 className="text-sm font-bold text-[#1B4332]">
                  {type} Companies ({items.length})
                </h3>
              </div>

              {/* Tech breakdown tags */}
              <div className="mb-4 flex flex-wrap gap-1.5">
                {techBreakdown.map((t) => (
                  <span
                    key={t.name}
                    className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600"
                  >
                    {t.name}: {t.value}
                  </span>
                ))}
              </div>

              {/* Company list */}
              <div className="space-y-3">
                {items.map((c) => (
                  <div
                    key={c.name}
                    className="border-b border-gray-100 pb-3 last:border-0"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-semibold text-[#1B4332]">
                        {c.name}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        {c.country} · {c.stage}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {c.description}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-700">
                        {c.technology}
                      </span>
                      <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                        {c.segment}
                      </span>
                      <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                        {c.industry}
                      </span>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="py-4 text-center text-sm text-gray-400">
                    No companies match filters
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Category x Technology Matrix */}
      {companies.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-bold text-[#1B4332]">
            Category × Technology Matrix
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="bg-[#1B4332] px-3 py-2 text-left text-[11px] font-semibold text-white">
                    Category
                  </th>
                  {techs.map((t) => (
                    <th
                      key={t}
                      className="bg-[#1B4332] px-2 py-2 text-center text-[10px] font-semibold text-white"
                    >
                      {t}
                    </th>
                  ))}
                  <th className="bg-[#1B4332] px-2 py-2 text-center text-[11px] font-semibold text-white">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {cats.map((cat, ci) => (
                  <tr
                    key={cat}
                    className={ci % 2 === 0 ? "bg-[#F0FAF5]" : "bg-white"}
                  >
                    <td className="px-3 py-2 font-medium">{cat}</td>
                    {techs.map((tech) => {
                      const n = companies.filter(
                        (c) => c.category === cat && c.technology === tech
                      ).length;
                      return (
                        <td
                          key={tech}
                          className={`px-2 py-2 text-center ${
                            n > 0
                              ? "font-semibold text-emerald-800 bg-emerald-50"
                              : "text-gray-300"
                          }`}
                        >
                          {n > 0 ? n : "—"}
                        </td>
                      );
                    })}
                    <td className="px-2 py-2 text-center font-bold text-[#1B4332]">
                      {companies.filter((c) => c.category === cat).length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
