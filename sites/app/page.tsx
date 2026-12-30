"use client";

import { useEffect, useState } from "react";

import { ProfessionalEvidence } from "@/app/ProfessionalEvidence";
import { CyberDailyLogCase, cyberDailyRelease } from "@/app/CyberDailyLogCase";
import { careerStatus } from "@/lib/career-status";
import { backupUrl, siteUrl } from "@/lib/portfolio-origin";
import { useLanguage } from "@/lib/use-language";
import type { Language } from "@/lib/local-preferences";

import { isCyberDailySnapshot, type CyberDailySnapshot } from "@/lib/feed";

const pageTitles: Record<Language, string> = {
  en: "JimBLogic | Cybersecurity, Ethical Hacking & AWS Cloud Portfolio",
  es: "JimBLogic | Portfolio de Ciberseguridad, Hacking Ético y AWS Cloud",
  ca: "JimBLogic | Portafolis de Ciberseguretat, Hacking Ètic i AWS Cloud",
};

const links = {
  github: "https://github.com/JimBLogic",
  linkedin: "https://www.linkedin.com/in/jimblogic/",
  tryHackMe: "https://tryhackme.com/p/JimBLogic",
  cv: "/documents/Jaime-Ramsden-de-Frutos-CV.pdf",
  coverLetter: "/documents/Jaime-Ramsden-de-Frutos-Cover-Letter.pdf",
  email: "mailto:jrf91@pm.me",
  cyberDailyLog: "https://github.com/JimBLogic/CyberDailyLog",
  cyberDailyLab: "/labs/cyberdailylog",
  cyberDailyLive:
    "https://cyberdailylog.jimblogic.chatgpt.site",
  cyberDailyReport:
    "https://github.com/JimBLogic/CyberDailyLog/blob/main/reports/latest.md",
  brange: "https://brangecycle.jimblogic.chatgpt.site/",
  fib: "https://github.com/JimBLogic/firmware-integrity-baseline",
  fibEs: "https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/README.es.md",
  fibDemo: "https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/experiments/synthetic-comparison/README.md",
  fibDemoEs: "https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/experiments/synthetic-comparison/README.es.md",
  sats: "https://github.com/JimBLogic/SatsIsfactory",
  satsEvidence: "https://github.com/JimBLogic/SatsIsfactory/blob/main/docs/evidence-map.md",
  austrianMonitorLab: "/labs/austrian-monitor",
  austrianMonitorLive:
    "https://austrian-business-cycle-monitor.jimblogic.chatgpt.site",
  austrianMonitorRepo:
    "https://github.com/JimBLogic/AustrianBusinessCycleMonitor",
  homelab: "https://github.com/JimBLogic/defensive-homelab-blue-team",
  homelabEvidence: "https://github.com/JimBLogic/defensive-homelab-blue-team/pull/18",
  interactiveLab: "https://lab.jimblogic.chatgpt.site/",
  portfolio: "https://github.com/JimBLogic/jimblogic.github.io",
  blueTeam:
    "https://github.com/JimBLogic/Security-Blue-Team-Learning-Journey-Certificates",
  cybrary:
    "https://github.com/JimBLogic/Cybrary-IT-Cybersecurity-Certificates-and-Labs",
  awsEvidence:
    "https://github.com/JimBLogic/AWS-IBM-Skills-Build-KCCS-Moss-Cibersecurity-Institute",
  ciscoBadge: "https://www.credly.com/badges/5e2eb763-9d96-4f29-8018-99a71b82c352",
  kccs: "https://students.mosse-institute.com/knowledge-test/CwLmPjf2GImtJzeszhxJ",
  upgradeHubCertificate:
    "/documents/UpgradeHub-Cert.pdf",
  blueTeamPathway:
    "https://github.com/JimBLogic/Security-Blue-Team-Learning-Journey-Certificates/blob/main/certs/Blue%20Team%20Junior%20Analyst%20Pathway%20Bundle-btja.pdf",
  cyberDailyFeed:
    "/data/cyberdailylog.json",
};

const credentialMarks: Record<string, string> = {
  "Security Blue Team": "SBT",
  UpgradeHub: "UH",
  arcX: "aX",
  "Cisco Networking Academy": "CISCO",
  "AWS Skill Builder": "AWS",
  TryHackMe: "THM",
};

