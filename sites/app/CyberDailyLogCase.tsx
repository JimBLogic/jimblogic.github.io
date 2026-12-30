import type { Language } from "@/lib/local-preferences";

const copy = {
  "en": {
    "title": "Defensive vulnerability triage",
    "labels": [
      "Problem",
      "Decision",
      "Verified outcome"
    ],
    "items": [
      "A daily CVE list alone cannot show what changed, what needs attention or whether its sources are current.",
      "I separated collection date, archive confirmation and source health, and made priorities and changes readable before optional technical detail.",
      "30 December 2026 · v72: 211 dashboard tests and 20 Chromium journeys passed; comparison confirmed unchanged API data for the same generation and unchanged historical reports."
    ],
    "limit": "Leaving the sample is not remediation. This is a personal defensive research project, not a SIEM or a professional SOC service.",
    "live": "Open live dashboard",
    "proof": "Inspect release evidence",
    "advanced": "Advanced · methodology and limits",
    "method": "CISA KEV identifies known exploitation, NVD provides vulnerability records, and FIRST EPSS estimates exploitation probability. The historical Python pipeline and native Sites dashboard have distinct evidence records. Chromium journeys were emulated, not physical-device tests."
  },
  "es": {
    "title": "Triaje defensivo de vulnerabilidades",
    "labels": [
      "Problema",
      "Decisión",
      "Resultado verificado"
    ],
    "items": [
      "Una lista diaria de CVE no demuestra qué cambió, qué requiere atención ni si las fuentes están actualizadas.",
      "Separé la fecha de recopilación, la confirmación del archivo y el estado de las fuentes, y prioricé una lectura clara de las colas y los cambios antes del detalle técnico opcional.",
      "30 de diciembre de 2026 · v72: 211 pruebas del panel y 20 recorridos en Chromium superados; la comparación confirmó que los datos de la API de la misma generación y los informes históricos permanecieron intactos."
    ],
    "limit": "Salir de la muestra no equivale a remediación. Es un proyecto personal de investigación defensiva, no un SIEM ni un servicio SOC profesional.",
    "live": "Abrir panel en directo",
    "proof": "Consultar evidencia de publicación",
    "advanced": "Avanzado · metodología y límites",
    "method": "CISA KEV identifica explotaciones conocidas, NVD aporta registros de vulnerabilidades y FIRST EPSS estima la probabilidad de explotación. El proceso histórico de Python y el panel nativo de Sites tienen registros de evidencia diferenciados. Los recorridos en Chromium son emulados, no pruebas en dispositivos físicos."
  },
  "ca": {
    "title": "Triatge defensiu de vulnerabilitats",
    "labels": [
      "Problema",
      "Decisió",
      "Resultat verificat"
    ],
    "items": [
      "Una llista diària de CVE no demostra què ha canviat, què requereix atenció ni si les fonts estan actualitzades.",
      "Vaig separar la data de recopilació, la confirmació de l’arxiu i l’estat de les fonts, i vaig prioritzar una lectura clara de les cues i els canvis abans del detall tècnic opcional.",
      "30 de desembre de 2026 · v72: 211 proves del tauler i 20 recorreguts en Chromium superats; la comparació va confirmar que les dades de l’API de la mateixa generació i els informes històrics es van mantenir intactes."
    ],
    "limit": "Sortir de la mostra no equival a remediació. És un projecte personal de recerca defensiva, no un SIEM ni un servei SOC professional.",
    "live": "Obrir el tauler en directe",
    "proof": "Consultar l’evidència de publicació (anglès)",
    "advanced": "Avançat · metodologia i límits",
    "method": "CISA KEV identifica explotacions conegudes, NVD aporta registres de vulnerabilitats i FIRST EPSS estima la probabilitat d’explotació. El procés històric de Python i el tauler natiu de Sites tenen registres d’evidència diferenciats. Els recorreguts en Chromium són emulats, no proves en dispositius físics."
  }
} as const;

export const cyberDailyRelease = {
  en: "https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.md",
  es: "https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.es.md",
  ca: "https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.md",
} as const;

export function CyberDailyLogCase({ language, headingLevel = "h4" }: { language: Language; headingLevel?: "h2" | "h4" }) {
  const t = copy[language];
  const Heading = headingLevel;
  return <div className="cdl-proof">
    <Heading id="cdl-proof-title">{t.title}</Heading>
    <dl className="cdl-proof-list">
      {t.items.map((item, index) => <div key={t.labels[index]}><dt>{t.labels[index]}</dt><dd>{item}</dd></div>)}
    </dl>
    <p>{t.limit}</p>
    <div className="cdl-proof-actions">
      <a href="https://cyberdailylog.jimblogic.chatgpt.site/" target="_blank" rel="noopener noreferrer">{t.live} <span aria-hidden="true">↗</span></a>
      <a href={cyberDailyRelease[language]} target="_blank" rel="noopener noreferrer">{t.proof} <span aria-hidden="true">↗</span></a>
    </div>
    <details><summary>{t.advanced}</summary><p>{t.method}</p></details>
  </div>;
}
