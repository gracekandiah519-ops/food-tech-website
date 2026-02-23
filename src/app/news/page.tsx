import type { Metadata } from "next";
import MarketPulseNews from "@/components/news/MarketPulseNews";

export const metadata: Metadata = {
  title: "News & Market Pulse",
  description:
    "Latest European food tech news, market signals, and industry intelligence.",
};

export default function NewsPage() {
  return (
    <div>
      <div
        className="px-6 py-8 text-white md:px-10"
        style={{
          background: "linear-gradient(135deg, #1B4332, #2D6A4F)",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold tracking-tight">
            Market Pulse &amp; News
          </h1>
          <p className="mt-1 text-sm opacity-85">
            Latest market signals and food tech industry intelligence
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
        <MarketPulseNews />
      </div>
    </div>
  );
}