const content = {
  en: {
    meta: {
      menu: "Open menu",
      close: "Close menu",
      skip: "Skip to content",
      external: "opens in a new tab",
      top: "Back to top",
      primaryNav: "Primary navigation",
      language: "Language",
    },
    nav: {
      work: "Work",
      capabilities: "Capabilities",
      evidence: "Evidence",
      background: "Experience",
      about: "About",
      contact: "Contact",
      live: "Open to work",
    },
    hero: {
      name: "Jaime Ramsden de Frutos",
      role: "Cybersecurity · Ethical Hacking · AWS Cloud",
      statementStart: "I turn operational pressure into",
      statementAccent: "documented security practice.",
      intro:
        "UpgradeHub graduate in Cybersecurity, Ethical Hacking & Cloud (350 hours). Seeking junior SOC / Blue Team and threat intelligence roles, with cloud-security and authorised ethical-hacking foundations. I combine authorised lab practice, Linux, Docker and documented technical work with operational experience.",
      explore: "See verified case · v72",
      cv: "Open CV",
      location: "Menorca · Remote across Spain / EU · UK eligible",
      availability:
        "Native English + Spanish · Professional Catalan · Open to remote / hybrid roles",
      railLabel: "Evidence index",
      signals: [
        {
          name: "CyberDailyLog",
          status: "Daily intelligence project",
          detail: "Source-backed 24-hour pipeline",
          stamp: "PROJECT",
          href: links.cyberDailyLab,
        },
        {
          name: "Defensive Homelab",
          status: "Validation in progress",
          detail: "WSL2 pilot · 4 services running",
          stamp: "PUBLIC REPO",
          href: links.homelab,
        },
        {
          name: "TryHackMe",
          status: "Lab practice",
          detail: "Hands-on learning evidence",
          stamp: "PROFILE",
          href: links.tryHackMe,
        },
      ],
    },
    liveFeed: {
      snapshot: "Dated report snapshot",
      historicalSnapshot: "Archived report snapshot",
      current: "See current status in CyberDailyLog",
      assessed: "developments assessed",
      threshold: "above threshold",
      snapshotTag: "SNAPSHOT",
    },
    scan: {
      eyebrow: "Recruiter route",
      title: "A 60-second proof path.",
      intro:
        "Start with what I built, inspect how I explain decisions, then verify the training behind it.",
      steps: [
        ["01", "Read the defensive case", "See the problem, decision and dated result.", "#flagship-case"],
        ["02", "Verify the release", "Inspect the v72 evidence and test scope.", cyberDailyRelease.en],
        ["03", "Open my CV", "See my experience, skills and training.", links.cv],
        ["04", "Explore the homelab", "Optional: see monitoring and triage practice.", links.homelab]
      ],
    },
    work: {
      eyebrow: "Selected proof of work",
      title: "Projects designed to survive questions.",
      intro:
        "Each project states its purpose, current status and limits. Original project work is separated from training and upstream experiments.",
      open: "Open project",
      brief: "View project brief",
      report: "Read today’s brief",
      cards: [
        {
          index: "01",
          kicker: "Flagship · Automation + threat intelligence",
          title: "CyberDailyLog",
          summary:
            "An automated, source-backed daily threat-intelligence brief that collects public advisories, scores and curates defensive signals, validates its own outputs and publishes an auditable report.",
          metrics: [
            ["48 h", "NVD publication window"],
            ["CVE", "KEV + EPSS context"],
            ["2", "core sources for closure"],
          ],
          notes: [
            "ChatGPT Sites collection with verified daily closures",
            "CISA KEV · NVD · FIRST EPSS · stateful CVE tracking",
            "State transitions, correlation and prioritisation",
            "Source health, explicit degradation and durable closure evidence",
          ],
          pipeline: {
            label: "Auditable daily pipeline",
            stages: [
              ["01", "Collect", "Official advisories + defensive sources"],
              ["02", "Validate", "Schema, freshness and source quorum"],
              ["03", "Prioritise", "CVE · KEV · EPSS · analyst context"],
              ["04", "Publish", "Persisted report + closure evidence"],
            ],
          },
          href: links.cyberDailyLab,
          secondaryHref: links.cyberDailyLog,
          secondaryLabel: "Inspect repository",
          featured: true,
        },
        {
          index: "02",
          kicker: "Linux + containers + monitoring",
          title: "Defensive Homelab",
          summary:
            "Reproducible security lab with a real WSL2 / Docker Desktop LITE pilot: four running services, Prometheus targets and Grafana checks. FS-001 filesystem telemetry recovered and was verified in WSL2; Raspberry Pi has not been tested.",
          metrics: [
            ["4/4", "services running"],
            ["2/2", "Prometheus UP"],
            ["WSL2", "LITE · 04–05 Nov 2026"],
          ],
          notes: [
            "Configuration for Prometheus, Grafana, Node Exporter and Uptime Kuma",
            "Local-first exposure and least-privilege decisions",
            "Sanitized documentation and trust boundaries",
            "FS-001 spot check: 9 size and 9 available filesystem series recovered; no claim of sustained reliability",
          ],
          href: links.homelab,
          secondaryHref: links.homelabEvidence,
          secondaryLabel: "View FS-001 evidence",
          featured: false,
        },
        {
          index: "03",
          kicker: "Experimental research · Firmware",
          title: "Firmware Integrity Baseline",
          summary: "An offline Python demo compares two fictional firmware records and shows when a change can be established.",
          metrics: [["DEMO", "synthetic data"]],
          notes: ["No device data is collected. Native checks on Windows, Debian and Raspberry Pi are pending."],
          href: links.fib,
          primaryLabel: "Read the documentation",
          secondaryHref: links.fibDemo,
          secondaryLabel: "Try the offline demo",
          featured: false,
        },
        {
          index: "04",
          kicker: "Economics + data provenance + product thinking",
          title: "BrangeCycle",
          summary: "A public beta for educational macro-data analysis, combining source provenance, freshness and model limitations. BrangeCycle succeeds Austrian Business Cycle Monitor (ABCM), which remains a read-only historical archive.",
          metrics: [
            ["BETA", "public dashboard"],
            ["MACRO", "economic indicators"],
            ["ABCM", "historical predecessor"],
          ],
          notes: [
            "Liquidity, credit and market-structure signals",
            "Source provenance, visible data freshness and degradation",
            "Transparent model and educational interpretation",
            "Not financial advice; historical ABCM remains inspectable",
          ],
          href: links.brange,
          secondaryHref: links.austrianMonitorLab,
          secondaryLabel: "Historical ABCM brief",
          featured: false,
        },
        {
          index: "05",
          kicker: "Product + QA + secure delivery",
          title: "This portfolio",
          summary:
            "A multilingual portfolio treated as a small production system: recruiter-first content, accessible controls, content security policy, responsive QA and exact-artifact deployment.",
          metrics: [
            ["3", "languages"],
            ["QA", "build + route checks"],
            ["A11y", "keyboard + motion"],
          ],
          notes: [
            "EN / ES / CA with safe content fallbacks",
            "Accessible mobile navigation and strict-storage resilience",
            "Sites preview tested before GitHub Pages promotion",
            "Local production checks and container-ready self-hosting",
          ],
          delivery: {
            label: "One reviewed source, three delivery environments",
            source: "GitHub main mirror",
            checks: "Lint · production build · route checks",
            artifact: "Verified deployable artifact",
            targets: ["GitHub Pages", "Sites preview", "Local / Docker"],
          },
          href: links.portfolio,
          secondaryHref: links.interactiveLab,
          secondaryLabel: "Explore the 3D Lab",
          featured: false,
        },
        {
          index: "06",
          kicker: "Early-stage research · Rust + Bitcoin + Lightning",
          title: "SatsIsfactory",
          summary: "An open-source research laboratory for Bitcoin-native peer-to-peer commerce and dispute resolution. Local Regtest and synthetic fixtures examine signatures, spending conditions, private evidence and reviewer rewards.",
          metrics: [
            ["REGTEST", "isolated test chains"],
            ["RUST", "policy and verification"],
            ["EARLY", "experimental research"],
          ],
          notes: [
            "Documented local Core/LND experiments and reproducible Windows/Linux checks",
            "Signed synthetic Nostr evidence; no public relay or human-arbitration proof",
            "No real funds, product deployment, or claim of economic viability",
          ],
          href: links.sats,
          secondaryHref: links.satsEvidence,
          secondaryLabel: "Inspect evidence and limits",
          featured: false,
        },
      ],
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "Useful junior skills, stated at the right altitude.",
      intro:
        "My value is not pretending to know everything. It is combining operational discipline, technical foundations and clear communication so senior people can trust what I hand over.",
      items: [
        {
          code: "PENTEST",
          title: "Pentesting & Red Team",
          text: "Authorised lab reconnaissance, HTTP request inspection and vulnerability documentation; practical ethical hacking training through UpgradeHub and guided labs.",
          tools: "Burp Suite · Nmap · Linux · TryHackMe",
        },
        {
          code: "TRIAGE",
          title: "Defensive monitoring",
          text: "Alert prioritisation, source validation, concise reporting, escalation thinking and documented next actions.",
          tools: "CVE · KEV · EPSS · Splunk/SPL foundations",
        },
        {
          code: "SYSTEMS",
          title: "Linux & container operations",
          text: "Service baselines, Docker deployments, health checks, logs, updates, backup procedures and least privilege.",
          tools: "Linux · Bash · Docker · Prometheus · Grafana",
        },
        {
          code: "NETWORK",
          title: "Network visibility",
          text: "TCP/IP foundations, packet analysis, DNS security awareness, exposure review and defensible diagrams.",
          tools: "Wireshark · tcpdump · AdGuard Home",
        },
        {
          code: "IR / DFIR",
          title: "Incident foundations",
          text: "Evidence-handling basics, timeline thinking, incident notes, OSINT and repeatable investigative workflows.",
          tools: "Security Blue Team · TryHackMe · OSINT",
        },
        {
          code: "CLOUD",
          title: "AWS foundations",
          text: "Developing AWS Cloud Practitioner knowledge and cloud-security foundations in IAM, logging, shared responsibility and safe automation. Certification exams remain in preparation.",
          tools: "IAM · CloudTrail concepts · AWS AI · shared responsibility",
        },
        {
          code: "OPS",
          title: "Operational communication",
          text: "Customer-facing administration, IT support, documentation, sensitive-data handling, ownership and escalation.",
          tools: "Native English + Spanish · professional Catalan",
        },
      ],
    },
    evidence: {
      eyebrow: "Selected evidence",
      title: "Depth without the certificate wall.",
      intro:
        "The current portfolio contains 37 verifiable learning records. These six are the quickest way to understand my cybersecurity training; the full repositories remain available for deeper review.",
      selected: "6 selected",
      total: "37 total records",
      verify: "Verify evidence",
      full: "View full learning evidence",
      items: [
        {
          issuer: "UpgradeHub",
          title: "Cybersecurity, Ethical Hacking & Cloud",
          focus: "350-hour intensive bootcamp",
          year: "2024",
          href: links.upgradeHubCertificate,
        },
        {
          issuer: "AWS Skill Builder",
          title: "AWS exam preparation · not certified",
          focus: "Training badges; exam preparation is not AWS certification",
          year: "Active 2026",
          href: links.awsEvidence,
        },
        {
          issuer: "Mossé Cyber Security Institute",
          title: "KCCS — Knowledge of Cybersecurity Skills",
          focus: "Cybersecurity knowledge assessment",
          year: "2024",
          href: links.kccs,
        },
        {
          issuer: "Cisco Networking Academy",
          title: "Cyber Threat Management",
          focus: "Threats, controls and defensive management",
          year: "2024",
          href: links.ciscoBadge,
        },
        {
          issuer: "Security Blue Team",
          title: "Blue Team Junior Analyst Pathway",
          focus: "VMs · networks · forensics · OSINT · hunting · Bash · Python",
          year: "2024–25",
          href: links.blueTeamPathway,
        },
        {
          issuer: "TryHackMe",
          title: "Hands-on cyber learning",
          focus: "Public profile and training labs",
          year: "Active",
          href: links.tryHackMe,
        },
      ],
    },
    background: {
      eyebrow: "Operational background",
      title: "Experience that transfers into security work.",
      intro:
        "My cybersecurity career is new; disciplined operations are not. These roles built the habits behind reliable triage, careful handovers and calm communication.",
      workLabel: "Relevant experience",
      educationLabel: "Education & development",
      roles: [
        {
          period: "2026",
          role: "Administration with practical IT responsibility",
          organisation: "Property operations · Menorca",
          text:
            "Coordinate incidents, suppliers and stakeholders; handle sensitive records; troubleshoot everyday systems; and keep a written trail when several issues compete for attention.",
          signal: "Triage · ownership · documentation · escalation",
        },
        {
          period: "2023 — 2025",
          role: "Airport customer operations",
          organisation: "Jet2.com · Menorca Airport",
          text:
            "Worked in a time-sensitive, multilingual environment where accurate information, calm decisions and clean escalation mattered to real passengers.",
          signal: "Live operations · customer impact · bilingual communication",
        },
        {
          period: "2016 — 2022",
          role: "Senior support work",
          organisation: "Residential services · United Kingdom",
          text:
            "Managed safeguarding, confidential information, shift handovers and incidents in a role where trust and precise records were non-negotiable.",
          signal: "Sensitive data · handovers · incident records",
        },
      ],
      education: [
        {
          period: "2024",
          title: "Cybersecurity, Ethical Hacking & Cloud",
          organisation: "UpgradeHub · 350-hour full-time bootcamp",
          text:
            "Hands-on foundations in ethical hacking, vulnerability analysis, digital forensics, incident response and cloud security.",
        },
        {
          period: "ONGOING",
          title: "Ethical hacking, cloud and security development",
          organisation: "Security Blue Team · TryHackMe · AWS Skill Builder",
          text:
            careerStatus.en.aws,
        },
        {
          period: "BACKGROUND",
          title: "Sports Science",
          organisation: "Formal education",
          text:
            "Kept as academic background—not presented as a cybersecurity credential.",
        },
      ],
      facts: [
        "Native English + Spanish",
        "Professional Catalan",
        "EU + UK work rights",
        "Remote / hybrid across Spain and the EU",
      ],
    },
    about: {
      eyebrow: "About",
      title: "A career transition built on operational habits.",
      lead:
        "I am moving into cybersecurity from customer-facing operations, administration and practical IT support. That background is not a detour: it taught me to document, prioritise, protect sensitive information and communicate when the situation is messy.",
      body:
        "Outside work I build public security projects, validate a local WSL2 homelab and study ethical hacking, incident response, threat intelligence and AWS with a longer-term focus on cloud security automation. I also bring years of live-community experience as a Twitch Partner—useful training in calm communication, troubleshooting and reading a room.",
      principles: [
        ["Evidence over claims", "If I say I built it, there should be a repository, report or lab note."],
        ["Useful over flashy", "The next operational control matters more than another decorative badge."],
        ["Open, but careful", "I value open source, privacy and reproducibility without publishing sensitive lab data."],
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about useful junior security work.",
      text:
        "I am seeking junior SOC / Blue Team and threat intelligence roles, with cloud-security and ethical-hacking foundations. I bring verified training, repeatable lab practice and clear technical documentation.",
      email: "Email Jaime",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Open CV",
      availability: "Based in Menorca · Remote / hybrid across Spain and the EU · UK eligible",
    },
    footer: {
      note: "Built as auditable proof of work.",
      privacy: "Privacy & local storage",
      production: "Official portfolio (GitHub Pages)",
      backup: "Backup / preview (Sites)",
      legal: "© 2026 Jaime Ramsden de Frutos",
    },
  },
  es: {
    meta: {
      menu: "Abrir menú",
      close: "Cerrar menú",
      skip: "Saltar al contenido",
      external: "se abre en una pestaña nueva",
      top: "Volver arriba",
      primaryNav: "Navegación principal",
      language: "Idioma",
    },
    nav: {
      work: "Proyectos",
      capabilities: "Capacidades",
      evidence: "Evidencia",
      background: "Experiencia",
      about: "Sobre mí",
      contact: "Contacto",
      live: "Disponible",
    },
    hero: {
      name: "Jaime Ramsden de Frutos",
      role: "Ciberseguridad · Hacking Ético · AWS Cloud",
      statementStart: "Convierto presión operativa en",
      statementAccent: "práctica de seguridad documentada.",
      intro:
        "Titulado en Ciberseguridad, Hacking Ético y Cloud por UpgradeHub (350 horas). Busco puestos junior de SOC / Blue Team e inteligencia de amenazas, con fundamentos de seguridad cloud y hacking ético autorizado. Combino laboratorios autorizados, Linux, Docker y documentación técnica rigurosa con experiencia operativa.",
      explore: "Ver caso verificado · v72",
      cv: "Abrir CV",
      location: "Menorca · Remoto en España / UE · habilitado para Reino Unido",
      availability:
        "Inglés + español nativos · Catalán profesional · disponible en remoto / híbrido",
      railLabel: "Índice de evidencias",
      signals: [
        {
          name: "CyberDailyLog",
          status: "Proyecto de inteligencia diaria",
          detail: "Pipeline de 24 horas basado en fuentes",
          stamp: "PROYECTO",
          href: links.cyberDailyLab,
        },
        {
          name: "Homelab defensivo",
          status: "Validación en curso",
          detail: "Piloto WSL2 · 4 servicios activos",
          stamp: "REPO PÚBLICA",
          href: links.homelab,
        },
        {
          name: "TryHackMe",
          status: "Práctica formativa",
          detail: "Evidencia de aprendizaje práctico",
          stamp: "PERFIL",
          href: links.tryHackMe,
        },
      ],
    },
    liveFeed: {
      snapshot: "Copia fechada del informe",
      historicalSnapshot: "Copia histórica del informe",
      current: "Ver el estado actual en CyberDailyLog",
      assessed: "novedades analizadas",
      threshold: "sobre el umbral",
      snapshotTag: "COPIA FECHADA",
    },
    scan: {
      eyebrow: "Ruta para recruiters",
      title: "Una ruta de evidencia de 60 segundos.",
      intro:
        "Empieza por lo que he construido, revisa cómo explico las decisiones y verifica después la formación que lo respalda.",
      steps: [
        ["01", "Leer el caso defensivo", "Consulta el problema, la decisión y el resultado fechado.", "#flagship-case"],
        ["02", "Verificar la publicación", "Revisa las evidencias v72 y el alcance de las pruebas.", cyberDailyRelease.es],
        ["03", "Abrir mi CV", "Consulta mi experiencia, competencias y formación.", links.cv],
        ["04", "Explorar el homelab", "Opcional: práctica de monitorización y triaje.", links.homelab]
      ],
    },
    work: {
      eyebrow: "Evidencia práctica destacada",
      title: "Proyectos preparados para responder preguntas.",
      intro:
        "Cada proyecto declara su propósito, estado actual y límites. El trabajo propio, la formación y los experimentos sobre código de terceros se identifican por separado.",
      open: "Abrir proyecto",
      brief: "Ver resumen del proyecto",
      report: "Leer el informe de hoy",
      cards: [
        {
          index: "01",
          kicker: "Proyecto principal · Automatización + inteligencia",
          title: "CyberDailyLog",
          summary:
            "Un informe diario de inteligencia de amenazas, automatizado y basado en fuentes, que recopila avisos públicos, puntúa y selecciona señales defensivas, valida sus salidas y publica un resultado auditable.",
          metrics: [
            ["48 h", "ventana de publicación NVD"],
            ["CVE", "contexto KEV + EPSS"],
            ["2", "fuentes núcleo del cierre"],
          ],
          notes: [
            "Recopilación en ChatGPT Sites con cierres diarios verificables",
            "CISA KEV · NVD · FIRST EPSS · seguimiento persistente de CVE",
            "Transiciones de estado, correlación y priorización",
            "Salud de fuentes, degradación explícita y evidencia del cierre guardado",
          ],
          pipeline: {
            label: "Pipeline diario auditable",
            stages: [
              ["01", "Recopilar", "Avisos oficiales + fuentes defensivas"],
              ["02", "Validar", "Esquema, actualidad y cuórum de fuentes"],
              ["03", "Priorizar", "CVE · KEV · EPSS · contexto analista"],
              ["04", "Publicar", "Informe guardado + evidencia del cierre"],
            ],
          },
          href: links.cyberDailyLab,
          secondaryHref: links.cyberDailyLog,
          secondaryLabel: "Revisar repositorio",
          featured: true,
        },
        {
          index: "02",
          kicker: "Linux + contenedores + monitorización",
          title: "Homelab defensivo",
          summary:
            "Laboratorio de seguridad reproducible con piloto LITE real en WSL2 / Docker Desktop: cuatro servicios activos, targets de Prometheus y comprobaciones de Grafana. La telemetría de almacenamiento FS-001 se recuperó y verificó en WSL2; Raspberry Pi sigue sin probar.",
          metrics: [
            ["4/4", "servicios activos"],
            ["2/2", "Prometheus UP"],
            ["WSL2", "LITE · 04–05 Nov 2026"],
          ],
          notes: [
            "Configuración de Prometheus, Grafana, Node Exporter y Uptime Kuma",
            "Exposición local y decisiones de mínimo privilegio",
            "Documentación saneada y límites de confianza",
            "Comprobación puntual FS-001: recuperadas 9 series de tamaño y 9 de espacio libre; no demuestra estabilidad sostenida",
          ],
          href: links.homelab,
          secondaryHref: links.homelabEvidence,
          secondaryLabel: "Ver evidencia FS-001",
          featured: false,
        },
        {
          index: "03",
          kicker: "Investigación experimental · Firmware",
          title: "Firmware Integrity Baseline",
          summary: "Una demo sin conexión en Python compara dos registros ficticios de firmware y muestra cuándo se puede confirmar un cambio.",
          metrics: [["DEMO", "datos sintéticos"]],
          notes: ["No recoge datos del dispositivo. Quedan pendientes las pruebas nativas en Windows, Debian y Raspberry Pi."],
          href: links.fibEs,
          primaryLabel: "Leer la documentación",
          secondaryHref: links.fibDemoEs,
          secondaryLabel: "Probar la demo sin conexión",
          featured: false,
        },
        {
          index: "04",
          kicker: "Economía + procedencia de datos + producto",
          title: "BrangeCycle",
          summary: "Beta pública de análisis macroeconómico educativo que muestra la procedencia y actualidad de los datos y los límites del modelo. BrangeCycle sucede a Austrian Business Cycle Monitor (ABCM), conservado como archivo histórico de solo lectura.",
          metrics: [
            ["BETA", "dashboard público"],
            ["MACRO", "indicadores económicos"],
            ["ABCM", "predecesor histórico"],
          ],
          notes: [
            "Señales de liquidez, crédito y estructura de mercado",
            "Procedencia, actualidad y degradación visible de los datos",
            "Modelo transparente e interpretación educativa",
            "No es asesoramiento financiero; ABCM sigue consultable",
          ],
          href: links.brange,
          secondaryHref: links.austrianMonitorLab,
          secondaryLabel: "Ver archivo ABCM",
          featured: false,
        },
        {
          index: "05",
          kicker: "Producto + QA + entrega segura",
          title: "Este portfolio",
          summary:
            "Un portfolio multilingüe tratado como un pequeño sistema de producción: contenido para recruiters, controles accesibles, CSP, QA responsive y despliegue del artefacto exacto probado.",
          metrics: [
            ["3", "idiomas"],
            ["QA", "build + validación de rutas"],
            ["A11y", "teclado + movimiento"],
          ],
          notes: [
            "EN / ES / CA con fallbacks de contenido seguros",
            "Navegación móvil accesible y resistente a almacenamiento estricto",
            "Pruebas en Sites antes de promover a GitHub Pages",
            "Comprobaciones locales y self-hosting preparado para contenedor",
          ],
          delivery: {
            label: "Una fuente revisada, tres entornos de entrega",
            source: "Espejo en GitHub main",
            checks: "Lint · build de producción · pruebas de rutas",
            artifact: "Artefacto desplegable verificado",
            targets: ["GitHub Pages", "Sites pruebas", "Local / Docker"],
          },
          href: links.portfolio,
          secondaryHref: links.interactiveLab,
          secondaryLabel: "Explorar el Lab 3D",
          featured: false,
        },
        {
          index: "06",
          kicker: "Investigación inicial · Rust + Bitcoin + Lightning",
          title: "SatsIsfactory",
          summary: "Laboratorio de investigación de código abierto para comercio entre pares y resolución de disputas con Bitcoin. Regtest local y casos sintéticos permiten estudiar firmas, condiciones de gasto, evidencia privada y recompensas a revisores.",
          metrics: [
            ["REGTEST", "cadenas de prueba aisladas"],
            ["RUST", "políticas y verificación"],
            ["INICIAL", "investigación experimental"],
          ],
          notes: [
            "Experimentos locales con Core/LND y comprobaciones reproducibles en Windows y Linux",
            "Evidencia sintética Nostr firmada; sin relays públicos ni arbitraje humano demostrado",
            "Sin fondos reales, producto desplegado ni viabilidad económica demostrada",
          ],
          href: links.sats,
          secondaryHref: links.satsEvidence,
          secondaryLabel: "Consultar evidencia y límites",
          featured: false,
        },
      ],
    },
    capabilities: {
      eyebrow: "Capacidades",
      title: "Competencias junior útiles, expresadas a la altura correcta.",
      intro:
        "Mi valor no está en fingir que lo sé todo. Está en combinar disciplina operativa, fundamentos técnicos y comunicación clara para que perfiles senior puedan confiar en lo que les entrego.",
      items: [
        {
          code: "PENTEST",
          title: "Pentesting y Red Team",
          text: "Reconocimiento en laboratorios autorizados, inspección de peticiones HTTP y documentación de vulnerabilidades; formación práctica en hacking ético con UpgradeHub y laboratorios guiados.",
          tools: "Burp Suite · Nmap · Linux · TryHackMe",
        },
        {
          code: "TRIAJE",
          title: "Monitorización defensiva",
          text: "Priorización de alertas, validación de fuentes, informes concisos, criterio de escalado y siguientes acciones documentadas.",
          tools: "CVE · KEV · EPSS · fundamentos Splunk/SPL",
        },
        {
          code: "SISTEMAS",
          title: "Linux y contenedores",
          text: "Líneas base de servicio, Docker, comprobaciones de salud, logs, actualizaciones, validación de backups y mínimo privilegio.",
          tools: "Linux · Bash · Docker · Prometheus · Grafana",
        },
        {
          code: "RED",
          title: "Visibilidad de red",
          text: "Fundamentos TCP/IP, análisis de paquetes, seguridad DNS, revisión de exposición y diagramas defendibles.",
          tools: "Wireshark · tcpdump · AdGuard Home",
        },
        {
          code: "IR / DFIR",
          title: "Fundamentos de incidentes",
          text: "Manejo básico de evidencias, cronologías, notas de incidentes, OSINT y flujos de investigación repetibles.",
          tools: "Security Blue Team · TryHackMe · OSINT",
        },
        {
          code: "CLOUD",
          title: "Fundamentos AWS",
          text: "Me preparo en AWS Cloud Practitioner y seguridad cloud: IAM, registros, responsabilidad compartida y automatización segura. Las certificaciones oficiales siguen pendientes.",
          tools: "IAM · conceptos CloudTrail · IA en AWS · responsabilidad compartida",
        },
        {
          code: "OPS",
          title: "Comunicación operativa",
          text: "Administración y atención al usuario, soporte IT, documentación, datos sensibles, responsabilidad y escalado.",
          tools: "Inglés y español nativos · catalán profesional",
        },
      ],
    },
    evidence: {
      eyebrow: "Evidencia seleccionada",
      title: "Profundidad sin un muro de certificados.",
      intro:
        "El portfolio actual contiene 37 registros formativos verificables. Estos seis explican más rápido mi formación en ciberseguridad; los repositorios completos siguen disponibles para profundizar.",
      selected: "6 seleccionados",
      total: "37 registros totales",
      verify: "Verificar evidencia",
      full: "Ver toda la evidencia formativa",
      items: [
        {
          issuer: "UpgradeHub",
          title: "Ciberseguridad, Hacking Ético y Cloud",
          focus: "Bootcamp intensivo de 350 horas",
          year: "2024",
          href: links.upgradeHubCertificate,
        },
        {
          issuer: "AWS Skill Builder",
          title: "Ruta AI Practitioner → Cloud Practitioner",
          focus: "Insignias formativas; preparación no equivale a certificación AWS",
          year: "Activo 2026",
          href: links.awsEvidence,
        },
        {
          issuer: "Mossé Cyber Security Institute",
          title: "KCCS — Knowledge of Cybersecurity Skills",
          focus: "Evaluación de conocimientos de ciberseguridad",
          year: "2024",
          href: links.kccs,
        },
        {
          issuer: "Cisco Networking Academy",
          title: "Cyber Threat Management",
          focus: "Amenazas, controles y gestión defensiva",
          year: "2024",
          href: links.ciscoBadge,
        },
        {
          issuer: "Security Blue Team",
          title: "Blue Team Junior Analyst Pathway",
          focus: "VMs · redes · forense · OSINT · hunting · Bash · Python",
          year: "2024–25",
          href: links.blueTeamPathway,
        },
        {
          issuer: "TryHackMe",
          title: "Aprendizaje práctico en ciberseguridad",
          focus: "Perfil público y laboratorios formativos",
          year: "Activo",
          href: links.tryHackMe,
        },
      ],
    },
    background: {
      eyebrow: "Experiencia operativa",
      title: "Una trayectoria que sí transfiere valor a seguridad.",
      intro:
        "Mi carrera en ciberseguridad es nueva; la disciplina operativa no. Estos puestos consolidaron los hábitos que sostienen un triaje fiable, buenos relevos y una comunicación serena.",
      workLabel: "Experiencia relevante",
      educationLabel: "Formación y desarrollo",
      roles: [
        {
          period: "2026",
          role: "Administración con responsabilidad IT práctica",
          organisation: "Operaciones inmobiliarias · Menorca",
          text:
            "Coordino incidencias, proveedores y partes interesadas; gestiono documentación sensible; resuelvo problemas cotidianos de sistemas y dejo trazabilidad cuando varias urgencias compiten.",
          signal: "Triaje · responsabilidad · documentación · escalado",
        },
        {
          period: "2023 — 2025",
          role: "Operaciones y atención en aeropuerto",
          organisation: "Jet2.com · Aeropuerto de Menorca",
          text:
            "Trabajé en un entorno multilingüe y condicionado por el tiempo, donde la información correcta, las decisiones calmadas y un escalado limpio afectaban a pasajeros reales.",
          signal: "Operaciones en vivo · impacto al usuario · comunicación bilingüe",
        },
        {
          period: "2016 — 2022",
          role: "Profesional senior de apoyo",
          organisation: "Servicios residenciales · Reino Unido",
          text:
            "Gestioné protección de personas, información confidencial, relevos e incidentes en un trabajo donde la confianza y los registros precisos no eran negociables.",
          signal: "Datos sensibles · relevos · registro de incidentes",
        },
      ],
      education: [
        {
          period: "2024",
          title: "Ciberseguridad, Hacking Ético y Cloud",
          organisation: "UpgradeHub · bootcamp intensivo de 350 horas",
          text:
            "Fundamentos prácticos de hacking ético, análisis de vulnerabilidades, forense digital, respuesta a incidentes y seguridad cloud.",
        },
        {
          period: "EN CURSO",
          title: "Desarrollo en hacking ético, cloud y seguridad",
          organisation: "Security Blue Team · TryHackMe · AWS Skill Builder",
          text:
            careerStatus.es.aws,
        },
        {
          period: "BASE ACADÉMICA",
          title: "Ciencias del Deporte",
          organisation: "Formación reglada",
          text:
            "Se mantiene como formación académica; no se presenta como una credencial de ciberseguridad.",
        },
      ],
      facts: [
        "Inglés + español nativos",
        "Catalán profesional",
        "Permiso de trabajo UE + Reino Unido",
        "Remoto / híbrido en España y la UE",
      ],
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Una transición profesional apoyada en hábitos operativos.",
      lead:
        "Estoy dando el salto a ciberseguridad desde operaciones de atención al cliente, administración y soporte IT práctico. Ese recorrido no es un desvío: me enseñó a documentar, priorizar, proteger información sensible y comunicar cuando la situación viene con curvas.",
      body:
        "Fuera del trabajo construyo proyectos públicos de seguridad, valido un homelab local en WSL2 y estudio hacking ético, respuesta a incidentes, inteligencia de amenazas y AWS con foco a largo plazo en automatización de seguridad cloud. También aporto años de experiencia gestionando comunidades en directo como Twitch Partner: una escuela bastante eficaz de comunicación tranquila, resolución de problemas y lectura de contexto.",
      principles: [
        ["Evidencia antes que afirmaciones", "Si digo que lo he construido, debe existir un repositorio, informe o nota de laboratorio."],
        ["Útil antes que vistoso", "El siguiente control operativo importa más que otra insignia decorativa."],
        ["Abierto, pero cuidadoso", "Valoro el código abierto, la privacidad y la reproducibilidad sin publicar datos sensibles del laboratorio."],
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de trabajo junior de seguridad que aporte valor.",
      text:
        "Busco oportunidades junior de SOC / Blue Team e inteligencia de amenazas, con fundamentos de seguridad cloud y hacking ético. Aporto formación acreditada, laboratorios reproducibles y documentación técnica rigurosa.",
      email: "Escribir a Jaime",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Abrir CV",
      availability: "Con base en Menorca · Remoto / híbrido en España y la UE · habilitado para Reino Unido",
    },
    footer: {
      note: "Construido como evidencia práctica auditable.",
      privacy: "Privacidad y almacenamiento local",
      production: "Portfolio oficial (GitHub Pages)",
      backup: "Alternativa / pruebas (Sites)",
      legal: "© 2026 Jaime Ramsden de Frutos",
    },
  },
  ca: {
    meta: {
      menu: "Obrir menú",
      close: "Tancar menú",
      skip: "Saltar al contingut",
      external: "s’obre en una pestanya nova",
      top: "Tornar a dalt",
      primaryNav: "Navegació principal",
      language: "Idioma",
    },
    nav: {
      work: "Projectes",
      capabilities: "Capacitats",
      evidence: "Evidència",
      background: "Experiència",
      about: "Sobre mi",
      contact: "Contacte",
      live: "Disponible",
    },
    hero: {
      name: "Jaime Ramsden de Frutos",
      role: "Ciberseguretat · Hacking Ètic · AWS Cloud",
      statementStart: "Converteixo pressió operativa en",
      statementAccent: "pràctica de seguretat documentada.",
      intro:
        "Titulat en Ciberseguretat, Hacking Ètic i Cloud per UpgradeHub (350 hores). Cerco llocs junior de SOC / Blue Team i intel·ligència d’amenaces, amb fonaments de seguretat cloud i hacking ètic autoritzat. Combino laboratoris autoritzats, Linux, Docker i documentació tècnica rigorosa amb experiència operativa.",
      explore: "Veure cas verificat · v72",
      cv: "Obrir CV",
      location: "Menorca · Remot a Espanya / UE · habilitat per al Regne Unit",
      availability:
        "Anglès + castellà natius · Català professional · disponible en remot / híbrid",
      railLabel: "Índex d’evidències",
      signals: [
        {
          name: "CyberDailyLog",
          status: "Projecte d’intel·ligència diària",
          detail: "Pipeline de 24 hores basat en fonts",
          stamp: "PROJECTE",
          href: links.cyberDailyLab,
        },
        {
          name: "Homelab defensiu",
          status: "Validació en curs",
          detail: "Pilot WSL2 · 4 serveis actius",
          stamp: "REPO PÚBLIC",
          href: links.homelab,
        },
        {
          name: "TryHackMe",
          status: "Pràctica formativa",
          detail: "Evidència d’aprenentatge pràctic",
          stamp: "PERFIL",
          href: links.tryHackMe,
        },
      ],
    },
    liveFeed: {
      snapshot: "Còpia datada de l’informe",
      historicalSnapshot: "Còpia històrica de l’informe",
      current: "Consulta l’estat actual a CyberDailyLog",
      assessed: "novetats analitzades",
      threshold: "sobre el llindar",
      snapshotTag: "CÒPIA DATADA",
    },
    scan: {
      eyebrow: "Ruta per a recruiters",
      title: "Una ruta d’evidència de 60 segons.",
      intro:
        "Comença pel que he construït, revisa com explico les decisions i verifica després la formació que ho sosté.",
      steps: [
        ["01", "Llegir el cas defensiu", "Consulta el problema, la decisió i el resultat datat.", "#flagship-case"],
        ["02", "Verificar la publicació", "Revisa les evidències v72 i l’abast de les proves (anglès).", cyberDailyRelease.ca],
        ["03", "Obrir el meu CV", "Consulta la meva experiència, competències i formació.", links.cv],
        ["04", "Explorar l’homelab", "Opcional: pràctica de monitoratge i triatge.", links.homelab]
      ],
    },
    work: {
      eyebrow: "Evidència pràctica destacada",
      title: "Projectes preparats per respondre preguntes.",
      intro:
        "Cada projecte declara el propòsit, l’estat actual i els límits. El treball propi, la formació i els experiments sobre codi de tercers s’identifiquen per separat.",
      open: "Obrir projecte",
      brief: "Veure resum del projecte",
      report: "Llegir l’informe d’avui",
      cards: [
        {
          index: "01",
          kicker: "Projecte principal · Automatització + intel·ligència",
          title: "CyberDailyLog",
          summary:
            "Un informe diari d’intel·ligència d’amenaces, automatitzat i basat en fonts, que recopila avisos públics, puntua i selecciona senyals defensius, valida els resultats i publica un informe auditable.",
          metrics: [
            ["48 h", "finestra de publicació NVD"],
            ["CVE", "context KEV + EPSS"],
            ["2", "fonts nucli del tancament"],
          ],
          notes: [
            "Recopilació a ChatGPT Sites amb tancaments diaris verificables",
            "CISA KEV · NVD · FIRST EPSS · seguiment persistent de CVE",
            "Transicions d’estat, correlació i priorització",
            "Salut de fonts, degradació explícita i evidència del tancament desat",
          ],
          pipeline: {
            label: "Pipeline diari auditable",
            stages: [
              ["01", "Recopilar", "Avisos oficials + fonts defensives"],
              ["02", "Validar", "Esquema, actualitat i quòrum de fonts"],
              ["03", "Prioritzar", "CVE · KEV · EPSS · context analista"],
              ["04", "Publicar", "Informe desat + evidència del tancament"],
            ],
          },
          href: links.cyberDailyLab,
          secondaryHref: links.cyberDailyLog,
          secondaryLabel: "Revisar repositori",
          featured: true,
        },
        {
          index: "02",
          kicker: "Linux + contenidors + monitoratge",
          title: "Homelab defensiu",
          summary:
            "Laboratori de seguretat reproduïble amb pilot LITE real a WSL2 / Docker Desktop: quatre serveis actius, targets de Prometheus i comprovacions de Grafana. La telemetria d’emmagatzematge FS-001 es va recuperar i verificar a WSL2; Raspberry Pi encara no s’ha provat.",
          metrics: [
            ["4/4", "serveis actius"],
            ["2/2", "Prometheus UP"],
            ["WSL2", "LITE · 04–05 Nov 2026"],
          ],
          notes: [
            "Configuració de Prometheus, Grafana, Node Exporter i Uptime Kuma",
            "Exposició local i decisions de mínim privilegi",
            "Documentació sanejada i límits de confiança",
            "Comprovació puntual FS-001: recuperades 9 sèries de mida i 9 d’espai lliure; no demostra estabilitat sostinguda",
          ],
          href: links.homelab,
          secondaryHref: links.homelabEvidence,
          secondaryLabel: "Veure evidència FS-001",
          featured: false,
        },
        {
          index: "03",
          kicker: "Recerca experimental · Firmware",
          title: "Firmware Integrity Baseline",
          summary: "Una demo sense connexió en Python compara dos registres ficticis de microprogramari i mostra quan es pot confirmar un canvi.",
          metrics: [["DEMO", "dades sintètiques"]],
          notes: ["No recull dades del dispositiu. Resten pendents les proves natives a Windows, Debian i Raspberry Pi."],
          href: links.fib,
          primaryLabel: "Llegir la documentació (anglès)",
          secondaryHref: links.fibDemo,
          secondaryLabel: "Provar la demo sense connexió (anglès)",
          featured: false,
        },
        {
          index: "04",
          kicker: "Economia + procedència de dades + producte",
          title: "BrangeCycle",
          summary: "Beta pública d’anàlisi macroeconòmica educativa que mostra la procedència i actualitat de les dades i els límits del model. BrangeCycle és el successor d’Austrian Business Cycle Monitor (ABCM), conservat com a arxiu històric de només lectura.",
          metrics: [
            ["BETA", "dashboard públic"],
            ["MACRO", "indicadors econòmics"],
            ["ABCM", "predecessor històric"],
          ],
          notes: [
            "Senyals de liquiditat, crèdit i estructura de mercat",
            "Procedència, actualitat i degradació visible de les dades",
            "Model transparent i interpretació educativa",
            "No és assessorament financer; ABCM es pot consultar",
          ],
          href: links.brange,
          secondaryHref: links.austrianMonitorLab,
          secondaryLabel: "Veure arxiu ABCM",
          featured: false,
        },
        {
          index: "05",
          kicker: "Producte + QA + lliurament segur",
          title: "Aquest portfolio",
          summary:
            "Un portfolio multilingüe tractat com un petit sistema de producció: contingut per a recruiters, controls accessibles, CSP, QA responsive i desplegament de l’artefacte exacte.",
          metrics: [
            ["3", "idiomes"],
            ["QA", "build + validació de rutes"],
            ["A11y", "teclat + moviment"],
          ],
          notes: [
            "EN / ES / CA amb alternatives de contingut segures",
            "Navegació mòbil accessible i resistent a l’emmagatzematge estricte",
            "Proves a Sites abans de publicar a GitHub Pages",
            "Comprovacions locals i self-hosting preparat per a contenidor",
          ],
          delivery: {
            label: "Una font revisada, tres entorns de lliurament",
            source: "Mirall a GitHub main",
            checks: "Lint · build de producció · proves de rutes",
            artifact: "Artefacte desplegable verificat",
            targets: ["GitHub Pages", "Sites proves", "Local / Docker"],
          },
          href: links.portfolio,
          secondaryHref: links.interactiveLab,
          secondaryLabel: "Explorar el Lab 3D",
          featured: false,
        },
        {
          index: "06",
          kicker: "Recerca inicial · Rust + Bitcoin + Lightning",
          title: "SatsIsfactory",
          summary: "Laboratori de recerca de codi obert per al comerç entre iguals i la resolució de disputes amb Bitcoin. Regtest local i casos sintètics permeten estudiar signatures, condicions de despesa, evidència privada i recompenses a revisors.",
          metrics: [
            ["REGTEST", "cadenes de prova aïllades"],
            ["RUST", "polítiques i verificació"],
            ["INICIAL", "recerca experimental"],
          ],
          notes: [
            "Experiments locals amb Core/LND i comprovacions reproduïbles a Windows i Linux",
            "Evidència sintètica Nostr signada; sense relays públics ni arbitratge humà demostrat",
            "Sense fons reals, producte desplegat ni viabilitat econòmica demostrada",
          ],
          href: links.sats,
          secondaryHref: links.satsEvidence,
          secondaryLabel: "Consultar evidència i límits",
          featured: false,
        },
      ],
    },
    capabilities: {
      eyebrow: "Capacitats",
      title: "Competències junior útils, expressades a l’altura correcta.",
      intro:
        "El meu valor no és fingir que ho sé tot. És combinar disciplina operativa, fonaments tècnics i comunicació clara perquè els perfils sèniors puguin confiar en el que lliuro.",
      items: [
        {
          code: "PENTEST",
          title: "Pentesting i Red Team",
          text: "Reconeixement en laboratoris autoritzats, inspecció de peticions HTTP i documentació de vulnerabilitats; formació pràctica en hacking ètic amb UpgradeHub i laboratoris guiats.",
          tools: "Burp Suite · Nmap · Linux · TryHackMe",
        },
        {
          code: "TRIATGE",
          title: "Monitoratge defensiu",
          text: "Priorització d’alertes, validació de fonts, informes concisos, criteri d’escalat i accions següents documentades.",
          tools: "CVE · KEV · EPSS · fonaments Splunk/SPL",
        },
        {
          code: "SISTEMES",
          title: "Linux i contenidors",
          text: "Línies base de servei, Docker, comprovacions de salut, logs, actualitzacions, validació de còpies i mínim privilegi.",
          tools: "Linux · Bash · Docker · Prometheus · Grafana",
        },
        {
          code: "XARXA",
          title: "Visibilitat de xarxa",
          text: "Fonaments TCP/IP, anàlisi de paquets, seguretat DNS, revisió d’exposició i diagrames defensables.",
          tools: "Wireshark · tcpdump · AdGuard Home",
        },
        {
          code: "IR / DFIR",
          title: "Fonaments d’incidents",
          text: "Gestió bàsica d’evidències, cronologies, notes d’incidents, OSINT i fluxos d’investigació repetibles.",
          tools: "Security Blue Team · TryHackMe · OSINT",
        },
        {
          code: "CLOUD",
          title: "Fonaments AWS",
          text: "Em preparo en AWS Cloud Practitioner i seguretat cloud: IAM, registres, responsabilitat compartida i automatització segura. Les certificacions oficials continuen pendents.",
          tools: "IAM · conceptes CloudTrail · IA a AWS · responsabilitat compartida",
        },
        {
          code: "OPS",
          title: "Comunicació operativa",
          text: "Administració i atenció a l’usuari, suport IT, documentació, dades sensibles, responsabilitat i escalat.",
          tools: "Anglès i castellà natius · català professional",
        },
      ],
    },
    evidence: {
      eyebrow: "Evidència seleccionada",
      title: "Profunditat sense un mur de certificats.",
      intro:
        "El portfolio actual conté 37 registres formatius verificables. Aquests sis expliquen més ràpid la meva formació en ciberseguretat; els repositoris complets continuen disponibles per aprofundir.",
      selected: "6 seleccionats",
      total: "37 registres totals",
      verify: "Verificar evidència",
      full: "Veure tota l’evidència formativa",
      items: [
        {
          issuer: "UpgradeHub",
          title: "Ciberseguretat, Hacking Ètic i Cloud",
          focus: "Bootcamp intensiu de 350 hores",
          year: "2024",
          href: links.upgradeHubCertificate,
        },
        {
          issuer: "AWS Skill Builder",
          title: "Ruta AI Practitioner → Cloud Practitioner",
          focus: "Insígnies formatives; preparació no equival a certificació AWS",
          year: "Actiu 2026",
          href: links.awsEvidence,
        },
        {
          issuer: "Mossé Cyber Security Institute",
          title: "KCCS — Knowledge of Cybersecurity Skills",
          focus: "Avaluació de coneixements de ciberseguretat",
          year: "2024",
          href: links.kccs,
        },
        {
          issuer: "Cisco Networking Academy",
          title: "Cyber Threat Management",
          focus: "Amenaces, controls i gestió defensiva",
          year: "2024",
          href: links.ciscoBadge,
        },
        {
          issuer: "Security Blue Team",
          title: "Blue Team Junior Analyst Pathway",
          focus: "VMs · xarxes · forense · OSINT · hunting · Bash · Python",
          year: "2024–25",
          href: links.blueTeamPathway,
        },
        {
          issuer: "TryHackMe",
          title: "Aprenentatge pràctic en ciberseguretat",
          focus: "Perfil públic i laboratoris formatius",
          year: "Actiu",
          href: links.tryHackMe,
        },
      ],
    },
    background: {
      eyebrow: "Experiència operativa",
      title: "Una trajectòria que transfereix valor a seguretat.",
      intro:
        "La meva carrera en ciberseguretat és nova; la disciplina operativa no. Aquests llocs han consolidat els hàbits que sostenen un triatge fiable, bons relleus i una comunicació serena.",
      workLabel: "Experiència rellevant",
      educationLabel: "Formació i desenvolupament",
      roles: [
        {
          period: "2026",
          role: "Administració amb responsabilitat IT pràctica",
          organisation: "Operacions immobiliàries · Menorca",
          text:
            "Coordino incidències, proveïdors i parts interessades; gestiono documentació sensible; resolc problemes quotidians de sistemes i deixo traçabilitat quan diverses urgències competeixen.",
          signal: "Triatge · responsabilitat · documentació · escalat",
        },
        {
          period: "2023 — 2025",
          role: "Operacions i atenció a l’aeroport",
          organisation: "Jet2.com · Aeroport de Menorca",
          text:
            "Vaig treballar en un entorn multilingüe i condicionat pel temps, on la informació correcta, les decisions calmades i un escalat net afectaven passatgers reals.",
          signal: "Operacions en viu · impacte a l’usuari · comunicació bilingüe",
        },
        {
          period: "2016 — 2022",
          role: "Professional sènior de suport",
          organisation: "Serveis residencials · Regne Unit",
          text:
            "Vaig gestionar protecció de persones, informació confidencial, relleus i incidents en una feina on la confiança i els registres precisos no eren negociables.",
          signal: "Dades sensibles · relleus · registre d’incidents",
        },
      ],
      education: [
        {
          period: "2024",
          title: "Ciberseguretat, Hacking Ètic i Cloud",
          organisation: "UpgradeHub · bootcamp intensiu de 350 hores",
          text:
            "Fonaments pràctics de hacking ètic, anàlisi de vulnerabilitats, forense digital, resposta a incidents i seguretat cloud.",
        },
        {
          period: "EN CURS",
          title: "Desenvolupament en hacking ètic, cloud i seguretat",
          organisation: "Security Blue Team · TryHackMe · AWS Skill Builder",
          text:
            careerStatus.ca.aws,
        },
        {
          period: "BASE ACADÈMICA",
          title: "Ciències de l’Esport",
          organisation: "Formació reglada",
          text:
            "Es manté com a formació acadèmica; no es presenta com una credencial de ciberseguretat.",
        },
      ],
      facts: [
        "Anglès + castellà natius",
        "Català professional",
        "Permís de treball UE + Regne Unit",
        "Remot / híbrid a Espanya i la UE",
      ],
    },
    about: {
      eyebrow: "Sobre mi",
      title: "Una transició professional sostinguda per hàbits operatius.",
      lead:
        "Estic fent el salt a la ciberseguretat des d’operacions d’atenció al client, administració i suport IT pràctic. Aquest recorregut no és una desviació: m’ha ensenyat a documentar, prioritzar, protegir informació sensible i comunicar quan la situació es complica.",
      body:
        "Fora de la feina construeixo projectes públics de seguretat, valido un homelab local a WSL2 i estudio hacking ètic, resposta a incidents, intel·ligència d’amenaces i AWS amb focus a llarg termini en automatització de seguretat cloud. També aporto anys d’experiència gestionant comunitats en directe com a Twitch Partner: una escola força eficaç de comunicació tranquil·la, resolució de problemes i lectura de context.",
      principles: [
        ["Evidència abans que afirmacions", "Si dic que ho he construït, hi ha d’haver un repositori, informe o nota de laboratori."],
        ["Útil abans que vistós", "El següent control operatiu importa més que una altra insígnia decorativa."],
        ["Obert, però acurat", "Valoro el codi obert, la privacitat i la reproduïbilitat sense publicar dades sensibles del laboratori."],
      ],
    },
    contact: {
      eyebrow: "Contacte",
      title: "Parlem de feina junior de seguretat que aporti valor.",
      text:
        "Cerco oportunitats junior de SOC / Blue Team i intel·ligència d’amenaces, amb fonaments de seguretat cloud i hacking ètic. Aporto formació acreditada, laboratoris reproduïbles i documentació tècnica rigorosa.",
      email: "Escriure a Jaime",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Obrir CV",
      availability: "Amb base a Menorca · Remot / híbrid a Espanya i la UE · habilitat per al Regne Unit",
    },
    footer: {
      note: "Construït com a evidència pràctica auditable.",
      privacy: "Privacitat i emmagatzematge local",
      production: "Portafolis oficial (GitHub Pages)",
      backup: "Alternativa / proves (Sites)",
      legal: "© 2026 Jaime Ramsden de Frutos",
    },
  },
} as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}


export default function Home() {
  const [language, setLanguage] = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [showTop, setShowTop] = useState(false);
  const [cyberDailySnapshot, setCyberDailySnapshot] =
    useState<CyberDailySnapshot | null>(null);
  const [snapshotHistorical, setSnapshotHistorical] = useState(false);
  const t = content[language];

  useEffect(() => {
    document.title = pageTitles[language];
  }, [language]);


  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 720);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    document.addEventListener("keydown", closeMenu);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      document.removeEventListener("keydown", closeMenu);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      "top",
      "work",
      "capabilities",
      "evidence",
      "background",
      "about",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0, 0.2, 0.5] },
    );
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    fetch(links.cyberDailyFeed, {
      headers: { accept: "application/json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("CyberDailyLog feed unavailable");
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (cancelled || !isCyberDailySnapshot(data)) return;
        setSnapshotHistorical(Date.now() - Date.parse(data.generated_at) > 48 * 60 * 60 * 1000);
        setCyberDailySnapshot(data);

      })
      .catch(() => {
        // The source-backed static summary is the intentional fallback.
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
  };

  const dateLocale = {
    en: "en-GB",
    es: "es-ES",
    ca: "ca-ES",
  }[language];

  const snapshotDate = cyberDailySnapshot
    ? new Intl.DateTimeFormat(dateLocale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Europe/Madrid",
      })
        .format(new Date(cyberDailySnapshot.generated_at))
        .toUpperCase()
    : null;

  const heroSignals = t.hero.signals.map((signal, index) =>
    index === 0 && cyberDailySnapshot
      ? {
          ...signal,
          status: snapshotHistorical ? t.liveFeed.historicalSnapshot : t.liveFeed.snapshot,
          detail: `${cyberDailySnapshot.qualified_developments} ${t.liveFeed.assessed} · ${cyberDailySnapshot.above_threshold} ${t.liveFeed.threshold}`,
          stamp: t.liveFeed.snapshotTag,
          href: links.cyberDailyLive,
        }
      : signal,
  );

  return (
    <>
      <a className="skip-link" href="#main">
        {t.meta.skip}
      </a>

      <div className="site-shell">
        <header className="site-header">
          <a
            className="wordmark"
            href="#top"
            aria-label="JimBLogic — home"
            aria-current={activeSection === "top" ? "page" : undefined}
          >
            JimBLogic<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? t.meta.close : t.meta.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <div className={`header-panel ${menuOpen ? "is-open" : ""}`}>
            <nav id="primary-navigation" aria-label={t.meta.primaryNav}>
              {(
                [
                  "work",
                  "capabilities",
                  "evidence",
                  "background",
                  "about",
                  "contact",
                ] as const
              ).map((item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    aria-current={activeSection === item ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.nav[item]}
                  </a>
                ))}
            </nav>

            <div className="availability">
              <span aria-hidden="true" />
              {t.nav.live}
            </div>

            <div className="languages" aria-label={t.meta.language}>
              {(["en", "es", "ca"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={language === lang ? "is-active" : ""}
                  aria-pressed={language === lang}
                  onClick={() => changeLanguage(lang)}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
            <div className="hero-copy">
              <div className="trace trace-a" aria-hidden="true">
                07:00:00Z
              </div>
              <div className="trace trace-b" aria-hidden="true">
                SHA / PUBLIC
              </div>

              <div className="identity">
                <p>{t.hero.name}</p>
                <span>{t.hero.role}</span>
              </div>

              <h1 id="hero-title">
                {t.hero.statementStart}{" "}
                <em>{t.hero.statementAccent}</em>
              </h1>

              <p className="hero-intro">{t.hero.intro}</p>

              <div className="hero-actions">
                <a className="button button-primary" href="#flagship-case">
                  {t.hero.explore} <span aria-hidden="true">→</span>
                </a>
                <a
                  className="button button-secondary"
                  href={links.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.hero.cv} <Arrow />
                </a>
              </div>

              <div className="hero-meta">
                <p>
                  <span aria-hidden="true">⌖</span> {t.hero.location}
                </p>
                <p>{t.hero.availability}</p>
              </div>
            </div>

            <aside className="evidence-rail" aria-label={t.hero.railLabel}>
              <div className="profile-card">
                <div className="avatar-frame">
                  {/* Served locally on purpose: this avoids a fragile external image dependency. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/jaime-ramsden.webp"
                    alt="Jaime Ramsden de Frutos"
                    width="240"
                    height="240"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
                <p className="profile-name">JimBLogic</p>
                <p className="profile-role">{t.hero.role}</p>
                <div className="profile-links">
                  <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href={links.tryHackMe} target="_blank" rel="noopener noreferrer">TryHackMe</a>
                </div>
              </div>
              <p className="rail-heading">{t.hero.railLabel}</p>
              {heroSignals.map((signal, index) => (
                <a
                  href={signal.href}
                  target={signal.href.startsWith("/") ? undefined : "_blank"}
                  rel={
                    signal.href.startsWith("/")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="signal"
                  key={signal.name}
                >
                  <span className="signal-number">0{index + 1}</span>
                  <span className="status-dot" aria-hidden="true" />
                  <span className="signal-copy">
                    <strong>{signal.name}</strong>
                    <span>{signal.status}{index === 0 && cyberDailySnapshot && snapshotDate && <> · <time dateTime={cyberDailySnapshot.generated_at}>{snapshotDate}</time></>}</span>
                    <small>{signal.detail}</small>
                    {index === 0 && cyberDailySnapshot && <small>{t.liveFeed.current}</small>}
                  </span>
                  <span className="signal-stamp">{signal.stamp}</span>
                  <Arrow />
                </a>
              ))}
            </aside>
          </section>

          <section className="proof-path" aria-labelledby="proof-path-title">
            <div className="section-heading compact">
              <p className="eyebrow">{t.scan.eyebrow}</p>
              <h2 id="proof-path-title">{t.scan.title}</h2>
              <p>{t.scan.intro}</p>
            </div>
            <ol>
              {t.scan.steps.map(([number, title, text, href]) => (
                <li key={number}>
                  <a
                    href={href}
                    target={/^[/#]/.test(href) ? undefined : "_blank"}
                    rel={/^[/#]/.test(href) ? undefined : "noopener noreferrer"}
                  >
                    <span>{number}</span>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="section work-section" id="work" tabIndex={-1}>
            <div className="section-heading">
              <p className="eyebrow">{t.work.eyebrow}</p>
              <h2>{t.work.title}</h2>
              <p>{t.work.intro}</p>
            </div>

            <div className="work-grid">
              {t.work.cards.map((project) => (
                <article
                  className={`project-card ${project.featured ? "is-featured" : ""}`}
                  key={project.title}
                  id={project.index === "01" ? "flagship-case" : undefined}
                  tabIndex={project.index === "01" ? -1 : undefined}
                >
                  <div className="project-topline">
                    <span>{project.index}</span>
                    <p>{project.kicker}</p>
                  </div>
                  <h3>{project.title}</h3>
                  {project.index === "02" ? (
                    <figure className="project-visual">
                      {/* Direct static delivery is more reliable than runtime image transformation here. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/generic-sbc-homelab.webp"
                        alt="Illustrative single-board computer; operational evidence is from WSL2"
                        width="1200"
                        height="800"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>
                        WSL2 / LOCAL-FIRST / SECURITY LAB
                      </figcaption>
                    </figure>
                  ) : null}
                  {project.index === "01" ? <CyberDailyLogCase language={language} /> : <p className="project-summary">{project.summary}</p>}

                  {"delivery" in project ? (
                    <figure className="delivery-map">
                      <figcaption>{project.delivery.label}</figcaption>
                      <div className="delivery-flow">
                        <div className="delivery-node">
                          <span>01 / SOURCE</span>
                          <strong>{project.delivery.source}</strong>
                        </div>
                        <div className="delivery-node">
                          <span>02 / VERIFY</span>
                          <strong>{project.delivery.checks}</strong>
                        </div>
                        <div className="delivery-node is-artifact">
                          <span>03 / PACKAGE</span>
                          <strong>{project.delivery.artifact}</strong>
                        </div>
                        <div className="delivery-targets">
                          {project.delivery.targets.map((target) => (
                            <span key={target}>{target}</span>
                          ))}
                        </div>
                      </div>
                    </figure>
                  ) : null}

                  {"pipeline" in project ? (
                    <details className="cdl-advanced-evidence"><summary>{({ en: "Advanced · pipeline overview", es: "Avanzado · esquema del proceso", ca: "Avançat · esquema del procés" } as const)[language]}</summary><figure className="project-pipeline">
                      <figcaption>{project.pipeline.label}</figcaption>
                      <ol>
                        {project.pipeline.stages.map(([number, title, detail]) => (
                          <li key={number}>
                            <span>{number}</span>
                            <strong>{title}</strong>
                            <small>{detail}</small>
                          </li>
                        ))}
                      </ol>
                    </figure></details>
                  ) : null}

                  {project.index !== "01" && <dl className="project-metrics">
                    {project.metrics.map(([value, label]) => (
                      <div key={label}>
                        <dt>{value}</dt>
                        <dd>{label}</dd>
                      </div>
                    ))}
                  </dl>}

                  {project.index !== "01" && <ul className="project-notes">
                    {project.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>}

                  <div className="project-actions">
                    <a
                      href={project.href}
                      target={project.href.startsWith("/") ? undefined : "_blank"}
                      rel={
                        project.href.startsWith("/")
                          ? undefined
                          : "noopener noreferrer"
                      }
                    >
                      {"primaryLabel" in project ? project.primaryLabel : project.href.startsWith("/") ? t.work.brief : t.work.open} <Arrow />
                    </a>
                    {"secondaryHref" in project && project.secondaryHref ? (
                      <a
                        className="quiet-link"
                        href={project.secondaryHref}
                        target={project.secondaryHref.startsWith("/") ? undefined : "_blank"}
                        rel={project.secondaryHref.startsWith("/") ? undefined : "noopener noreferrer"}
                      >
                        {project.secondaryLabel} <Arrow />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section capabilities-section" id="capabilities" tabIndex={-1}>
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">{t.capabilities.eyebrow}</p>
                <h2>{t.capabilities.title}</h2>
              </div>
              <p>{t.capabilities.intro}</p>
            </div>

            <div className="capability-grid">
              {t.capabilities.items.map((item, index) => (
                <article key={item.code}>
                  <div className="capability-code">
                    <span>0{index + 1}</span>
                    {item.code}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <small>{item.tools}</small>
                </article>
              ))}
            </div>
          </section>

          <ProfessionalEvidence language={language} />

          <section className="section evidence-section" id="evidence" tabIndex={-1}>
            <div className="section-heading evidence-heading">
              <div>
                <p className="eyebrow">{t.evidence.eyebrow}</p>
                <h2>{t.evidence.title}</h2>
                <p>{t.evidence.intro}</p>
              </div>
              <div className="evidence-count" aria-label={t.evidence.total}>
                <strong>{t.evidence.selected}</strong>
                <span>/ {t.evidence.total}</span>
              </div>
            </div>

            <div className="credential-list">
              {t.evidence.items.map((item, index) => (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={`${item.issuer}-${item.title}`}
                >
                  <span className="credential-mark" aria-hidden="true">
                    {credentialMarks[item.issuer] ?? `0${index + 1}`}
                  </span>
                  <span className="credential-main">
                    <small>{item.issuer}</small>
                    <strong>{item.title}</strong>
                    <span>{item.focus}</span>
                  </span>
                  <span className="credential-year">{item.year}</span>
                  <span className="credential-action">
                    {t.evidence.verify} <Arrow />
                  </span>
                </a>
              ))}
            </div>

            <a
              className="text-link"
              href="/certifications"
            >
              {t.evidence.full} <Arrow />
            </a>
          </section>

          <section className="section background-section" id="background" tabIndex={-1}>
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">{t.background.eyebrow}</p>
                <h2>{t.background.title}</h2>
              </div>
              <p>{t.background.intro}</p>
            </div>

            <div className="background-grid">
              <div>
                <h3 className="group-label">{t.background.workLabel}</h3>
                <div className="timeline-list">
                  {t.background.roles.map((item) => (
                    <article key={`${item.period}-${item.role}`}>
                      <p className="timeline-period">{item.period}</p>
                      <div>
                        <h4>{item.role}</h4>
                        <p className="timeline-organisation">
                          {item.organisation}
                        </p>
                        <p>{item.text}</p>
                        <small>{item.signal}</small>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="group-label">{t.background.educationLabel}</h3>
                <div className="education-list">
                  {t.background.education.map((item) => (
                    <article key={`${item.period}-${item.title}`}>
                      <span>{item.period}</span>
                      <h4>{item.title}</h4>
                      <p className="timeline-organisation">
                        {item.organisation}
                      </p>
                      <p>{item.text}</p>
                    </article>
                  ))}
                </div>

                <ul className="profile-facts" aria-label={t.background.educationLabel}>
                  {t.background.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="section about-section" id="about" tabIndex={-1}>
            <div className="section-heading">
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.title}</h2>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p className="about-lead">{t.about.lead}</p>
                <p>{t.about.body}</p>
              </div>

              <div className="principles">
                {t.about.principles.map(([title, text], index) => (
                  <article key={title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact" tabIndex={-1}>
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2>{t.contact.title}</h2>
            <p className="contact-copy">{t.contact.text}</p>
            <div className="contact-actions">
              <a className="button button-primary" href={links.email}>
                {t.contact.email} <span aria-hidden="true">→</span>
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                {t.contact.linkedin} <Arrow />
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                {t.contact.github} <Arrow />
              </a>
              <a href={links.cv} target="_blank" rel="noopener noreferrer">
                {t.contact.cv} <Arrow />
              </a>
            </div>
            <p className="contact-meta">{t.contact.availability}</p>
          </section>
        </main>

        <footer>
          <a className="wordmark" href="#top">
            JimBLogic<span>.</span>
          </a>
          <div className="footer-centre"><p>{t.footer.note}</p><a href="/privacy/">{t.footer.privacy}</a><a href={`${siteUrl}/`}>{t.footer.production}</a><a href={`${backupUrl}/`}>{t.footer.backup}</a></div>
          <p>{t.footer.legal}</p>
        </footer>
      </div>

      <button
        type="button"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        aria-label={t.meta.top}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          })
        }
      >
        ↑
      </button>
    </>
  );
}
