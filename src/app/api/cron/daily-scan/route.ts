import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // Verify cron secret
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Get existing seen startups for dedup
    const { data: seenStartups } = await supabase
      .from("seen_startups")
      .select("name");
    const seenNames = new Set(
      (seenStartups || []).map((s: { name: string }) => s.name.toLowerCase())
    );

    // Fetch RSS feeds from food tech publications
    const RSS_FEEDS = [
      "https://vegconomist.com/feed/",
      "https://agfundernews.com/feed",
    ];

    const newArticles: Array<{
      title: string;
      slug: string;
      date: string;
      summary: string;
      tags: string[];
      source: string;
      source_url: string;
    }> = [];

    for (const feedUrl of RSS_FEEDS) {
      try {
        const res = await fetch(feedUrl, {
          signal: AbortSignal.timeout(10000),
        });
        if (!res.ok) continue;
        const xml = await res.text();

        // Simple XML parsing for RSS items
        const items = xml.match(/<item>([\s\S]*?)<\/item>/g) || [];
        for (const item of items.slice(0, 5)) {
          const title =
            item.match(/<title><!\[CDATA\[(.*?)\]\]>/)?.[1] ||
            item.match(/<title>(.*?)<\/title>/)?.[1] ||
            "";
          const link =
            item.match(/<link>(.*?)<\/link>/)?.[1] ||
            "";
          const pubDate =
            item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] ||
            "";
          const description =
            item
              .match(/<description><!\[CDATA\[(.*?)\]\]>/)?.[1]
              ?.replace(/<[^>]*>/g, "")
              .slice(0, 300) ||
            item
              .match(/<description>(.*?)<\/description>/)?.[1]
              ?.replace(/<[^>]*>/g, "")
              .slice(0, 300) ||
            "";

          if (!title || !link) continue;

          // Check if already exists
          const slug = title
            .toLowerCase()
            .replace(/[€$£]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "")
            .slice(0, 80);

          // Determine tags based on keywords
          const lowerTitle = title.toLowerCase();
          const lowerDesc = description.toLowerCase();
          const text = lowerTitle + " " + lowerDesc;
          const tags: string[] = [];
          if (text.includes("fund") || text.includes("rais") || text.includes("invest"))
            tags.push("funding");
          if (text.includes("ferment")) tags.push("fermentation");
          if (text.includes("protein") || text.includes("alt")) tags.push("altprotein");
          if (text.includes("glp") || text.includes("weight")) tags.push("glp1");
          if (text.includes("regulat") || text.includes("fda") || text.includes("eu "))
            tags.push("regulation");
          if (text.includes("ai") || text.includes("artificial") || text.includes("machine"))
            tags.push("ai");
          if (text.includes("sustain") || text.includes("waste")) tags.push("sustainability");
          if (tags.length === 0) tags.push("market");

          const source = feedUrl.includes("vegconomist")
            ? "Vegconomist"
            : "AgFunderNews";

          newArticles.push({
            title,
            slug,
            date: pubDate ? new Date(pubDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
            summary: description,
            tags,
            source,
            source_url: link,
          });
        }
      } catch {
        // Skip failed feeds
      }
    }

    // Insert new articles (upsert by slug)
    let newArticlesInserted = 0;
    if (newArticles.length > 0) {
      const { data } = await supabase
        .from("news_articles")
        .upsert(newArticles, { onConflict: "slug", ignoreDuplicates: true })
        .select();
      newArticlesInserted = data?.length || 0;
    }

    // Log the scan
    const { data: totalCompanies } = await supabase
      .from("companies")
      .select("id", { count: "exact", head: true });

    await supabase.from("scan_log").insert({
      scan_date: new Date().toISOString().split("T")[0],
      new_companies_found: 0,
      total_companies_after: totalCompanies?.length || 0,
      new_articles_found: newArticlesInserted,
      status: "success",
    });

    return NextResponse.json({
      success: true,
      newArticles: newArticlesInserted,
      totalFeedsChecked: RSS_FEEDS.length,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    // Try to log the error
    try {
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );
      await supabase.from("scan_log").insert({
        scan_date: new Date().toISOString().split("T")[0],
        new_companies_found: 0,
        total_companies_after: 0,
        status: "error",
        error_message: message,
      });
    } catch {
      // Ignore logging errors
    }

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
