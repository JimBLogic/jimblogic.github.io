import type { Metadata } from "next";
import LabPage from "../LabPage";

export const metadata: Metadata = {
  title: "Austrian Business Cycle Monitor Historical Archive",
  description:
    "Explore the read-only historical archive of the Austrian Business Cycle Monitor from the JimBLogic portfolio.",
  openGraph: { title: "Austrian Business Cycle Monitor Historical Archive", url: "https://jimblogic.github.io/labs/austrian-monitor/", type: "website" },
  alternates: { canonical: "/labs/austrian-monitor/" },
};

export default function AustrianMonitorLab() {
  return <LabPage lab="austrian-monitor" />;
}
