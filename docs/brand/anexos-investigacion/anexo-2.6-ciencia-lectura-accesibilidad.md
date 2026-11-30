> **Borrador de trabajo.** Las cifras de este anexo solo son citables si aparecen en [`../investigacion.md`](../investigacion.md). La sección 14.1 de ese documento lista las correcciones que la revisión independiente aplicó a este borrador; **no las incorpora este archivo**.

# 2.6 Ciencia de la lectura infantil, tipografía, accesibilidad y gamificación sana

Fecha de la investigación: 2026-11-30. Alcance: evidencia internacional (no hay datos de Guatemala en este tema; ver Vacíos).
Convención de estado de enlaces: `[verificado]` = abrí la URL (o su API oficial) y contiene el dato; `[parcial]` = abrí la fuente pero solo vi resumen/abstract o parte del texto; `[no verificado]` = no se pudo abrir o el dato no se encontró en ella.

## 1. Resumen

1. **No existe una fuente tipográfica universalmente superior para dislexia.** El meta-análisis más reciente (Azzarello et al., *Annals of Dyslexia*, 2026: 15 estudios, 91 tamaños de efecto, N = 688) halla efecto nulo de las fuentes "para dislexia" (OpenDyslexic, Dyslexie) frente a Arial/Times: g = -0,04, IC95 % [-0,15; 0,07]. Confianza: alta en que OpenDyslexic y Dyslexie no aportan ventaja; media-baja sobre qué sí ayuda.
2. **Lexend y Atkinson Hyperlegible:** no encontré estudio revisado por pares que demuestre su beneficio (Lexend: solo afirmaciones del proyecto y una tesis doctoral no verificada; Atkinson: pruebas internas del Braille Institute no publicadas). Son candidatas por diseño y licencia, no por evidencia de eficacia.
3. **Lo que sí tiene respaldo más consistente:** tamaño de letra suficiente en lectores iniciales (Katzir 2013: en 2.º grado la letra menor y las líneas más largas bajaron la comprensión; en 5.º grado la letra menor no la bajó), y evitar cursivas/subrayado/justificado (guías, evidencia más débil). El espaciado entre letras tiene resultados contradictorios (Zorzi 2012 a favor; Galliussi 2020 y Marinus 2016 en contra o matizados).
4. **Licencias:** Lexend, Atkinson Hyperlegible (y Next), Andika, Nunito y OpenDyslexic son SIL OFL 1.1 (verificado en el repositorio google/fonts y en el de OpenDyslexic). Peso: de ~35 KB a ~2 MB para el paquete completo; ninguna opción compromete el presupuesto de 30 MB.
5. **WCAG 2.2 AA relevante verificada en w3.org:** 1.4.1, 1.4.3 (4,5:1), 1.4.4 (200 %), 1.4.10, 1.4.11 (3:1), 1.4.12, 2.5.8 (24×24 CSS px), 2.2.1, 3.3.1, 3.3.3. Los colores de Literal/Inferencial/Crítico no pueden ser el único portador del significado (1.4.1).
6. **Gamificación:** el meta-análisis de Sailer y Homner (2020) halla efectos pequeños y positivos, pero inestables en motivación y conducta; Hanus y Fox (2015) hallaron peores motivación, satisfacción y nota final en un curso con insignias y ranking. Deci et al. (1999, 128 estudios) muestran que las recompensas tangibles esperadas reducen la motivación intrínseca, y la retroalimentación positiva verbal la aumenta (d = 0,33). Evidencia sobre rachas: casi inexistente en revistas revisadas (hay un working paper sin revisión).
7. **Mentalidad de crecimiento:** efectos pequeños y disputados (Sisk 2018: "débiles"; Yeager 2019: mejora en estudiantes de bajo rendimiento). No fundamentar el producto en ella; usarla solo como estilo de mensaje.
8. Gran parte de las cifras de pantalla pequeña/baja calidad y de tamaños por edad en Guatemala **no se pudieron verificar** (ver Vacíos). La guía BDA 2023 no se pudo abrir (HTTP 403): sus recomendaciones aparecen solo por fuentes secundarias.

---

## 2. Hallazgos

### Bloque A. Tipografía y legibilidad

### H1. Las fuentes "para dislexia" no mejoran la lectura (meta-análisis 2026)
- **Hallazgo:** Sin efecto consistente de OpenDyslexic/Dyslexie vs. fuentes estándar en velocidad ni precisión; ciertos rasgos tipográficos podrían ayudar a la legibilidad, pero las fuentes especializadas no dan beneficio sustancial.
- **Dato:** 15 estudios, 91 tamaños de efecto, N = 688; modelo de efectos aleatorios; g = -0,04, IC95 % [-0,15; 0,07], z = -0,67, p = 0,5.
- **Población:** niños/estudiantes con dislexia en los estudios incluidos (edades y lenguas varían; no se detallaron en el abstract).
- **Territorio:** estudios internacionales; no hay datos específicos de español de Guatemala.
- **Año:** publicado en línea 31-jul-2026 (vol. 76, nº 3, oct-2026); aceptado 20-jul-2026.
- **Fuente:** Azzarello, Paek, Hodge, Jameson y Lewis, *Annals of Dyslexia* 76(3):635-657, DOI 10.1007/s11881-026-00389-8. https://strathprints.strath.ac.uk/97732/ `[verificado]` (abstract); abstract duplicado en Europe PMC (PMID 42536336) `[verificado]`. El PDF de manuscrito (https://strathprints.strath.ac.uk/97732/1/Azzarello-etal-AD-2026-Does-font-improve-reading-in-dyslexic-children-meta-analysis.pdf) no se pudo leer (flujo binario comprimido): `[no verificado]` para moderadores y estudios incluidos.
- **Metodología:** meta-análisis de efectos aleatorios.
- **Limitaciones:** solo población con dislexia; resultados de lectura (velocidad/precisión), no comprensión ni motivación; no prueba que ciertas fuentes de propósito general (Lexend, Atkinson) sean mejores o peores.
- **Implicación para LectoApp:** no adoptar OpenDyslexic/Dyslexie por defecto "por accesibilidad"; esa decisión no tiene respaldo empírico.

### H2. OpenDyslexic: sin beneficio y con rechazo en preferencia
- **Hallazgo:** Wery y Diliberto no hallaron mejora en tasa ni precisión (individual ni grupal) con OpenDyslexic vs. Arial y Times New Roman, y ningún participante la prefirió. Rello y Baeza-Yates (2013): sin diferencia de legibilidad respecto a fuentes estándar; se prefirieron Verdana y Helvetica.
- **Dato:** Wery y Diliberto: diseño de caso único con alternancia de tratamientos, escolares de primaria con dislexia (n no verificado). Rello y Baeza-Yates: 48 participantes con dislexia, 12 fuentes, seguimiento ocular.
- **Población:** niños de primaria con dislexia (Wery); adultos/jóvenes con dislexia, hispanohablantes (Rello; el idioma de la muestra no lo verifiqué).
- **Territorio:** EE. UU. (Wery); España (Rello, por el equipo, no verificado en el texto).
- **Año:** Wery y Diliberto, en línea 2016, *Annals of Dyslexia* 67(2):114-127 (2017); Rello y Baeza-Yates, ASSETS 2013.
- **Fuente:** https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233 `[no verificado]` (solo vi el resumen por búsqueda web, no abrí la URL). Rello: DOI 10.1145/2513383.2513447 `[no verificado]` (solo resúmenes secundarios).
- **Metodología:** experimento de caso único (Wery); experimento con seguimiento ocular (Rello).
- **Limitaciones:** muestras pequeñas; caso único no generalizable; mi lectura de ambas es secundaria.
- **Implicación para LectoApp:** refuerza H1. Mantener OpenDyslexic, a lo sumo, como opción voluntaria (decisión del cliente), nunca como predeterminada.

