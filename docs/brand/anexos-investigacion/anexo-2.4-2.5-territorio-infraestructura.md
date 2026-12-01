> **Borrador de trabajo.** Las cifras de este anexo solo son citables si aparecen en [`../investigacion.md`](../investigacion.md). La sección 14.1 de ese documento lista las correcciones que la revisión independiente aplicó a este borrador; **no las incorpora este archivo**.

# 2.4 + 2.5 Distribución territorial de establecimientos, acceso, infraestructura y conectividad

Fecha de elaboración: 2026-11-30. Borrador sujeto a `_reglas.md`.

## 1. Resumen

- Guatemala tiene cerca de 36 mil establecimientos (35,922 bajo rectoría del Mineduc según nota de prensa de enero 2025; "aprox. 36,000" según UNICEF, sept. 2026). No se pudo obtener el desglose oficial por departamento/municipio ni por sector (oficial/privado/cooperativa/municipal) en número de establecimientos; sí por matrícula 2024.
- Matrícula 2024 (SIRE, cifras preliminares al 5-ene-2025): 4,298,490 estudiantes; oficial 3,211,267, privado 900,059, cooperativa 172,929, municipal 14,235.
- Tasa neta de cobertura 2024 (Mineduc, preliminar): preprimaria 64.66 %, primaria 96.00 %, básico 53.50 %, diversificado 25.54 %. El cuello de botella territorial es el nivel medio, no la primaria.
- Infraestructura (diagnóstico Mineduc 2024, reportado por prensa; el documento original NO se pudo abrir): ~24 % de escuelas sin electricidad, ~15 % sin agua entubada, ~60 % sin drenaje, cerca de 1 de cada 10 con internet.
- Conectividad móvil (GSMA, ago. 2026): 5 % de la población fuera de cobertura móvil, pero 49 % cubierta que no usa internet móvil. El problema dominante es de uso/asequibilidad, no de cobertura.
- **No existe en lo que pude acceder un dataset abierto descargable y georreferenciado de establecimientos.** Por tanto NO se nombra ninguna aldea ni municipio como "sin escuela". Ver sección 4.
- Confianza: media-alta en cifras nacionales de matrícula/cobertura (fuente primaria leída); media-baja en infraestructura (prensa que cita un informe no localizado); baja/ninguna en distribución territorial fina.

## 2. Hallazgos

### H1. Número de establecimientos
- **Hallazgo:** El sistema educativo guatemalteco ronda los 36 mil establecimientos.
- **Dato:** 35,922 establecimientos del sector estatal bajo rectoría del Mineduc; 36,126 "centros" como total nacional citado por la misma nota; "aproximadamente 36,000" (UNICEF).
- **Población:** Establecimientos de todos los niveles (la nota no especifica si incluye inicial/extraescolar).
- **Territorio:** Nacional.
- **Año:** 2024 (publicado 10-ene-2025); UNICEF publicado 10-sep-2026.
- **Fuente:** Prensa Latina, "Guatemala matriculó 3,2 millones de alumnos en 2024 en sector público", https://www.prensa-latina.cu/2025/01/10/guatemala-matriculo-32-millones-de-alumnos-en-2024-en-sector-publico/ `[verificado]` (prensa citando datos Mineduc); UNICEF Guatemala, comunicado Giga, https://www.unicef.org/guatemala/comunicados-prensa/guatemala-avanza-hacia-la-conectividad-universal-de-sus-escuelas-para-garantizar `[verificado]`.
- **Metodología:** Registro administrativo (Mineduc), reportado por terceros.
- **Limitaciones:** Es prensa, no el anuario. La cifra de 35,922 se presenta como "sector estatal", lo que es ambiguo frente a 36,126 total; no se obtuvo desglose privado/cooperativa/municipal en establecimientos. El texto de la Memoria de Labores 2024 menciona "35 mil 197 centros educativos" en el contexto del Programa de Alimentación Escolar (preprimaria, primaria y media), que es otro universo (ver Discrepancias).
- **Implicación para LectoApp:** Orden de magnitud para dimensionar el mercado objetivo; no usar como cifra precisa de marca.

