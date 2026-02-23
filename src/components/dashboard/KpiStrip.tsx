interface KpiStripProps {
  total: number;
  totalTracked: number;
  ingredientCount: number;
  enablerCount: number;
  countryCount: number;
  totalFunding: number;
  fundedCount: number;
}

function KpiCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string | number;
  sub: string;
  color: string;
}) {
  return (
    <div className="min-w-[150px] flex-1 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </div>
      <div className="mt-1 text-3xl font-bold leading-none" style={{ color }}>
        {value}
      </div>
      <div className="mt-1 text-xs text-gray-500">{sub}</div>
    </div>
  );
}

export default function KpiStrip({
  total,
  totalTracked,
  ingredientCount,
  enablerCount,
  countryCount,
  totalFunding,
  fundedCount,
}: KpiStripProps) {
  const pctIng = total ? Math.round((ingredientCount / total) * 100) : 0;
  const pctEn = total ? Math.round((enablerCount / total) * 100) : 0;

  return (
    <div className="mt-6 flex flex-wrap gap-4">
      <KpiCard
        label="Total Startups"
        value={total}
        sub={`of ${totalTracked} tracked`}
        color="var(--dk)"
      />
      <KpiCard
        label="Ingredients"
        value={ingredientCount}
        sub={`${pctIng}% of total`}
        color="var(--md)"
      />
      <KpiCard
        label="Enablers"
        value={enablerCount}
        sub={`${pctEn}% of total`}
        color="var(--en)"
      />
      <KpiCard
        label="Countries"
        value={countryCount}
        sub="across Europe"
        color="var(--acc)"
      />
      <KpiCard
        label="Disclosed Funding"
        value={`€${totalFunding.toFixed(1)}M`}
        sub={`${fundedCount} companies`}
        color="var(--warn)"
      />
    </div>
  );
}