### H3. Dyslexie: el posible beneficio se atribuye al espaciado, no a la forma de las letras
- **Hallazgo:** Marinus et al. (2016): +7 % de palabras por minuto en Dyslexie vs. Arial con espaciado estándar; al igualar el espaciado de Arial, la diferencia dejó de ser significativa. Kuster et al. (2018): Dyslexie "ni beneficia ni impide" la lectura; la mayoría prefirió Arial.
- **Dato:** Marinus: 39 lectores de bajo progreso en inglés, 4 textos. Kuster: Exp. 1 n = 170 niños con dislexia; Exp. 2 n = 102 con dislexia y 45 sin dislexia.
- **Población:** niños lectores de bajo progreso / con dislexia (Países Bajos, Australia).
- **Territorio:** Países Bajos (Kuster, neerlandés), Australia (Marinus, inglés).
- **Año:** Marinus 2016 (*Dyslexia* 22(3):233-244, DOI 10.1002/dys.1527); Kuster en línea dic-2017, vol. 68 (2018), DOI 10.1007/s11881-017-0154-6.
- **Fuente:** Marinus https://researchers.mq.edu.au/en/publications/a-special-font-for-people-with-dyslexia-does-it-work-and-if-so-wh/ `[verificado]` (resumen); Kuster https://pmc.ncbi.nlm.nih.gov/articles/PMC5934461 `[verificado]` (resumen).
- **Metodología:** experimentos de lectura en voz alta con condiciones de fuente.
- **Limitaciones:** otras lenguas y sistemas ortográficos que el español; sin medida de comprensión en estos estudios.
- **Implicación para LectoApp:** el espaciado es la variable plausible; tratarla como ajuste opcional (H4), no como "fuente especial".

### H4. Espaciado entre letras: resultados contradictorios
- **Hallazgo:** Zorzi et al. (2012): un espaciado extra-grande entre letras mejoró la lectura de niños con dislexia "sin entrenamiento". Galliussi et al. (2020): el espaciado entre letras más amplio redujo ligeramente la velocidad (más con espaciado entre palabras por defecto), sin mejora general, ni en niños con dislexia ni sin ella; la forma de letra no tuvo efecto.
- **Dato:** Zorzi: "muestra grande no seleccionada" de niños italianos y franceses con dislexia (n exacto no capturado). Galliussi: 128 niños italianos de 1.º de secundaria (64 con dislexia, 64 controles; edad media 12,4 ± 1); ganancia en el subgrupo disléxico con mayor espaciado entre palabras < 0,20 sílabas/s, juzgada irrelevante en la práctica. Una cifra periodística (≈ +20 % velocidad, doble de precisión) para Zorzi la vi solo en prensa: `[no verificado]`, no usar.
- **Población:** niños de 8-14 años (Zorzi, por prensa) y ~12 años (Galliussi).
- **Territorio:** Italia y Francia.
- **Año:** Zorzi 2012 (*PNAS* 109(28):11455-11459); Galliussi 2020 (*Annals of Dyslexia* 70(1):141-152, DOI 10.1007/s11881-020-00194-x).
- **Fuente:** Zorzi https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:22665803%20AND%20SRC:MED&resultType=core&format=json `[verificado]` (abstract, PMID 22665803); Galliussi https://pmc.ncbi.nlm.nih.gov/articles/PMC7188700 `[verificado]`.
- **Metodología:** experimentos de lectura en voz alta (ortografías transparentes: italiano; el español también es relativamente transparente, pero eso no se probó aquí).
- **Limitaciones:** diferencias de edad, texto y cantidad de espaciado explican parte de la discrepancia (según Galliussi); no se midió comprensión.
- **Implicación para LectoApp:** no imponer espaciado ampliado a todos. Ofrecer "espaciado de lectura" como opción del estudiante/docente y evaluarlo en piloto local.

### H5. Lexend: diseño por hipótesis; sin estudio revisado por pares localizado
- **Hallazgo:** Lexend se diseñó con la hipótesis de que la expansión del espaciado y las variantes de anchura (Deca, Exa, Giga...) mejoran la fluidez. No localicé publicación revisada por pares que lo demuestre. Hay una tesis doctoral (EdD, Azusa Pacific University) de Shaver-Troup según Google Design; no la abrí ni confirmé sus resultados.
- **Dato:** ninguno verificable de eficacia. Un blog de Adobe cita porcentajes de ganancia atribuidos a un post de 2022, sin estudio: `[no verificado]`, no usar.
- **Población / Territorio / Año:** no aplica (sin estudio verificado). Fecha de inclusión en Google Fonts: 2021-03-09.
- **Fuente:** metadatos https://raw.githubusercontent.com/google/fonts/main/ofl/lexend/METADATA.pb `[verificado]`; afirmaciones de eficacia: https://design.google/library/lexend-readability `[no verificado]` (apareció en búsqueda, no la abrí).
- **Metodología:** n/a.
- **Limitaciones:** ausencia de evidencia no es evidencia de ausencia; tampoco hay evidencia de daño.
- **Implicación para LectoApp:** válida como candidata por legibilidad de diseño, licencia y peso, pero no vender públicamente "científicamente demostrada".

### H6. Atkinson Hyperlegible: diseñada para baja visión; eficacia sin publicar
- **Hallazgo:** Diseñada por el Braille Institute para baja visión (distingue caracteres confundibles). No encontré estudio revisado por pares sobre su eficacia. La encuesta de Readability Group (2.022 participantes, 20 fuentes) la sitúa en 62 % (cerca del grupo superior, tras SF Pro 69 %, Segoe UI 65 %, BBC Reith Sans 64 %, Verdana 64 %); cifras secundarias.
- **Dato:** 62 % (Atkinson), 12 % (OpenDyslexic), 22 % (Comic Sans y Dyslexie), según la encuesta; el método y la definición del porcentaje no están descritos en la página.
- **Población:** 2.022 participantes; subgrupos: rasgos fonéticos de dislexia (n = 253), mala visión de cerca (n = 372).
- **Territorio:** no especificado.
- **Año:** presentada en Axe Con 2021; la página dice que el conjunto de datos completo se publicaría después; no verificado.
- **Fuente:** https://github.com/thibaudcolas/readability-group-survey `[parcial]` (espejo de terceros del resumen; no el estudio original).
- **Metodología:** encuesta/prueba en línea (método no descrito).
- **Limitaciones:** no revisada por pares, método opaco, la familiaridad con las fuentes del sistema favorece a SF Pro/Segoe; no incluye Lexend regular.
- **Implicación para LectoApp:** Atkinson es candidata razonable; tratar el 62 % como indicio, no como prueba.

