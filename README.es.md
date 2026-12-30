# JimBLogic — portfolio de ciberseguridad

[English](README.md)

**Candidato a SOC junior / Blue Team · Inteligencia de amenazas · Fundamentos de Linux y nube**

Portfolio multilingüe (inglés, español y catalán) de Jaime Ramsden de Frutos, con documentación reproducible de proyectos, prácticas autorizadas en laboratorio, evidencias de formación verificadas y trayectoria profesional. Está concebido para una revisión técnica y no como un simple listado de herramientas.

[**Portfolio — GitHub Pages (URL de producción)**](https://jimblogic.github.io/) · [Copia de respaldo / vista previa (Sites)](https://portfolio.jimblogic.chatgpt.site/) · [CV](https://jimblogic.github.io/documents/Jaime-Ramsden-de-Frutos-CV.pdf) · [Formación y certificados](https://jimblogic.github.io/certifications/) · [Perfil de GitHub](https://github.com/JimBLogic)

## Empieza aquí: revisión profesional en 60 segundos

1. Abre el [portfolio](https://jimblogic.github.io/) para conocer mi perfil y el puesto al que aspiro; puedes acceder directamente al CV mediante el enlace anterior.
2. Abre el [caso práctico de CyberDailyLog](https://jimblogic.github.io/labs/cyberdailylog/) para entender un problema defensivo concreto, la decisión de diseño y el resultado verificado.
3. Prueba el [panel en directo](https://cyberdailylog.jimblogic.chatgpt.site/) para consultar la edición actual. La [evidencia de publicación v72, del 30 de diciembre de 2026](https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.es.md) registra 211 pruebas del panel, 20 recorridos en Chromium, 145 archivos de código compartido coincidentes y observaciones intactas para la misma generación. Esto demuestra una presentación consciente de la procedencia de los datos y su validación, no la operación de un SOC empresarial ni la remediación de los CVE de la muestra.

## Proyectos seleccionados

| Proyecto | Alcance y evidencias |
|---|---|
| **[CyberDailyLog](https://cyberdailylog.jimblogic.chatgpt.site/)** | Inteligencia defensiva, procedencia de las fuentes y priorización de CVE. [Caso práctico](https://jimblogic.github.io/labs/cyberdailylog/) · [Código fuente](https://github.com/JimBLogic/CyberDailyLog). La instantánea incluida en este portfolio es histórica; abre el panel en directo para consultar las ediciones actuales. |
| **[Defensive Homelab](https://github.com/JimBLogic/defensive-homelab-blue-team)** | Experimentos reproducibles de monitorización y refuerzo de seguridad. [Validación piloto en WSL2](https://github.com/JimBLogic/defensive-homelab-blue-team/pull/14) · [Evidencias y límites de FS-001](https://github.com/JimBLogic/defensive-homelab-blue-team/pull/18). El despliegue en Raspberry Pi y el ejercicio 001 completo siguen sin verificar. |
| **[Firmware Integrity Baseline](https://github.com/JimBLogic/firmware-integrity-baseline)** | Una [demostración en Python sin conexión](https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/experiments/synthetic-comparison/README.md) compara dos registros ficticios de firmware. No recopila datos del dispositivo. Las comprobaciones físicas siguen pendientes. [Español](https://github.com/JimBLogic/firmware-integrity-baseline/blob/main/README.es.md). |
| **[BrangeCycle](https://brangecycle.jimblogic.chatgpt.site/)** | Análisis educativo de datos macroeconómicos, actualidad de indicadores y procedencia. Su [predecesor ABCM](https://github.com/JimBLogic/AustrianBusinessCycleMonitor) sigue siendo una investigación histórica, no un servicio de asesoramiento sobre inversiones. |
| **Portfolio / [Laboratorio 3D interactivo](https://lab.jimblogic.chatgpt.site/)** | Publicación multilingüe, privacidad desde el diseño, validación local de código fuente y un entorno interactivo opcional de aprendizaje. |
| **[SatsIsfactory](https://github.com/JimBLogic/SatsIsfactory)** | Investigación experimental con Bitcoin Regtest, Lightning, datos sintéticos locales de Nostr y pruebas en Rust. Consulta el [mapa de evidencias](https://github.com/JimBLogic/SatsIsfactory/blob/main/docs/evidence-map.md) para distinguir lo demostrado de lo aún no verificado. Sin fondos reales ni arbitraje en producción. |

## Evidencias profesionales

Graduado del bootcamp de Ciberseguridad, Hacking Ético y Cloud de UpgradeHub (350 horas). Abierto a puestos junior de SOC, Blue Team / inteligencia de amenazas y ciberseguridad, con formación adicional en seguridad en la nube y laboratorios autorizados.

- [Diploma de UpgradeHub](public/documents/UpgradeHub-Cert.pdf) · [Explorador de certificados](https://jimblogic.github.io/certifications/) · [TryHackMe](https://tryhackme.com/p/JimBLogic).
- AWS CLF-C02 en preparación; AIF-C01 realizado sin superar el examen. Las insignias formativas de AWS no son certificaciones oficiales de AWS.
- La [revisión de afirmaciones profesionales](docs/PROFESSIONAL_CLAIMS_AUDIT.md) recoge las evidencias históricas y sus límites explícitos. Los laboratorios guiados y la investigación sintética no acreditan experiencia laboral profesional en un SOC.

## Inicio rápido

Requisitos: Git, Node.js **22.13 o posterior** y npm. Antes de continuar, comprueba los requisitos: `git --version`, `node --version` y `npm --version`. Utiliza el archivo de bloqueo de dependencias del repositorio.

```bash
git clone https://github.com/JimBLogic/jimblogic.github.io.git
cd jimblogic.github.io
npm ci
npm run dev
```

Abre `http://localhost:3000`. Windows PowerShell, Linux y macOS pueden ejecutar estos comandos si tienen instalados los requisitos; la compilación específica de Sites utiliza Bash y debe seguir las [instrucciones del adaptador](docs/COMPATIBILITY.md).

### Validar o reproducir el resultado estático de compilación

```bash
npm run verify:mirror
npm run start
```

El control ejecuta el análisis estático, la comparación byte a byte del código compartido, las pruebas de privacidad y de afirmaciones profesionales, una comprobación de regresión histórica de la versión mínima de dependencias del framework, una compilación de producción y la validación del resultado estático. Consulta [desarrollo y validación](docs/DEVELOPMENT.md) para los comandos individuales. El script de inicio sirve los archivos generados en `out/` y puede descargar la utilidad de servicio declarada si todavía no está disponible.

Opcional: [reproduce las pruebas de navegador del recorrido profesional](docs/RECRUITER_PATH_QA.es.md).

[Publicación verificada del recorrido profesional, 30 de diciembre de 2026](docs/RECRUITER_PATH_RELEASE_2026-12-30.es.md).

## Mapa del repositorio

| Ruta | Finalidad |
|---|---|
| [`app/`](app/) | Rutas, textos, SEO y estilos de Next.js |
| [`lib/`](lib/) | Presentación compartida, validación de datos, situación profesional y preferencias locales |
| [`public/`](public/) | Evidencias e imágenes públicas e histórico de datos incluido |
| [`sites/`](sites/) | Réplica del código fuente y adaptador de Sites compatible con Cloudflare |
| [`scripts/`](scripts/) · [`tests/`](tests/) | Comprobaciones y pruebas reproducibles |
| [`docs/`](docs/) | Arquitectura, compatibilidad, despliegue y notas históricas de auditoría |
| [`infra/nginx/`](infra/nginx/) · [Dockerfile](Dockerfile) | Alojamiento propio opcional |
| [Flujo de trabajo de Pages](.github/workflows/deploy-pages.yml) | Flujo de publicación manual; valida y publica la revisión seleccionada de main cuando Actions está disponible |

## Despliegue y documentación

| Destino | Estado |
|---|---|
| [GitHub Pages](https://jimblogic.github.io/) | Portfolio canónico de producción. Consulta [el indicador de publicación en directo](https://jimblogic.github.io/release.json) para conocer la revisión desplegada. |
| [ChatGPT Sites](https://portfolio.jimblogic.chatgpt.site/) | Entorno público de preproducción y respaldo. Las versiones del alojamiento se registran por separado de Pages. |
| Local/Docker | Exportación estática portátil de Next.js; [guía de alojamiento propio](docs/DEPLOYMENT.md). |

El repositorio público de GitHub conserva el código fuente y las instrucciones de compilación. Los archivos compartidos de la aplicación deben coincidir con la réplica de Sites; los adaptadores de alojamiento se mantienen separados. Un commit no es un despliegue. **Publicación histórica verificada, 29 de diciembre de 2026:** [ejecución de Pages #121](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52573071608). El respaldo correspondiente en aquel momento era Sites v40. El [release.json](https://jimblogic.github.io/release.json) en directo identifica la revisión desplegada actualmente. La publicación histórica de privacidad y SEO del 30 de diciembre queda registrada en la [ejecución de Pages #123](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52714532595), completada correctamente, con su respaldo correspondiente en Sites v42. Consulta el [procedimiento de publicación](docs/DEPLOYMENT.md), el [registro de verificación de la revisión del portfolio](docs/PORTFOLIO_CURATION_2026-12-29.md) y el [registro de la publicación anterior](docs/RELEASE_CANDIDATE_2026-12-29.md).

- [Revisión y validación del portfolio del 26 de diciembre](docs/PORTFOLIO_REVIEW_2026-12-26.md)
- [Arquitectura y rutas públicas estables](docs/ARCHITECTURE.md)
- [Desarrollo y validación](docs/DEVELOPMENT.md)
- [Despliegue y reversión](docs/DEPLOYMENT.md)
- [Compatibilidad y contrato de sincronización](docs/COMPATIBILITY.md)
- [Auditoría histórica de privacidad](docs/PRIVACY_AUDIT.md) · [Aviso de privacidad actual](https://jimblogic.github.io/privacy/)
- [Contribuir](CONTRIBUTING.md) · [Comunicación de problemas de seguridad](SECURITY.md)

## Licencia y reutilización

La [licencia MIT](LICENSE) se aplica al software original del portfolio y a su documentación técnica asociada. Este repositorio no concede ninguna licencia adicional sobre currículos personales, cartas de presentación, fotografías, certificados, logotipos de terceros, datos externos ni marcas registradas: respeta los derechos, la atribución y los permisos aplicables. No copies identidades ni credenciales a una bifurcación del repositorio. Revisa las licencias propias de las dependencias. Consulta la [atribución y avisos de terceros](docs/THIRD_PARTY_NOTICES.md#español) para conocer las fuentes de recursos verificadas y los derechos pendientes.