### H2. Matrícula por sector y nivel 2024
- **Hallazgo:** El sector oficial atiende ~75 % de la matrícula; el privado ~21 %; la cooperativa ~4 %; el municipal es marginal.
- **Dato:** Total 4,298,490; oficial 3,211,267; privado 900,059; municipal 14,235; cooperativa 172,929 (matrícula, no establecimientos). Los porcentajes son aritmética simple sobre estos totales.
- **Población:** Estudiantes inscritos en todos los niveles del subsistema escolar.
- **Territorio:** Nacional.
- **Año:** Ciclo escolar 2024; Memoria de Labores 2024.
- **Fuente:** Mineduc, Memoria de Labores 2024, Tabla 1, https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf `[verificado]` (PDF de 23 MB descargado y leído con pdftotext; la fila por nivel de la tabla quedó ilegible por maquetación, solo se usan los totales por sector).
- **Metodología:** Registro administrativo (SIRE), cifras preliminares al 05-ene-2025.
- **Limitaciones:** Preliminar; incluye educación inicial y primaria de adultos en el total; no desagrega por territorio.
- **Implicación para LectoApp:** La mayor parte de usuarios potenciales está en escuelas oficiales; diseñar para ese contexto (ver sección 6).

### H3. Cobertura neta por nivel 2024
- **Hallazgo:** Primaria casi universal; la cobertura cae en básico y más en diversificado.
- **Dato:** TNC 2024: preprimaria 64.66 %; primaria 96.00 %; básico 53.50 %; diversificado 25.54 %. Para contexto, la misma serie para 2021 fue 62.59 % / 95.03 % / 47.81 % / 25.51 % (reportada en búsqueda sobre documento oficial; no abrí ese documento).
- **Población:** Población en edad oficial de cada nivel (según definición Mineduc).
- **Territorio:** Nacional.
- **Año:** 2024 (Memoria publicada 2025).
- **Fuente:** Mineduc, Memoria de Labores 2024, Figura 3, https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf `[verificado]`.
- **Metodología:** Matrícula SIRE sobre población en edad escolar (proyecciones de población, no censo). No verifiqué qué proyección usa el denominador.
- **Limitaciones:** Preliminar; no hay desglose departamental/municipal; una tasa neta baja NO distingue entre falta de escuela, distancia, costo o deserción.
- **Implicación para LectoApp:** El público estable de "primaria" es el grueso (la app debe priorizar 4.º-6.º primaria y básico, según el PRD); en básico/diversificado el estudiante que sí llega suele estar más lejos de casa y más sujeto a costos.

### H4. Plan de 504 institutos de nivel medio en zonas rurales (2026)
- **Hallazgo:** El propio Mineduc reconoce que la oferta pública de nivel medio se concentra en cabeceras y que obliga a las comunidades rurales a viajar, con costo de transporte y riesgos; abrió 504 institutos para 2026.
- **Dato:** 226 institutos de básico y 278 de diversificado (504 total); más de 25 mil estudiantes beneficiados; funcionarán en jornada vespertina en edificios de primaria existentes; solo la mitad de quienes terminan primaria pasan a básico y una cuarta parte llega a diversificado (cita de Prensa Libre, no cifra oficial verificada). Conteo por departamento publicado por AGN (p. ej. Alta Verapaz 58, San Marcos 52, Huehuetenango 50, Quiché 40+15).
- **Población:** Comunidades rurales y semirurales con primaria sin nivel medio.
- **Territorio:** 22 departamentos listados por AGN; no se publicaron aquí las comunidades/municipios (no los obtuve).
- **Año:** Anuncio dic-2025 (AGN 9-dic-2025; Prensa Libre 12-dic-2025), ciclo 2026.
- **Fuente:** Prensa Libre, https://www.prensalibre.com/?p=24403684 `[verificado]`; AGN, https://agn.gt/estos-son-los-504-institutos-de-secundaria-que-el-mineduc-habilito-para-2026/ `[verificado]`. Una búsqueda mencionó "529 institutos instalados" (AGN, ago-2026): `[no verificado]`.
- **Metodología:** Anuncio institucional / registro administrativo.
- **Limitaciones:** Es evidencia de que existe el problema "primaria sin básico en comunidades rurales", pero no identifica comunidades concretas; las cifras departamentales son de institutos nuevos, no del déficit total.
- **Implicación para LectoApp:** Crecimiento esperado de matrícula rural en básico durante 2026-2027, en horario vespertino y en edificios de primaria que probablemente comparten limitaciones de infraestructura (H5). Pensar la app para uso compartido de dispositivos y sesiones cortas.