### H7. Comic Sans y Andika: sin evidencia sólida; las guías y las encuestas se contradicen
- **Hallazgo:** Según la encuesta de Readability Group, Comic Sans puntuó 22 % (entre las peores). La guía de estilo de la BDA 2023 la incluye entre sans serif aceptables según un resumen secundario. No localicé estudios revisados por pares sobre Andika (diseñada por SIL para lectores principiantes y alfabetización; esa afirmación de diseño no la verifiqué en la fuente).
- **Dato:** ver arriba; ninguno robusto.
- **Población / Territorio / Año:** n/a.
- **Fuente:** Readability Group (H6) `[parcial]`; BDA: ver H8 `[no verificado]`; licencia/metadatos de Andika: https://raw.githubusercontent.com/google/fonts/main/ofl/andika/METADATA.pb `[verificado]`.
- **Metodología / Limitaciones:** n/a; toda inferencia sobre Comic Sans/Andika es especulativa.
- **Implicación para LectoApp:** no usar Comic Sans "porque ayuda en dislexia"; Andika solo como candidata a prueba.

### H8. Guía de estilo de la British Dyslexia Association (BDA) 2023: contenido no verificado en primaria
- **Hallazgo:** El PDF oficial "Dyslexia Style Guide 2023" existe (la BDA lo lista), pero devolvió HTTP 403 al abrirlo (WebFetch y curl). Un resumen secundario de la búsqueda indica: sans serif (p. ej. Arial, Comic Sans), 12-14 pt, espaciado extra de caracteres y línea, evitar subrayado y cursiva (usar negrita), fondos crema/pastel en lugar de blanco puro, alineación a la izquierda sin justificar, evitar columnas múltiples. Otras fuentes secundarias (Dyslexia Scotland) dicen que el interlineado ideal 1,5 es preferencia personal y que no hay ventaja consistente de sans serif sobre serif frente al espaciado.
- **Dato:** 12-14 pt (guía vía secundaria); interlineado 1,5 (Dyslexia Scotland / Ulster, secundarias).
- **Población:** adultos y lectores con dislexia en contexto de documentos; no específico de niños ni de pantallas móviles.
- **Territorio:** Reino Unido.
- **Año:** edición 2023 (la última vista en búsqueda); puede haber una edición más reciente no localizada.
- **Fuente:** https://cdn.bdadyslexia.org.uk/uploads/documents/Advice/style-guide/BDA-Style-Guide-2023.pdf `[no verificado]` (403). Páginas web BDA relacionadas devolvieron 404 `[no verificado]`.
- **Metodología:** guía de buenas prácticas de una organización, no un estudio; muchas de sus recomendaciones se basan en práctica y preferencia, y la evidencia experimental sobre ellas es mezclada (H1-H4).
- **Limitaciones:** no citar números de la BDA como "oficiales" hasta abrir el PDF.
- **Implicación para LectoApp:** usarla como lista de comprobación de práctica común, no como prueba.

### H9. Tamaño de letra y longitud de línea en niños: Katzir 2013 y Hughes y Wilkins 2000
- **Hallazgo:** En 2.º grado, la letra menor (-20 %) y las líneas más largas (+20 %) bajaron la comprensión; el interlineado reducido no tuvo efecto significativo. En 5.º grado, la letra menor mejoró la comprensión; línea e interlineado sin efecto. Hughes y Wilkins (2000): niños de 5-7 años leyeron más rápido con letra mayor; la edad de 8-11 años no se vio afectada en velocidad (por resumen secundario); los errores fueron más frecuentes con tipografía más pequeña en todas las edades (secundario).
- **Dato:** Katzir: comprensión (proporción correcta) 2.º grado 0,79 (letra menor) vs. 0,87 (estándar), p < ,05; líneas largas 0,74 vs. 0,87, p < ,01. 5.º grado 0,91 vs. 0,81, p < ,01. Línea base 2.º grado: 20 pt, 4,2 pulgadas, doble espacio; 5.º: 13 pt, 4,6 pulgadas, interlineado 1,5 (impresión).
- **Población:** 45 niños de 2.º (edad media 7,5) y 45 de 5.º (10,5) en escuelas de Israel (la página dice "100 niños" en el abstract y 90 en el método; discrepancia interna del propio artículo). Hughes y Wilkins: 120 niños, no verificado en origen.
- **Territorio:** Israel (hebreo, no verificado explícitamente en la página); Reino Unido (Hughes y Wilkins).
- **Año:** Katzir et al. 2013, *PLoS ONE*; Hughes y Wilkins 2000, *Journal of Research in Reading* 23(3):314-324.
- **Fuente:** Katzir https://pmc.ncbi.nlm.nih.gov/articles/PMC3777945 `[verificado]`; Hughes y Wilkins vía resultados de búsqueda `[no verificado]`.
- **Metodología:** experimentos con comprensión lectora, impresos en papel; el "desirable difficulty" justifica el efecto inverso en 5.º grado.
- **Limitaciones:** papel, hebreo; los puntos tipográficos no se traducen directamente a sp/dp en Android; no hay estudio con español en pantalla de 5-6" localizado.
- **Implicación para LectoApp:** el tamaño de letra para primaria baja no debe ser pequeño ni la línea larga; no hay base para fijar un tamaño exacto "por edad" a partir de evidencia: usar un valor generoso por defecto y permitir ajuste. Ver sección de Implicaciones.

### H10. Licencias de las familias candidatas (verificadas en fuente)
- **Hallazgo:** Todas las familias candidatas están bajo SIL Open Font License 1.1 según su OFL.txt/METADATA en el repositorio oficial google/fonts; OpenDyslexic es OFL-1.1 según el repositorio oficial. Varias llevan "Reserved Font Name".
- **Dato:**
  - Lexend: OFL 1.1; "Copyright 2018 The Lexend Project Authors"; RFN "RevReading Lexend"; diseñadores Bonnie Shaver-Troup, Thomas Jockin, Santiago Orozco, Héctor Gómez, Superunion.
  - Atkinson Hyperlegible: OFL 1.1; "Copyright 2020 Braille Institute of America, Inc."; añadida a Google Fonts 2021-04-30.
  - Atkinson Hyperlegible Next: OFL 1.1; "Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors"; añadida 2025-01-07.
  - Andika: OFL 1.1; "Copyright (c) 2004-2022 SIL International", RFN "Andika" y "SIL".
  - Nunito: OFL 1.1; "Copyright 2014 The Nunito Project Authors".
  - OpenDyslexic: OFL 1.1; RFN "OpenDyslexic" (copyright 2019 Abbie Gonzalez).
- **Población / Territorio:** n/a. **Año:** fecha de consulta 2026-11-30.
- **Fuente:** https://raw.githubusercontent.com/google/fonts/main/ofl/lexend/OFL.txt, .../atkinsonhyperlegible/OFL.txt, .../atkinsonhyperlegiblenext/OFL.txt, .../andika/OFL.txt, .../nunito/OFL.txt `[verificado]` (cabecera de cada OFL.txt); https://raw.githubusercontent.com/antijingoist/opendyslexic/master/OFL.txt `[verificado]`. No abrí fonts.google.com/specimen/<familia> ni la sección "License" de la web.
- **Metodología:** lectura del texto de licencia y metadatos.
- **Limitaciones:** la OFL permite empaquetar y redistribuir con apps, pero impide vender la fuente por sí sola y prohíbe usar el RFN en versiones modificadas; subsetear o convertir (p. ej. a otro formato recortado) puede contar como "versión modificada" y obliga a renombrar si hay RFN. No se verificó con un abogado ni con la OFL-FAQ de cada proyecto.
- **Implicación para LectoApp:** incluir el OFL.txt en el repositorio/app (cumplimiento de atribución); si se subsetea Lexend/Andika/OpenDyslexic, revisar la regla de nombre reservado antes de publicar.

