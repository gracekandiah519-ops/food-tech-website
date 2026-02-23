import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "European B2B Food Tech Startup Tracker",
    template: "%s | FoodTech Tracker",
  },
  description:
    "Track early-stage European B2B food tech startups across ingredients, supply chain, and enabling technologies. Updated daily with market intelligence.",
  openGraph: {
    title: "European B2B Food Tech Startup Tracker",
    description:
      "Track early-stage European B2B food tech startups. Updated daily.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-700 antialiased">
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
