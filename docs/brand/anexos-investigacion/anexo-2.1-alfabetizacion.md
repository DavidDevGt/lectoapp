> **Borrador de trabajo.** Las cifras de este anexo solo son citables si aparecen en [`../investigacion.md`](../investigacion.md). La sección 14.1 de ese documento lista las correcciones que la revisión independiente aplicó a este borrador; **no las incorpora este archivo**.

# 2.1 Alfabetización y analfabetismo en Guatemala

Fecha de elaboración: 2026-11-30. Reglas aplicadas: `_reglas.md`.

## 1. Resumen

- **Dato censal base (INE, Censo 2018):** 80.81 % de la población de 15 años y más sabe leer y escribir (analfabetismo 19.19 %). Hombres 85.34 %, mujeres 76.72 %. Para 7 años y más es 81.5 % (analfabetismo 18.5 %).
- **Serie censal 15+:** 64.21 % (1994), 69.10 % (2002), 80.81 % (2018). Las tres cifras son censales, pero no verifiqué que la pregunta y la definición sean idénticas en los tres censos.
- **Jóvenes de 15-24 años:** 94.6 % alfabetos en 2018 (censo). Los mayores de 65 años: 49.1 %. El analfabetismo es sobre todo un fenómeno adulto y de cohortes mayores.
- **Brechas fuertes en 2018:** mujeres 76.7 % vs hombres 85.3 %. Departamento: de 93.5 % (Guatemala) a 64.5 % (Quiché). Pueblo (7+): maya 71.8 % vs ladino 88.5 %.
- **CONALFA, UIS y censo difieren** porque son cosas distintas. CONALFA publica proyecciones (84.51 % en 2024, modelo GALP de la UIS); la UIS/Banco Mundial estima 82.11 % (2024); el censo midió 80.81 % (2018). No se deben mezclar como serie.
- **Alfabetismo básico no es comprensión lectora.** Ninguna de estas cifras mide si se entiende lo que se lee.
- **README ("más del 60 % leen mecánicamente sin comprender"): NO VERIFICADO.** No existe fuente para esa frase. Lo más cercano es ERCE 2019: 60.7 % de 3.º primaria en Nivel I (el más bajo) en Lectura. Eso no equivale a "lectura mecánica".
- **Vacíos:** urbano/rural, indígena/no indígena a 15+ y por idioma materno (solo hallé pueblo a 7+), municipios, alfabetización funcional y digital.
- Confianza: alta en los datos censales y en la proyección de CONALFA (leí los PDF originales); media en los desgloses por departamento y edad (tabla secundaria contrastada solo en parte con la fuente primaria); baja en lo que no pude abrir.

## 2. Hallazgos

### H1. Alfabetismo nacional, Censo 2018 (15+)
- **Hallazgo:** 8 de cada 10 personas de 15+ sabían leer y escribir en 2018. Cerca de 1.9 millones no.
- **Dato:** 80.81 % alfabeta; 19.19 % analfabeta. 8,023,338 alfabetas de 9,928,561 personas de 15+.
- **Población:** residentes habituales de 15 años y más.
- **Territorio:** Guatemala (nacional).
- **Año:** 2018 (resultados publicados en septiembre de 2019; la salida Redatam está fechada 18/09/2019).
- **Fuente:** INE, XII Censo Nacional de Población y VII de Vivienda 2018, cruce Redatam "Edad por Sabe leer y escribir", alojado por CONALFA: https://www.conalfa.edu.gt/data/censo2018.pdf `[verificado]`. Cifra coincidente en tabla secundaria (livinginguatemala.com, que cita Cuadros 16 y 17 del INE): https://livinginguatemala.com/guides/guatemala-literacy-rate/ `[verificado]`. El portal oficial censopoblacion.gt `[no verificado]`; no lo abrí.
- **Metodología:** censo; autodeclaración de "sabe leer y escribir".
- **Limitaciones:** mide alfabetismo básico declarado, no comprensión ni alfabetización funcional. El PDF de CONALFA es una salida Redatam; sus columnas por departamento salen desordenadas al extraer el texto, por lo que solo usé de él los totales nacionales y por sexo.
- **Implicación para LectoApp:** el censo confirma que la lectura básica no es el cuello de botella para la mayoría de los jóvenes (ver H3). El problema que LectoApp aborda es la comprensión (H9).

