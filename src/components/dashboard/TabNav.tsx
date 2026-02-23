"use client";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "deepdive", label: "Deep Dive" },
  { id: "directory", label: "Company Directory" },
  { id: "news", label: "Market Pulse & News" },
] as const;

interface TabNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <div className="flex gap-1 border-b border-gray-200 bg-white px-6 pt-4 md:px-10">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`rounded-t-lg px-5 py-2.5 text-[13px] font-semibold transition-colors ${
            activeTab === tab.id
              ? "bg-[#1B4332] text-white"
              : "text-[#2D6A4F] hover:bg-[#F0FAF5]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
