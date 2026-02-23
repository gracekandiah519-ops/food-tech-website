import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import type { Company, Stats } from "@/lib/types";

export async function GET() {
  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("companies")
      .select("*");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const companies: Company[] = data ?? [];

    const totalCompanies = companies.length;

    const ingredientCount = companies.filter(
      (c) => c.ingredient_or_enabler === "Ingredient"
    ).length;

    const enablerCount = companies.filter(
      (c) => c.ingredient_or_enabler === "Enabler"
    ).length;

    const uniqueCountries = new Set(
      companies.map((c) => c.country).filter(Boolean)
    );
    const countryCount = uniqueCountries.size;

    const fundedCompanies = companies.filter((c) => c.funding_num > 0);
    const fundedCompanyCount = fundedCompanies.length;
    const disclosedFundingTotal = fundedCompanies.reduce(
      (sum, c) => sum + c.funding_num,
      0
    );

    const latestScanDate = companies.reduce((latest, c) => {
      if (!c.date_added) return latest;
      return c.date_added > latest ? c.date_added : latest;
    }, "");

    const stats: Stats = {
      totalCompanies,
      ingredientCount,
      enablerCount,
      countryCount,
      disclosedFundingTotal,
      fundedCompanyCount,
      latestScanDate,
    };

    return NextResponse.json(stats, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    console.error("GET /api/stats error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