### H11. Peso real de cada familia (medido por mí el 2026-11-30)
- **Hallazgo:** Todas las opciones caben con amplio margen en < 30 MB. Android nativo (React Native/Expo) carga TTF/OTF, no woff2; los woff2 "latin" solo sirven como cota inferior de lo que pesaría un subset latino.
- **Dato (bytes; KB = bytes/1000):**

| Familia | TTF completo en google/fonts | woff2 subset "latin" (Google Fonts CSS) |
|---|---|---|
| Lexend (variable, wght 100-900) | `Lexend[wght].ttf` 175.756 B (175,8 KB) | 39.680 B (39,7 KB) todos los pesos; estático 400 = 14.476 B, 500 = 14.864 B, 600 = 14.856 B, 700 = 14.808 B |
| Atkinson Hyperlegible (estática) | Regular 54.348 B; Bold 55.256 B; Italic 54.892 B; BoldItalic 55.288 B | 400 = 17.208 B; 700 = 17.524 B |
| Atkinson Hyperlegible Next (variable) | `[wght].ttf` 114.552 B; Italic 123.916 B | variable 200-800 = 33.996 B |
| Andika (estática) | Regular 669.828 B; Bold 681.008 B; Italic 700.596 B; BoldItalic 709.628 B | 400 = 19.208 B; 700 = 19.472 B |
| Nunito (variable) | `[wght].ttf` 276.932 B; Italic 281.832 B | variable 200-1000 = 39.128 B; 400 = 16.316 B |
| OpenDyslexic (repositorio oficial) | OTF Regular 175.872 B; Bold 184.472 B | woff2 Regular 103.336 B |

  - Subset "latin" de Google cubre el alfabeto básico y Latin-1 (incluye á é í ó ú ñ ü ¿ ¡); lo deduje del nombre del subset, no abrí el `unicode-range` de forma explícita.
  - **Costo de empaquetar 2 familias × 3 pesos** (medido con TTF sin subsetear): Lexend variable (todos los pesos, 175.756 B) + Atkinson Next variable (114.552 B) = 290.308 B ≈ 290 KB. Con estáticas: Atkinson Regular + Bold (109.604 B) + Lexend variable (175.756 B) ≈ 285 KB. Peor caso: Andika Regular + Bold + Italic = 2.051.432 B ≈ 2,05 MB, más otra familia de 3 pesos. Todo < 10 % de 30 MB sin subset; con subset latino estimado en el rango de decenas de KB por peso (cota inferior woff2).
  - Atkinson Hyperlegible original solo tiene Regular y Bold (más cursivas); no tiene pesos intermedios. Andika solo Regular y Bold (más cursivas). Lexend no tiene cursiva.
- **Población / Territorio:** n/a. **Año:** versión de archivos en google/fonts a 2026-11-30 (Lexend woff2 v26, Atkinson v12, Andika v27, Nunito v32).
- **Fuente:** API de contenidos de GitHub de https://github.com/google/fonts/tree/main/ofl/ (lexend, atkinsonhyperlegible, atkinsonhyperlegiblenext, andika, nunito) `[verificado]`; OpenDyslexic: https://github.com/antijingoist/opendyslexic/tree/master/compiled `[verificado]`; tamaños woff2 descargados desde https://fonts.googleapis.com/css2 `[verificado]` (bytes medidos con curl).
- **Metodología:** medición directa de tamaños de archivo.
- **Limitaciones:** no medí subsets propios (sin Python/fonttools en el entorno), ni el tamaño comprimido dentro del APK/AAB, ni cuánto añade el empaquetado de Expo. Si el APK usa AAB comprimido, el costo real será menor. **Compatibilidad de fuentes variables en React Native/Expo Android (selección de peso por eje) no la verifiqué**; si no funciona, usar estáticas por peso (Lexend estático: no confirmé que el repositorio las incluya; la carpeta `static/` no la inspeccioné).
- **Implicación para LectoApp:** el peso no es criterio de decisión; sí lo es la compatibilidad técnica de las fuentes variables en RN.

### H12. Pantallas pequeñas y de baja calidad: sin evidencia verificada
- **Hallazgo:** No encontré estudio revisado por pares sobre legibilidad de fuentes en pantallas pequeñas de baja densidad para niños. La única comparación de fuentes en pantalla que localicé es la encuesta de Readability Group (H6), no revisada por pares.
- **Dato / Población / Territorio / Año / Fuente:** ninguno verificado.
- **Implicación para LectoApp:** hacer prueba propia en un dispositivo de 2 GB de RAM, densidad baja (ver Vacíos), antes de fijar tamaños finales.

### Bloque B. WCAG 2.2 AA relevante (texto verificado en w3.org)

### H13. Criterios WCAG 2.2 que afectan a una app de lectura
- **Hallazgo:** Los criterios siguientes aplican a LectoApp (el texto entre comillas lo cité del documento oficial; la herramienta lo entrega en segmentos ≤ 125 caracteres, así que algunos son fragmentos):
  - **1.4.1 Uso del color (A):** "Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element."
  - **1.4.3 Contraste (mínimo) (AA):** "...contrast ratio of at least 4.5:1" para texto; "Large-scale text... at least 3:1". (La definición de "large-scale" y las excepciones completas no aparecieron en mi lectura.)
  - **1.4.4 Cambiar el tamaño del texto (AA):** "...text can be resized without assistive technology up to 200 percent without loss of content or functionality."
  - **1.4.10 Reflow (AA):** sin scroll en dos dimensiones en "320 CSS pixels" de ancho (vertical) y "256 CSS pixels" de alto (horizontal).
  - **1.4.11 Contraste no textual (AA):** "at least 3:1 against adjacent color(s)" para componentes de interfaz y estados, y partes de gráficos necesarias para entender el contenido.
  - **1.4.12 Espaciado del texto (AA):** sin pérdida de contenido al fijar: interlineado "at least 1.5 times the font size"; espacio tras párrafos "at least 2 times the font size"; espaciado de letras "at least 0.12 times the font size"; espaciado de palabras "at least 0.16 times the font size".
  - **2.5.8 Tamaño del objetivo (mínimo) (AA):** "at least 24 by 24 CSS pixels", con excepciones: Spacing (círculo de 24 px sin solapar), Equivalent, Inline, User Agent Control, Essential.
  - **2.2.1 Tiempo ajustable (A):** si hay límite de tiempo, el usuario puede desactivarlo, ajustarlo (≥ 10× el valor por defecto) o extenderlo (aviso con ≥ 20 s; se puede extender ≥ 10 veces).
  - **2.3.1 Tres destellos (A):** nada que destelle más de tres veces en un segundo (salvo umbrales).
  - **3.3.1 Identificación de errores (A)** y **3.3.3 Sugerencia ante errores (AA):** el error automático se identifica y se describe en texto; se dan sugerencias de corrección cuando se conocen (salvo si comprometen la seguridad o el propósito del contenido). Para estos dos y 3.1.5 el texto lo obtuve por paráfrasis del lector, no cita literal.
  - **Referencia AAA (no exigida, útil como meta):** 1.4.8 (ancho ≤ 80 caracteres, sin justificar, interlineado ≥ 1,5 dentro del párrafo, espacio entre párrafos ≥ 1,5× el interlineado); 2.3.3 Animation from Interactions (se puede desactivar la animación por interacción); 3.1.5 Reading Level (texto más avanzado que el nivel de secundaria baja requiere versión alternativa). Estos tres los verifiqué en el texto, pero son AAA.
