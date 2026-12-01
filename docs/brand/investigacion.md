# Investigación para la identidad de LectoApp: Guatemala

**Versión:** 1.0 · **Fecha de corte:** 30 de noviembre de 2026 · **Estado:** Fase 2, revisada y lista para la Fase 3.

> **Cómo leer este documento.** Cada cifra lleva una etiqueta de evidencia:
>
> - **[P]** primaria verificada: un revisor independiente abrió y leyó la fuente original (PDF, texto oficial o API) y la cifra coincide.
> - **[S]** secundaria: la cifra existe en una fuente confiable pero derivada (tabla de otra institución, prensa oficial, compendio). La fuente original no se abrió.
> - **[NV]** no verificada por un segundo revisor: aparece en un borrador de trabajo y no se pudo contrastar. **No se usa para decidir.**
>
> Los hechos, las interpretaciones y las recomendaciones van rotulados. Lo jurídico **no es asesoría legal** y requiere validación de un abogado.
> Los borradores completos están en [anexos-investigacion/](anexos-investigacion/). Son material de trabajo: **sus cifras solo son citables si aparecen aquí** (sección 14.1 lista las correcciones).

---

## 1. Resumen ejecutivo

1. **El problema de LectoApp es la comprensión, no la lectura básica.** Entre los jóvenes de 14 a 24 años, el alfabetismo ronda el 94-95 % (Censo 2018 [P]). En cambio, en ERCE 2019, el 60,7 % de 3.º de primaria queda en el nivel más bajo de lectura y en 6.º el nivel más bajo pasó de 20,5 % (2013) a 38,8 % (2019) [P]. En Graduandos 2024, el 64,47 % no alcanza el logro en Lectura [P].
2. **La cifra del README («más del 60 % lee mecánicamente sin comprender») no tiene fuente.** Dos búsquedas independientes no la hallaron. Hay datos oficiales que dicen cosas distintas y más sólidas (ver H9). Se recomienda reemplazarla.
3. **El acceso físico no es la razón dominante de la exclusión; el dinero y el trabajo sí.** Entre quienes no asisten (4-29 años), el 24,5 % cita falta de dinero y el 15,9 % trabajo; solo el 0,51 % dice que no hay escuela [S]. El cuello de botella está en el nivel medio: neta de 53,5 % en básico y 25,5 % en diversificado frente a 96,0 % en primaria (2024) [P].
4. **El producto debe asumir conectividad escasa y un teléfono por hogar.** El 76,9 % de los hogares tiene celular y el 36,9 % internet (2023) [P]; la pobreza llega al 64,7 % en menores de 18 años [P].
5. **Los tres niveles de LectoApp coinciden con cómo se evalúa en el país.** ERCE y DIGEDUCA diseñan sus pruebas con comprensión literal, inferencial y crítica [P]. Pero **nadie reporta el desempeño por esas tres dimensiones** salvo un dato de Graduandos con diferencias pequeñas (55,6 / 54,8 / 50,3 % de aciertos). La app no debe afirmar que mide algo que el país ya midió por separado.
6. **No existe una tipografía «para dislexia» con ventaja demostrada.** El meta-análisis más reciente da g = −0,04 [P]. Se elige por legibilidad general y se ofrecen ajustes de espaciado.
7. **Los patrones textiles son la mayor línea roja.** No hay ley de propiedad intelectual colectiva vigente, y la Corte de Constitucionalidad declaró la omisión en 2017 [S]. Eso hace más estricta la cautela, no más laxa. La tienda de avatares con trajes es el mayor riesgo del producto.
8. **Hay datos clave que no existen o no se pudieron obtener** (directorio georreferenciado de escuelas, comprensión por lengua materna, rachas en niños de 7-17 años). Están en la sección 14.

---

## 2. Contexto educativo de Guatemala

- **Hecho [P/S]:** la población escolar es amplia y el sistema se concentra en primaria. En 2024 hubo 4.298.490 inscritos en todos los niveles (incluye educación inicial y primaria de adultos) [P]; el 74,7 % en el sector oficial (3.211.267), el 20,9 % privado (900.059), 4,0 % cooperativa (172.929) y 0,3 % municipal (14.235) (porcentajes calculados sobre el total) [P].
- **Hecho [S]:** las cifras de MINEDUC proceden del registro administrativo SIRE, preliminar al 5-ene-2025. El denominador de población de las tasas netas no se indica en la Memoria de Labores.
- **Hecho [S]:** el sector oficial tiene 35.922 centros según el diagnóstico de MINEDUC (1-feb-2024, citado por la agencia estatal AGN). **No es el total nacional**: no se halló el conteo con privados.
- **Interpretación:** el estudiante típico de LectoApp es de primaria o básico, de un hogar pobre, con un teléfono compartido y conectividad intermitente. Las decisiones de marca deben partir de ahí, no de una escuela urbana con Internet.

---

## 3. Alfabetización y analfabetismo

### H1. Alfabetismo nacional, Censo 2018
- **Hallazgo:** el 80,81 % de las personas de 15 años o más sabe leer y escribir; el 19,19 % no.
- **Dato:** 80,81 % / 19,19 %. Hombres 85,34 %, mujeres 76,72 % (8.023.338 de 9.928.561 en el cruce de edad por «sabe leer y escribir»).
- **Población:** 15 años o más. **Territorio:** nacional. **Año:** 2018.
- **Fuente:** INE, salida Redatam del Censo 2018 alojada por CONALFA <https://www.conalfa.edu.gt/data/censo2018.pdf>; coincidencia por sexo en el Compendio de género del INE. **[P]**
- **Metodología:** censo. Alfabeta = «sabe leer y escribir» (autodeclarado).
- **Limitaciones:** mide alfabetización básica, **no comprensión**. El portal del INE y el PDF «Resultados del Censo 2018» no abrieron, así que no se contrastó con la tabla oficial.
- **Implicación para LectoApp:** el analfabetismo adulto es contexto del hogar, no el público de la app.

### H2. Brechas por pueblo y departamento
- **Hallazgo:** el alfabetismo es menor en población maya y en Quiché.
- **Dato (7+ años, por pueblo):** ladino 88,5 %; maya 71,8 %; xinka 79,1 %; garífuna 85,3 %; afrodescendiente 88,7 %; extranjero 95,2 %. Tasa nacional 7+: 81,5 % (hombres 85,0 %, mujeres 78,3 %).
- **Dato (15+, por departamento):** Guatemala 93,51 % (máximo) y Quiché 64,51 % (mínimo).
- **Población / Territorio / Año:** 7+ (pueblos) y 15+ (departamentos); nacional y departamental; 2018.
- **Fuente:** INE, Compendio estadístico de pueblos, cuadro 2.1 (pág. 11) <https://www.ine.gob.gt/sistema/uploads/2021/12/30/20211230192119ITIf0Taxw7mbshQNenoLw9A9K5cR4pMt.pdf> **[P]**; Infografías del Censo 2018 <https://censo2018.ine.gob.gt/archivos/Infografias.pdf> **[P]**; datos por departamento, salida Redatam (texto extraído desalineado, cruzado con una tabla secundaria: revisar visualmente antes de citar) **[S]**.
- **Metodología:** censo.
- **Limitaciones:** el compendio dice «mayor de 7 años» sin aclarar si incluye a los de 7. **Falta** urbano/rural, idioma materno cruzado con alfabetismo y datos municipales.
- **Implicación para LectoApp:** el contenido no puede suponer español como lengua materna ni un hogar con adultos lectores.