### H5. Carencias de infraestructura en escuelas oficiales (diagnóstico Mineduc 2024)
- **Hallazgo:** Una fracción importante de las escuelas oficiales carece de electricidad, agua entubada y drenaje; casi todas carecen de internet.
- **Dato (La Hora, conteos):** sin agua 5,386; sin drenaje 21,651; sin energía eléctrica 8,587; sin internet 32,023; reparación de baños 21,062; reparación de tuberías 10,484; necesitan red eléctrica 15,357 (escuelas).
- **Dato (Prensa Libre, porcentajes, de ~36 mil centros oficiales):** sin agua entubada 15 %; sin drenaje 60.2 %; sin electricidad 24 %; con internet ~1 de cada 10; sanitarios que requieren reparación 58 %; techos 48 %; pisos 42 %; puertas y ventanas 55 %.
- **Población:** Establecimientos del sector oficial.
- **Territorio:** Nacional; no hay desglose territorial en lo que leí.
- **Año:** Diagnóstico 2024 (La Hora 19-dic-2024; Prensa Libre 4-jun-2024; no se da fecha exacta del diagnóstico).
- **Fuente:** Mineduc, *Carencias sustanciales y necesidades reportadas por los centros educativos del sector oficial 2024* (título según Prensa Libre): documento original `[no verificado]`, no lo localicé. Citado en La Hora https://lahora.gt/nacionales/mlopez/2024/12/19/mineduc-mas-de-10-mil-centros-educativos-sanitarios-internet-y-otros-servicios-son-grandes-retos/ `[verificado]` y Prensa Libre https://www.prensalibre.com/guatemala/comunitario/esta-es-la-radiografia-de-la-infraestructura-escolar-publica-en-guatemala/ `[verificado]`.
- **Metodología:** Autorreporte de centros educativos (registro administrativo). El denominador exacto no se publica en los artículos; no calculé porcentajes propios sobre los conteos.
- **Limitaciones:** Dos medios reportan en unidades distintas (conteos vs. porcentajes) y no pude verificar su coherencia con el documento fuente. "Sin agua" puede significar "sin agua entubada" (15 %) y no medir calidad potable. No hay datos de aulas en mal estado a nivel nacional en estas fuentes. El diagnóstico es de 2024; las remodelaciones posteriores (Mineduc reporta más de 10 mil escuelas remozadas en 2024, ver La Hora; más de 15 mil en 2025 según La Hora 18-may-2025, `[no verificado]` solo por titular de búsqueda) pueden haber cambiado las cifras.
- **Implicación para LectoApp:** No se puede asumir que la escuela cargue el teléfono ni que tenga wifi. El uso en el aula, si existe, debe funcionar sin red ni energía confiable; la sincronización ocurre en el hogar o en el pueblo cuando haya señal.

### H6. Agua en escuelas, contraste con JMP
- **Hallazgo:** Un reporte de ONG cita al JMP OMS/UNICEF indicando que al menos 30 % de escuelas no tienen agua potable (servicio básico), mayor que el 15 % de "sin agua entubada" de Mineduc.
- **Dato:** ≥ 30 % de escuelas sin acceso a servicios de agua potable.
- **Población:** Escuelas de Guatemala.
- **Territorio:** Nacional.
- **Año:** JMP "último informe"; fact sheet de Helvetas julio 2025 (año de datos JMP no indicado).
- **Fuente:** Helvetas Guatemala, Fact Sheet WASH in Schools, julio 2025 (PDF) `[verificado]` (leído con pdftotext; cita el JMP, no consulté el JMP directamente: `[no verificado]` en origen).
- **Metodología:** Estimación del JMP (modelada), no censo.
- **Limitaciones:** Cita de segunda mano.
- **Implicación para LectoApp:** Ninguna directa; refuerza no depender de infraestructura escolar.

### H7. Conectividad escolar y Giga
- **Hallazgo:** La SIT y el Mineduc construyeron un mapa georreferenciado de escuelas con necesidades de conectividad y energía; los datos no aparecen publicados abiertamente en lo que pude verificar.
- **Dato:** ~36,000 establecimientos; 24 % de escuelas sin electricidad (UNICEF); solo 34 % de hogares urbanos con internet y 8.7 % de hogares rurales; ~60 % de la población usó internet en 2024; meta de conectividad universal escolar hacia 2030.
- **Población:** Escuelas y hogares (el comunicado no indica la fuente de las cifras de hogares).
- **Territorio:** Nacional, urbano/rural.
- **Año:** Comunicado del 10-sep-2026.
- **Fuente:** UNICEF Guatemala, https://www.unicef.org/guatemala/comunicados-prensa/guatemala-avanza-hacia-la-conectividad-universal-de-sus-escuelas-para-garantizar `[verificado]`.
- **Metodología:** No especificada en el comunicado (probablemente encuesta de hogares + registro administrativo).
- **Limitaciones:** No cita la encuesta de hogares ni el año de la cifra 34 % / 8.7 %. No dice si el mapa georreferenciado es público.
- **Implicación para LectoApp:** El hogar rural medio NO tiene internet fijo ni wifi; asumir conectividad esporádica por datos móviles prepago.

