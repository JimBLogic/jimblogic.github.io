import type { Metadata } from "next";
import { siteUrl } from "@/lib/portfolio-origin";
import LabPage from "../LabPage";

export const metadata: Metadata = {
  title: "CyberDailyLog Defensive Triage Case Study",
  description:
    "A defensive vulnerability triage case study: source freshness, verified release evidence and limits, with a link to the live CyberDailyLog dashboard.",
  openGraph: { title: "CyberDailyLog Defensive Triage Case Study", url: `${siteUrl}/labs/cyberdailylog/`, type: "website" },
  alternates: { canonical: "/labs/cyberdailylog/" },
};

export default function CyberDailyLogLab() {
  return <LabPage lab="cyberdailylog" />;
}