### H3. Censo no es proyección
- **Hallazgo:** las cifras de CONALFA y del Banco Mundial/UIS son proyecciones, no mediciones censales, y difieren.
- **Dato (15+, proyección):** CONALFA 83,38 % (2022) y 84,51 % (2024); UIS/Banco Mundial 83,03 % (2022), 83,02 % (2023) y 82,11 % (2024). Serie 15+ de UIS/Banco Mundial: 64,21 % (1994), 69,10 % (2002), 80,81 % (2018).
- **Fuente:** CONALFA <https://www.conalfa.edu.gt/data/proyeccion2022.pdf> y <https://conalfa.edu.gt/data/proyeccion2024.pdf> **[P]**; API del Banco Mundial `SE.ADT.LITR.ZS` **[P]**.
- **Metodología:** CONALFA indica «modelo GALP del Instituto de Estadística de la UNESCO, validado por el INE». No se confirmó si el 82,11 % del Banco Mundial es estimación o dato de encuesta.
- **Limitaciones:** que 2024 sea menor que 2023 en la serie UIS no tiene explicación en la fuente. **Los 64,2 % y 69,1 % no son cifras del INE.** La serie INE de 7+ (64,6 %, 71,2 %, 81,5 %) solo aparece en una fuente secundaria. No se verificó que la definición de alfabetismo sea idéntica en los tres censos.
- **Implicación para LectoApp:** no comparar proyecciones con censos; usar siempre 2018 como cifra de anclaje.

### H4. Alfabetismo juvenil
- **Hallazgo:** entre los 14 y 24 años el alfabetismo es alto.
- **Dato:** 14-24 años: 95,4 % hombres, 94,0 % mujeres; 65+: 56,0 % hombres y 42,9 % mujeres.
- **Fuente:** INE, Compendio con enfoque de género <https://www.ine.gob.gt/sistema/uploads/2021/11/30/2021113044613QDinUvuRa9GjopyXaTuNMXc3gd6Jq1Q1.pdf> **[P]**.
- **Limitaciones:** grupos de edad distintos a los de otras tablas. La tabla de 15-24 / 50-64 / 65+ (94,6 / 64,8 / 49,1 %) **solo aparece en una fuente secundaria y no se usa**.
- **Implicación para LectoApp:** quien llega a la app sabe, en general, leer. La brecha está después: en entender.

---

## 4. Comprensión lectora

### H5. ERCE 2019, 3.º de primaria, Lectura
- **Hallazgo:** Guatemala está por debajo del promedio regional.
- **Dato:** el 39,3 % alcanza el Nivel II o superior (nivel mínimo de competencia); el 60,7 % queda en el Nivel I. Promedio regional: 55,7 %.
- **Población:** estudiantes de 3.º; muestra nacional de 5.393 estudiantes. **Año:** aplicación en el segundo semestre de 2019.
- **Fuente:** DIGEDUCA-MINEDUC, *Guatemala: Reporte nacional de resultados ERCE 2019*, gráficos 1 y 5 <https://edu.mineduc.gob.gt/digeduca/documents/erce/ERCE_Guatemala.pdf> **[P]**.
- **Metodología:** evaluación estandarizada a gran escala (UNESCO-LLECE).
- **Limitaciones:** ERCE excluye las escuelas monolingües en idioma maya. No cubre secundaria. El comunicado de UNESCO parece intercambiar cifras entre TERCE y ERCE; prevalece el reporte nacional.
- **Implicación para LectoApp:** hay una necesidad medida y masiva en primaria; la app debe servir al estudiante en el nivel más bajo, sin estigmatizarlo.

### H6. ERCE 2019, 6.º de primaria, Lectura
- **Hallazgo:** el nivel más bajo creció entre 2013 y 2019.
- **Dato:** Nivel I: 38,8 % (ERCE 2019) frente a 20,5 % (TERCE 2013). Distribución 2019: 38,8 / 45,3 / 8,9 / 7,0 %. El 15,9 % alcanza el Nivel III (regional 31,2 %).
- **Fuente:** ERCE_Guatemala.pdf, gráfico 8 y tabla de monitoreo **[P]**.
- **Limitaciones:** el informe da 15,9 % en el cuerpo y 15,4 % en un párrafo de conclusiones; **es una incoherencia interna**. Se cita 15,9 %.
- **Implicación para LectoApp:** la progresión debe tener peldaños pequeños entre el nivel I y el II, donde está la mayoría.

### H7. Graduandos 2024, Lectura
- **Hallazgo:** casi dos de cada tres graduandos no alcanzan el logro.
- **Dato:** Insatisfactorio 37 %; Debe Mejorar 27,47 %; Satisfactorio 13,16 %; Excelente 22,37 %. «No Logro» 64,47 % y «Logro» 35,53 %. El 2025 dio 35,38 % de logro **[NV: solo un borrador]**.
- **Población:** 146.503 graduandos. **Año:** 2024.
- **Fuente:** DIGEDUCA, *Informe Graduandos 2024*, sección 3.2, figura 22 <https://edu.mineduc.gob.gt/digeduca/images/informes/graduandos/INFORME_GRAD2024.pdf> **[P]**.
- **Limitaciones:** los graduandos no representan a quienes abandonaron antes.
- **Implicación para LectoApp:** los nombres oficiales de los niveles de logro (Insatisfactorio, Debe Mejorar, Satisfactorio, Excelente) son una referencia para hablar de progreso. LectoApp tiene los suyos (Principiante a Supremo) y no debe copiar los del Estado.

### H8. Graduandos 2024 por dimensión
- **Hallazgo:** la diferencia entre literal, inferencial y crítico es pequeña.
- **Dato (respuestas correctas):** literal 55,55 %, inferencial 54,75 %, crítico 50,33 %.
- **Fuente:** Informe Graduandos 2024, sección 4.3, figura 31 (pág. 59) **[P]**.
- **Limitaciones:** son porcentajes de aciertos, **no niveles de dominio**. No hay reporte por dimensión en primaria ni básico. ERCE usa las tres dimensiones como diseño de la prueba pero reporta por niveles de desempeño I-IV.
- **Implicación para LectoApp:** los tres niveles tienen respaldo en el marco oficial, pero la app no puede decir que «el país mide los tres por separado».

### H9. La cifra del README no se sostiene
- **Hallazgo:** la afirmación «más del 60 % de los estudiantes leen de manera mecánica sin comprender» no tiene fuente.
- **Evidencia:** dos búsquedas independientes (con la frase exacta y por tema) no la encontraron en ninguna fuente oficial ni académica. Lo único con «60 %» es una nota de prensa de marzo de 2024 donde una empresa de tutorías dice «hasta el 60 %» para México y Centroamérica.
- **Cifras oficiales cercanas, que miden otra cosa:** 60,7 % de 3.º en Nivel I (ERCE 2019) **[P]**; 64,47 % de «No Logro» en Graduandos 2024 **[P]**.
- **Implicación:** sustituir la cifra por una verificable. **Aplicado el 30-nov-2026** en `README.md` (única aparición; el portfolio no la contenía). El 60 % de `docs/PRD.md` es otra métrica (meta de aprobación al primer intento) y no cambia.

