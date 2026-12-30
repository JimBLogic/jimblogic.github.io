# Recorrido profesional: evidencias y pruebas de navegador reproducibles

[English](RECRUITER_PATH_QA.md) · [Portfolio](https://jimblogic.github.io/) · [Caso práctico](https://jimblogic.github.io/labs/cyberdailylog/)

## ¿Qué se comprueba?

Una persona debería poder comprender el puesto al que aspiro, abrir el CV y ver un ejemplo de investigación defensiva sin leer una larga explicación técnica. El caso separa el problema observado, la decisión de diseño y el resultado fechado. El ejemplo histórico original sigue disponible en un desplegable Avanzado opcional. El [registro de publicación v72 de CyberDailyLog](https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72.es.md) es una evidencia inmutable, no el estado actual del panel.

Este repositorio contiene los dos adaptadores de alojamiento y un flujo de pruebas de navegador de solo lectura; el sitio canónico continúa siendo GitHub Pages.

## Reproducir

Comprueba primero los requisitos: Git, Node.js 22.13 o posterior, npm, Python 3 y una compilación compatible de Chromium. Utiliza una copia nueva y el archivo de bloqueo de dependencias de Node.

```bash
git --version
node --version
npm --version
python --version
npm ci
npm run verify:mirror
```

Para las pruebas opcionales de navegador, crea un entorno virtual de Python y utiliza la versión exacta de Playwright del [flujo de CI](../.github/workflows/portfolio-browser.yml). En Linux/macOS:

```bash
python3 -m venv .venv-browser
.venv-browser/bin/python -m pip install playwright==1.62.0
.venv-browser/bin/python -m playwright install chromium
.venv-browser/bin/python scripts/browser-qa.py
```

En Windows PowerShell, utiliza el lanzador de Python instalado y el ejecutable del entorno virtual:

```powershell
py -3 --version
py -3 -m venv .venv-browser
.\.venv-browser\Scripts\python.exe -m pip install playwright==1.62.0
.\.venv-browser\Scripts\python.exe -m playwright install chromium
.\.venv-browser\Scripts\python.exe scripts/browser-qa.py
```

Si Chromium requiere bibliotecas del sistema, consulta la [documentación oficial de instalación de navegadores de Playwright](https://playwright.dev/python/docs/browsers). El ejecutor de CI utiliza su instalación de dependencias compatible con Linux; el script nunca instala dependencias del sistema ni modifica ninguna web desplegada.

## Qué exigen las pruebas

- Cuatro anchuras habituales (360, 390, 768 y 1440 píxeles CSS) más 320 px para comprobar la redistribución, inglés/español/catalán y ambas preferencias de color del sistema.
- En anchuras habituales, el puesto, el enlace al caso verificado y el CV deben estar accesibles en la primera pantalla. A 320 px, el contenido debe redistribuirse sin desbordamiento horizontal de la página; no se exige que todo entre en la primera pantalla.
- Activación nativa mediante teclado, foco en el ancla dentro de la misma pestaña, estado de Avanzado opcional, enlaces a evidencias fijadas y tamaño mínimo de determinados controles.
- Servidor estático exclusivamente local, ninguna petición externa del navegador, ninguna cookie ni almacenamiento inesperados al cargar por primera vez y solo la preferencia lingüística elegida explícitamente a continuación.
- Contraste de pares concretos de texto/fondo y carga de imágenes visibles. Estas pruebas no constituyen una auditoría WCAG completa, una implementación de temas claro/oscuro, una prueba en dispositivos físicos ni una medición de velocidad.

La prueba lee el resultado generado `out/` y cierra sus contextos aislados y el servidor HTTP local. El Worker de Sites tiene comprobaciones independientes de compilación y respuestas renderizadas. La publicación requiere verificar el identificador de versión en directo, la coincidencia del código y los enlaces y recursos públicos. Consulta [Compatibilidad](COMPATIBILITY.md) y [Despliegue](DEPLOYMENT.md).

## Interpretar los fallos

Que falte un navegador o una dependencia es un fallo del entorno, no una prueba de error en la aplicación. La ausencia del CV o enlace al caso, un cambio de idioma incorrecto, un desbordamiento o una petición inesperada hacen fallar la candidata. Investiga con la anchura y el idioma exactos del registro de CI; no rebajes un umbral solo para informar de PASS. El recorrido de 60 segundos es una intención de diseño y no un estudio cronometrado con reclutadores.