- **Dato:** ver arriba.
- **Población:** n/a (norma). **Territorio:** internacional (W3C). **Año:** WCAG 2.2, Recomendación W3C (fecha exacta de publicación no capturada; es la versión vigente en la URL consultada).
- **Fuente:** https://www.w3.org/TR/WCAG22/ `[verificado]`. Mi lectura cubrió ~200.000 de 269.706 caracteres; 2.5.5 (AAA, 44 px) apareció en un aviso de truncamiento pero no capturé su texto: `[no verificado]`.
- **Metodología:** norma.
- **Limitaciones:** WCAG está escrita para web; su aplicación a app nativa (WCAG2Mobile/EN 301 549) es por analogía. "CSS pixel" equivale a 1 dp en Android en la práctica (no verificado en esta lectura).
- **Implicación para LectoApp:** son los mínimos medibles que adoptar (sección de Implicaciones).

### H14. Daltonismo: prevalencia y guía de plataforma
- **Hallazgo:** Aproximadamente 8 % de varones de ascendencia europea y 0,4 % de mujeres tienen déficit de visión del color rojo-verde (meta-análisis de 2012); en poblaciones chinas y japonesas, 4-6,5 % de varones. Android pide "patterns and position, along with color" y "cues other than color" (formas, tamaños, texto, patrones, háptica).
- **Dato:** 8 % varones / 0,4 % mujeres (europeos); 2,13 % / 0,34 % en África (meta-análisis 2024, otra definición).
- **Población:** muestras poblacionales grandes (2012); sin datos de Guatemala.
- **Territorio:** Europa, Asia, África; Guatemala sin dato (ver Vacíos). Prevalencia en población indígena maya: no verificada.
- **Año:** meta-análisis 2012 (J Opt Soc Am A); Android Developers consultado 2026-11-30.
- **Fuente:** https://pubmed.ncbi.nlm.nih.gov/22472762/ `[no verificado]` (apareció en búsqueda, no la abrí; cifras de su abstract vienen del buscador); https://developer.android.com/guide/topics/ui/accessibility/principles `[verificado]` (sección "Use cues other than color").
- **Metodología:** meta-análisis de encuestas poblacionales (2012).
- **Limitaciones:** la prevalencia por sexo cambia según población y definición; no extrapolar a Guatemala.
- **Implicación para LectoApp:** si hay 1 niño por cada ~12 niños varones con déficit, en un aula de 30 puede haber ≥ 1 afectado: los tres niveles necesitan además forma/icono/etiqueta (ver reglas).

### Bloque C. Motivación y gamificación

### H15. Teoría de la autodeterminación: autonomía, competencia, relación
- **Hallazgo:** Ryan y Deci postulan tres necesidades psicológicas innatas (competencia, autonomía, relación) que, al satisfacerse, aumentan la automotivación y el bienestar y, al frustrarse, los disminuyen. Se aplica a educación.
- **Dato:** n/a (teoría; el abstract no da cifras).
- **Población:** general; educación incluida.
- **Territorio:** internacional (evidencia mayoritariamente de países occidentales: limitación; no verifiqué estudios en Guatemala).
- **Año:** 2000 (*American Psychologist* 55(1)).
- **Fuente:** abstract en Europe PMC (PMID 11392867) `[verificado]`; https://selfdeterminationtheory.org/theory/ `[verificado]` (relación = "the development and maintenance of close personal relationships"; motivación intrínseca = "behaving 'for its own sake'").
- **Metodología:** revisión teórica y empírica.
- **Limitaciones:** marco teórico, no medida única de efecto; sus afirmaciones causales dependen de estudios individuales.
- **Implicación para LectoApp:** diseñar para (a) autonomía: elegir lectura, tamaño de letra, ritmo; (b) competencia: retroalimentación informativa; (c) relación: opcional, sin comparación pública (ver H18).

### H16. Sobrejustificación: las recompensas tangibles esperadas reducen la motivación intrínseca; el elogio informativo la aumenta
- **Hallazgo:** Recompensas ligadas a participar, terminar o rendir socavaron la motivación intrínseca medida como conducta libre; la retroalimentación verbal positiva la aumentó. Las recompensas tangibles tendieron a ser más perjudiciales en niños que en universitarios.
- **Dato:** 128 estudios. Conducta libre: d = -0,40 (recompensa por participar), -0,36 (por completar), -0,28 (por rendimiento); también negativos "all rewards", "all tangible rewards", "all expected rewards". Interés autoinformado: d = -0,15 y -0,17 (participar/completar). Retroalimentación positiva: d = +0,33 (conducta libre), +0,31 (interés).
- **Población:** experimentos con niños y adultos (mayoría de laboratorio).
- **Territorio:** no especificado (mayoría EE. UU.; no verificado).
- **Año:** 1999 (*Psychological Bulletin* 125(6):627-668).
- **Fuente:** Europe PMC, PMID 10589297 `[verificado]` (abstract); el artículo de réplica de Cameron y Pierce (1994/2001) sostiene que el efecto es mínimo: no lo leí, `[no verificado]`.
- **Metodología:** meta-análisis.
- **Limitaciones:** el debate sobre el tamaño del efecto sigue abierto (el propio abstract menciona 4 meta-análisis previos con conclusiones distintas); las recompensas medidas son sobre todo dinero/objetos, no puntos/insignias digitales: la extrapolación es una inferencia.
- **Implicación para LectoApp:** evitar recompensas tangibles o puntos "por participar/terminar" como motor; preferir retroalimentación informativa sobre lo que se entendió.

### H17. Gamificación educativa: efecto positivo pequeño e inestable; un estudio con efecto negativo
- **Hallazgo:** Sailer y Homner: efectos significativos pero pequeños; el cognitivo se mantuvo en estudios de alto rigor, el motivacional y el conductual fueron menos estables; la narrativa de juego y la combinación de competencia con colaboración moderaron resultados. Hanus y Fox: un curso con insignias, ranking y monedas mostró menos motivación intrínseca, satisfacción y empoderamiento con el tiempo, y notas finales más bajas, mediadas por la motivación intrínseca.
- **Dato:** Sailer y Homner: cognitivo g = 0,49 (IC95 % 0,30-0,69; k = 19; N = 1.686); motivacional g = 0,36 (0,18-0,54; k = 16; N = 2.246); conductual g = 0,25 (0,04-0,46; k = 9; N = 951). Hanus y Fox: 71 estudiantes, 4 mediciones en 16 semanas.
- **Población:** estudiantes de múltiples niveles; Hanus y Fox: universitarios.
- **Territorio:** internacional; Hanus y Fox: EE. UU. (no verificado).
- **Año:** Sailer y Homner 2020 (*Educational Psychology Review* 32:77-112, DOI 10.1007/s10648-019-09498-w); Hanus y Fox 2015 (*Computers & Education* 80:152-161).
- **Fuente:** https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056 `[verificado]` (abstract y cifras); Hanus y Fox por resultados de búsqueda `[no verificado]` (no abrí el artículo).
- **Metodología:** meta-análisis (Sailer); estudio longitudinal cuasi-experimental entre dos cursos (Hanus y Fox).
- **Limitaciones:** la mayoría de estudios son de corta duración, con muestras pequeñas y no son de primaria de países de ingreso medio. Los efectos de gamificación dependen del diseño concreto.
- **Implicación para LectoApp:** gamificación sí, pero el contenido de la lectura y la retroalimentación son el núcleo; las insignias/rankings no deben ser el motor.