### 4.1 Qué habilidades debe desarrollar la app y cómo representar el aprendizaje (interpretación)
- **Hecho:** el marco oficial define literal (información explícita), inferencial (información implícita) y crítica (evaluar y juzgar el contenido o los recursos del texto) [P].
- **Interpretación:** la dificultad debe progresar combinando el tipo de pregunta con la complejidad del texto, no solo con el número de aciertos.
- **Interpretación:** representar el progreso como **profundidad** (capas: superficie, interior, horizonte) en vez de una colección de preguntas o una barra de XP; el aprendizaje es entender, no acumular.

---

## 5. Escolarización y exclusión

### H10. Cobertura neta 2024
- **Dato:** preprimaria 64,66 %; primaria 96,00 %; básico 53,50 %; diversificado 25,54 %. Año 2023: preprimaria 64,55 %, primaria 95,79 %, básico 50,97 %, diversificado 24,50 %.
- **Fuente:** MINEDUC, *Memoria de Labores 2024*, figura 3 <https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf> y *Memoria 2023* (figura 1, tabla 38) **[P]**.
- **Metodología:** registro administrativo SIRE; las cifras 2024 son preliminares.
- **Limitaciones:** las Memorias no indican el denominador de población. **Las tasas brutas (109,2 / 67,9 / 33,8 %) que apareció en un borrador no existen en ninguna Memoria y se descartan.** La sobreedad no se puede calcular con la neta y la bruta.
- **Implicación:** la brecha está en el nivel medio. El público de LectoApp (básico y diversificado) es el que más se pierde.

### H11. Motivos de inasistencia, Censo 2018
- **Dato (personas de 4 a 29 años que no asisten; ≈4,1 millones):** falta de dinero 24,50 %; trabajo 15,93 %; «no le gusta / no quiere ir» 14,42 %; se casó o unió 6,75 %; embarazo 0,76 %; no hay escuela 0,51 %; falta de maestro 0,17 %; no declarado 15,65 %.
- **Fuente:** CONADI, *Revista* (dic. 2021), tabla 1, con datos del Censo 2018 <https://prensalibre.com/wp-content/uploads/2024/08/REVISTA-CONADI-WEB.pdf> **[S]**. En general asiste el 48,7 % y no asiste el 51,3 % de las personas de 4 a 29 años (de 8.051.902) **[S]**.
- **Limitaciones:** los porcentajes se calculan sobre quienes no asisten, no sobre el total. El rango 4-29 años **no es edad escolar**. No se abrió la tabla original del INE.
- **Implicación:** el obstáculo dominante es económico y laboral. La marca no debe sugerir que el estudiante es «el problema» ni que estudiar es un lujo.

### H12. Pobreza y tecnología, ENCOVI 2023
- **Dato:** pobreza general 56,0 % (extrema 16,2 %); menores de 18 años 64,7 %; rural 66,3 % y urbana 46,6 %. Hogares con celular 76,9 %; con internet 36,9 %; con celular o internet 84,0 %.
- **Fuente:** INE, presentación ENCOVI 2023 <https://www.ine.gob.gt/sistema/uploads/2024/08/22/20240822114108C8yVRfg31LHXw3XQoGrbhsliMBSp9HFC.pdf> **[P]**; INE, *Perfil estadístico* <https://www.ine.gob.gt/wp-content/uploads/2025/11/01.-GUATEMALA-PERFIL-ESTADISTICO.pdf> **[P]** (la atribución a ENCOVI de las cifras de tecnología viene de la búsqueda, no del PDF).
- **Metodología:** encuesta de hogares; campo del 6-ago al 27-dic de 2023. UNICEF cita 64,8 % para niñez con otro corte; se usa la cifra del INE.
- **Implicación:** diseñar para un teléfono compartido por hogar; sin cuenta pagada, sin compras como puerta de progreso, **offline como promesa central**.

### H13. Deserción
- **Dato:** 8,9 % en básico y 8,1 % en diversificado (2021).
- **Fuente:** Icefi / Save the Children con datos de MINEDUC <https://mail.icefi.org/sites/default/files/guia_metodologica_-_desercion_escolar.pdf> (pág. 30, gráfica 7) **[P]**.
- **Limitaciones:** «en promedio» y «el caso más agudo»; dato de 2021, anterior a la recuperación. **Faltan** repitencia, finalización y transición entre ciclos con fuente primaria.

### 5.1 Dos poblaciones distintas (obligatorio distinguir)
1. **Fuera del sistema:** la mayoría sale por dinero o trabajo (H11), sobre todo después de primaria (H10). **LectoApp no los alcanza si no pueden volver a una escuela**; ese límite hay que reconocerlo.
2. **Dentro, pero sin desarrollar habilidades:** es la población que sí usa la app y la que muestran ERCE y Graduandos (H5-H7).

---

## 6. Distribución territorial de establecimientos

- **Hecho [S]:** el sector oficial tiene 35.922 centros (diagnóstico MINEDUC de 2024); Prensa Libre dice «cerca de 36 mil». No se halló el total nacional con privados.
- **Hecho [NV]:** el borrador de territorio cita 504 institutos rurales abiertos para 2026 (226 de básico y 278 de diversificado). **No lo verificó un segundo revisor.**
- **Vacío mayor:** **no se halló un directorio abierto y georreferenciado de establecimientos** (el compromiso de datos abiertos de MINEDUC existe, pero esa página dio 403). Por eso **no se nombra ningún municipio ni aldea «sin escuela»** y no hay rankings. Para hacerlo haría falta cruzar: directorio MINEDUC georreferenciado, lugares poblados del Censo 2018, población por comunidad y distancias. Los pedidos concretos están en la sección 14.
- **Distinciones que el análisis futuro debe respetar:** ausencia de establecimiento / escuela de nivel insuficiente / escuela demasiado distante / escuela sin condiciones adecuadas / falta de recursos para asistir. **Un bajo alfabetismo no prueba falta de escuela.**
- **Implicación:** ninguna decisión de marca puede apoyarse en un mapa que no existe. Si el cliente quiere priorizar territorios, es una tarea de datos aparte.

---

## 7. Infraestructura y conectividad

### H14. Condiciones de las escuelas oficiales (2024)
- **Dato (de 35.922 centros oficiales):** sin drenaje 21.651 (60,27 %); sin electricidad 8.587 (23,90 %); sin agua 5.386 (14,99 %); sin internet 32.023 (≈89 %, es decir ≈11 % con internet).
- **Fuente:** prensa (La Hora, 19-dic-2024; Prensa Libre, 4-jun-2024) que cita el informe «Carencias sustanciales y necesidades reportadas por los centros educativos del sector oficial 2024». **[S]** El informe original **no se encontró en línea**.
- **Metodología:** autodiagnóstico de los centros (registro administrativo).
- **Limitaciones:** solo escuelas oficiales; las cifras no se pueden desagregar por territorio con lo hallado.
- **Implicación:** **la app no puede asumir escuela conectada, ni siquiera con electricidad estable.** El caso de uso real es en casa o con datos móviles limitados.

