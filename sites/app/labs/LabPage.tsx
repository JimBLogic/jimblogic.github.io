"use client";

import Link from "next/link";
import { CyberDailyLogCase } from "@/app/CyberDailyLogCase";

import { useLanguage } from "@/lib/use-language";
export type LabId = "cyberdailylog" | "austrian-monitor";

const labConfig = {
  cyberdailylog: {
    code: "INTEL / 01",
    liveUrl: "https://cyberdailylog.jimblogic.chatgpt.site",
    repoUrl: "https://github.com/JimBLogic/CyberDailyLog",
    sibling: "austrian-monitor" as LabId,
    siblingPath: "/labs/austrian-monitor",
  },
  "austrian-monitor": {
    code: "MACRO / 02",
    liveUrl:
      "https://austrian-business-cycle-monitor.jimblogic.chatgpt.site",
    repoUrl: "https://github.com/JimBLogic/AustrianBusinessCycleMonitor",
    sibling: "cyberdailylog" as LabId,
    siblingPath: "/labs/cyberdailylog",
  },
} as const;

const closureEvidence = {
  en: { title: "Historical example: a verifiable closure", text: "On 7 December 2026 at 05:02:45 (Menorca), Sites confirmed a persisted daily report with CISA KEV and NVD complete. A later check did not publish a second edition. EPSS provides probability context, not confirmation of exploitation.", link: "Check the latest closure status" },
  es: { title: "Ejemplo histórico: un cierre verificable", text: "El 7 de diciembre de 2026 a las 05:02:45 (Menorca), Sites confirmó un informe diario guardado con CISA KEV y NVD completos. Una comprobación posterior no publicó otra edición. EPSS aporta una estimación, no confirma explotación.", link: "Comprobar el estado del último cierre" },
  ca: { title: "Exemple històric: un tancament verificable", text: "El 7 de desembre de 2026 a les 05:02:45 (Menorca), Sites va confirmar un informe diari desat amb CISA KEV i NVD complets. Una comprovació posterior no va publicar una altra edició. EPSS aporta una estimació, no confirma explotació.", link: "Comprovar l’estat de l’últim tancament" },
} as const;