### H18. Rankings y comparación social: ayudan a unos y desmotivan a otros
- **Hallazgo:** Estudios sobre tablas de clasificación hallan que los de mejor posición se benefician y los de menor posición pueden desmotivarse; los rankings relativos (comparación con pares cercanos) mitigan el daño. La evidencia sobre ansiedad en particular es más escasa.
- **Dato:** sin cifras verificadas.
- **Población:** estudiantes universitarios en las muestras vistas.
- **Territorio / Año:** no verificados.
- **Fuente:** resultados de búsqueda (JOTSE, HKU, NSF PAR, Frontiers in Computer Science 2026) `[no verificado]`: no abrí ninguno. La relación entre ranking y ansiedad: apoyada por un informe breve de 2026 que no pude leer.
- **Metodología:** estudios observacionales/cuasi-experimentales.
- **Limitaciones:** casi todos en educación superior; no hay datos de primaria; no está claro si todos son revisados por pares.
- **Implicación para LectoApp:** sin ranking público competitivo; en su lugar, progreso personal (ver reglas). Es una decisión de prudencia, no una conclusión fuerte.

### H19. Rachas: casi sin evidencia revisada por pares
- **Hallazgo:** No localicé estudio revisado por pares sobre rachas en apps educativas. Hay un working paper de Northwestern (experimento de campo aleatorizado con ~60.000 estudiantes peruanos en plataforma de matemáticas) que prueba mostrar rachas; no pude confirmar sus resultados. La explicación por aversión a la pérdida es una hipótesis. Fuentes secundarias (The Decision Lab, resumiendo un artículo del *Journal of Consumer Research* que no verifiqué) sugieren que los usuarios pueden priorizar conservar la racha sobre la actividad.
- **Dato:** ninguno verificado.
- **Fuente:** https://www.ipr.northwestern.edu/documents/working-papers/2026/wp-26-05.pdf `[no verificado]` (apareció en búsqueda; no la abrí). Cifras de Duolingo (por ejemplo "5× más probable") son internas y no verificables: no usarlas.
- **Limitaciones:** la ausencia de evidencia impide afirmar daño o beneficio.
- **Implicación para LectoApp:** si hay rachas, hacerlas tolerantes (sin pérdida punitiva) y medir su efecto antes de generalizarlas.

### H20. Retroalimentación: depende del contenido informativo
- **Hallazgo:** La retroalimentación tiene efecto medio sobre el aprendizaje, y la magnitud depende mucho de la información que contiene; es más eficaz para resultados cognitivos y motores que para motivacionales y conductuales.
- **Dato:** 435 estudios (k = 994; N > 61.000); d = 0,48 (efectos aleatorios). Estimaciones previas de Visible Learning: 0,70-0,79.
- **Población:** estudiantes de distintos niveles.
- **Territorio:** internacional.
- **Año:** Wisniewski, Zierer y Hattie, *Frontiers in Psychology* 10:3087 (publicado dic-2019; salió en edición de 2020), DOI 10.3389/fpsyg.2019.03087.
- **Fuente:** https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full `[no verificado]` (cifras vistas en resultados de búsqueda; el PMC devolvió página de verificación).
- **Metodología:** meta-análisis de efectos aleatorios.
- **Limitaciones:** no capturé los tamaños por tipo de retroalimentación (tarea, proceso, autorregulación, persona/elogio); heterogeneidad alta.
- **Implicación para LectoApp:** el mensaje tras un error debe decir qué releer o pensar, no solo "incorrecto".

### H21. Mentalidad de crecimiento: efectos pequeños y disputados
- **Hallazgo:** Sisk et al.: efectos "débiles" en ambos meta-análisis; algunos resultados apoyan beneficios para estudiantes de bajo NSE o en riesgo. Yeager et al.: una intervención en línea de menos de una hora mejoró las notas de estudiantes de menor rendimiento y la matrícula en matemáticas avanzadas, con efecto condicionado a las normas de pares.
- **Dato:** Sisk: relación mentalidad-logro k = 273, N = 365.915; intervenciones k = 43, N = 57.155. Yeager: N = 12.490 de 9.º grado; +0,10 en una escala GPA de 4 puntos (por prensa/EdWeek: `[no verificado]`). Macnamara y Burgoyne (re-análisis; d ≈ 0,05 en 63 estudios) por resultados de búsqueda `[no verificado]`.
- **Población:** adolescentes de EE. UU.; no niños de primaria guatemaltecos.
- **Territorio:** EE. UU. y meta-análisis internacional.
- **Año:** Sisk 2018 (*Psychological Science*); Yeager 2019 (*Nature*).
- **Fuente:** Europe PMC, PMID 29505339 (Sisk) `[verificado]`; PMID 31391586 (Yeager) `[verificado]` (abstract).
- **Metodología:** meta-análisis; experimento aleatorizado nacional preinscrito.
- **Limitaciones:** réplicas con efectos nulos o muy pequeños; el efecto depende del contexto escolar.
- **Implicación para LectoApp:** usar lenguaje de proceso ("todavía", "releé", "probá otra vez") por buena práctica, sin prometer efectos en el rendimiento.

---

## 3. Discrepancias entre fuentes

1. **Espaciado de letras:** Zorzi 2012 (beneficio en niños con dislexia, italianos/franceses) vs. Galliussi 2020 (sin mejora general; velocidad algo menor) y Marinus 2016 (diferencia desaparece al igualar espaciado). Posibles causas según Galliussi: longitud de oraciones, magnitud del espaciado, edad. No se resuelve.
2. **Comic Sans:** la BDA 2023 (resumen secundario) la lista como aceptable; la encuesta de Readability Group la sitúa en 22 % (entre las peores). La BDA es guía de práctica y la encuesta no está revisada por pares.
3. **Sans serif vs. serif:** guías (BDA, secundarias) recomiendan sans serif; Dyslexia Scotland (secundaria) dice que no hay ventaja consistente y que el espaciado pesa más. Rello 2013 (resumen secundario) tampoco encontró diferencias de tiempo entre serif y sans serif en lectores con dislexia.
4. **Katzir 2013:** el abstract habla de 100 niños y el método de 90 (45 + 45). Dentro del mismo artículo.
5. **Rachas/gamificación:** Sailer y Homner (efecto positivo) vs. Hanus y Fox (negativo): diferencian en diseño (recompensas externas con ranking vs. narrativa y colaboración), población y duración.
6. **Mentalidad de crecimiento:** Yeager 2019 (efecto positivo en bajo rendimiento) vs. Sisk 2018 y Macnamara y Burgoyne (efectos débiles/mínimos).
7. **Sobrejustificación:** Deci 1999 vs. Cameron y Pierce (efecto menor, discusión documentada pero no leída por mí).

