# Publicación verificada del recorrido profesional · 30 de diciembre de 2026

[English](RECRUITER_PATH_RELEASE_2026-12-30.md) · [Portfolio canónico](https://jimblogic.github.io/) · [Respaldo Sites](https://portfolio.jimblogic.chatgpt.site/) · [Reproducir las pruebas](RECRUITER_PATH_QA.es.md)

Este es un registro de publicación fechado, no un estado de salud en directo. El recorrido presenta el puesto objetivo de SOC junior/Blue Team, el CV y un caso de investigación defensiva fechado antes del material opcional más profundo. El [caso CyberDailyLog](https://jimblogic.github.io/labs/cyberdailylog/) distingue la decisión de diseño de la evidencia que la respalda; no atribuye experiencia laboral en un SOC, cobertura completa de CVE ni remediación.

## Identidad de la publicación

| Destino | Resultado verificado |
|---|---|
| GitHub | [PR #88 fusionada](https://github.com/JimBLogic/jimblogic.github.io/pull/88), código [7b1b2ec](https://github.com/JimBLogic/jimblogic.github.io/tree/7b1b2ec478638787a45e0369414d86f01cb3b906) |
| Pages | [Ejecución #126](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52815459051), validación y despliegue correctos; el indicador en directo coincide con esa revisión |
| Sites | Versión 46, código `28c16674fd4df822f55afb06c86e112d403760ea`, publicada a las 18:44:07 UTC tras verificar Pages |
| Comparación de código | Las 79 rutas de código de Sites coincidían en ruta, modo y blob con el espejo `sites/` de GitHub. 36 archivos compartidos de aplicación; SHA-256 del espejo `c8afe5ab8835a9449b2f7f1574b0e9acccb22a67499cf9614a727a257328b432` |

La versión 45 fue una candidata guardada y no publicada. Las pruebas detectaron un problema de diseño importante pese a superar las comprobaciones funcionales básicas: los botones del CV y del caso quedaban por debajo de la pantalla inicial. El diseño compacto v46 lo corrigió antes de publicar.

## Resultados

| Comprobación | Resultado y alcance |
|---|---|
| Compilación Pages | 10/10 pruebas de espejo y contrato del recorrido, 13/13 de privacidad y afirmaciones, 13 resultados estáticos, todas superadas |
| Compilación Sites | Lint, TypeScript (comprobación independiente sin emitir archivos), compilación del Worker, 5 pruebas de respuestas renderizadas y pruebas existentes de privacidad/dependencias/código superadas |
| Navegador | [Ejecución final de CI](https://github.com/JimBLogic/jimblogic.github.io/actions/runs/52814868808): 30/30 recorridos, 90 mediciones de diseño, 60 comprobaciones repetidas de imágenes visibles; cero errores HTTP locales, peticiones externas o errores de página |
| Dispositivos | 320, 360, 390, 768 y 1440 píxeles CSS × EN/ES/CA × dos preferencias de color del sistema; el sitio utiliza una paleta oscura fija, no un selector de tema. Solo emulación de Chromium |
| Controles seleccionados | Acciones principales ≥44 px; contraste mínimo de pares representativos de texto/fondo 13,63:1. Foco nativo mediante teclado y controles Avanzados verificados |
| Privacidad | Sin cookies ni almacenamiento inicialmente en el contexto estático nuevo; tras la elección explícita solo la clave de idioma; ninguna petición externa del navegador |
| Enlaces | 65/68 destinos públicos únicos devolvieron HTTP 200 tras redirecciones normales; 3 no concluyentes (timeout o límites de acceso), ningún 404/410. 36/37 destinos de formación accesibles; esto no autentica credenciales |
| En directo | Ambos orígenes sirvieron las 5/5 rutas, canónicas de Pages correctas y el texto del nuevo caso. Los tres PDF originales coincidieron exactamente. Ocho recursos PDF/imagen/icono de Sites coincidieron byte a byte con el código. 37 referencias formativas; código e instantánea histórica intactos |
| Navegador en directo | Ambos orígenes probados independientemente en 1363×936, EN/ES/CA, ancla nativa, Avanzado opcional, evidencia histórica y navegación Atrás. Sin desbordamiento horizontal medido |

### Geometría: antes y después

Son posiciones medidas en los perfiles indicados, no tiempos de lectura humana simulados.

| Perfil | Antes | Final |
|---|---|---|
| 360×740, primera candidata | El caso comienza a 896–943 px; el CV a 962–1.009 px | ambos controles terminan como máximo a 499 px, EN/ES/CA |
| 1363×936, escritorio en directo | CV a 804 px; título del recorrido a 2.312 px | CV a 441 px en ambos orígenes; título a 968 px en EN/ES o 988 px en CA |
| 1440×900, matriz final | — | ambos controles terminan a 568 px |

La comparación local con 0fdc630 y el mismo archivo de bloqueo de dependencias de Next arrojó +1,43 % de bytes JS/CSS gzip-9 referenciados inicialmente en portada (208.931→211.911), +1,22 % en el caso (197.788→200.200) y +1,95 % en todos los JS/CSS emitidos (240.902→245.597). Es un tamaño comprimido determinista, **no una medición de velocidad real**.

## Límites

Sin cambios en las credenciales, recursos PDF/imagen públicos, instantánea almacenada de CVE ni archivos de bloqueo. Sin nueva recopilación ni tareas programadas. El caso usa evidencias v72 fechadas; salir de la muestra no equivale a remediación. El portfolio es una demostración personal de investigación defensiva, no un SIEM ni un servicio SOC empresarial. La matriz de navegador y los controles de contraste seleccionados no constituyen una prueba de dispositivos físicos ni una certificación completa de accesibilidad.
