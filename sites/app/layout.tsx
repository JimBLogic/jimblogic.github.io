import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/portfolio-origin";
import "./globals.css";
import { contentSecurityPolicy } from "@/lib/security";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "JimBLogic Portfolio",
  title: {
    default: "JimBLogic | Cybersecurity, Ethical Hacking & AWS Cloud Portfolio",
    template: "%s | JimBLogic",
  },
  description:
    "Cybersecurity, ethical hacking and AWS cloud portfolio by Jaime Ramsden de Frutos. Seeking junior SOC / Blue Team, threat intelligence and cloud-security roles; verified UpgradeHub training and practical labs.",
  keywords: [
    "SOC Analyst",
    "Ethical Hacking",
    "Blue Team",
    "Security Operations",
    "Cybersecurity",
    "Threat Intelligence",
    "Incident Response",
    "Linux",
    "AWS",
    "Cloud Security",
    "Security Automation",
    "Menorca",
  ],
  authors: [{ name: "Jaime Ramsden de Frutos" }],
  creator: "Jaime Ramsden de Frutos",
  publisher: "Jaime Ramsden de Frutos",
  category: "technology",
  classification: "Cybersecurity portfolio",
  referrer: "no-referrer",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: `${siteUrl}/`,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "JimBLogic | Cybersecurity, Ethical Hacking & AWS Cloud",
    description:
      "UpgradeHub cybersecurity and ethical hacking training, AWS cloud foundations, WSL2 lab evidence and CyberDailyLog threat intelligence.",
    type: "website",
    url: siteUrl,
    siteName: "JimBLogic Portfolio",
    locale: "en_GB",
    alternateLocale: ["es_ES", "ca_ES"],
    images: [
      {
        url: "/images/generic-sbc-homelab.webp",
        width: 1200,
        height: 800,
        alt: "Generic single-board computer used for a defensive cybersecurity homelab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JimBLogic | Cybersecurity, Ethical Hacking & AWS Cloud Portfolio",
    description:
      "Cybersecurity practice centred on SOC / Blue Team, threat intelligence and AWS cloud foundations.",
    images: ["/images/generic-sbc-homelab.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.svg",
    apple: { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#181a1b",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Jaime Ramsden de Frutos",
      alternateName: "JimBLogic",
      url: siteUrl,
      email: "mailto:jrf91@pm.me",
      description: "Junior cybersecurity candidate focused on SOC / Blue Team, threat intelligence and AWS cloud security. UpgradeHub Cybersecurity, Ethical Hacking and Cloud bootcamp graduate (350 hours), with practical labs and CTI automation.",
      knowsLanguage: ["English", "Spanish", "Catalan"],
      homeLocation: {
        "@type": "Place",
        name: "Menorca, Balearic Islands, Spain",
      },
      sameAs: [
        "https://github.com/JimBLogic",
        "https://www.linkedin.com/in/jimblogic/",
        "https://tryhackme.com/p/JimBLogic",
      ],
      knowsAbout: [
        "Ethical hacking foundations",
        "Blue Team operations",
        "Threat intelligence",
        "Linux",
        "Docker",
        "Network monitoring",
        "Digital forensics foundations",
        "Incident response foundations",
        "AWS cloud foundations",
        "Security automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "JimBLogic Portfolio",
      description:
        "Auditable cybersecurity proof of work by junior SOC / Blue Team candidate Jaime Ramsden de Frutos.",
      inLanguage: ["en", "es", "ca"],
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      dateModified: "2026-12-30",
      "@id": `${siteUrl}/#profile-page`,
      url: siteUrl,
      name: "JimBLogic — Cybersecurity & Ethical Hacking Portfolio",
      description:
        "Recruiter-first portfolio with auditable cybersecurity projects, operational experience and verifiable learning evidence.",
      inLanguage: ["en", "es", "ca"],
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/jaime-ramsden.webp`,
        width: 480,
        height: 480,
      },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/CyberDailyLog#software",
      name: "CyberDailyLog",
      description:
        "Original CTI automation project using CISA KEV, NVD and FIRST EPSS, stateful CVE tracking, source health and publication SLO evidence.",
      codeRepository: "https://github.com/JimBLogic/CyberDailyLog",
      programmingLanguage: ["Python", "TypeScript"],
      url: "https://cyberdailylog.jimblogic.chatgpt.site/",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/defensive-homelab-blue-team#software",
      name: "Defensive Homelab",
      description:
        "WSL2 / Docker Desktop LITE pilot observed on 4–5 November 2026: four services running and two Prometheus targets UP; operational validation in progress with filesystem and manual-review gaps. Raspberry Pi NOT TESTED.",
      codeRepository:
        "https://github.com/JimBLogic/defensive-homelab-blue-team",
      programmingLanguage: ["Shell", "Dockerfile"],
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/firmware-integrity-baseline#software",
      name: "Firmware Integrity Baseline",
      description: "Offline Python demo comparing two fictional firmware records. Synthetic data only; no device data is collected. Native checks on Windows, Debian and Raspberry Pi are pending.",
      codeRepository: "https://github.com/JimBLogic/firmware-integrity-baseline",
      programmingLanguage: "Python",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "CreativeWork",
      "@id": "https://brangecycle.jimblogic.chatgpt.site/#project",
      name: "BrangeCycle",
      description: "Public beta for educational macro-data analysis, with source provenance, freshness and model limitations. Successor to the read-only historical ABCM archive; not investment advice.",
      url: "https://brangecycle.jimblogic.chatgpt.site/",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/AustrianBusinessCycleMonitor#software",
      name: "Austrian Business Cycle Monitor",
      description: "Read-only historical archive of educational macro-data analysis with source provenance and explicit freshness and failure states; predecessor to BrangeCycle, not investment advice.",
      url: "https://austrian-business-cycle-monitor.jimblogic.chatgpt.site/",
      codeRepository: "https://github.com/JimBLogic/AustrianBusinessCycleMonitor",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/jimblogic.github.io#software",
      name: "JimBLogic Portfolio",
      description: "Original multilingual portfolio with shared professional content across GitHub Pages and Sites, privacy controls and local artifact checks.",
      codeRepository: "https://github.com/JimBLogic/jimblogic.github.io",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/JimBLogic/SatsIsfactory#software",
      name: "SatsIsfactory",
      description: "Early-stage research laboratory for Bitcoin-native peer-to-peer commerce and dispute resolution using local Regtest and synthetic fixtures. No real funds, product deployment, independent human arbitration or economic viability demonstrated.",
      codeRepository: "https://github.com/JimBLogic/SatsIsfactory",
      programmingLanguage: ["Rust", "Python"],
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>{process.env.NODE_ENV === "production" ? <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} /> : null}</head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