### 7.1 Conectividad móvil
- **[NV]:** un borrador cita GSMA (ago-2026) con 5 % de la población sin cobertura y 49 % cubierta que no usa internet móvil; y UNICEF con 8,7 % de hogares rurales con internet frente a 34 % urbanos, sin fuente ni año. **Ninguno se verificó.** Lo único firme es ENCOVI (H12).
- **Contraste con el PRD (`docs/PRD.md`):** el requisito offline-first y el APK menor de 30 MB están respaldados. El objetivo de «carga de una lectura en 2 s en 3G» no se contradice, pero **no basta como supuesto único**. Los 2 GB de RAM mínimos no se pueden confirmar ni refutar con estas fuentes.

---

## 8. Desigualdades sociales, lingüísticas y territoriales

- **Económica [P]:** pobreza 64,7 % en menores de 18 años; 66,3 % rural frente a 46,6 % urbano (H12).
- **Lingüística [S]:** idioma materno de la población de 4+ años: español 69,9 %, idiomas mayas 29,6 % (4.021.870 de 13.566.897), calculado sobre el cuadro 12 del informe de resultados, citado por una fuente secundaria. **El 29,7 % que aparece en un borrador es una suma propia con garífuna y xinka y no es una cifra publicada.**
- **De pueblo [P]:** brecha de alfabetismo de 16,7 puntos entre ladinos (88,5 %) y mayas (71,8 %) entre las personas de 7 años o más.
- **De género [P]:** 8,6 puntos entre hombres y mujeres de 15+ años (85,34 % y 76,72 %), pero **en los jóvenes de 14-24 es de 1,4 puntos** (H4).
- **Territorial [S]:** 29 puntos entre Guatemala (93,5 %) y Quiché (64,5 %) en alfabetismo de 15+.
- **No hay datos verificados** de comprensión por lengua materna maya, por sexo ni por área (DIGEDUCA no desagrega lo hallado). Ver sección 14.
- **Implicación:** una app en español estándar, con referencias culturales hispanohablantes, **excluye de entrada a una parte de la población que ya está en desventaja**. Se necesita contenido multilingüe como capacidad del sistema, aunque el MVP salga en español.

---

## 9. Cultura e identidad guatemalteca

### H15. Composición y pueblos
- **Dato (autoidentificación, Censo 2018):** Maya 41,7 %; Ladino 56,0 %; Xinka 1,8 %; Garífuna 0,1 %; Afrodescendiente/creole/afromestizo 0,2 %; Extranjero 0,2 % (suman 100,0 %).
- **Fuente:** INE, *Infografías del Censo 2018*, «Porcentaje de población por autoidentificación» <https://censo2018.ine.gob.gt/archivos/Infografias.pdf> **[P]**.
- **Limitaciones:** el texto extraído no etiqueta explícitamente la base. La población total de 14.901.286 la citan UNFPA/OACNUDH/PNUD (2022) y la prensa; no la tomé de una tabla del INE.

