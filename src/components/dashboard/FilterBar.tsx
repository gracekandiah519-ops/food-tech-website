"use client";

import {
  CATEGORIES,
  TECHNOLOGIES,
  SEGMENTS,
  STAGES,
  IE_OPTIONS,
} from "@/lib/constants";

interface FilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  ie: string;
  onIeChange: (v: string) => void;
  category: string;
  onCategoryChange: (v: string) => void;
  technology: string;
  onTechnologyChange: (v: string) => void;
  segment: string;
  onSegmentChange: (v: string) => void;
  stage: string;
  onStageChange: (v: string) => void;
  hasFilter: boolean;
  onClear: () => void;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const isActive = value !== "All";
  return (
    <div className="flex min-w-[140px] flex-1 flex-col gap-1">
      <label className="text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`rounded-lg border-[1.5px] px-3 py-2 text-[13px] outline-none transition-colors ${
          isActive
            ? "border-[#2D6A4F] bg-[#F0FAF5]"
            : "border-gray-300 bg-white"
        } focus:border-[#2D6A4F]`}
      >
        <option value="All">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function FilterBar({
  search,
  onSearchChange,
  ie,
  onIeChange,
  category,
  onCategoryChange,
  technology,
  onTechnologyChange,
  segment,
  onSegmentChange,
  stage,
  onStageChange,
  hasFilter,
  onClear,
}: FilterBarProps) {
  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[#1B4332]">
          Filters
        </span>
        {hasFilter && (
          <button
            onClick={onClear}
            className="text-xs font-semibold text-red-500 hover:text-red-700"
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="flex min-w-[140px] flex-1 flex-col gap-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F]">
            Search
          </label>
          <input
            type="text"
            placeholder="Company, country, keyword..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className={`rounded-lg border-[1.5px] px-3 py-2 text-[13px] outline-none transition-colors ${
              search
                ? "border-[#2D6A4F] bg-[#F0FAF5]"
                : "border-gray-300 bg-white"
            } focus:border-[#2D6A4F]`}
          />
        </div>
        <FilterSelect
          label="Type"
          value={ie}
          options={IE_OPTIONS}
          onChange={onIeChange}
        />
        <FilterSelect
          label="Category"
          value={category}
          options={CATEGORIES}
          onChange={onCategoryChange}
        />
        <FilterSelect
          label="Technology"
          value={technology}
          options={TECHNOLOGIES}
          onChange={onTechnologyChange}
        />
        <FilterSelect
          label="Segment"
          value={segment}
          options={SEGMENTS}
          onChange={onSegmentChange}
        />
        <FilterSelect
          label="Stage"
          value={stage}
          options={STAGES}
          onChange={onStageChange}
        />
      </div>
    </div>
  );
}