### H2. Alfabetismo a 7+ años (base de la pregunta censal)
- **Hallazgo:** la pregunta censal se hizo a personas de 7 años o más; el dato de 15+ es un recorte posterior.
- **Dato:** 81.5 % alfabeta (10,215,017 de 12,528,937); hombres 85.0 %, mujeres 78.3 %. Complemento: analfabetismo 18.5 %. Una ficha INE/UNFPA da 85.04 % hombres y 78.28 % mujeres.
- **Población:** 7 años y más.
- **Territorio:** nacional.
- **Año:** 2018 (publicación 2019).
- **Fuente:** tabla secundaria que cita INE Cuadros 16 y 17 `[verificado]` (https://livinginguatemala.com/guides/guatemala-literacy-rate/). Ficha INE/UNFPA "República de Guatemala" (cuadro 2.6 y texto), https://www.ine.gob.gt/ine/wp-content/uploads/2022/07/Republica-de-Guatemala.pdf `[verificado]`.
- **Metodología:** censo.
- **Limitaciones:** la base de 7+ incluye niños que aún están aprendiendo a leer; no es comparable con 15+. El Compendio de pueblos del INE aclara que "para la tasa de alfabetismo nacional solo se toma en cuenta a la población mayor de 7 años" y que basta saber leer en un idioma.
- **Implicación para LectoApp:** si se cita "analfabetismo" en materiales de marca hay que rotular la base (7+ o 15+), porque 18.5 % y 19.2 % son cifras distintas.

### H3. Analfabetismo juvenil vs adulto (por edad, 2018)
- **Hallazgo:** el analfabetismo cae fuertemente en las cohortes jóvenes.
- **Dato (alfabetismo, 15+, Censo):**

| Grupo | 1994 | 2002 | 2018 |
|---|---|---|---|
| 15-24 | 76.0 % | 82.2 % | 94.6 % |
| 25-49 (la tabla fuente rotula "24 a 49") | 63.3 % | 69.5 % | 81.8 % |
| 50-64 | 47.0 % | 49.7 % | 64.8 % |
| 65 y más | 41.7 % | 40.6 % | 49.1 % |
| Total 15+ | 64.2 % | 69.1 % | 80.8 % |

- **Población:** 15 años y más, por grupo de edad.
- **Territorio:** nacional.
- **Año:** censos 1994, 2002, 2018 (Gráfico 11 del informe del INE, publicación 2019).
- **Fuente:** tabla secundaria que cita INE, Gráfico 11 `[verificado]`: https://livinginguatemala.com/guides/guatemala-literacy-rate/. El valor 15-24 de 2018 (94.60 %) coincide con el Banco Mundial (H5). No abrí el informe original del INE.
- **Metodología:** censo.
- **Limitaciones:** la serie solo es comparable si la pregunta y la definición fueron iguales en los tres censos; no lo verifiqué. Las cohortes se comparan con edades distintas en cada año, no son seguimiento de las mismas personas. No cubre 7-14 años a nivel nacional (ver Vacíos).
- **Implicación para LectoApp:** las cifras altas de 15-24 (la edad más cercana al público) hacen irrelevante el analfabetismo adulto como argumento de mercado (ver sección 4).

### H4. Brecha por sexo y por departamento (2018, 15+)
- **Hallazgo:** las mujeres y los departamentos del noroccidente y norte tienen las tasas más bajas.
- **Dato:** mujeres 76.72 % vs hombres 85.34 % (Redatam). Por departamento (total / hombres / mujeres): Guatemala 93.5 / 95.7 / 91.5; Sacatepéquez 90.0 / 93.8 / 86.4; Sololá 71.9 / 78.3 / 66.4; Totonicapán 71.8 / 80.4 / 64.9; Huehuetenango 70.6 / 78.3 / 64.0; Alta Verapaz 66.2 / 74.1 / 58.6; Quiché 64.5 / 72.7 / 57.4 (%).
- **Población:** 15+.
- **Territorio:** 22 departamentos. No hallé datos municipales.
- **Año:** 2018 (publicación 2019).
- **Fuente:** nacional y por sexo: Redatam/INE en https://www.conalfa.edu.gt/data/censo2018.pdf `[verificado]`. Por departamento: tabla secundaria (Cuadro 17 del INE) en https://livinginguatemala.com/guides/guatemala-literacy-rate/ `[verificado]`; en el Redatam solo pude contrastar la fila de Guatemala (93.51 %) porque el resto sale desalineado.
- **Metodología:** censo.
- **Limitaciones:** valores departamentales de fuente secundaria, no cotejados uno a uno con el INE. No extrapolar a municipios: dentro de un departamento hay diferencias grandes.
- **Implicación para LectoApp:** el público fuera del departamento de Guatemala tiene hogares con menos apoyo lector (ver H6 y la sección 4).

### H5. Series internacionales (UIS vía Banco Mundial), 15+ y 15-24
- **Hallazgo:** las estimaciones UIS ubican el alfabetismo adulto en 82-83 % y el juvenil en 95-97 %.
- **Dato:** adultos 15+: 64.21 % (1994), 69.10 % (2002), 78.26 % (2012), 77.04 % (2013), 81.29 % (2014), 80.20 % (2015), 80.81 % (2018), 83.03 % (2022), 83.02 % (2023), 82.11 % (2024). Jóvenes 15-24: 75.99 % (1994), 82.22 % (2002), 94.60 % (2018), 94.98 % (2022), 97.00 % (2023), 95.36 % (2024).
- **Población:** 15+ y 15-24.
- **Territorio:** nacional.
- **Año:** último dato 2024; base actualizada el 2026-11-11 en la API consultada.
- **Fuente:** Banco Mundial, WDI, indicadores SE.ADT.LITR.ZS y SE.ADT.1524.LT.ZS. Los datos provienen del UIS (metadato del Banco Mundial: UIS API, archivo de febrero de 2026): https://api.worldbank.org/v2/country/GTM/indicator/SE.ADT.LITR.ZS?format=json `[verificado]`; https://api.worldbank.org/v2/country/GTM/indicator/SE.ADT.1524.LT.ZS?format=json `[verificado]`; https://api.worldbank.org/v2/indicator/SE.ADT.LITR.ZS?format=json `[verificado]`. No abrí el portal del UIS directamente `[no verificado]`.
- **Metodología:** mezcla de puntos censales (1994, 2002, 2018) y de encuestas de hogares (2012-2015) con estimaciones/proyecciones UIS para 2022-2024. La definición UIS: capacidad de "entender y escribir un enunciado corto y sencillo sobre la vida cotidiana".
- **Limitaciones:** la serie salta entre fuentes (por ejemplo 77.04 % en 2013 y 81.29 % en 2014) y el dato juvenil de 2023 (97.00 %) es inconsistente con 2022 y 2024; no es una tendencia confiable. Usar solo los puntos censales para hablar de evolución.
- **Implicación para LectoApp:** en materiales de marca citar la cifra censal de 2018; si se cita una más reciente, rotularla "estimación UIS".

### H6. Pueblo de pertenencia (maya vs ladino) y sexo, 7+, 2018
- **Hallazgo:** la población maya tiene el alfabetismo más bajo, y las mujeres mayas el más bajo de todos.
- **Dato (7+, saber leer y escribir):** maya 71.8 %; xinka 79.1 %; garífuna 85.3 %; ladino 88.5 %; afrodescendiente 88.7 %. Por sexo: maya hombres 77.95 %, mujeres 66.21 %; ladino hombres 90.11 %, mujeres 86.92 %. En idioma español: maya 69.7 %. De los 895,223 mayas de 7-14 años, aproximadamente 76 % sabe leer y escribir en español.
- **Población:** 7 años y más, por autoidentificación de pueblo.
- **Territorio:** nacional.
- **Año:** 2018 (Compendio estadístico de pueblos, diciembre de 2021).
- **Fuente:** INE, *Compendio estadístico de pueblos 2018*, https://www.ine.gob.gt/sistema/uploads/2021/12/30/20211230192119ITIf0Taxw7mbshQNenoLw9A9K5cR4pMt.pdf `[verificado]` (gráficos 2.1 y 2.2 y texto; algunos gráficos salen desordenados al extraer el texto, por eso solo uso cifras legibles). Cuadro 2.6 de la ficha INE/UNFPA: https://www.ine.gob.gt/ine/wp-content/uploads/2022/07/Republica-de-Guatemala.pdf `[verificado]`.
- **Metodología:** censo.
- **Limitaciones:** el alfabetismo "en español" no es lo mismo que el alfabetismo general (alguien puede leer en idioma maya y no en español). El INE advierte que la tasa nacional toma solo "el primer idioma registrado". Pueblo y territorio están mezclados: no se puede atribuir la brecha a "ser maya", sino también a acceso a escuela, ruralidad y pobreza (no medido aquí). No obtuve cifras de indígena/no indígena a 15+.
- **Implicación para LectoApp:** hay que cuidar el español como segunda lengua para parte del público y la ausencia de lecturas en idiomas mayas se vuelve decisión de producto. No hay datos aquí para proponer contenido bilingüe específico.

### H7. Proyecciones de CONALFA, 2021-2024, y cifra reciente de 2025
- **Hallazgo:** CONALFA publica proyecciones anuales que bajan la tasa de analfabetismo de 17.24 % a 15.49 % entre 2021 y 2024.
- **Dato (15+, analfabetismo):** 17.24 % (2021), 16.62 % (2022), 16.01 % (2023), 15.49 % (2024: 1,907,401 personas). 2024 por sexo: hombres 11.63 %, mujeres 19.09 %. Por departamento 2024 (alfabetismo): Guatemala 94.94 %, Alta Verapaz 71.60 %, Quiché 70.39 %, Huehuetenango 75.82 %. Una nota oficial de 2026 cita de CONALFA 14.93 % para 2025 (mujeres 18.51 %, hombres 11.10 %).
- **Población:** 15 años y más.
- **Territorio:** nacional y departamental.
- **Año:** 2021 a 2024 (elaborado el 15/02/2022, 28/12/2023 y 31/12/2024 según cada PDF). La cifra 2025 se publicó el 2026-08-28.
- **Fuente:** CONALFA, "Proyección de población alfabeta y analfabeta de 15 años y más según departamento, por sexo": https://conalfa.edu.gt/data/proyeccion2024.pdf `[verificado]`, https://www.conalfa.edu.gt/data/proyeccion2023.pdf `[verificado]`, https://www.conalfa.edu.gt/data/proyeccion2022.pdf `[verificado]`, https://www.conalfa.edu.gt/data/proyeccion2021.pdf `[verificado]`. Cifra 2025: AGN, https://agn.gt/guatemala-avanza-en-la-reduccion-del-analfabetismo-durante-2025/ `[verificado]` (prensa oficial, sin metodología ni base de población definida).
- **Metodología:** proyección. Los PDF indican "Datos proyectados con el modelo GALP del Instituto de Estadística de la UNESCO y validado por el INE", con base en el Censo 2018 y las proyecciones de población del INE.
- **Limitaciones:** NO son datos censales ni de encuesta. Son modelos que parten del Censo 2018 y suponen la evolución por cohortes. La cifra 2025 no tiene metodología publicada en la nota. Hay cifras discordantes de CONALFA (ver Discrepancias).
- **Implicación para LectoApp:** ninguna directa; no usar estas cifras como "dato censal" en materiales de marca.

### H8. Alfabetización digital y funcional: lo que existe
- **Hallazgo:** no hallé medición válida de alfabetización funcional ni de competencias digitales a nivel nacional. Sí hay datos de uso de tecnología en el censo.
- **Dato:** uso de celular (7+, pueblo maya): hombres 58.07 %, mujeres 45.60 % (brecha de 12.47 puntos). El glosario del INE define "analfabetismo funcional" como "aquella persona que sabiendo leer no es capaz de comprender lo que lee", pero el INE no publica una tasa con esa definición.
- **Población:** 7+, pueblo maya (celular).
- **Territorio:** nacional.
- **Año:** 2018.
- **Fuente:** ficha INE/UNFPA https://www.ine.gob.gt/ine/wp-content/uploads/2022/07/Republica-de-Guatemala.pdf `[verificado]` (cuadro 2.8 y texto; el resto de la tabla sale desordenado); glosario en el Compendio de pueblos `[verificado]` (URL en H6).
- **Metodología:** censo (uso declarado).
- **Limitaciones:** "usa celular" no mide competencias digitales ni conectividad.
- **Implicación para LectoApp:** refuerza el diseño offline-first y la asunción de que algunos hogares no tienen teléfono propio (el censo no mide acceso por hogar en lo que leí).

### H9. La afirmación del README ("más del 60 %... leen mecánicamente sin comprender"): NO VERIFICADO
- **Hallazgo:** no encontré ninguna fuente que sostenga esa frase tal cual. La cifra más cercana es la de ERCE 2019.
- **Dato (ERCE 2019, Lectura, Guatemala, % por nivel de desempeño):**
  - 3.º primaria: Nivel I 60.7 %, II 16.1 %, III 15.8 %, IV 7.4 %. Alcanzó el Nivel II o más: 39.3 %. Promedio regional en Nivel I: 44.3 %. Respecto de TERCE 2013, el Nivel I subió 14.6 puntos porcentuales.
  - 6.º primaria: Nivel I 38.8 %, II 45.3 %, III 8.9 %, IV 7.0 % (alcanzó III o más: 15.9 %). Nivel I en TERCE 2013: 20.5 %.
- **Población:** estudiantes de 3.º y 6.º primaria (muestra de escuelas; la nota dice 5,393 de 3.º y 5,895 de 6.º en un resumen de prensa, no verificado).
- **Territorio:** Guatemala, con comparación regional.
- **Año:** ERCE 2019 (informe nacional publicado en 2021 por UNESCO/LLECE; Mineduc/DIGEDUCA).
- **Fuente:** Mineduc/DIGEDUCA, ERCE Guatemala reporte nacional, https://edu.mineduc.gob.gt/digeduca/documents/erce/ERCE_Guatemala.pdf `[verificado]` (PDF leído localmente; la carátula dice "Honduras" por un error de plantilla, el contenido es de Guatemala).
- **Metodología:** evaluación estandarizada regional (LLECE/UNESCO) con 4 niveles de desempeño.
- **Limitaciones:** (1) el Nivel I de 3.º grado agrupa a quienes "localizan información explícita presentada en forma literal" y "realizan inferencias a partir de información destacada": no es "leer sin comprender", es el nivel más bajo de una escala de competencia. (2) ERCE solo evalúa 3.º y 6.º de primaria; no hay dato equivalente para secundaria en este borrador. (3) El 60.7 % se refiere a 3.º primaria y a "Guatemala", no a "América Latina" ni a "primaria y secundaria": en 6.º, Nivel I es 38.8 %. (4) Un informe de prensa que revisé atribuía 66.2 % a 6.º en lectura; ese número es de Matemática 6.º, por lo que no usar esa cita. (5) No hallé una fuente para "más del 60 %" en secundaria.
- **Implicación para LectoApp:** conviene reformular el README. Ejemplo apoyado en evidencia: "En ERCE 2019, 6 de cada 10 estudiantes de 3.º primaria en Guatemala quedaron en el nivel más bajo de lectura" (rotulando grado, año y fuente). La frase "leen mecánicamente sin comprender" es interpretación y debe quedar fuera como dato.

## 3. Discrepancias entre fuentes

| Fuente | Cifra | Qué es | Por qué difiere |
|---|---|---|---|
| INE, Censo 2018 | 80.81 % alfabeta (15+) | Censo, 2018 | Autodeclaración de "saber leer y escribir"; base 15+. |
| INE, Censo 2018 | 81.5 % alfabeta (7+) | Censo, 2018 | Base 7+ (incluye niños que aún aprenden). |
| UIS / Banco Mundial | 83.02 % (2023), 82.11 % (2024), 80.81 % (2018) | Estimación UIS | En 2018 repite el censo; en 2022-2024 es estimación/proyección UIS. Definición UIS: entender y escribir un enunciado corto y sencillo. |
| CONALFA | 83.38 % (2022), 84.51 % (2024) | Proyección GALP validada por INE | Parte del censo 2018 y proyecta. CONALFA y UIS difieren en 2024 en 2.4 puntos (84.51 % vs 82.11 %) y no pude determinar el origen de esa diferencia (no hallé el detalle del modelo ni de los insumos). |
| CONALFA (nota 2026) | 14.93 % analfabetismo (2025) | Dato institucional citado en prensa | Sin metodología ni base definida en la nota; coherente con la tendencia de la proyección. |
| CONALFA, presupuesto (Minfin 2023) | "3.0 % en 2024" (según un resumen de búsqueda) | `[no verificado]`: no abrí el documento | Incompatible con las cifras anteriores; no usar mientras no se verifique. |

Observación: una búsqueda previa sugirió que CONALFA proyectaba "cerca de 94 %" para 15+ en 2022; no es cierto para el total nacional (los PDF dan 83.38 %); esa cifra solo se parece al departamento de Guatemala (94.94 % en 2024).

## 4. Implicaciones para LectoApp

*(Interpretación y recomendación, no hechos.)*

- **Público objetivo (7-17 años) vs cifras de analfabetismo adulto:** las tasas de analfabetismo adulto (15+, 19.2 % en 2018) están dominadas por cohortes de 50+ años (alfabetismo 64.8 % y 49.1 % en 50-64 y 65+). Para jóvenes de 15-24 el alfabetismo era de 94.6 % en 2018. Por tanto, **no son un indicador del público de LectoApp** y no deben usarse como argumento de mercado ni de problema.
- **Dónde sí son relevantes:** como contexto del hogar. En departamentos de menor alfabetismo adulto (Quiché, Alta Verapaz, Huehuetenango) y entre mujeres mayas, muchos adultos del hogar podrían no poder apoyar la lectura en casa. Esto sustenta, sin probarlo, decisiones como audio, instrucciones muy simples y no depender de un adulto lector.
- **El problema relevante es de comprensión, no de alfabetización básica.** La evidencia más cercana es ERCE 2019 (3.º y 6.º primaria), no el censo.
- **Rango 7-14:** no obtuve alfabetismo nacional de 7-14 años; el único dato es maya 7-14 en español ≈ 76 %. Parte del público de 7-9 años estará aprendiendo a leer, lo que obliga a decidir qué edad mínima y nivel de lectura inicial cubre el contenido.
- **Marca:** evitar "X % de guatemaltecos no saben leer" sin rotular base de edad, año y tipo de dato. Preferir la cifra censal y señalar si es 7+ o 15+.
- **README:** reemplazar "más del 60 % ... leen mecánicamente" por una cifra verificable (ver H9) o eliminarla.

## 5. Vacíos de información

- **Urbano/rural:** no hallé una cifra de alfabetismo urbano/rural. Estaría en las tabulaciones Redatam del INE (censopoblacion.gt, censo2018.ine.gob.gt/explorador) o en el informe de resultados del INE; no pude abrir esos portales. Una fuente de prensa da "ningún nivel educativo" (22.6 % rural vs 11.5 % urbano), pero eso no es alfabetismo y no la verifiqué.
- **Indígena/no indígena a 15+ y por idioma materno:** solo tengo pueblo (maya, xinka, garífuna, ladino) a 7+. El análisis comparativo del BID (Us y Mendoza, 2022) probablemente lo tenga, pero su servidor devolvió 403 `[no verificado]`. UNFPA, "Nuestras voces por nuestros derechos" (sección 3.1 Alfabetismo) también `[no verificado]` (el PDF superó el límite de descarga).
- **Municipal:** sin datos obtenidos. Estaría en las tabulaciones Redatam del INE por municipio.
- **Alfabetismo 7-14 / 7-17 nacional:** no obtenido; es el dato más relevante para el público de LectoApp. Estaría en Redatam (cruce edad simple por sabe leer y escribir).
- **Comparabilidad 1994/2002/2018:** no verifiqué si la definición y la pregunta censal fueron idénticas; falta leer los informes de los censos 1994 y 2002.
- **Alfabetización funcional y digital:** no hallé medición nacional válida. Estaría, de existir, en encuestas del INE (ENCOVI) o en el módulo de TIC; no las busqué en detalle.
- **Comprensión en secundaria:** no hay dato en este borrador. Candidatos: PISA-D 2017 (un resumen del Mineduc citaría 31 % en nivel 2 o más; `[no verificado]`) y evaluaciones DIGEDUCA de graduandos (el informe 2024 aparece en las descargas pero no lo analicé). Esto corresponde a otro tema de la Fase 2.
- **Edición más reciente:** CONALFA tiene proyección 2024 y una cifra citada de 2025; puede existir una proyección 2025 en su sitio que no hallé. El UIS puede tener datos posteriores a los del Banco Mundial.
- **Base de datos 2025 del Censo:** no hay un censo posterior a 2018 en lo que revisé.

## 6. Bibliografía

| Fuente | Enlace | Estado |
|---|---|---|
| INE, Censo 2018 (cruce Redatam, hospedado por CONALFA) | https://www.conalfa.edu.gt/data/censo2018.pdf | `[verificado]` |
| CONALFA, proyección 2024 | https://conalfa.edu.gt/data/proyeccion2024.pdf | `[verificado]` |
| CONALFA, proyección 2023 | https://www.conalfa.edu.gt/data/proyeccion2023.pdf | `[verificado]` |
| CONALFA, proyección 2022 | https://www.conalfa.edu.gt/data/proyeccion2022.pdf | `[verificado]` |
| CONALFA, proyección 2021 | https://www.conalfa.edu.gt/data/proyeccion2021.pdf | `[verificado]` |
| Banco Mundial WDI, alfabetismo adulto (datos UIS) | https://api.worldbank.org/v2/country/GTM/indicator/SE.ADT.LITR.ZS?format=json | `[verificado]` |
| Banco Mundial WDI, alfabetismo 15-24 | https://api.worldbank.org/v2/country/GTM/indicator/SE.ADT.1524.LT.ZS?format=json | `[verificado]` |
| Banco Mundial WDI, metadatos del indicador | https://api.worldbank.org/v2/indicator/SE.ADT.LITR.ZS?format=json | `[verificado]` |
| livinginguatemala.com (tabla secundaria de INE, Cuadros 16, 17 y Gráfico 11) | https://livinginguatemala.com/guides/guatemala-literacy-rate/ | `[verificado]` (secundaria; no sustituye al INE) |
| INE, Compendio estadístico de pueblos 2018 (dic. 2021) | https://www.ine.gob.gt/sistema/uploads/2021/12/30/20211230192119ITIf0Taxw7mbshQNenoLw9A9K5cR4pMt.pdf | `[verificado]` (gráficos parcialmente ilegibles) |
| INE/UNFPA, ficha "República de Guatemala" (Censo 2018) | https://www.ine.gob.gt/ine/wp-content/uploads/2022/07/Republica-de-Guatemala.pdf | `[verificado]` (tablas parcialmente desordenadas) |
| Mineduc/DIGEDUCA, ERCE 2019 Guatemala reporte nacional | https://edu.mineduc.gob.gt/digeduca/documents/erce/ERCE_Guatemala.pdf | `[verificado]` |
| AGN, "Guatemala avanza en la reducción del analfabetismo durante 2025" (2026-08-28) | https://agn.gt/guatemala-avanza-en-la-reduccion-del-analfabetismo-durante-2025/ | `[verificado]` (prensa oficial) |
| BID, Us y Mendoza, Pueblos indígenas en Guatemala, censos 2002 vs 2018 | https://publications.iadb.org/en/node/31484 | `[no verificado]` (HTTP 403) |
| UNFPA, "Nuestras voces por nuestros derechos" | https://guatemala.unfpa.org/sites/default/files/pub-pdf/2024-08/final_nuestras_voces_por_nuestros_derechos_completo_web.pdf | `[no verificado]` (excede el tamaño máximo) |
| INE, portal de resultados del Censo 2018 | https://censo2018.ine.gob.gt/explorador | `[no verificado]` (no abierto) |
| Minfin, presupuesto CONALFA 2023 | (aparece en una búsqueda; no abierto) | `[no verificado]` |