### H16. Idiomas nacionales
- **Hecho [P]:** la Ley de Idiomas Nacionales (Decreto 19-2003) **no lista idiomas individuales**; solo nombra tres grupos (mayas, garífuna, xinka) y declara el español idioma oficial (art. 1). El listado está en el **Reglamento (Acuerdo Gubernativo 320-2011, art. 3)**: 22 idiomas mayas, garífuna y xinka, es decir **24 idiomas indígenas más el español**.
- **Los 22 idiomas mayas** (contados en la traducción tz'utujil de la ALMG): Achi', Akateko, Awakateko, Chalchiteko, Ch'orti', Chuj, Itza', Ixil, Jakalteko, Kaqchikel, K'iche', Mam, Mopan, Poqomam, Poqomchi', Q'anjob'al, Q'eqchi', Sakapulteko, Sipakapense, Tektiteko, Tz'utujil y Uspanteko.
- **Fuente:** ley <https://axl.cefan.ulaval.ca/amsudant/guatemala-loi-LNG-2003.htm> (copia no oficial); reglamento, traducción de la ALMG <https://almg.org.gt/wp-content/uploads/2025/09/Traduccion-Ley-de-Idiomas-Nacionales-Decreto-19-2003-y-su-Reglamento-en-Tzutujil.pdf> **[P/S]**.
- **Limitaciones:** el texto oficial en español del reglamento no se abrió. La ALMG debe validar toda ortografía.

### H17. Popol Vuh y derechos
- **Hecho [S]:** el texto fue declarado Libro Nacional el 30-may-1972 y Patrimonio Cultural Intangible por el Acuerdo Ministerial 826-2012 (27-ago-2012; otra fuente dice 22-ago). El texto de ambos instrumentos no se encontró.
- **Hecho [P]:** el plazo general de derechos patrimoniales es la vida del autor más 75 años (Decreto 33-98, art. 43, con reformas de 2006) <https://www.wipo.int/wipolex/es/text/585503>.
- **Aplicación [NV]:** según el borrador, la traducción de Recinos estaría protegida hasta 2037 y la de Sam Colop también; Ximénez figura sin copyright en EE. UU. **No se verificaron las fechas de muerte ni las cesiones de derechos.** El contenido del seed de LectoApp es una paráfrasis; conviene documentar la edición de referencia y validar con un abogado antes de citar textos.
- **Implicación:** adaptación propia y atribuida; para citas literales, licencia o traducción nueva.

### 9.1 Qué puede inspirar (A), qué requiere autorización (B) y qué evitar (C)
*(Interpretación, apoyada en los principios de H18 y H19. Detalle de 19 filas en el anexo 2.7.)*

| Elemento | A: inspiración abstracta | B: autorización / consulta | C: evitar |
|---|---|---|---|
| Identidad maya contemporánea | personas indígenas en vida cotidiana actual, con ilustración propia | retratos de personas reales | presentarla solo como pasado arqueológico |
| Textiles: técnica | la estructura de tejer (urdimbre y trama) como metáfora de la lectura | mostrar el proceso con una tejedora o cooperativa, con crédito y pago | la tejedora como figura exótica |
| Textiles: traje y diseños | **ninguna: no hay vía abstracta segura** | colaboración remunerada con una comunidad o asociación | cualquier patrón, color o ícono tomado de un traje; «estilo maya» genérico |
| Calendario / cosmovisión | la idea de ciclo como ritmo, sin nombrar el calendario | contenido educativo explícito | glifos, nawales, mapear los 5 niveles a calendario o colores sagrados |
| Popol Vuh | temas narrativos abiertos (luz y oscuridad, maíz, agua) | citas de traducciones protegidas | mezcla pseudo-glífica; humor sobre seres sagrados |
| Idiomas | nombrarlos correctamente | cualquier palabra o audio en un idioma maya | palabras decorativas, nombres «mayas» inventados |
| Paisaje | formas y colores del territorio en estilo propio | lugares de uso ceremonial | la postal turística (volcán + lago + traje) como único mensaje |
| Barriletes, alfombras, marimba | ideas abstractas (elevar, módulo, ritmo) construidas desde cero | diseños concretos de un barrilete, taller o grupo | el confeti o la «fiesta» genérica |
| Jade, tintes | el tono verde y los tintes naturales como inspiración de color | combinaciones asociadas a un traje o comunidad | pastiche de máscara «maya» |
| Quetzal | ave como inspiración de mascota | — | combinarlo con elementos del escudo o los colores de la bandera de forma que parezca oficial |

**Reconocimientos UNESCO [NV, no contrastados por un segundo revisor]:** el borrador cita Rabinal Achí y garífuna (2008), Nan Pa'ch (2013), Semana Santa (2022) y barriletes gigantes (2024).

---

## 10. Ciencia de la lectura y accesibilidad

### H18. Fuentes «para dislexia»
- **Hallazgo:** no hay evidencia de una ventaja de OpenDyslexic ni de Dyslexie.
- **Dato:** meta-análisis de 15 estudios, 91 tamaños de efecto, N = 688 estudiantes con dislexia; g = −0,04 (IC 95 % −0,15 a 0,07; p = 0,5). Comparación con Times New Roman y Arial.
- **Fuente:** Azzarello, Paek, Hodge, Jameson y Lewis, *Annals of Dyslexia* 76(3):635-657, 2026, DOI 10.1007/s11881-026-00389-8; manuscrito en <https://strathprints.strath.ac.uk/97732/> **[P/S]** (el repositorio da un manuscrito aceptado; la versión final de Springer pide login).
- **Limitaciones:** los estudios que ven algún efecto lo atribuyen al **espaciado**, no a la forma de las letras, y la evidencia sobre el espaciado es contradictoria. Lexend, Atkinson Hyperlegible y Andika **no tienen estudio revisado por pares que pruebe su eficacia**.
- **Implicación:** elegir por legibilidad general y licencia; ofrecer ajustes de tamaño y espaciado. No vender una fuente como solución a la dislexia.

### H19. Recompensas y motivación
- **Dato:** meta-análisis de 128 estudios (Deci, Koestner y Ryan, *Psychological Bulletin* 125(6):627-668, 1999). Las recompensas tangibles esperadas reducen la motivación intrínseca (d = −0,36); por participar −0,40, por completar −0,36 y por rendir −0,28. Las inesperadas no tienen efecto (≈0,01).
- **Matiz decisivo para niños:** el feedback verbal positivo sube la motivación (d = 0,33) **en el agregado, pero en niños es solo 0,11 y no es significativo**; el promedio lo sostienen los universitarios (0,43). Las recompensas tangibles dañan más a los niños (−0,46 cuando dependen del compromiso).
- **Fuente:** texto completo <https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf> **[P]**.
- **Limitaciones:** es evidencia de recompensas externas, no de todo diseño de puntos. Sobre rankings, rachas y mentalidad de crecimiento la evidencia es escasa o disputada. **No existen estudios sobre rachas en niños de 7 a 17 años.**
- **Implicación:** el progreso se comunica con información («entendiste la idea central»), no con moneda. Los puntos son retroalimentación, no recompensa por participar.

### H20. Reglas de accesibilidad (WCAG 2.2, w3.org) [P]
- 1.4.3: contraste de texto 4,5:1 (3:1 para texto grande: ≥18 pt, o 14 pt en negrita). 1.4.11: componentes no textuales 3:1. 1.4.1: **el color no puede ser el único medio visual** (nivel A). 1.4.12: soportar interlineado ≥1,5, espacio entre párrafos ≥2, letras ≥0,12 y palabras ≥0,16 del tamaño de fuente (nivel AA; obliga a **soportarlo** si el usuario lo aplica, no a usarlo por defecto). 2.5.8: objetivos de al menos 24×24 px CSS (AA), con excepciones por espaciado.
- **Implicación crítica:** hoy los niveles Literal/Inferencial/Crítico se distinguen por la rampa cromática. **Deben llevar además forma o icono distinto y una etiqueta de texto.**

### H21. Tipografías candidatas (licencia y peso verificados en `google/fonts`) [P]
| Familia | Licencia | Reserved Font Name | Peso TTF (sin subset) |
|---|---|---|---|
| Lexend (variable) | SIL OFL 1.1 | sí («RevReading Lexend») | 171,6 KB |
| Atkinson Hyperlegible Next (variable) | OFL 1.1 | no | 111,9 KB |
| Atkinson Hyperlegible Regular / Bold | OFL 1.1 | no | 53,1 / 54,0 KB |
| Nunito (variable) | OFL 1.1 | no | 270,4 KB |
| Andika (3 estilos) | OFL 1.1 | sí («Andika», «SIL») | ≈2,05 MB |

- Lexend + Atkinson Next variables pesan ≈284 KB (suma de los dos TTF de la tabla, sin subset). Que Android cargue TTF/OTF y no woff2 lo afirma un borrador y **no se contrastó**: se confirma en el piloto técnico.
- **OpenDyslexic no está en `google/fonts`: su licencia no se verificó y no debe asumirse libre.**
- **Fuentes variables en Expo SDK 54: sin confirmar.** La documentación de la v54 describe soporte de `wght` en Android; la de «latest» dice que llega en SDK 58. Nadie lo probó en un dispositivo. La ruta segura son fuentes estáticas por peso.

---

## 11. Riesgos culturales y legales

*Esto no es asesoría legal. Todo lo interpretativo requiere validación por un abogado y por personas de las comunidades.*

### H22. Marco vigente
- **No existe una ley de propiedad intelectual colectiva indígena.** La Corte de Constitucionalidad (exp. 2112-2016, sentencia del 24-oct-2017) resolvió una inconstitucionalidad por omisión legislativa, «Parcialmente con Lugar». La exhortación al Congreso sin plazo la confirma un comentario académico de 2025; **la parte resolutiva original no se leyó** **[S]**. Las iniciativas 5247 (2017) y 6136 siguen sin aprobación según las fuentes disponibles; su estado a noviembre de 2026 es **desconocido**.
- **Decreto 26-97, art. 53** [P]: prohíbe menoscabar la cultura tradicional (trajes, idiomas, fiestas, rituales) con multa de Q5.000. Edición oficial del MCD de 2004; no se verificaron reformas posteriores al Decreto 81-98.
- **Decreto 57-2000, art. 20 (h, i, j, l)** [P]: son inadmisibles las marcas contrarias a la moral o al orden público, que ofendan o ridiculicen símbolos o ideas, que induzcan a error sobre la procedencia cultural o que imiten escudo, bandera o emblema sin autorización.
- **Decreto 104-97** [S]: es la «Ley Normativa de la Bandera Nacional y del Escudo de Armas»; **no incluye el Himno**. No se encontró un artículo sobre uso comercial, pero **el texto íntegro no se pudo abrir, así que «no lo regula» no está probado**. Para el quetzal como ave, la prensa cita un decreto de 1871; no hay uno moderno confirmado.
- **Regla provisional:** no usar bandera ni escudo en la marca ni en la mascota, sin entrar en el debate sobre qué permite la ley.

### 11.1 Líneas rojas
*(17 líneas completas y sus fundamentos en el anexo 2.8; aquí las decisivas. Una línea «(legal)» tiene base en norma; «(ética)» es estándar recomendado.)*
1. **(ética)** No copiar, vectorizar ni «inspirarse de cerca» en un diseño de huipil o traje identificable por comunidad, para patrones, fondos, avatares o stickers, sin autorización de la comunidad o la tejedora.
2. **(ética)** No vender trajes tradicionales como cosméticos de pago, «skins» o ítems de rareza o azar en la tienda de avatares.
3. **(ética)** No inventar «diseños mayas» pseudo-geométricos y atribuirlos a una cultura sin fuente.
4. **(legal, a validar)** No registrar como marca, logo o patrón propio un motivo tomado de un textil o glifo.
5. **(legal/ética)** No caricaturizar ni usar como power-ups, enemigos cómicos o monedas a seres o rituales sagrados del Popol Vuh sin revisión.
6. **(ética)** No mapear los cinco niveles de progresión a nawales, calendario, direcciones o colores sagrados.
7. **(ética)** No presentar a la cultura maya solo en pasado; mostrar niñez y vida cotidiana actual.
8. **(ética)** No mezclar iconografía de culturas distintas ni usar glifos como decoración sin sentido.
9. **(ética)** No dibujar a personas indígenas con rasgos exagerados ni como «sabio» o «guía» únicamente.
10. **(legal, recomendado)** No usar fotos ni calcos de menores reales sin consentimiento de la familia y de la comunidad.
11. **(ética)** No inventar «dialecto» ni usar nombres en idiomas mayas sin validar con la ALMG.
12. **(legal, a validar)** No modificar la bandera ni el escudo, ni usarlos en el logo o la mascota.
13. **(legal)** No usar ilustraciones, íconos o fuentes sin licencia documentada; registrar autor, licencia, enlace y fecha de cada recurso.
14. **(ética/legal)** No generar imágenes de trajes, personas o glifos mayas con IA para producción final sin revisión cultural. El estatus legal de las obras con IA en Guatemala **no se investigó**.

### 11.2 Mecanismo de revisión cultural (propuesta; no es un protocolo oficial)
> **Decisión del cliente (30-nov-2026): no se contactará a terceros.** El consejo descrito abajo queda como protocolo **diferido**: se activa si en el futuro se quiere incluir elementos de la columna B (sección 9.1). Mientras tanto, el equipo aplica la checklist de 16 puntos del anexo 2.8 y se queda dentro de la columna A.

- **Quién:** consejo de 5-7 personas: 2-3 de comunidades mayas (incluida una tejedora o artesana, y un guía espiritual cuando haya contenido ceremonial), 1 lingüista o hablante vinculado a la ALMG, 1 especialista en Popol Vuh, 1 docente de educación bilingüe intercultural, 1 abogado (sin voto cultural) y 1 secretaría del equipo (sin voto).
- **Qué se revisa:** nombre, logo, mascota, paleta si evoca textiles, todo ítem de avatar con vestimenta, ilustraciones del Popol Vuh, textos en idiomas mayas y cualquier símbolo, glifo o patrón.
- **Cuándo:** antes del diseño (brief y moodboard), en bocetos, en preproducción, y después de publicar (canal de reporte permanente y revisión anual). Un hallazgo grave en preproducción detiene la publicación.
- **Consentimiento:** por escrito, en español y en el idioma de la comunidad, indicando qué se usará, dónde, por cuánto tiempo, si es comercial, la compensación y cómo retirarlo. Cuando el elemento es colectivo, el de una persona sola no basta.
- **Compensación:** pago por revisión (no «en especie» ni «visibilidad»); si un diseño o saber se usa directamente, regalía o pago único acordado. **No hay cifras de referencia verificadas.**
- **Desacuerdo:** un voto negativo de la comunidad cuyo elemento se usa tiene efecto de veto sobre ese elemento; si hay desacuerdo entre revisores, se elige la opción de menor riesgo; no se publica lo disputado.
- **Base:** el estándar de la CC (autorización, justa retribución, reparto de beneficios) y la declaración de la ONU sobre pueblos indígenas (art. 31) **[S]**. Los protocolos de UNESCO/OMPI y los códigos de ética citados en el anexo se ubicaron por búsqueda pero **no se abrieron**; hay que leerlos antes de citarlos.
- **Checklist previa a publicar:** 16 puntos en el anexo 2.8.

---

## 12. Referentes de marca

*(Evidencia más débil de toda la investigación: **no se pudo verificar la identidad visual de ninguna marca**. Duolingo redirigió su sitio de diseño. No se describe nada visual de marcas ajenas.)*

- **[S]** Hay estudios cualitativos pequeños y no causales sobre «dark nudges», obligación y «goal drift» en rachas de Duolingo (Hadi Mogavi et al., 2022; estudio con díadas padre-hijo, ACM IDC, 2026). **Ningún estudio sobre rachas en niños de 7-17 años.**
- **[S]** Common Sense Media recoge quejas de suscripción y de catálogos que «se quedan jóvenes» para adolescentes (Epic, Lingokids).
- **[S]** StoryWeaver y African Storybook (acceso abierto, multilingüe, hasta ≈10 años) y la app de lectura y creación offline de African Storybook son lo más cercano a LectoApp en espíritu.
- **[S]** MINEDUC distribuyó en 2025 1.208.243 libros en 10 idiomas mayas, hasta primaria. **No se halló una marca guatemalteca de lectura gamificada y offline de uso masivo**; Fundación Castillo Córdova y Fundación Paiz no tienen un programa de lectura comparable.
- **Sin analizar:** Sago Mini, Matific, Kids A-Z y Wonderschool.

### 12.1 Oportunidades de diferenciación (recomendaciones)
1. **Premiar comprensión, no constancia ni velocidad.** Ninguna fuente leída estructura el progreso por Literal / Inferencial / Crítico.
2. **Offline-first como promesa visible.**
3. **Sin descensos de liga ni comparación pública forzada.** Rachas, si existen, con perdón automático.
4. **Una marca que crece con el usuario (7 a 17).** Los referentes abiertos cubren hasta ≈10 años.
5. **Multilingüe y local por diseño,** con el cliente en control editorial.
6. **Confianza con evidencia:** medir y publicar resultados con sus límites.
7. **Transparencia comercial:** sin cobros ocultos.

**Trampas de categoría (hipótesis de trabajo, sin verificación visual):** mascota animal que entristece si no vuelves; fuentes redondeadas infantiles y colores primarios iguales para 7 y 17 años; insignias como único lenguaje de logro; tableros de líderes y ligas con descenso; «pierdes tu racha» como presión; imaginería de cuentos europeos sin contexto local; precios en dólares con suscripción recurrente sin adaptación local.

---

## 13. Implicaciones para LectoApp

*Cada una es una recomendación (interpretación) y remite a su hallazgo. No son hechos.*

### Producto y contenido
1. **Servir al nivel más bajo sin estigma.** La mayoría de la población con dificultad está en el Nivel I (H5, H6). Los peldaños iniciales deben ser alcanzables y la dificultad, gradual.
2. **El error no resta ni avergüenza.** Intentos ilimitados, releer sin penalización, mensajes informativos y neutros («Revisemos esto»), sin rojo a pantalla completa ni sonido de fallo (H19, H20).
3. **Sin ranking público.** Si el cliente exige comparación, que sea voluntaria y colaborativa (H19, H12 sobre desigualdad económica).
4. **Sin compras que condicionen el progreso.** La tienda de avatares no puede sentirse como presión económica en un país donde el 64,7 % de los menores vive en pobreza (H12). El progreso académico es el protagonista; las recompensas, secundarias.
5. **Contenido multilingüe como capacidad del sistema** (H16, H2), aunque el MVP salga en español. Los nombres y textos en idiomas mayas se validan con la ALMG.
6. **Cifra del README corregida** (H9), ya aplicada.

### Diseño
7. **Los niveles se distinguen por forma, icono y etiqueta, nunca solo por color** (H20). Es un cambio sobre lo que hoy existe.
8. **Progreso como profundidad, no como colección de preguntas** (4.1). Que Literal, Inferencial y Crítico se lean como capas de un mismo texto.
9. **Reglas medibles de lectura** (a validar con niños y en dispositivos reales): texto de lectura ≥ 16 sp (propuesta de partida más alta en primaria: 18-20 sp); interlineado ≥ 1,5; línea de 35 a 60 caracteres en teléfono; objetivos táctiles ≥ 48 dp en controles primarios (convención Material, **[NV]**), nunca menos de 24 px CSS con separación (2.5.8); contraste ≥ 4,5:1 en texto y ≥ 3:1 en componentes. Tamaño del texto ajustable en tres niveles como mínimo. Los tamaños por edad tienen **respaldo débil** (el único estudio verificado es en papel y hebreo).
10. **Tipografía:** legibilidad general, formas abiertas y diferenciación clara de l/I/1 y a/g; OpenDyslexic, si el cliente la quiere, solo como opción voluntaria y tras verificar su licencia (H18, H21). Sin medir primero en dispositivo real.
11. **Movimiento sobrio:** celebraciones breves y omitibles que respeten el ajuste de «reducir movimiento»; sin destellos mayores a 3 por segundo (WCAG 2.3.1); sin bonificación por rapidez.
12. **Ligereza:** presupuesto de tamaño pensado para un APK menor de 30 MB y 2 GB de RAM; sin imágenes pesadas ni animaciones innecesarias; todo el contenido descargable.

### Marca
13. **Concepto de partida: «leer es entretejer sentido».** Idea de entrelazar hilos (literal, inferencial, crítico) con una geometría propia de líneas que se cruzan, **sin rombos, grecas ni formas de traje**. Prueba de control: una tejedora que viera el diseño no debería reconocer una comunidad ni un diseño.
14. **Paleta del territorio, no postal turística:** tonos de volcán, lago, bosque nuboso, tierra y verde jade; tintes naturales (añil, cochinilla, achiote) como inspiración, sin replicar combinaciones de un traje.
15. **Personajes cotidianos de distintos pueblos con ropa de diario, no figuras «ancestrales».** Si aparece un traje, con consulta y sin inventar uno «genérico».
16. **Sin co-creación externa (decisión del cliente, 30-nov-2026):** no se contactará a la ALMG, asociaciones de tejedoras ni docentes mayas. Consecuencia de diseño: **la identidad se limita a los elementos de la columna A de la sección 9.1** (inspiración abstracta propia). Todo lo de la columna B queda fuera hasta que exista una revisión externa, y lo de la columna C, siempre. Esto afecta a idiomas mayas (no se incluyen palabras ni audio sin validar), al Popol Vuh (solo la adaptación propia ya existente) y a los trajes en la tienda de avatares (ninguno).
17. **Tono:** respetuoso, sin caricaturizar el habla chapina. Los modismos se usan con criterio y se prueban con docentes y estudiantes de distintas regiones.
18. **Lo que no se usa:** nawales, glifos, calendario, «tipografía maya», patrones de stock, ni «inspirado en el huipil de X»; bandera ni escudo.

---

## 14. Vacíos de información

### 14.1 Correcciones aplicadas en esta revisión (los borradores las contienen)
| En el borrador | Corrección | Por qué |
|---|---|---|
| Serie 64,2 / 69,1 % presentada como censal | Son del Banco Mundial/UIS (15+), no del INE | Fuente distinta; la serie INE 7+ solo es secundaria |
| 29,7 % idiomas indígenas como idioma materno | La cifra publicada es 29,6 % (solo mayas) | Era una suma propia con garífuna y xinka |
| Tabla 15-24 / 50-64 / 65+ (94,6 / 64,8 / 49,1 %) | **No se usa** | Solo en una fuente secundaria; el INE usa otros grupos |
| 35.922 «establecimientos del país» | Son **centros oficiales** | El total nacional con privados no se halló |
| Tasas brutas 109,2 / 67,9 / 33,8 % | **Descartadas** | No aparecen en ninguna Memoria de Labores |
| Cálculo de sobreedad «1 − neta/bruta» (≈12 % y ≈25 %) | **Descartado** | Dependía de las brutas no verificadas |
| «Decreto 1-1968» y «Ley de Símbolos Patrios» | Es el **Decreto 104-97**, «Ley Normativa de la Bandera Nacional y del Escudo de Armas»; no incluye el Himno | Error del encargo original, corregido por el verificador legal |
| Feedback verbal positivo d = 0,33 como resultado general | **En niños es 0,11 y no es significativo** | Verificado en el texto completo de Deci et al. |
| «Más del 60 % lee mecánicamente» | Sin fuente | Ver H9 |

### 14.2 Datos que no se obtuvieron
- **Directorio georreferenciado de establecimientos** (MINEDUC, compromiso OGP GT0112 de datos abiertos; la página dio 403): sin él no se puede declarar acceso o falta de acceso por comunidad. También faltan el mapa del SIT, los lugares poblados del Censo 2018, anuarios por departamento y municipio, distancias a la escuela y cobertura móvil rural 3G/4G. Se piden a DIPLAN y a la Unidad de Información Pública del MINEDUC, al INE, a SEGEPLAN, al SIT y a Giga.
- Informe original «Carencias sustanciales y necesidades reportadas por los centros educativos del sector oficial 2024».
- Repitencia, finalización de primaria y transiciones entre ciclos con fuente primaria; deserción posterior a 2021; sobreedad actual por grado.
- Alfabetismo urbano/rural, indígena/no indígena en 15+, por idioma materno y por municipio; alfabetización funcional y digital.
- Comprensión por lengua materna maya; EGRA por idioma; resultados de comprensión por sexo, etnia y área en Graduandos; Logro de 6.º de primaria y 3.º de básico; si Guatemala participa en PIRLS.
- PISA 2022 y PISA-D: los números del borrador **no se verificaron** (la inferencia de PISA-D dentro de la escuela es de un infográfico). PISA 2025: las páginas de OCDE y BID dieron 403.
- Tabla oficial del INE de grupos de edad; el cuadro 12 del informe de resultados (idioma materno); definición constante de alfabetismo en los tres censos.
- Estado actual de las iniciativas 5247 y 6136; parte resolutiva original de la sentencia 2112-2016; texto íntegro del Decreto 104-97; instrumento de 1972 del Popol Vuh y texto del AM 826-2012; Convenio 169 y el capítulo cultural del AIDPI (la OIT dio 403); protocolos de UNESCO/OMPI y el código de ética de la AAA.
- Derechos de imagen de menores y protección de menores en la representación; estatus legal de obras generadas con IA; legislación sobre sitios ceremoniales.
- Fechas de muerte y derechos de Recinos, Chávez, Tedlock, Christenson, Asturias y Monterroso.
- Guía de la British Dyslexia Association 2023 (403) y varios estudios (Wery 2017, Rello 2013, Hanus y Fox) **no se abrieron**; tampoco hay estudio verificado sobre pantallas pequeñas o de baja calidad ni tabla de tamaños por edad con fuente.
- Fuentes variables en Expo SDK 54 sobre dispositivos reales.
- Identidad visual verificada de los referentes de marca; precios y capacidad de pago de las familias en Guatemala.
- **Datos guatemaltecos sobre gamificación:** no hay estudio local de rachas, puntos ni rankings.

---

## 15. Bibliografía y fuentes

**Etiqueta entre corchetes = estado tras la revisión.** Solo se listan las que un revisor abrió y leyó.

### Estadística educativa y censos
1. INE Guatemala. *Censo de Población y Vivienda 2018. Infografías.* <https://censo2018.ine.gob.gt/archivos/Infografias.pdf> [P]
2. INE Guatemala. *Compendio estadístico de pueblos, 2018.* <https://www.ine.gob.gt/sistema/uploads/2021/12/30/20211230192119ITIf0Taxw7mbshQNenoLw9A9K5cR4pMt.pdf> [P]
3. INE Guatemala. *Compendio estadístico con enfoque de género.* <https://www.ine.gob.gt/sistema/uploads/2021/11/30/2021113044613QDinUvuRa9GjopyXaTuNMXc3gd6Jq1Q1.pdf> [P]
4. INE / CONALFA. Salida Redatam Censo 2018, «Cruce de Edad por Sabe leer y escribir». <https://www.conalfa.edu.gt/data/censo2018.pdf> [P]
5. CONALFA. *Proyección 2022* y *Proyección 2024.* <https://www.conalfa.edu.gt/data/proyeccion2022.pdf>, <https://conalfa.edu.gt/data/proyeccion2024.pdf> [P]
6. Banco Mundial / UIS. Indicador `SE.ADT.LITR.ZS`, Guatemala. <https://api.worldbank.org/v2/country/GTM/indicator/SE.ADT.LITR.ZS?format=json> [P]
7. INE Guatemala. *ENCOVI 2023* (presentación). <https://www.ine.gob.gt/sistema/uploads/2024/08/22/20240822114108C8yVRfg31LHXw3XQoGrbhsliMBSp9HFC.pdf> [P]
8. INE Guatemala. *Guatemala: perfil estadístico.* <https://www.ine.gob.gt/wp-content/uploads/2025/11/01.-GUATEMALA-PERFIL-ESTADISTICO.pdf> [P]
9. CONADI. *Revista* (dic. 2021), datos del Censo 2018. <https://prensalibre.com/wp-content/uploads/2024/08/REVISTA-CONADI-WEB.pdf> [S]
10. MINEDUC. *Memoria de Labores 2024.* <https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2024.pdf> [P]
11. MINEDUC. *Memoria de Labores 2023.* <https://edu.mineduc.gob.gt/documents/memoriaLabores/Memoria_de_Labores_2023.pdf> [P]
12. Icefi. *Guía metodológica: deserción escolar.* <https://mail.icefi.org/sites/default/files/guia_metodologica_-_desercion_escolar.pdf> [P]
13. AGN. «Más de 8 mil 900 centros educativos remozados este año». <https://agn.gt/mas-de-8-mil-900-centros-educativos-remozados-este-ano/> [S]
14. La Hora, 19-dic-2024. <https://lahora.gt/nacionales/mlopez/2024/12/19/mineduc-mas-de-10-mil-centros-educativos-sanitarios-internet-y-otros-servicios-son-grandes-retos/> [S]
15. Prensa Libre, 4-jun-2024. <https://www.prensalibre.com/guatemala/comunitario/esta-es-la-radiografia-de-la-infraestructura-escolar-publica-en-guatemala/> [S]

### Evaluación de aprendizajes
16. DIGEDUCA-MINEDUC. *Guatemala: Reporte nacional de resultados ERCE 2019.* <https://edu.mineduc.gob.gt/digeduca/documents/erce/ERCE_Guatemala.pdf> [P]
17. DIGEDUCA-MINEDUC. *Informe nacional de Graduandos 2024.* <https://edu.mineduc.gob.gt/digeduca/images/informes/graduandos/INFORME_GRAD2024.pdf> [P]

### Ciencia de la lectura, tipografía y accesibilidad
18. Azzarello et al. (2026). *Annals of Dyslexia* 76(3). DOI 10.1007/s11881-026-00389-8; manuscrito: <https://strathprints.strath.ac.uk/97732/> [P/S]
19. Deci, Koestner y Ryan (1999). *Psychological Bulletin* 125(6):627-668. <https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf> [P]
20. W3C. *Web Content Accessibility Guidelines 2.2.* <https://www.w3.org/TR/WCAG22/> [P]
21. Repositorio `google/fonts` (licencias OFL y archivos): <https://github.com/google/fonts> [P]
22. Expo. *Font (SDK 54).* <https://docs.expo.dev/versions/v54.0.0/sdk/font/> [P, aplicabilidad sin probar]

### Marco legal y cultural
23. Decreto 26-97, edición del MCD. <https://oibc.oei.es/uploads/attachments/253/ley_patrimonio_guatemala.pdf> y <https://faolex.fao.org/docs/pdf/gua165306.pdf> [P]
24. Decreto 57-2000. <https://faolex.fao.org/docs/pdf/gua28656.pdf> [P]
25. Decreto 33-98, WIPO Lex. <https://www.wipo.int/wipolex/es/text/585503> [P]
26. Larios Hernández y Archila Valle (2025). *Actas de Derecho Industrial* 45. <https://www.revistasmarcialpons.es/index.php/actas-derecho-industrial/article/download/larios-archilla-la-proteccion-de-los-conocimientos-tradicionales/3666/9749> [S]
27. SIC/MCD. Decreto 104-97. <https://www.sicultura.gob.gt/directory-directorio_c/listing/decreto-numero-104-97-ley-normativa-de-la-bandera-nacional-y-del-escudo-de-armas/> [S, sin texto completo]
28. Ley de Idiomas Nacionales (copia no oficial). <https://axl.cefan.ulaval.ca/amsudant/guatemala-loi-LNG-2003.htm> y reglamento, traducción ALMG. <https://almg.org.gt/wp-content/uploads/2025/09/Traduccion-Ley-de-Idiomas-Nacionales-Decreto-19-2003-y-su-Reglamento-en-Tzutujil.pdf> [P/S]
29. AGN. «Conmemoran el Día Nacional del Popol Vuh». <https://agn.gt/conmemoran-el-dia-nacional-del-popol-vuh-texto-sagrado-de-cultura-maya/> [S]

### Anexos de trabajo (cifras citables solo si aparecen en este documento)
`anexos-investigacion/anexo-2.1` a `anexo-2.9` (uno por tema) y `_reglas.md` (reglas de evidencia aplicadas).