## 4. Vacíos de información

- **BDA Dyslexia Style Guide 2023:** PDF oficial bloqueado (403). Haría falta abrirlo manualmente y copiar sus cifras (tamaño, espaciado).
- **Estudios de eficacia de Lexend (Shaver-Troup) y de Atkinson Hyperlegible:** no localizados revisados por pares. Dónde estarían: Google Scholar/ERIC, tesis EdD de Azusa Pacific University; informe del Braille Institute.
- **Andika:** ausencia total de evidencia hallada; la afirmación SIL sobre su público (lectores principiantes) no verificada en la fuente.
- **Estudios en español con niños en pantalla:** no encontré; el único con hispanohablantes citado (Rello 2013) usa adultos/jóvenes con dislexia y en pantalla de ordenador (no verificado).
- **Tamaños recomendados por edad con fuente:** la única evidencia verificada es Katzir (impresión, hebreo, 2.º y 5.º grado). No hay tabla "tamaño por edad" respaldada que pueda citar. Los valores de las Implicaciones son decisiones de diseño con respaldo débil.
- **Legibilidad en pantallas pequeñas/baja densidad:** sin estudio verificado; requiere prueba propia en dispositivo real.
- **Material Design 48 dp (objetivo táctil), WCAG 2.5.5 (44 px), definición WCAG de "large-scale text":** no verificados en esta lectura. Dónde estarían: m3.material.io (accesibilidad), w3.org/TR/WCAG22 (segunda mitad del documento), https://www.w3.org/WAI/WCAG22/Understanding/.
- **Prevalencia de daltonismo en Guatemala / pueblos maya:** no hallada.
- **Compatibilidad de fuentes variables en React Native/Expo (Android):** no verificada.
- **Rachas, rankings y ansiedad en primaria:** casi sin literatura revisada que pude abrir.
- **Meta-análisis 2026 de Azzarello et al.:** moderadores y listado de estudios no leídos (PDF ilegible).
- **Estudios en Guatemala sobre gamificación o dislexia:** no se buscaron en esta fase; falta para el tema.

## 5. Bibliografía

**Normas oficiales**
- W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/ `[verificado]` (parcial: ~200.000 de 269.706 caracteres).
- Android Developers, Principles for improving app accessibility: https://developer.android.com/guide/topics/ui/accessibility/principles `[verificado]`.
- Material Design 3 (accesibilidad): https://m3.material.io/foundations/designing/structure `[no verificado]` (sin contenido útil).

**Licencias y archivos**
- google/fonts, OFL y METADATA: https://github.com/google/fonts/tree/main/ofl/lexend ; .../atkinsonhyperlegible ; .../atkinsonhyperlegiblenext ; .../andika ; .../nunito `[verificado]` (vía API y raw.githubusercontent.com).
- OpenDyslexic: https://github.com/antijingoist/opendyslexic `[verificado]` (OFL.txt y carpeta `compiled`).
- Google Fonts CSS API (tamaños woff2 latin): https://fonts.googleapis.com/css2 `[verificado]`.

**Estudios sobre tipografía y lectura**
- Azzarello et al. 2026: https://strathprints.strath.ac.uk/97732/ `[verificado]` (abstract); PMC/Europe PMC PMID 42536336 `[verificado]`.
- Kuster et al. 2018: https://pmc.ncbi.nlm.nih.gov/articles/PMC5934461 `[verificado]`.
- Galliussi et al. 2020: https://pmc.ncbi.nlm.nih.gov/articles/PMC7188700 `[verificado]`.
- Marinus et al. 2016: https://researchers.mq.edu.au/en/publications/a-special-font-for-people-with-dyslexia-does-it-work-and-if-so-wh/ `[verificado]` (resumen).
- Zorzi et al. 2012: Europe PMC PMID 22665803 `[verificado]` (abstract); https://pubmed.ncbi.nlm.nih.gov/22665803/ `[no verificado]` (bloqueo de cookies).
- Katzir, Hershko y Halamish 2013: https://pmc.ncbi.nlm.nih.gov/articles/PMC3777945 `[verificado]`.
- Wery y Diliberto 2017: https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233 `[no verificado]`.
- Rello y Baeza-Yates 2013: DOI 10.1145/2513383.2513447 `[no verificado]`.
- Hughes y Wilkins 2000: DOI 10.1111/1467-9817.00126 `[no verificado]`.
- Readability Group: https://github.com/thibaudcolas/readability-group-survey `[parcial]`.
- BDA Dyslexia Style Guide 2023: https://cdn.bdadyslexia.org.uk/uploads/documents/Advice/style-guide/BDA-Style-Guide-2023.pdf `[no verificado]` (403).
- Lexend (Google Design): https://design.google/library/lexend-readability `[no verificado]`.
- Daltonismo, meta-análisis 2012: https://pubmed.ncbi.nlm.nih.gov/22472762/ `[no verificado]`.

**Motivación y gamificación**
- Deci, Koestner y Ryan 1999: Europe PMC PMID 10589297 `[verificado]` (abstract).
- Ryan y Deci 2000: Europe PMC PMID 11392867 `[verificado]` (abstract); https://selfdeterminationtheory.org/theory/ `[verificado]`.
- Sailer y Homner 2020: https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056 `[verificado]`.
- Hanus y Fox 2015 (*Computers & Education* 80:152-161): `[no verificado]` (vía búsqueda).
- Wisniewski, Zierer y Hattie 2020: https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full `[no verificado]`.
- Sisk et al. 2018: Europe PMC PMID 29505339 `[verificado]`; Yeager et al. 2019: PMID 31391586 `[verificado]`.
- Northwestern IPR working paper sobre rachas: https://www.ipr.northwestern.edu/documents/working-papers/2026/wp-26-05.pdf `[no verificado]`.

---

## 6. Implicaciones para LectoApp

*Rótulo: estas reglas son recomendaciones de diseño (interpretación), no hechos. Cada una indica su respaldo y su grado de evidencia.*

### Tipografía y lectura
1. **No usar fuente "de dislexia" como predeterminada** (respaldo: H1-H3; evidencia alta de ausencia de efecto). OpenDyslexic, si el cliente la quiere, como opción voluntaria.
2. **Una familia sans serif humanista/de formas abiertas para el texto de lectura**, con diferenciación clara de l/I/1, a/g (respaldo de diseño, no de eficacia: H5-H6). Medir con prueba propia (ver regla 20).
3. **Tamaño del texto de lectura (propuesta, evidencia débil):** primer ciclo de primaria ≥ 20 sp por defecto; resto de primaria ≥ 18 sp; secundaria ≥ 16 sp. Nunca por debajo de 16 sp en cuerpo. Apoyo: Katzir (letra menor y líneas largas dañaron comprensión en 2.º grado). Pasar a prueba con niños de cada ciclo.
4. **Ajuste de tamaño por el usuario:** al menos 3 niveles (normal / grande / muy grande) y respetar la escala de fuente del sistema hasta 200 % sin perder contenido (WCAG 1.4.4).
5. **Interlineado ≥ 1,5 × tamaño en texto de lectura** (WCAG 1.4.12 como piso de robustez; 1.4.8 AAA lo recomienda). Espacio entre párrafos ≥ 1 línea completa por defecto; el diseño no debe romperse con 2× (1.4.12).
6. **Espaciado de letras normal por defecto**; "espaciado ampliado" como opción (+0,12 em letras y +0,16 em palabras: valores de prueba de WCAG 1.4.12). Respaldo: contradicción H4.
7. **Medida de línea:** 35-60 caracteres en teléfono; nunca > 80 (1.4.8 AAA); texto alineado a la izquierda, sin justificar; sin cursiva ni subrayado de énfasis (negrita). Respaldo: Katzir (líneas largas dañan en 2.º grado) y guías; resto es práctica.
8. **Jerarquía:** máximo 3 niveles de tamaño en pantalla de lectura; el título de la lectura ≥ 1,25× el cuerpo; el enunciado de la pregunta y la lectura nunca en la misma pantalla sin separación visual (propuesta de carga cognitiva; sin evidencia citada aquí).
9. **Reflow:** el texto no debe requerir scroll horizontal a 320 dp de ancho (1.4.10).