### H8. Cobertura móvil vs uso de internet móvil
- **Hallazgo:** La brecha de cobertura es pequeña; la de uso es grande.
- **Dato:** 5 % de la población fuera de cobertura móvil (95 % cubierta); 49 % cubierta pero no usa internet móvil; 5G cubre ~40 % de la población; barreras: asequibilidad de dispositivos y habilidades digitales.
- **Población:** Población total de Guatemala.
- **Territorio:** Nacional; sin desglose rural/urbano en lo que leí.
- **Año:** Informe GSMA "Guatemala 2030: Políticas para la (r)evolución digital", ago-2026.
- **Fuente:** Revista Estrategia & Negocios, 27-ago-2026, https://www.revistaeyn.com/empresasymanagement/dilema-digital-en-guatemala-mas-redes-5g-pero-millones-aun-no-se-conectan-PP31850395 `[verificado]` (cita al informe GSMA). Página de GSMA https://www.gsma.com/about-us/regions/latin-america-and-the-caribbean/es/gsma_resources/guatemala-2030-politicas-para-la-revolucion-digital/ `[no verificado]` (HTTP 403).
- **Metodología:** Modelado/estimación de GSMA con datos de operadores.
- **Limitaciones:** "Cobertura" es disponibilidad de señal, no calidad ni velocidad real; no da cifras de 3G/4G por municipio.
- **Implicación para LectoApp:** Una cobertura del 95 % no equivale a que el estudiante tenga plan de datos. Suponer señal de baja calidad y datos escasos.

### H9. Libros y materiales de lectura
- **Hallazgo:** El Mineduc distribuye textos de primer grado y libros de la serie "Descubro y…"/Mi libro de Lectura; no se encontró un dato nacional de escuelas con biblioteca.
- **Dato:** 1,531,510 textos distribuidos para primaria, beneficiando a 427,003 estudiantes de primer grado (ciclo 2025); se reportó un Programa Nacional de Lectura que busca fortalecer bibliotecas escolares (anuncio sin cifras verificadas).
- **Población:** Estudiantes de primer grado de primaria oficial.
- **Territorio:** Nacional.
- **Año:** Memoria 2024 (textos para el ciclo 2025).
- **Fuente:** Mineduc, Memoria de Labores 2024, sección 3.1, https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf `[verificado]`. Programa Nacional de Lectura: resultado de búsqueda de AGN `[no verificado]`.
- **Metodología:** Registro administrativo.
- **Limitaciones:** Cubre solo primer grado; sin datos de bibliotecas escolares, ni de calidad o disponibilidad de libros de lectura en grados superiores.
- **Implicación para LectoApp:** La escasez de materiales de lectura en grados superiores es una hipótesis de valor del producto, pero NO está demostrada aquí; no afirmarla en marca sin fuente.

### H10. Dispositivos escolares
- **Hallazgo:** La dotación de equipos del Mineduc es marginal frente al universo.
- **Dato:** 300 equipos de cómputo entregados a 18 centros; 2,200 más adquiridos para entregar en el primer trimestre de 2025; cableado y conectividad para laboratorios en 23 escuelas e institutos normales bilingües.
- **Población:** Centros receptores.
- **Territorio:** 11 departamentos nombrados para conectividad.
- **Año:** 2024.
- **Fuente:** Memoria de Labores 2024, sección 4.1 `[verificado]` (misma URL de H2).
- **Metodología:** Registro administrativo.
- **Limitaciones:** No existe un dato de dispositivos personales de estudiantes en estas fuentes.
- **Implicación para LectoApp:** El dispositivo es el teléfono del estudiante o de su familia (probablemente compartido), no uno de la escuela.

## 3. Discrepancias entre fuentes

