import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const search = searchParams.get("search") || "";
    const ingredientOrEnabler = searchParams.get("ingredientOrEnabler") || "All";
    const category = searchParams.get("category") || "All";
    const technology = searchParams.get("technology") || "All";
    const segment = searchParams.get("segment") || "All";
    const stage = searchParams.get("stage") || "All";
    const sortBy = searchParams.get("sortBy") || "name";
    const sortDir = searchParams.get("sortDir") || "asc";
    const limit = parseInt(searchParams.get("limit") || "200", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);

    const supabase = createServiceClient();
    let query = supabase
      .from("companies")
      .select("*", { count: "exact" });

    if (search) {
      const pattern = `%${search}%`;
      query = query.or(
        `name.ilike.${pattern},description.ilike.${pattern},country.ilike.${pattern}`
      );
    }

    if (ingredientOrEnabler !== "All") {
      query = query.eq("ingredient_or_enabler", ingredientOrEnabler);
    }

    if (category !== "All") {
      query = query.eq("category", category);
    }

    if (technology !== "All") {
      query = query.eq("technology", technology);
    }

    if (segment !== "All") {
      query = query.eq("segment", segment);
    }

    if (stage !== "All") {
      query = query.eq("stage", stage);
    }

    query = query.order(sortBy, { ascending: sortDir === "asc" });
    query = query.range(offset, offset + limit - 1);

    const { data, count, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { data: data ?? [], count: count ?? 0 },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    console.error("GET /api/companies error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