### Color, contraste y daltonismo
10. **Contraste de texto ≥ 4,5:1** (texto grande ≥ 3:1) y **componentes e iconos ≥ 3:1** contra el fondo adyacente (1.4.3, 1.4.11). Para texto de lectura, objetivo propio ≥ 7:1 (meta de diseño, no citada).
11. **Fondo:** evitar blanco puro `#FFFFFF` con texto negro puro en lectura larga; fondo crema o gris muy claro con contraste ≥ 4,5:1 (la BDA lo recomienda: secundaria, `[no verificado]`; verificar en prueba, no hay estudio que lo respalde para niños).
12. **Literal / Inferencial / Crítico nunca solo por color** (1.4.1; Android "cues other than color"): cada nivel debe llevar además una **forma o icono distinto** y una **etiqueta de texto** visible. Probar con simulador de protanopia/deuteranopia/tritanopia.
13. **Aciertos/errores:** no solo verde/rojo; icono + texto ("Correcto", "Revisemos esto").

### Interacción
14. **Objetivos táctiles ≥ 48 × 48 dp** para controles primarios (convención Material, `[no verificado]`); nunca por debajo de 24 × 24 CSS px y con separación (WCAG 2.5.8, verificado). En niños pequeños, considerar 56 dp (propuesta).
15. **Sin límites de tiempo** en lectura ni en responder (WCAG 2.2.1 como piso: si hay temporizador, debe poder apagarse/extenderse). Principio rector: no premiar velocidad.
16. **Sin destellos** (> 3/s, 2.3.1) y animaciones desactivables o respetando "reducir movimiento" del sistema (2.3.3 AAA como meta).

### Errores y reintento
17. **Un error nunca resta puntos ni vidas ni se muestra a otros.** Intentos ilimitados; el progreso no se pierde.
18. **Mensaje de error informativo (3.3.1, 3.3.3 y H20):** identificar en texto qué pregunta falló, y sugerir qué hacer ("Volvé a leer el párrafo 2 y buscá quién hizo la acción"). Tono neutro: sin "¡Incorrecto!", sin color rojo a pantalla completa, sin sonido de fallo.
19. **Reintento sin vergüenza:** tras fallar, se permite releer el texto (sin penalización) y reintentar; la puntuación final de comprensión no distingue entre primer intento y reintento en lo visible al estudiante.

### Celebraciones, puntos y comparación
20. **Celebrar proceso y comprensión, no velocidad:** ninguna bonificación por rapidez; celebraciones breves (propuesta: < 2 s), omitibles y desactivables; mensajes informativos ("Entendiste la idea central") en lugar de elogios de persona ("Eres un genio") (H16, H20; efecto del lenguaje en mentalidad: evidencia pequeña, H21).
21. **Evitar recompensas por solo participar o terminar** (H16: d = -0,40 / -0,36 para recompensas por participar/completar sobre la motivación intrínseca, en estudios de otro tipo de recompensa); puntos como feedback de progreso, no como moneda.
22. **Sin ranking público entre estudiantes** (H18, evidencia moderada-débil); mostrar progreso personal respecto de sí mismo. Si el cliente exige comparación, hacerla opt-in, de ranking relativo y colaborativo (Sailer y Homner: competencia con colaboración).
23. **Rachas:** si existen, con "perdón" automático, nunca castigan; no notificaciones de culpa. Medir efecto antes de mantenerlas (H19).
24. **Autonomía (SDT):** permitir elegir la lectura entre opciones, el tamaño de letra y el momento de continuar (H15).

### Medición y validación
25. **Prueba propia en dispositivo real** (Android de gama baja, 2 GB de RAM) con tareas de lectura de 5-6 niños por ciclo antes de congelar fuente/tamaños (H12).
26. **Registrar en analítica** tasa de aprobación (≥ 70 %), reintentos y abandono; no registrar velocidad como métrica de éxito para el estudiante.

### Familias tipográficas candidatas (licencia verificada en google/fonts; pesos en bytes, TTF sin subsetear y woff2 latin Google)
| # | Familia | Licencia (verificada) | Pesos disponibles | TTF (pesos necesarios) | woff2 latin (cota inferior de subset) | Nota |
|---|---|---|---|---|---|---|
| 1 | **Lexend** | OFL 1.1 (RFN "RevReading Lexend") | variable 100-900; sin cursiva | 175.756 B (todos los pesos) | 39.680 B variable; 14,5-14,9 KB por peso estático | Sin estudio revisado por pares; diseño por hipótesis |
| 2 | **Atkinson Hyperlegible** | OFL 1.1 | Regular, Bold (+ cursivas); sin intermedios | 54.348 B + 55.256 B = 109.604 B (R+B) | 17.208 B + 17.524 B = 34.732 B | Diseñada para baja visión; sin estudio publicado de eficacia |
| 3 | **Atkinson Hyperlegible Next** | OFL 1.1 | variable 200-800 (+ cursiva) | 114.552 B (upright) | 33.996 B | Versión 2025 (en Google Fonts desde 2025-01-07); más pesos |
| 4 | **Andika** | OFL 1.1 (RFN "Andika" y "SIL") | Regular, Bold (+ cursivas) | 669.828 B + 681.008 B = 1.350.836 B (R+B sin subset) | 19.208 B + 19.472 B = 38.680 B | Sin evidencia hallada; TTF pesado si no se hace subset |
| 5 | **Nunito** | OFL 1.1 | variable 200-1000 (+ cursiva) | 276.932 B | 39.128 B variable; 16.316 B para 400 | Redondeada y amigable; sin evidencia en lectura infantil |
| Control | Fuente del sistema (Roboto en Android) | licencia no verificada | n/a | 0 KB de paquete | n/a | Línea base para comparar en el piloto (regla 25) |

**Notas sobre la tabla:** "pesos necesarios" asume Regular + Bold (+ un peso intermedio solo si la familia lo tiene). Para la combinación 2 familias × 3 pesos, el costo medido es ≈ 290 KB con Lexend variable + Atkinson Next variable (TTF sin subset), y hasta ≈ 2,05 MB con Andika (3 estilos). Verificar que React Native/Expo cargue bien las variables antes de decidir.

Archivo escrito: `docs/brand/borradores/2.6-ciencia-lectura-accesibilidad.md`.