1. **Número de establecimientos:** 35,922 (Prensa Latina, "sector estatal"), 36,126 (misma nota, total) y "aprox. 36,000" (UNICEF); la Memoria 2024 cita "35 mil 197 centros educativos" en el Programa de Alimentación Escolar (preprimaria, primaria y media oficiales). Difieren en universo (todos los niveles y sectores vs. oficial atendido por el programa) y año de corte. No es un error, pero no se debe usar una cifra como si fuese la otra.
2. **Agua:** Mineduc 2024 sin agua entubada 15 % (Prensa Libre) o 5,386 escuelas (La Hora) vs. JMP ≥ 30 % sin servicio de agua potable (Helvetas). Difieren en definición (agua entubada vs. servicio básico de agua potable) y metodología (autorreporte vs. estimación modelada).
3. **Matrícula oficial:** 3,211,267 (Memoria 2024, SIRE preliminar al 05-ene-2025) vs. 3,201,876 (Prensa Latina) vs. "más de 3.2 millones". Diferencia pequeña, probablemente de fecha de corte o inclusión de niveles.
4. **Internet:** Mineduc, ~1 de cada 10 escuelas con internet (Prensa Libre); La Hora, 32,023 sin internet. No pude cotejar ambos contra el documento original.

## 4. Vacíos de información

Cada vacío indica qué dato haría falta y dónde se pide. Mientras no se obtengan, **no se debe nombrar ninguna aldea o municipio como carente de escuela, ni elaborar rankings o mapas.**

| # | Vacío | Qué haría falta | Dónde pedirlo |
|---|---|---|---|
| V1 | Directorio georreferenciado de establecimientos (coordenadas, nivel, sector, jornada) | Base de datos del registro de establecimientos (códigos oficiales) con latitud/longitud | Mineduc, Dirección de Planificación Educativa (DIPLAN) y Unidad de Información Pública (Ley de Acceso a la Información Pública). La OGP registra el compromiso GT0112 "Datos abiertos en educación" (plan 2021-2023) con 3 datasets (estudiantes, establecimientos, tasas de cobertura) `[no verificado]`: la página OGP devolvió 403, solo vi el resumen en búsqueda; no confirmé que esos datasets sigan en línea ni que sean georreferenciados. |
| V2 | Mapa SIT-Mineduc de escuelas con necesidades de conectividad/energía | Capa georreferenciada y metodología | SIT (Superintendencia de Telecomunicaciones), Mineduc y Giga (UNICEF/UIT); el comunicado de UNICEF confirma que existe pero no su publicación. Giga Maps (giga.global) es el lugar natural; no verifiqué si incluye Guatemala. |
| V3 | Lugares poblados (aldeas, caseríos, parajes) con población y coordenadas | Registro de lugares poblados del Censo 2018 con cartografía | INE (censopoblacion.gt; la página no devolvió contenido legible) y SEGEPLAN/SINIT. No pude confirmar el total de lugares poblados. Una fuente académica (USAC) señala que INE reclasificó "urbano" para todos los lugares poblados censados, lo que borra la distinción aldea/caserío en el Censo 2018 (cita de búsqueda, no abierta). |
| V4 | Distancia de cada comunidad a la escuela más cercana por nivel | Cruce V1 × V3 (distancia/tiempo de viaje) | Análisis a pedir a DIPLAN/INE/SEGEPLAN o hacerse con V1 y V3 una vez obtenidos. Hoy no existe cifra oficial verificada. |
| V5 | Comunidades con primaria pero sin básico/diversificado | Cruce V1 × V3 por nivel | Idem. Solo hay evidencia cualitativa (H4). |
| V6 | Establecimientos por departamento, municipio, sector y nivel | Anuario Estadístico o Directorio de Establecimientos de Mineduc | DIPLAN; no localicé un anuario reciente en línea. |
| V7 | Relación establecimientos vs población en edad escolar por municipio | Proyecciones INE por municipio + V6 | INE (proyecciones de población 2018-2032) y Mineduc. |
| V8 | Documento original *Carencias sustanciales y necesidades reportadas...* 2024 con desglose territorial | El informe con tablas por departamento/municipio | Mineduc, Información Pública. |
| V9 | Razones de no asistencia (distancia, costo, trabajo) | Microdatos ENCOVI 2023 (INE) o Censo 2018 | INE; la búsqueda no devolvió tablas. El resumen del Banco Mundial (Poverty & Equity Brief, oct-2024) NO contiene razones de inasistencia ni distancia. |
| V10 | Bibliotecas escolares, aulas en mal estado, dispositivos personales | Censo escolar / registro de infraestructura | Mineduc; INE para dispositivos (ENCOVI/ENEI). |
| V11 | Cobertura 3G/4G rural y velocidad real | Mapa de cobertura y mediciones | SIT, GSMA Intelligence, operadores; Banco Mundial/ITU. No obtuve cifras rurales verificadas de 2024-2026. |
| V12 | Ediciones más recientes | Hay posible edición más nueva de la Memoria (2025) y un Anuario posterior | No verifiqué su existencia al 2026-11-30. |