const copy = {
  en: {
    skip: "Skip to project",
    navigation: "Project navigation",
    language: "Language",
    breadcrumb: "Breadcrumb",
    related: "Related project",
    portfolio: "Portfolio",
    projects: "All projects",
    status: "Public live demo",
    gateway: "Live project gateway",
    open: "View the complete live application",
    repo: "Inspect repository",
    back: "Back to portfolio",
    keepOpen:
      "The live application opens in a new tab, so this portfolio context stays open.",
    context: "What you are opening",
    briefEyebrow: "Project brief",
    briefTitle: "Three things worth knowing.",
    detailTitle: "How to evaluate the project.",
    find: "What you’ll find",
    shows: "What it demonstrates",
    relationship: "Why it belongs here",
    purpose: "Purpose",
    inside: "Inside the system",
    review: "A useful review path",
    boundary: "Boundary",
    other: "Continue to the other field lab",
    footer: "Built as auditable, practical proof of work.",
    privacy: "Privacy & local storage",
    projectsCopy: {
      cyberdailylog: {
        title: "CyberDailyLog",
        eyebrow: "Blue Team intelligence system",
        statement:
          "From source validation to an analyst-ready daily defensive brief.",
        intro:
          "A live interface for the automated pipeline behind my personal threat-intelligence project: qualified developments, source health, prioritisation and exportable evidence in one reviewable surface.",
        purposeText:
          "Reduce noisy public security information into a concise, source-backed starting point for defensive triage without hiding freshness, confidence or methodology.",
        insideItems: [
          "CISA KEV, NVD and FIRST EPSS; stateful CVE tracking",
          "State transitions, source health and explicit degradation",
          "Observed Sites history, with JSON/CSV exports",
          "Closure confirmed by CISA + NVD coverage, persistence and publication ID",
        ],
        reviewItems: [
          "Check the timestamp and source quorum",
          "Open a qualified development",
          "Trace why it crossed the threshold",
          "Inspect the export and repository evidence",
        ],
        boundaryText:
          "A defensive research and learning project. It supports analyst review; it does not replace organisational telemetry, enrichment or human escalation decisions.",
        metrics: [
          ["v72", "30 Dec 2026"],
          ["211", "dashboard tests"],
          ["20", "Chromium journeys"],
        ],
        accessTitle: "The working system, one click away",
        accessLead:
          "This page is only a short project brief. Continue to the real deployed dashboard for the complete experience.",
        findText:
          "A daily defensive brief, source health, observed history, watchlists and JSON/CSV exports.",
        showsText:
          "Source validation, native dashboard engineering, data normalisation, prioritisation, documentation and bilingual product delivery.",
        relationshipText:
          "My main Blue Team experimentation project. It turns daily learning into an auditable analyst workflow supporting my wider cybersecurity and vulnerability-analysis practice.",
        accessItems: [
          ["Live dashboard", "Qualified developments, history and source health"],
          ["Public evidence", "Exports, methodology and source repository"],
          ["Review order", "Freshness → threshold → source trace"],
        ],
      },
      "austrian-monitor": {
        title: "Austrian Business Cycle Monitor",
        eyebrow: "Macro research system",
        statement:
          "A transparent macro lens for liquidity, credit and business-cycle conditions.",
        intro:
          "An educational macro dashboard originally automated with GitHub Actions. ABCM is now a read-only archive on ChatGPT Sites; BrangeCycle is its successor and is available as a public beta.",
        purposeText:
          "Organise macro signals through an Austrian-economics framework while preserving the distinction between observed data, interpretation and educational context.",
        insideItems: [
          "Liquidity, credit and market-structure pillars",
          "Productive-activity and market indicators",
          "Visible source freshness and fallback states",
          "Educational insights, tooltips and annotations",
        ],
        reviewItems: [
          "Start with data freshness and source health",
          "Compare the three analytical pillars",
          "Inspect explicit signal divergences",
          "Read the methodology before drawing conclusions",
        ],
        boundaryText:
          "An educational monitoring and research tool, not investment advice, a forecast engine or an instruction to trade.",
        metrics: [
          ["3", "signal pillars"],
          ["MACRO", "economic indicators"],
          ["ARCHIVE", "read-only archive"],
        ],
        accessTitle: "Open the historical archive",
        accessLead:
          "Open the last saved edition to review its data and methodology. ABCM no longer refreshes.",
        findText:
          "Macro indicators organised around liquidity, credit, productive activity and market structure, with source health and methodology visible.",
        showsText:
          "Full-stack dashboarding, API integration, data provenance, resilient fallbacks and interpretation without false precision.",
        relationshipText:
          "A personal interest in Austrian economics turned into a technical product. It shows that I can apply rigorous data and product thinking beyond a single domain.",
        accessItems: [
          ["Historical archive", "Last saved indicators, cycle signals and source context"],
          ["Public evidence", "Methodology, source states and repository"],
          ["Review order", "Archive dates → pillars → divergences"],
        ],
      },
    },
  },
  es: {
    skip: "Saltar al proyecto",
    navigation: "Navegación del proyecto",
    language: "Idioma",
    breadcrumb: "Migas de pan",
    related: "Proyecto relacionado",
    portfolio: "Portfolio",
    projects: "Todos los proyectos",
    status: "Demo pública activa",
    gateway: "Acceso al proyecto en vivo",
    open: "Ver la web completa",
    repo: "Revisar repositorio",
    back: "Volver al portfolio",
    keepOpen:
      "La aplicación en vivo se abre en una pestaña nueva, por lo que este contexto del portfolio permanece abierto.",
    context: "Qué vas a abrir",
    briefEyebrow: "Resumen del proyecto",
    briefTitle: "Tres cosas que merece la pena saber.",
    detailTitle: "Cómo evaluar el proyecto.",
    find: "Qué encontrarás",
    shows: "Qué demuestra",
    relationship: "Por qué encaja aquí",
    purpose: "Propósito",
    inside: "Dentro del sistema",
    review: "Una ruta útil de revisión",
    boundary: "Límite",
    other: "Continuar al otro laboratorio",
    footer: "Construido como evidencia práctica auditable.",
    privacy: "Privacidad y almacenamiento local",
    projectsCopy: {
      cyberdailylog: {
        title: "CyberDailyLog",
        eyebrow: "Sistema de inteligencia Blue Team",
        statement:
          "De la validación de fuentes a un informe defensivo diario listo para el analista.",
        intro:
          "Una interfaz viva para el pipeline automatizado que sostiene mi proyecto personal de inteligencia de amenazas: novedades cualificadas, salud de fuentes, priorización y evidencia exportable en una superficie revisable.",
        purposeText:
          "Reducir el ruido de la información pública de seguridad a un punto de partida conciso y respaldado por fuentes para el triaje defensivo, sin ocultar actualidad, confianza o metodología.",
        insideItems: [
          "CISA KEV, NVD y FIRST EPSS; seguimiento persistente de CVE",
          "Transiciones de estado, salud de fuentes y degradación explícita",
          "Histórico observado en Sites y exportación JSON/CSV",
          "Cierre comprobado con cobertura CISA + NVD, persistencia e identificador",
        ],
        reviewItems: [
          "Comprobar timestamp y cuórum de fuentes",
          "Abrir una novedad cualificada",
          "Seguir por qué superó el umbral",
          "Revisar la exportación y la evidencia del repositorio",
        ],
        boundaryText:
          "Proyecto defensivo de investigación y aprendizaje. Ayuda a la revisión del analista; no sustituye telemetría interna, enriquecimiento ni decisiones humanas de escalado.",
        metrics: [
          ["v72", "30 dic 2026"],
          ["211", "pruebas del panel"],
          ["20", "recorridos Chromium"],
        ],
        accessTitle: "El sistema real, a un clic",
        accessLead:
          "Esta página es solo un resumen breve. Continúa al dashboard real desplegado para ver la experiencia completa.",
        findText:
          "Un informe defensivo diario, salud de fuentes, histórico observado, listas de seguimiento y exportación JSON/CSV.",
        showsText:
          "Validación de fuentes, ingeniería del panel nativo, normalización de datos, priorización, documentación y entrega bilingüe de producto.",
        relationshipText:
          "Mi principal proyecto de experimentación Blue Team. Convierte el aprendizaje diario en un flujo de analista auditable y que complementa mi práctica en ciberseguridad y análisis de vulnerabilidades.",
        accessItems: [
          ["Dashboard en vivo", "Novedades cualificadas, histórico y salud de fuentes"],
          ["Evidencia pública", "Exportaciones, metodología y repositorio"],
          ["Orden de revisión", "Actualidad → umbral → trazabilidad de fuente"],
        ],
      },
      "austrian-monitor": {
        title: "Austrian Business Cycle Monitor",
        eyebrow: "Sistema de investigación macro",
        statement:
          "Una lente macro transparente para liquidez, crédito y condiciones del ciclo económico.",
        intro:
          "Monitor macroeconómico educativo que automaticé con GitHub Actions. Hoy ABCM es un archivo de solo lectura en ChatGPT Sites y su sucesor, BrangeCycle, está disponible como beta pública.",
        purposeText:
          "Organizar señales macro mediante un marco de economía austriaca, manteniendo la distinción entre datos observados, interpretación y contexto educativo.",
        insideItems: [
          "Pilares de liquidez, crédito y estructura de mercado",
          "Indicadores de actividad productiva y mercados",
          "Actualidad de fuentes y fallbacks visibles",
          "Insights educativos, tooltips y anotaciones",
        ],
        reviewItems: [
          "Empezar por actualidad y salud de fuentes",
          "Comparar los tres pilares analíticos",
          "Revisar las divergencias explícitas",
          "Leer la metodología antes de concluir",
        ],
        boundaryText:
          "Herramienta educativa de monitorización e investigación; no es asesoramiento financiero, motor de predicción ni instrucción para operar.",
        metrics: [
          ["3", "pilares de señal"],
          ["MACRO", "indicadores económicos"],
          ["ARCHIVO", "archivo de solo lectura"],
        ],
        accessTitle: "Abrir el archivo histórico",
        accessLead:
          "Consulta la última edición guardada, sus datos y metodología. ABCM ya no se actualiza.",
        findText:
          "Indicadores macro organizados en torno a liquidez, crédito, actividad productiva y estructura de mercado, con salud de fuentes y metodología visibles.",
        showsText:
          "Desarrollo full-stack de dashboards, integración de APIs, procedencia de datos, fallbacks resilientes e interpretación sin falsa precisión.",
        relationshipText:
          "Un interés personal por la economía austriaca convertido en producto técnico. Demuestra que aplico rigor de datos y criterio de producto más allá de un único ámbito.",
        accessItems: [
          ["Archivo histórico", "Indicadores, señales de ciclo y fuentes de la última edición"],
          ["Evidencia pública", "Metodología, estados de fuentes y repositorio"],
          ["Orden de revisión", "Fechas del archivo → pilares → divergencias"],
        ],
      },
    },
  },
  ca: {
    skip: "Saltar al projecte",
    navigation: "Navegació del projecte",
    language: "Idioma",
    breadcrumb: "Ruta de navegació",
    related: "Projecte relacionat",
    portfolio: "Portfolio",
    projects: "Tots els projectes",
    status: "Demo pública activa",
    gateway: "Accés al projecte en viu",
    open: "Veure el web complet",
    repo: "Revisar repositori",
    back: "Tornar al portfolio",
    keepOpen:
      "L’aplicació en viu s’obre en una pestanya nova, de manera que aquest context del portfolio queda obert.",
    context: "Què obriràs",
    briefEyebrow: "Resum del projecte",
    briefTitle: "Tres coses que val la pena saber.",
    detailTitle: "Com avaluar el projecte.",
    find: "Què hi trobaràs",
    shows: "Què demostra",
    relationship: "Per què encaixa aquí",
    purpose: "Propòsit",
    inside: "Dins del sistema",
    review: "Una ruta útil de revisió",
    boundary: "Límit",
    other: "Continuar a l’altre laboratori",
    footer: "Construït com a evidència pràctica auditable.",
    privacy: "Privacitat i emmagatzematge local",
    projectsCopy: {
      cyberdailylog: {
        title: "CyberDailyLog",
        eyebrow: "Sistema d’intel·ligència Blue Team",
        statement:
          "De la validació de fonts a un informe defensiu diari llest per a l’analista.",
        intro:
          "Una interfície viva per al pipeline automatitzat que sosté el meu projecte personal d’intel·ligència d’amenaces: novetats qualificades, salut de fonts, priorització i evidència exportable en una superfície revisable.",
        purposeText:
          "Reduir el soroll de la informació pública de seguretat a un punt de partida concís i basat en fonts per al triatge defensiu, sense ocultar actualitat, confiança o metodologia.",
        insideItems: [
          "CISA KEV, NVD i FIRST EPSS; seguiment persistent de CVE",
          "Transicions d’estat, salut de fonts i degradació explícita",
          "Històric observat a Sites i exportació JSON/CSV",
          "Tancament comprovat amb cobertura CISA + NVD, persistència i identificador",
        ],
        reviewItems: [
          "Comprovar timestamp i quòrum de fonts",
          "Obrir una novetat qualificada",
          "Seguir per què ha superat el llindar",
          "Revisar l’exportació i l’evidència del repositori",
        ],
        boundaryText:
          "Projecte defensiu de recerca i aprenentatge. Ajuda la revisió de l’analista; no substitueix telemetria interna, enriquiment ni decisions humanes d’escalat.",
        metrics: [
          ["v72", "30 des. 2026"],
          ["211", "proves del tauler"],
          ["20", "recorreguts Chromium"],
        ],
        accessTitle: "El sistema real, a un clic",
        accessLead:
          "Aquesta pàgina és només un resum breu. Continua al dashboard real desplegat per veure l’experiència completa.",
        findText:
          "Un informe defensiu diari, salut de fonts, històric observat, llistes de seguiment i exportació JSON/CSV.",
        showsText:
          "Validació de fonts, enginyeria del tauler natiu, normalització de dades, priorització, documentació i lliurament bilingüe de producte.",
        relationshipText:
          "El meu principal projecte d’experimentació Blue Team. Converteix l’aprenentatge diari en un flux d’analista auditable i que complementa la meva pràctica en ciberseguretat i anàlisi de vulnerabilitats.",
        accessItems: [
          ["Dashboard en viu", "Novetats qualificades, històric i salut de fonts"],
          ["Evidència pública", "Exportacions, metodologia i repositori"],
          ["Ordre de revisió", "Actualitat → llindar → traçabilitat de font"],
        ],
      },
      "austrian-monitor": {
        title: "Austrian Business Cycle Monitor",
        eyebrow: "Sistema de recerca macro",
        statement:
          "Una lent macro transparent per a liquiditat, crèdit i condicions del cicle econòmic.",
        intro:
          "Monitor macroeconòmic educatiu que vaig automatitzar amb GitHub Actions. Ara ABCM és un arxiu de només lectura a ChatGPT Sites i el seu successor, BrangeCycle, està disponible en beta pública.",
        purposeText:
          "Organitzar senyals macro mitjançant un marc d’economia austríaca, mantenint la distinció entre dades observades, interpretació i context educatiu.",
        insideItems: [
          "Pilars de liquiditat, crèdit i estructura de mercat",
          "Indicadors d’activitat productiva i mercats",
          "Actualitat de fonts i fallbacks visibles",
          "Insights educatius, tooltips i anotacions",
        ],
        reviewItems: [
          "Començar per actualitat i salut de fonts",
          "Comparar els tres pilars analítics",
          "Revisar les divergències explícites",
          "Llegir la metodologia abans de concloure",
        ],
        boundaryText:
          "Eina educativa de monitoratge i recerca; no és assessorament financer, motor de predicció ni instrucció per operar.",
        metrics: [
          ["3", "pilars de senyal"],
          ["MACRO", "indicadors econòmics"],
          ["ARXIU", "arxiu de només lectura"],
        ],
        accessTitle: "Obre l’arxiu històric",
        accessLead:
          "Consulta l’última edició desada, les dades i la metodologia. ABCM ja no s’actualitza.",
        findText:
          "Indicadors macro organitzats al voltant de liquiditat, crèdit, activitat productiva i estructura de mercat, amb salut de fonts i metodologia visibles.",
        showsText:
          "Desenvolupament full-stack de dashboards, integració d’APIs, procedència de dades, fallbacks resilients i interpretació sense falsa precisió.",
        relationshipText:
          "Un interès personal per l’economia austríaca convertit en producte tècnic. Demostra que aplico rigor de dades i criteri de producte més enllà d’un únic àmbit.",
        accessItems: [
          ["Arxiu històric", "Indicadors, senyals de cicle i fonts de l’última edició"],
          ["Evidència pública", "Metodologia, estats de fonts i repositori"],
          ["Ordre de revisió", "Dates de l’arxiu → pilars → divergències"],
        ],
      },
    },
  },
} as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function LabPage({ lab }: { lab: LabId }) {
  const [language, setLanguage] = useLanguage();
  const config = labConfig[lab];
  const t = copy[language];
  const project = t.projectsCopy[lab];
  const sibling = t.projectsCopy[config.sibling];
  const isArchive = lab === "austrian-monitor";
  const statusLabel = isArchive
    ? ({ en: "Read-only archive", es: "Archivo de solo lectura", ca: "Arxiu de només lectura" } as const)[language]
    : t.status;



  return (
    <>
      <a className="skip-link" href="#lab-main">
        {t.skip}
      </a>

      <div className="site-shell lab-site-shell">
        <header className="site-header lab-header">
          <Link className="wordmark" href="/" aria-label="JimBLogic — home">
            JimBLogic<span>.</span>
          </Link>

          <div className="lab-header-panel">
            <nav aria-label={t.navigation}>
              <Link href="/#work">{t.projects}</Link>
              <Link href="/">{t.portfolio}</Link>
            </nav>
            <div className="languages" aria-label={t.language}>
              {(["en", "es", "ca"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={language === lang ? "is-active" : ""}
                  aria-pressed={language === lang}
                  onClick={() => setLanguage(lang)}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main id="lab-main" className="lab-main">
          <section className="lab-hero" aria-labelledby="lab-title">
            <div className="lab-copy">
              <div className="lab-breadcrumb" aria-label={t.breadcrumb}>
                <Link href="/">JimBLogic</Link>
                <span aria-hidden="true">/</span>
                <Link href="/#work">Labs</Link>
                <span aria-hidden="true">/</span>
                <span>{config.code}</span>
              </div>

              <div className="lab-status-line">
                <span className="status-dot" aria-hidden="true" />
                {statusLabel}
              </div>
              <p className="eyebrow">{isArchive ? statusLabel : t.gateway} · {project.eyebrow}</p>
              <h1 id="lab-title">{project.title}</h1>
              <p className="lab-statement">{project.statement}</p>
              <p className="lab-intro">{project.intro}</p>
            </div>

            <aside className="lab-access-card" aria-labelledby="lab-access-title">
              <div className="lab-access-topline">
                <span>{config.code}</span>
                <strong><i aria-hidden="true" /> {statusLabel}</strong>
              </div>
              <h2 id="lab-access-title">{project.accessTitle}</h2>
              <p>{project.accessLead}</p>

              <div className="lab-actions lab-actions-prominent">
                <a
                  className="lab-live-launch"
                  href={config.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{statusLabel}</span>
                  <strong>{isArchive ? project.accessTitle : t.open}</strong>
                  <Arrow />
                </a>
                <a
                  className="lab-repo-link"
                  href={config.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.repo} <Arrow />
                </a>
                {isArchive && (
                  <a
                    className="lab-repo-link"
                    href="https://brangecycle.jimblogic.chatgpt.site/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ en: "Open BrangeCycle public beta", es: "Abrir la beta pública de BrangeCycle", ca: "Obrir la beta pública de BrangeCycle" }[language]}
                  </a>
                )}
              </div>
              <p className="lab-new-tab">{t.keepOpen}</p>

              <dl className="lab-metrics">
                {project.metrics.map(([value, label]) => (
                  <div key={label}>
                    <dt>{value}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </section>

          {!isArchive && <section className="lab-brief" aria-labelledby="cdl-proof-title"><CyberDailyLogCase language={language} headingLevel="h2" /></section>}

          <section className="lab-brief" aria-labelledby="lab-brief-title">
            <div className="section-heading compact">
              <p className="eyebrow">{t.briefEyebrow} · {config.code}</p>
              <h2 id="lab-brief-title">{t.briefTitle}</h2>
            </div>

            <div className="lab-brief-grid">
              <article>
                <span>01</span>
                <h3>{t.find}</h3>
                <p>{project.findText}</p>
              </article>
              <article>
                <span>02</span>
                <h3>{t.shows}</h3>
                <p>{project.showsText}</p>
              </article>
              <article>
                <span>03</span>
                <h3>{t.relationship}</h3>
                <p>{project.relationshipText}</p>
              </article>
            </div>
          </section>

          {isArchive ? <section className="lab-method" aria-labelledby="lab-method-title">
            <div className="section-heading compact">
              <p className="eyebrow">{t.context} · {config.code}</p>
              <h2 id="lab-method-title">{t.detailTitle}</h2>
            </div>

            <div className="lab-method-grid">
              <article className="lab-method-purpose">
                <span>01</span>
                <h3>{t.purpose}</h3>
                <p>{project.purposeText}</p>
              </article>
              <article>
                <span>02</span>
                <h3>{t.inside}</h3>
                <ul>
                  {project.insideItems.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
              <article>
                <span>03</span>
                <h3>{t.review}</h3>
                <ol>
                  {project.reviewItems.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </article>
              <aside className="lab-boundary">
                <span>{t.boundary}</span>
                <p>{project.boundaryText}</p>
              </aside>
            </div>
          </section> : <details className="lab-method cdl-advanced-evidence"><summary>{({ en: "Advanced · review process and historical evidence", es: "Avanzado · proceso de revisión y evidencia histórica", ca: "Avançat · procés de revisió i evidència històrica" } as const)[language]}</summary><div className="lab-method-grid"><article><h3>{t.inside}</h3><ul>{project.insideItems.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>{t.review}</h3><ol>{project.reviewItems.map(item => <li key={item}>{item}</li>)}</ol></article></div>
            <section aria-labelledby="closure-evidence">
              <div className="section-heading compact">
                <h2 id="closure-evidence">{closureEvidence[language].title}</h2>
                <p>{closureEvidence[language].text}</p>
                <a className="lab-repo-link" href="https://cyberdailylog.jimblogic.chatgpt.site/api/health" target="_blank" rel="noopener noreferrer">{closureEvidence[language].link} <Arrow /></a>
              </div>
            </section>
          </details>}

          <nav className="lab-next" aria-label={t.related}>
            <a
              href={config.siblingPath}
              aria-label={`${t.other}: ${sibling.title}`}
            >
              <div>
                <span>{t.other}</span>
                <strong>{sibling.title}</strong>
              </div>
              <span className="lab-next-action">
                {sibling.eyebrow} <span aria-hidden="true">→</span>
              </span>
            </a>
          </nav>
        </main>

        <footer className="lab-footer">
          <Link className="wordmark" href="/">
            JimBLogic<span>.</span>
          </Link>
          <div className="footer-centre"><p>{t.footer}</p><Link href="/privacy/">{t.privacy}</Link></div>
          <Link href="/">{t.back} <span aria-hidden="true">→</span></Link>
        </footer>
      </div>
    </>
  );
}
