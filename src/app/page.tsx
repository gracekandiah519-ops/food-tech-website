import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="px-6 py-20 text-white md:px-10 md:py-28"
        style={{
          background: "linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #40916C 100%)",
        }}
      >
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
            Track Europe&apos;s Most Promising
            <br />
            B2B Food Tech Startups
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90 md:text-xl">
            Discover early-stage ingredient innovators and enabling technologies
            reshaping the European food industry. Updated daily with automated
            scanning.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-[#1B4332] shadow-lg transition-transform hover:scale-105"
            >
              Explore Dashboard
            </Link>
            <Link
              href="/news"
              className="rounded-xl border-2 border-white/30 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Latest News
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Preview */}
      <section className="-mt-8 px-6 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-4">
          {[
            { label: "Startups Tracked", value: "28+", color: "#1B4332" },
            { label: "European Countries", value: "12", color: "#2D6A4F" },
            { label: "Disclosed Funding", value: "€35M+", color: "#E76F51" },
            { label: "Daily Scans", value: "Automated", color: "#457B9D" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-md"
            >
              <div
                className="text-3xl font-bold"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-[#1B4332]">
            How It Works
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-sm text-gray-500">
            A comprehensive intelligence platform for European B2B food tech
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "🔍",
                title: "Daily Scanning",
                desc: "Automated daily scans of food tech publications, funding databases, and industry news to discover new early-stage startups across Europe.",
              },
              {
                icon: "📊",
                title: "Multi-Dimensional Analysis",
                desc: "Every startup classified across 5 dimensions: Ingredient vs Enabler, Category, Technology Type, Segment, and Industry. Filter and cross-tabulate freely.",
              },
              {
                icon: "📰",
                title: "Market Intelligence",
                desc: "Curated market signals, key metrics, investment sentiment, and filterable news feed covering precision fermentation, GLP-1, AI, and more.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 text-3xl">{f.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-[#1B4332]">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="bg-[#F0FAF5] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-[#1B4332]">
            What We Track
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#2D6A4F22] bg-white p-6">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ background: "#2D6A4F" }}
                />
                <h3 className="font-bold text-[#1B4332]">
                  Ingredient Companies
                </h3>
              </div>
              <p className="mb-4 text-sm text-gray-600">
                Companies producing B2B food ingredients and components
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Precision Fermentation",
                  "Biomass Fermentation",
                  "Bioprocessing",
                  "Upcycling",
                  "Traditional Fermentation",
                  "Mechanical Process",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border-2 border-[#5FA8D322] bg-white p-6">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ background: "#5FA8D3" }}
                />
                <h3 className="font-bold text-[#1B4332]">
                  Enabler Companies
                </h3>
              </div>
              <p className="mb-4 text-sm text-gray-600">
                Technology and tools serving the food industry
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "AI & Data Technologies",
                  "Software",
                  "Hardware",
                  "Supply Chain Management",
                  "Cold Chain",
                  "Food Safety",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center md:px-10">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-[#1B4332]">
            Start Exploring
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            Dive into the full interactive dashboard with charts, filters, and
            company directory.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-xl bg-[#1B4332] px-10 py-4 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            Open Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
