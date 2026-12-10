import type { Metadata } from "next";
import { siteUrl } from "@/lib/portfolio-origin";

export const metadata: Metadata = {
  title: "Privacy & Local Storage",
  description: "JimBLogic portfolio privacy: visitor-selected language, deletion controls, same-domain resources and hosting-provider information.",
  alternates: { canonical: `${siteUrl}/privacy/` },
  openGraph: { title: "Privacy & local storage | JimBLogic", url: `${siteUrl}/privacy/`, type: "website" },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) { return children; }
