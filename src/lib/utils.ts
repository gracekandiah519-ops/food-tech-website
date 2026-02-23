export function countBy<T>(arr: T[], key: keyof T): { name: string; value: number }[] {
  const m: Record<string, number> = {};
  arr.forEach((c) => {
    const k = String(c[key]);
    m[k] = (m[k] || 0) + 1;
  });
  return Object.entries(m)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));
}

export function uniqueCount<T>(arr: T[], key: keyof T): number {
  return new Set(arr.map((c) => c[key])).size;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[€$£]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function stageBadgeClass(stage: string): string {
  switch (stage) {
    case "Seed": return "bg-blue-100 text-blue-800";
    case "Pre-Seed": return "bg-amber-100 text-amber-800";
    case "Post-Seed": return "bg-indigo-100 text-indigo-800";
    default: return "bg-gray-100 text-gray-700";
  }
}
