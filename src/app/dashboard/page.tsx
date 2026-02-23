import type { Metadata } from "next";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Interactive dashboard tracking early-stage European B2B food tech startups with charts, filters, and market intelligence.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
