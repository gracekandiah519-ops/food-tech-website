"use client";

import { useNews } from "@/hooks/useNews";
import { useMarketSignals } from "@/hooks/useMarketSignals";
import { useState } from "react";
import { NEWS_TAGS, TAG_LABEL_MAP } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

const TAG_CLASSES: Record<string, string> = {
  funding: "ntag-funding",
  market: "ntag-market",
  regulation: "ntag-regulation",
  glp1: "ntag-glp1",
  altprotein: "ntag-altprotein",
  fermentation: "ntag-fermentation",
  ai: "ntag-ai",
  sustainability: "ntag-sustainability",
  deals: "ntag-deals",
  supply: "ntag-supply",
};

export default function MarketPulseNews() {
  const [activeTag, setActiveTag] = useState("all");
  const { signals, isLoading: signalsLoading } = useMarketSignals();
  const { articles, isLoading: newsLoading } = useNews({ tag: activeTag });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Market Pulse */}
      <div className="flex flex-col gap-4">
        {/* Market Signals */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
            <span className="text-lg">&#9656;</span> Market Signals
          </h3>
          {signalsLoading ? (
            <div className="py-4 text-sm text-gray-400">Loading...</div>
          ) : (
            <div className="space-y-2.5">
              {(signals || []).map((s, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1.5 inline-block h-2.5 w-2.5 flex-shrink-0 rounded-full signal-${s.direction}`}
                  />
                  <span
                    className="text-[13px] leading-relaxed text-gray-700"
                    dangerouslySetInnerHTML={{ __html: s.text }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Key Metrics */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
            <span className="text-lg">&#9670;</span> Key Market Metrics
          </h3>
          <div className="space-y-2">
            {[
              { big: "$179.8B", label: "AI in Food & Bev market by 2032" },
              { big: "$76.9B", label: "Alt protein market by 2032" },
              { big: "$38.6B", label: "Food automation market by 2030" },
              {
                big: "30%",
                label: "Europe's share of global foodtech funding",
              },
              {
                big: "€111B",
                label: "Projected EU alt protein GVA by 2040",
              },
            ].map((m, i) => (
              <div key={i} className="flex items-baseline gap-2">
                <span className="text-2xl font-bold leading-none text-[#1B4332]">
                  {m.big}
                </span>
                <span className="text-[13px] text-gray-500">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Sentiment */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
            <span className="text-lg">&#9673;</span> Investment Sentiment
          </h3>
          <p className="text-[13px] leading-relaxed text-gray-700">
            2026 marks a <strong>reset year</strong> for food tech — the
            industry is shifting from &ldquo;growth at all costs&rdquo; toward{" "}
            <strong>disciplined execution</strong> and{" "}
            <strong>capital efficiency</strong>.
          </p>
          <div className="mt-4">
            <div className="mb-1.5 text-xs font-semibold text-gray-500">
              Funding sentiment by sector
            </div>
            <div className="flex gap-1 overflow-hidden rounded-lg">
              <span
                className="h-2 rounded"
                style={{ background: "#22c55e", width: "35%" }}
                title="Fermentation: Growing"
              />
              <span
                className="h-2 rounded"
                style={{ background: "#22c55e", width: "25%" }}
                title="AI/Automation: Growing"
              />
              <span
                className="h-2 rounded"
                style={{ background: "#f59e0b", width: "20%" }}
                title="Supply Chain: Stable"
              />
              <span
                className="h-2 rounded"
                style={{ background: "#ef4444", width: "20%" }}
                title="Consumer Alt Protein: Declining"
              />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-gray-500">
              <span>Fermentation</span>
              <span>AI/Auto</span>
              <span>Supply Chain</span>
              <span>Consumer Alt-Pro</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: News Feed */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#1B4332]">Latest News</h3>
          <div className="flex flex-wrap gap-1.5">
            {NEWS_TAGS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTag(t.id)}
                className={`rounded-full border-[1.5px] px-3 py-1 text-[11px] font-semibold transition-colors ${
                  activeTag === t.id
                    ? "border-[#1B4332] bg-[#1B4332] text-white"
                    : "border-gray-300 bg-white text-gray-500 hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {newsLoading ? (
          <div className="py-10 text-center text-gray-400">
            Loading news...
          </div>
        ) : (articles || []).length === 0 ? (
          <div className="py-10 text-center text-gray-400">
            No articles match this filter.
          </div>
        ) : (
          <div className="space-y-0">
            {(articles || []).map((a, i) => (
              <div
                key={i}
                className="border-b border-gray-200 bg-white px-5 py-4 first:rounded-t-xl last:rounded-b-xl last:border-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold leading-snug text-[#1B4332]">
                    {a.title}
                  </h4>
                  <span className="flex-shrink-0 text-[11px] text-gray-400">
                    {formatDate(a.date)}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">
                  {a.summary}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {a.tags.map((t) => (
                      <span
                        key={t}
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${TAG_CLASSES[t] || ""}`}
                      >
                        {TAG_LABEL_MAP[t] || t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={a.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-[#40916C] hover:text-[#2D6A4F]"
                  >
                    {a.source} &#8599;
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