Distinción exigida entre causas (no se puede atribuir ninguna a un lugar concreto con la evidencia reunida):
- Ausencia de establecimiento: sin dato (V1, V3, V4).
- Establecimiento de nivel insuficiente: hay evidencia nacional (H3, H4), sin lugares.
- Establecimiento demasiado distante: la fuente oficial lo afirma en general (H4), sin cifra de distancia (V4).
- Escuela sin condiciones adecuadas: evidencia nacional (H5), sin desglose territorial (V8).
- Falta de recursos para asistir: mencionada en H4 (costo de transporte); sin cifras verificadas (V9).

## 5. Bibliografía

- Mineduc, Memoria de Labores 2024: https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf `[verificado]`
- Prensa Latina (Mineduc), matrícula 2024: https://www.prensa-latina.cu/2025/01/10/guatemala-matriculo-32-millones-de-alumnos-en-2024-en-sector-publico/ `[verificado]`
- La Hora, diagnóstico de infraestructura, 19-dic-2024: https://lahora.gt/nacionales/mlopez/2024/12/19/mineduc-mas-de-10-mil-centros-educativos-sanitarios-internet-y-otros-servicios-son-grandes-retos/ `[verificado]`
- Prensa Libre, radiografía de infraestructura, 4-jun-2024: https://www.prensalibre.com/guatemala/comunitario/esta-es-la-radiografia-de-la-infraestructura-escolar-publica-en-guatemala/ `[verificado]`
- Prensa Libre, 504 institutos, 12-dic-2025: https://www.prensalibre.com/?p=24403684 `[verificado]`
- AGN, 504 institutos, 9-dic-2025: https://agn.gt/estos-son-los-504-institutos-de-secundaria-que-el-mineduc-habilito-para-2026/ `[verificado]`
- UNICEF Guatemala, comunicado Giga, 10-sep-2026: https://www.unicef.org/guatemala/comunicados-prensa/guatemala-avanza-hacia-la-conectividad-universal-de-sus-escuelas-para-garantizar `[verificado]`
- Revista Estrategia & Negocios (cita GSMA), 27-ago-2026: https://www.revistaeyn.com/empresasymanagement/dilema-digital-en-guatemala-mas-redes-5g-pero-millones-aun-no-se-conectan-PP31850395 `[verificado]`
- GSMA, Guatemala 2030: https://www.gsma.com/about-us/regions/latin-america-and-the-caribbean/es/gsma_resources/guatemala-2030-politicas-para-la-revolucion-digital/ `[no verificado]` (403)
- Helvetas, Fact Sheet WASH in Schools, jul-2025 (PDF): URL en helvetas.org/Publications-PDFs/Latin-America/Guatemala/ `[verificado]`
- Banco Mundial, Poverty & Equity Brief Guatemala, oct-2024: https://documents1.worldbank.org/curated/en/099713101062517013/pdf/IDU-6828e8b3-bcbe-428f-b522-b5e4dbbf0f8c.pdf `[verificado]` (no contiene datos de distancia ni internet escolar)
- Open Government Partnership, compromiso GT0112: https://www.opengovpartnership.org/members/guatemala/commitments/gt0112/ `[no verificado]` (403)
- INE, Censo 2018: https://www.censopoblacion.gt/ `[no verificado]` (sin contenido legible)
- SIT, META_3_INICIOS.pdf: https://sit.gob.gt/gob-abierto/docs/meta_3/META_3_INICIOS.pdf `[no verificado]` (PDF no legible por la herramienta; su contenido no se usó)

## 6. Implicaciones para LectoApp

Se separan hechos, interpretación y recomendación.

**Hechos (de arriba):** 24 % de escuelas oficiales sin electricidad y ~1 de 10 con internet (H5); 5 % de población sin cobertura móvil pero 49 % cubierta que no usa internet móvil (H8); hogares rurales con internet 8.7 % vs urbanos 34 % (H7, cita UNICEF sin fuente); la mayor pérdida de estudiantes ocurre entre primaria y básico (H3, H4).

