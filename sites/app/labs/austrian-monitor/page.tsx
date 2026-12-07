import type { Metadata } from "next";
import { siteUrl } from "@/lib/portfolio-origin";
import LabPage from "../LabPage";

export const metadata: Metadata = {
  title: "Austrian Business Cycle Monitor | Historical Archive",
  description:
    "Explore the original GitHub Actions macro project, now a read-only historical archive on ChatGPT Sites.",
  openGraph: { title: "Austrian Business Cycle Monitor | Historical Archive", url: `${siteUrl}/labs/austrian-monitor/`, type: "website" },
  alternates: { canonical: "/labs/austrian-monitor/" },
};

export default function AustrianMonitorLab() {
  return <LabPage lab="austrian-monitor" />;
}