**Interpretación:** El usuario típico accederá desde el teléfono (compartido) de su familia, con datos prepago limitados y señal intermitente; la escuela es un lugar poco fiable para sincronizar. No hay evidencia en este borrador sobre el modelo de dispositivo ni la RAM real de esos teléfonos.

**Recomendaciones técnicas y de diseño:**
1. **Offline-first como principio, no como extra.** Lectura y cuestionario completos sin red (coincide con el PRD). La sincronización debe ser oportunista, reintentable y tolerar semanas sin conexión; nunca bloquear el progreso por falta de red.
2. **Descarga por paquetes pequeños y reanudable.** Una lectura con su cuestionario como paquete de texto de pocos KB; descargar varias a la vez cuando haya wifi o señal buena; permitir descargar solo con wifi (opción por defecto) y mostrar el tamaño antes de bajar. Los datos son escasos: la brecha de uso (49 %) apunta a asequibilidad.
3. **Presupuesto de tamaño.** Mantener el APK bajo los 30 MB del PRD (los datos no lo contradicen; son la ruta segura). Objetivo de contenido: texto plano y SVG/imágenes muy comprimidas; evitar fotografías pesadas y animaciones continuas. Cualquier presupuesto concreto de KB por lectura es una propuesta de diseño, no una cifra derivada de estos datos.
4. **Memoria y CPU.** Asumir gama baja (2 GB de RAM del PRD). Evitar listas largas sin virtualización, animaciones Lottie grandes y fuentes múltiples; una sola familia tipográfica legible.
5. **Energía.** 24 % de escuelas sin electricidad y hogares con cortes posibles: modo ahorro de energía (sin animaciones, fondos oscuros opcionales, sin vibración ni sonido por defecto) y guardado automático de progreso en cada paso.
6. **Legibilidad en pantallas económicas.** Contraste alto (p. ej. cumplir WCAG AA como mínimo), cuerpo de texto ≥ 16 sp, interlineado generoso, evitar texto sobre imágenes y grises claros; probar en pantallas de ~5" a brillo bajo y a pleno sol.
7. **Sin dependencia de internet para identidad ni ranking.** Mostrar estados "pendiente de sincronizar" con claridad; los logros se otorgan localmente y se concilian después.
8. **Contenido de nivel medio.** Dado H3 y H4, incluir contenido de básico y diseñar el uso en horario vespertino y en dispositivos compartidos (perfiles múltiples por dispositivo, cierre de sesión rápido).
9. **Qué suposiciones de conectividad son seguras:** (a) hay cobertura móvil en la mayor parte del país, pero no hay plan de datos garantizado; (b) no hay wifi en la escuela ni en el hogar rural típico; (c) el dispositivo puede apagarse sin aviso. **No son seguras:** conexión estable al leer, subida de imágenes, streaming, y notificaciones en tiempo real.
10. **No afirmar en marca** que "las escuelas rurales carecen de libros" o que comunidades concretas no tienen escuela: no hay evidencia verificada (H9, V1-V5).

**Contraste con docs/PRD.md (§6, §8, §10):**
- NFR "< 2 s en 3G": **no contradicho; es razonable pero insuficiente como único supuesto.** Los datos indican que muchos usuarios estarán sin datos o sin señal; el requisito crítico es el funcionamiento offline, que ya está en el PRD (Offline: lectura y quiz disponibles sin conexión). Conviene añadir un NFR de "cero bloqueos sin red" y de sincronización tolerante.
- APK < 30 MB: **compatible**, no hay datos que lo contradigan; es prudente dada la escasez de datos móviles, pero no hay en este borrador cifra de espacio libre de los teléfonos.
- RAM mínima 2 GB y pantallas 5": **no confirmado ni refutado.** Ninguna fuente aquí mide el parque de teléfonos de estudiantes; la afirmación de dispositivos de gama baja es una suposición razonable que habría que validar con la Encuesta (ENCOVI/ENEI, INE) o con pruebas en campo con Giovanni.
- PRD §10 (riesgo "Conectividad de estudiantes": alta probabilidad): **confirmado** por los datos de H5, H7 y H8.
- PRD §9 deja fuera "lecturas con audio/multimedia": **coherente** con los datos de conectividad.
