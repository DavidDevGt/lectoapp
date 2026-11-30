# Dirección 2: MARGEN

**Concepto:** leer es conversar con el texto. **Tono:** cálido, cercano, con humor amable. **Fase 3.4** · 30 de noviembre de 2026.
Entradas leídas completas: `_brief.md`, `estrategia.md`, `investigacion.md`, `contracts/design-tokens.json`, el checklist 6 del anexo 2.8, y el código de `Badge.tsx` y de las pantallas de mobile y admin (citado donde se usa).

**Rótulos.** `[HECHO]` está en el repo o la investigación (con referencia). `[INTERPRETACIÓN]` es lectura mía. `[HIPÓTESIS A VALIDAR]` es una apuesta con su prueba. La sección 12 de la investigación **no verificó la identidad visual de ninguna marca**: aquí no se describe ninguna.

---

## 1. Concepto estratégico

> **Leer es conversar con el texto: el texto dice, tú anotas, tú preguntas.**

Una persona que lee con lápiz hace tres cosas distintas. Subraya lo que el texto **dice**. Anota al margen lo que el texto **deja entender**. Y pregunta o discute lo que **piensa** de él. Esas tres acciones son, una por una, los tres niveles de LectoApp (`AGENTS.md`, estrategia 3.6):

| Nivel | Gesto con lápiz | Marca | Glosa (estrategia 3.6) |
|---|---|---|---|
| Literal | Subrayar | línea bajo la palabra | «Lo que dice el texto» |
| Inferencial | Anotar al margen | nota con flecha | «Lo que el texto deja entender» |
| Crítico | Preguntar y opinar | signo de pregunta | «Lo que tú piensas del texto» |

**Por qué este concepto y no otro.**

- `[HECHO]` El problema es comprender, no descifrar (H4: 94-95 % de alfabetismo en 14-24 años; H5-H7: 60,7 % de 3.º en Nivel I, 64,47 % sin logro en Graduandos 2024). Una metáfora donde el estudiante **hace algo con el texto** (marcarlo) pone la actividad en la comprensión, no en el puntaje.
- `[HECHO]` La estrategia pide que el error informe y no avergüence (H19, 13.2). En un cuaderno, equivocarse es **borrar y volver a escribir**: la metáfora ya contiene el reintento ilimitado del PRD F3. `[INTERPRETACIÓN]`
- `[HECHO]` Pide «progreso como información»: marcar lo entendido en el margen **es** información (qué idea quedó marcada), no moneda.
- `[INTERPRETACIÓN]` La metáfora no exige ningún motivo cultural ajeno: el cuaderno y el lápiz no pertenecen a una comunidad, así que la prueba de control (una tejedora no reconocería diseño ni comunidad) se pasa por construcción.

**Lo que esta dirección no puede probar (honestidad).** No hay en la investigación ningún dato sobre si los estudiantes guatemaltecos anotan textos. `[HIPÓTESIS A VALIDAR]` que anotar sea un gesto familiar. Posible obstáculo `[INTERPRETACIÓN]`: si el estudiante lee en libros prestados o distribuidos por la escuela (la investigación solo documenta que MINEDUC distribuyó 1.208.243 libros en 10 idiomas mayas en 2025, `[S]` sección 12, no cómo se usan), no puede subrayarlos. Por eso la metáfora se ancla en **«tu cuaderno»** y no en «tu libro»: lo anotado vive en la app, no se pide escribir sobre papel ajeno. Prueba: 8 estudiantes de 9-15 años, preguntar «cuando lees, ¿marcas algo?, ¿con qué?, ¿en tu libro o en tu cuaderno?» antes de producir assets.

## 2. Nombre conceptual

**MARGEN.** (Nombre de la dirección; la marca sigue siendo LectoApp, estrategia sección 5.) Tagline de trabajo: **«Lee con lápiz.»**

## 3. Moodboard textual

**Se ve:** papel color hueso, plano; texto en grafito casi negro; un subrayador amarillo que se sale un poco de la línea; una flecha pequeña con tinta azul de bolígrafo; un signo de pregunta rosa como de resaltador; una línea de margen en lápiz suave a la izquierda; una nota adhesiva con una esquina doblada; tachones que son **borrados** (se desvanecen), no cruces; sellos redondos de «visto». Trazos con una imperfección fija (no aleatoria), como de mano tranquila.

**Se siente:** la hoja de un compañero que lee contigo y te deja una nota en el margen; «a ver, relee este párrafo»; orden sin rigidez; humor amable (una nota que dice «ojo con este párrafo, es traicionero»).

**Qué NO:**
- espiral de cuaderno, cinta washi, estrellitas y garabatos «de moda», cuadrícula de fondo en todas las pantallas (es el «look de cuaderno» sin sustento);
- tipografía manuscrita en párrafos o preguntas;
- texturas de papel como imagen (peso, y bajan el contraste bajo sol);
- tachones rojos, X rojas, notas «de maestro estricto» con rojo de corrección;
- cualquier patrón, color, glifo o traje de las columnas B/C (restricción 1);
- paisaje de postal (volcán + lago + traje);
- emojis como señal de nivel (🔍🧠💡 salen, estrategia 3.6).

## 4. Paleta cromática

Pensada para pantallas económicas bajo sol: fondo cálido de **luminosidad alta** (#FAF6EC) y texto de **luminosidad muy baja** (#22252B). Razón de contraste de lectura 14,23:1, muy por encima de 4,5:1: es margen para perder contraste por brillo bajo y reflejo. `[INTERPRETACIÓN]`: no hay medición en dispositivos reales (vacío 14.2); se valida con prueba al exterior.

Principio de color: los **resaltadores** (amarillo, turquesa, rosa) son el color de los niveles de comprensión; **grafito** es el de la progresión (ningún color compartido, corrige la colisión de `Badge.tsx`: `PROGRESSION` hoy reutiliza `literalBg`, `inferentialBg` y `criticalBg`, `[HECHO]` estrategia 3.1); **tinta azul marino** es la marca; **verde tinta** el acierto; **naranja quemado** el «revisar» (nunca rojo en pantalla del estudiante); el rojo solo existe para acciones destructivas del admin.

### 4.1 Tokens (modo claro)

| Grupo | Token | Hex |
|---|---|---|
| fondos | bgApp (papel) | #FAF6EC |
| fondos | bgSurface (hoja) | #FFFDF7 |
| fondos | bgSunken (cartulina) | #EFE8D6 |
| texto | textPrimary (grafito) | #22252B |
| texto | textSecondary | #454A52 |
| texto | textMuted | #5A5F66 |
| bordes | border (control, 3:1) | #8A826D |
| marca | brand (tinta azul) | #17407A |
| marca | brandText (sobre brand) | #FFFDF7 |
| marca | brandSoft | #DCE7F7 |
| comprensión | literalBg / Fg / Solid | #FFE680 / #4A3600 / #8A6400 |
| comprensión | inferentialBg / Fg / Solid | #CFEFF2 / #0A4F5C / #0B7285 |
| comprensión | criticalBg / Fg / Solid | #FBD5E6 / #7D1148 / #B3216B |
| estados | successBg / Fg / Solid | #D8EFD3 / #1F4D26 / #2E6B34 |
| estados | warning («revisar») Bg / Fg / Solid | #FFE3BF / #6B3300 / #9A4D00 |
| estados | dangerBg / Fg / Solid (solo admin destructivo) | #FADAD6 / #8A1C14 / #B3261E |
| estados | syncBannerBg | #454A52 |
| progresión | progressFill (grafito) / progressEmpty (contorno) | #454A52 / #8A826D |

Se expresa en `contracts/design-tokens.json` sin cambiar su forma: mismos grupos (`_fondos`, `_texto`, `_bordes`, `_marca`, `_comprension`, `_progresion`, `_estado`), mismos sufijos `Bg/Fg/Solid`.

### 4.2 Contrastes calculados

Script Node con la fórmula WCAG 2.x de luminancia relativa, guardado **fuera del repo**: `C:\Users\josue\AppData\Local\Temp\claude\9101a2cdeaa039ba\64cc30a7-297c-431c-aaa4-1a910c30ade2\scratchpad\contrast.mjs`. Salida literal:

| Modo | Uso | Primer plano | Fondo | Razón | Mínimo | Resultado |
|---|---|---|---|---|---|---|
| Claro | Texto de lectura | textPrimary #22252B | bgApp #FAF6EC | 14.23:1 | 4.5:1 | PASA |
| Claro | Texto en tarjeta | textPrimary #22252B | bgSurface #FFFDF7 | 15.10:1 | 4.5:1 | PASA |
| Claro | Texto en zona hundida | textPrimary #22252B | bgSunken #EFE8D6 | 12.57:1 | 4.5:1 | PASA |
| Claro | Texto secundario | textSecondary #454A52 | bgApp #FAF6EC | 8.26:1 | 4.5:1 | PASA |
| Claro | Texto secundario hundido | textSecondary #454A52 | bgSunken #EFE8D6 | 7.30:1 | 4.5:1 | PASA |
| Claro | Ayuda/placeholder | textMuted #5A5F66 | bgApp #FAF6EC | 5.96:1 | 4.5:1 | PASA |
| Claro | Ayuda/placeholder hundido | textMuted #5A5F66 | bgSunken #EFE8D6 | 5.27:1 | 4.5:1 | PASA |
| Claro | Botón primario (texto) | brandText #FFFDF7 | brand #17407A | 10.07:1 | 4.5:1 | PASA |
| Claro | Botón/enlace/foco contra fondo | brand #17407A | bgApp #FAF6EC | 9.49:1 | 3:1 | PASA |
| Claro | Enlace texto en tarjeta | brand #17407A | bgSurface #FFFDF7 | 10.07:1 | 4.5:1 | PASA |
| Claro | Texto en chip de marca | textPrimary #22252B | brandSoft #DCE7F7 | 12.30:1 | 4.5:1 | PASA |
| Claro | Borde de campo/componente | border #8A826D | bgApp #FAF6EC | 3.54:1 | 3:1 | PASA |
| Claro | Borde de campo en tarjeta | border #8A826D | bgSurface #FFFDF7 | 3.76:1 | 3:1 | PASA |
| Claro | Etiqueta Literal | literalFg #4A3600 | literalBg #FFE680 | 9.28:1 | 4.5:1 | PASA |
| Claro | Icono/subrayado Literal | literalSolid #8A6400 | bgApp #FAF6EC | 4.98:1 | 3:1 | PASA |
| Claro | Icono Literal en tarjeta | literalSolid #8A6400 | bgSurface #FFFDF7 | 5.29:1 | 3:1 | PASA |
| Claro | Subrayador sobre texto (lectura) | textPrimary #22252B | hl #FFE680 | 12.35:1 | 4.5:1 | PASA |
| Claro | Etiqueta Inferencial | infFg #0A4F5C | infBg #CFEFF2 | 7.56:1 | 4.5:1 | PASA |
| Claro | Icono Inferencial | infSolid #0B7285 | bgApp #FAF6EC | 5.18:1 | 3:1 | PASA |
| Claro | Icono Inferencial tarjeta | infSolid #0B7285 | bgSurface #FFFDF7 | 5.49:1 | 3:1 | PASA |
| Claro | Etiqueta Crítico | critFg #7D1148 | critBg #FBD5E6 | 7.70:1 | 4.5:1 | PASA |
| Claro | Icono Crítico | critSolid #B3216B | bgApp #FAF6EC | 5.81:1 | 3:1 | PASA |
| Claro | Icono Crítico tarjeta | critSolid #B3216B | bgSurface #FFFDF7 | 6.17:1 | 3:1 | PASA |
| Claro | Acierto (texto) | okFg #1F4D26 | okBg #D8EFD3 | 8.01:1 | 4.5:1 | PASA |
| Claro | Acierto (icono) | okSolid #2E6B34 | bgApp #FAF6EC | 5.95:1 | 3:1 | PASA |
| Claro | Revisar (texto, tono del error) | warnFg #6B3300 | warnBg #FFE3BF | 8.10:1 | 4.5:1 | PASA |
| Claro | Revisar (icono) | warnSolid #9A4D00 | bgApp #FAF6EC | 5.66:1 | 3:1 | PASA |
| Claro | Peligro admin (texto) | dangFg #8A1C14 | dangBg #FADAD6 | 7.12:1 | 4.5:1 | PASA |
| Claro | Peligro admin (icono) | dangSolid #B3261E | bgApp #FAF6EC | 6.06:1 | 3:1 | PASA |
| Claro | Banner de sincronización | syncFg #FFFDF7 | syncBg #454A52 | 8.77:1 | 4.5:1 | PASA |
| Oscuro | Texto | textPrimary #F3EFE4 | bgApp #1B1D21 | 14.69:1 | 4.5:1 | PASA |
| Oscuro | Texto tarjeta | textPrimary #F3EFE4 | bgSurface #25282D | 12.87:1 | 4.5:1 | PASA |
| Oscuro | Secundario | textSecondary #C9C5B8 | bgApp #1B1D21 | 9.77:1 | 4.5:1 | PASA |
| Oscuro | Ayuda | textMuted #A9A69B | bgSurface #25282D | 6.07:1 | 4.5:1 | PASA |
| Oscuro | Botón primario | brandText #10294D | brand #9DBDF0 | 7.59:1 | 4.5:1 | PASA |
| Oscuro | Botón contra fondo | brand #9DBDF0 | bgApp #1B1D21 | 8.82:1 | 3:1 | PASA |
| Oscuro | Borde | border #7C8088 | bgSurface #25282D | 3.73:1 | 3:1 | PASA |
| Oscuro | Literal etiqueta | literalFg #FFE680 | literalBg #4A3E0A | 8.51:1 | 4.5:1 | PASA |
| Oscuro | Literal icono | literalSolid #F2C84B | bgApp #1B1D21 | 10.56:1 | 3:1 | PASA |
| Oscuro | Inferencial etiqueta | infFg #A6E3EC | infBg #0F3B45 | 8.56:1 | 4.5:1 | PASA |
| Oscuro | Inferencial icono | infSolid #5CC4D4 | bgApp #1B1D21 | 8.28:1 | 3:1 | PASA |
| Oscuro | Crítico etiqueta | critFg #FBC4DB | critBg #511634 | 9.26:1 | 4.5:1 | PASA |
| Oscuro | Crítico icono | critSolid #F07CAD | bgApp #1B1D21 | 6.58:1 | 3:1 | PASA |
| Oscuro | Acierto | okSolid #7FCB86 | bgApp #1B1D21 | 8.67:1 | 3:1 | PASA |
| Oscuro | Revisar | warnSolid #F0A04B | bgApp #1B1D21 | 7.90:1 | 3:1 | PASA |
| Oscuro | Peligro | dangSolid #FF8F86 | bgApp #1B1D21 | 7.66:1 | 3:1 | PASA |

Los **fondos de relleno** (literalBg, infBg, critBg, okBg, warnBg) no se miden contra el papel: son decoración detrás de una etiqueta que ya lleva su par texto/fondo medido arriba y, además, forma e icono propio (WCAG 1.4.1). El amarillo #FFE680 sobre papel da ≈1,3:1 y por eso **nunca es la única señal**. La línea de margen del logotipo (#C9BFA6) es decorativa y no transmite información. Tokens del modo oscuro: solo esbozo (bgApp #1B1D21, bgSurface #25282D, bgSunken #14161A, textSecondary #C9C5B8, textMuted #A9A69B, brand #9DBDF0); los pares usados arriba están medidos.

Prueba pendiente: escala de grises y simulación de daltonismo (no se ejecutó aquí; la distinción de niveles no depende de ellas por diseño, pero amarillo/turquesa se acercan en luminosidad en grises, razón de más para forma + etiqueta).

## 5. Tipografía (dos familias)

| Rol | Familia | Licencia | Peso verificado | Fuente de verificación |
|---|---|---|---|---|
| Texto (lectura, preguntas, opciones, retroalimentación, etiquetas) | **Atkinson Hyperlegible Next** (variable) | OFL 1.1, sin RFN | 111,9 KB; estática alternativa: Atkinson Hyperlegible Regular/Bold, 53,1 + 54,0 KB | H21 `[HECHO]`, verificado en `google/fonts` |
| Display (títulos de pantalla, notas de Margo, encabezados de sección) | **Patrick Hand** (una sola grosura, 400) | OFL 1.1, **sin Reserved Font Name** (OFL.txt: «Copyright (c) 2010-2012 Patrick Wagesreiter»; define el término pero no reserva nombre) | `PatrickHand-Regular.ttf`: 214.772 bytes (≈ 209,7 KiB); subsets latin, latin-ext, vietnamese; categoría HANDWRITING | `github.com/google/fonts/ofl/patrickhand` (listado del repo, `OFL.txt` y `METADATA.pb`, consultados hoy con WebFetch) |

Total: ≈ 0,33 MB con la variable Next (111,9 KB + 214,8 KB) o ≈ 0,32 MB con las estáticas. Las unidades de H21 no indican si KB son 1000 o 1024 bytes: es un orden de magnitud, no una cifra para el presupuesto fino. `[HECHO]` solo el peso de los archivos; el tamaño tras empaquetar y el costo de carga en un Android de 2 GB no se midieron.

**Por qué una manuscrita, y solo ahí.** `[HECHO]` H18: ninguna fuente demostró ventaja para dislexia (g = −0,04); **no se afirma que Patrick Hand ayude a nada**. Se elige por carácter, no por efecto. Reglas que la contienen:

1. **Nunca** en texto de lectura, preguntas, opciones ni retroalimentación (todo eso es Atkinson). Mínimo 20 sp y máximo ~6 palabras por línea.
2. **Las etiquetas de nivel** («Literal», «Inferencial», «Crítico») van en **Atkinson Bold 13-14 sp**, porque son la señal accesible que sostiene la regla 1.4.1 y una manuscrita de x-height baja pierde legibilidad pequeña. `[INTERPRETACIÓN]`
3. Patrick Hand solo trae un peso: **sin `fontWeight`** en esos estilos (en Android pediría negrita sintética).
4. Números de puntaje y de preguntas, siempre Atkinson (en manuscritas la 1, la l y la I se parecen: el criterio de la estrategia 13.10 pide diferenciar l/I/1).
5. Fuentes variables en Expo SDK 54: **sin confirmar** (H21). Camino seguro: Atkinson estático Regular (400) + Bold (700), y Patrick Hand que ya es estática. Con la variable, las grosuras intermedias (600) pasan a 700. **Nota:** las estáticas de la familia «Next» no se verificaron; el par estático verificado es el Atkinson Hyperlegible original (53,1 + 54,0 KB).

**Escala propuesta** `[HIPÓTESIS A VALIDAR]` (tamaños de lectura con respaldo débil, 13.9):

| Uso | Familia / peso | Tamaño / interlineado |
|---|---|---|
| Texto de lectura | Atkinson 400 | 18 sp / 1,6 (ajustable 16-20, ya existe selector de tamaño en `ReaderScreen`; 22 como cuarto paso a probar) |
| Pregunta | Atkinson 600 (estática: 700) | 18 / 1,5 |
| Opciones | Atkinson 400 | 17 / 1,4, objetivo ≥ 48 dp |
| Retroalimentación | Atkinson 400 | 16 / 1,5 |
| Etiquetas de nivel | Atkinson 700 | 13-14 / 1,3 |
| Título de pantalla | Patrick Hand | 28 / 32 |
| Encabezado de sección | Patrick Hand | 22 / 28 |
| Nota de Margo | Patrick Hand | 20 / 26 |

Reglas de lectura larga: alineado a la izquierda, sin justificar, sin cursiva en párrafos, 35-60 caracteres por línea (`maxReadingWidth` 680 ya limita), párrafos con espacio ≥ 1× el tamaño y soporte de espaciado de usuario según 1.4.12.

## 6. Logotipo conceptual

**Descripción.** Un **marcapáginas** azul tinta con muesca en V, que lleva en su cuerpo las tres marcas (subrayado, flecha, pregunta) en blanco hueso, junto al nombre **LectoApp** en Patrick Hand. «Lecto» va sobre una franja de **subrayador amarillo** ligeramente torcida (la imperfección es fija en el trazado, no aleatoria) y «App» lleva debajo un **trazo de lápiz**. Una línea de margen suave separa el símbolo del nombre.

- El símbolo funciona solo (ícono de app, favicon): el marcapáginas con las tres marcas. Sin cara: la cara es solo de la mascota (sección 8).
- No contiene bandera, escudo, quetzal, glifo ni patrón.
- `[INTERPRETACIÓN]` Sobrio: ni burbujas ni estrellas; el humor está en el trazo, no en adornos.
- **Aviso:** el nombre y logo requieren búsqueda de anterioridades y revisión de un abogado (Decreto 57-2000, art. 20; checklist 12 del anexo 2.8). No se hizo; no es asesoría legal.
- Versión mono: marcapáginas y «App» en grafito #22252B, subrayador omitido, trazo de lápiz conservado.

SVG principal: `docs/brand/direcciones/svg/direccion-2-logo.svg` (viewBox 0 0 240 80, texto con familia genérica y `textLength` fijo para que el subrayador calce aunque Patrick Hand no esté instalada; la versión final convierte las letras a trazos). Colores usados: #17407A sobre #FAF6EC = 9,49:1; #22252B sobre #FFE680 = 12,35:1; #FFFDF7 sobre #17407A = 10,07:1 (todos medidos arriba).

## 7. Lenguaje de ilustración

- **Vector plano, sin degradados ni sombras difusas**, 2-3 colores por ilustración sobre papel. Peso por ilustración: unos pocos KB de trazados (`[HIPÓTESIS A VALIDAR]` < 3 KB cada una).
- **Trazo:** grosor constante de 2-2,5 px a 1×, terminales redondeadas, imperfección **codificada en el path** (curvas ligeramente asimétricas), sin filtros de rugosidad ni ruido aleatorio en tiempo de ejecución: sale igual en cada render y los tests de snapshot no se rompen.
- **Papel:** color plano. Textura procedural opcional **solo** en tarjetas grandes (líneas de renglón a 6 % de contraste, patrón de 1 path repetible), nunca detrás del texto de lectura (baja el contraste efectivo).
- **Escenas:** objetos del acto de leer (lápiz, borrador, regla, hoja, marcapáginas, nota adhesiva), no escenas de escuela con personas. Cuando aparecen personas: ropa de diario, sin trajes, sin figura ancestral, de distintos pueblos sin marcadores étnicos exagerados (11.1 LR-7, LR-9); mismo trazo.
- **Error en lo visual:** una respuesta equivocada se marca con un **círculo a lápiz** (grafito) y una nota de «revisar», **nunca X ni tachón rojo**. Reintentar es **borrar**: la marca se desvanece en 120 ms.

## 8. Mascota: Margo

**Decisión: sí se propone, con riesgo asumido y con mecanismo de salida.** El concepto la justifica porque el marcapáginas **es** el objeto del margen y es un objeto que **no tiene vida emocional propia**: sirve para señalar dónde vas.

**Qué es.** Un marcapáginas de tinta azul (#17407A) con muesca en V. Cara de **tres trazos**: dos puntos y una línea corta, en hueso (#FFFDF7). No es persona, no es animal: sin etnia, sin ropa, sin traje, sin quetzal, sin figura ancestral. Sin género (la voz usa verbos y primera persona: «Te dejo una nota»).

**Dónde vive.** En el **margen**, literalmente: al borde de la pantalla o a la izquierda de la lectura. No se coloca encima del texto. Escribe **notas de margen** (Patrick Hand, 20 sp) dentro de la voz de la estrategia (sin sarcasmo, sin exclamación en error, una idea por frase).

**Poses (4, fijas; la pose depende de la pantalla, no del resultado):**

| Pose | Dibujo | Dónde sale |
|---|---|---|
| Lee | puntos mirando abajo-derecha | Lectura, pantalla de lecturas sin publicar |
| Señala | un pliegue del marcapáginas apunta a una línea | Cuando se sugiere releer un párrafo (pista) |
| Curioso | inclinada 8°, un trazo de ceja levantado | Pregunta Crítica y bienvenida |
| Descansa | recta, línea de boca plana | Estados vacíos, sin conexión, sesión cerrada |

**Reglas que se deben cumplir por diseño** (restricciones del brief y de la sección 12.1):
1. **Ninguna expresión depende de la conducta del estudiante.** Ante acierto y ante error aparece **la misma pose** que ya tenía la pantalla (normalmente «Señala» o «Lee»). No existe pose triste, alegre ni enojada: con solo dos puntos y una línea, el vocabulario de emociones **no existe** (un cambio de cara requeriría rediseñar el asset).
2. **Ninguna reacción a la ausencia.** Margo no aparece en notificaciones, no «te extraña», no cambia si no abres la app (es una trampa de categoría de 12.1).
3. **No celebra velocidad ni resultado.** En el cierre, Margo **señala** la idea que quedó entendida, igual para 5/8 que para 8/8.
4. **No interrumpe.** No aparece durante la respuesta de una pregunta (solo en el margen de retroalimentación) y siempre se puede ocultar.
5. **Registro C (básico y diversificado, hipótesis de 1.6): Margo viene oculta por defecto**; queda el marcapáginas sin cara como símbolo de la marca. En los registros A/B aparece y se puede ocultar en Ajustes.

**Humor amable (ejemplo de nota):** «Este párrafo es largo, pero se deja leer.» «Aquí el texto dice una cosa y deja entender otra. Ojo.» Siempre sobre el **texto**, nunca sobre el estudiante.

**El riesgo, dicho con honestidad.**
- `[HECHO]` La estrategia (sección 5) la desaconseja y 12.1 la lista como **trampa de categoría** (hipótesis de trabajo sin verificación visual). Esta dirección la propone igualmente y asume que **gana o pierde** por cómo se ejecute la regla 1-2.
- **Riesgo de edad** `[HIPÓTESIS A VALIDAR]`: un objeto con cara puede leerse como «para niños» a los 14-17. Mitigación: oculta por defecto en registro C y el símbolo funciona sin cara.
- **Riesgo de asistente intrusivo:** una mascota que comenta cada paso cansa. Mitigación: no aparece en la pregunta, máximo una nota por pantalla.
- **Riesgo de alcance:** son 4 assets y 4 pantallas con espacio de margen. Es el costo extra propio de esta dirección.
- **Prueba y criterio de salida:** 6 estudiantes de 7-10 y 6 de 14-17, con 2 pantallas con Margo y 2 sin: «¿para quién es esta app?, ¿te ayuda o te estorba?». Si la mitad o más de los de 14-17 dicen «es para niños», **se conserva solo el marcapáginas sin cara** y se elimina la mascota (la marca sigue intacta).
- No se verificó que «Margo» esté libre como nombre (búsqueda de anterioridades pendiente).

## 9. Iconografía

Una familia de íconos lineales (trazo 2 px, terminales redondeadas, 24 dp, grafito o color sólido del nivel) con **forma distinta por nivel**, más etiqueta de texto.

### Comprensión (forma + etiqueta, nunca solo color)

| Nivel | Icono | Contorno del contenedor | Etiqueta | Color (secundario) |
|---|---|---|---|---|
| Literal | una palabra con **subrayado ondulado** debajo | píldora horizontal | «Literal» | literalSolid #8A6400 sobre literalBg #FFE680 |
| Inferencial | **flecha** que sale de una línea hacia el margen | nota adhesiva con una esquina doblada | «Inferencial» | infSolid #0B7285 sobre infBg #CFEFF2 |
| Crítico | **signo de pregunta** | burbuja circular | «Crítico» | critSolid #B3216B sobre critBg #FBD5E6 |

Se distinguen en escala de grises por **gesto + contorno** (píldora / nota con pliegue / círculo) y por la etiqueta. Prueba propuesta (estrategia 3.8): 10 personas, capturas en grises, ≥ 9/10 correctas. Reemplazan 🔍🧠💡. Se evita todo rombo, zigzag y greca (la nota con pliegue es un cuadrado con un triángulo de esquina; si evocara algo, se simplifica a cuadrado).

### Progresión (cinco tramos, sin color propio)

Una **página con cinco renglones**; los tramos recorridos están **rellenos a lápiz** (grafito #454A52, 8,26:1 sobre papel), el actual lleva un renglón con contorno y una marca, y los siguientes quedan vacíos (contorno #8A826D, 3,54:1). Etiqueta siempre: «Tramo 2 de 5 · Intermedio». No hay color por tramo; los cinco nombres se conservan (estrategia 3.3), el nivel nombra el tramo y no a la persona. Sin número simbólico: cinco es el que ya existe en el PRD.
`[HIPÓTESIS A VALIDAR]` el icono de renglones puede parecerse al subrayado de Literal; por eso la progresión es siempre una **página entera** con 5 líneas y nunca se coloca dentro de una píldora. Se prueba en la misma prueba de grises.

Otros íconos: sellos de «visto» (acierto: marca de verificación #2E6B34, forma ✓), «revisar» (flecha curva ↺, #9A4D00, no una X), sin conexión («guardado en el teléfono»: hoja con marcapáginas). En admin se mantiene `lucide-react` (ya instalado) para controles.

## 10. Aplicación en mobile (pantallas reales)

Estado actual `[HECHO]`: `Badge.tsx` colorea niveles con el mismo `*Bg` de comprensión para progresión (colisión); `LoginScreen` dice «¡Bienvenido a tu Aventura!»; `CelebrationModal` usa «¡Buen intento!» / «¡Excelente trabajo!» (líneas 45 y siguientes); `ReaderScreen` tiene selector de tamaño de letra, metadatos «N min» y «N preguntas»; `SyncStatusBanner` ya existe.

| Pantalla | Cambio propuesto |
|---|---|
| **LoginScreen / RegisterScreen** | Fondo papel; logotipo con marcapáginas; título en Patrick Hand: «Hola. Vamos a leer.» Margo «Curioso» a un lado, oculta en registro C. Se retira «Aventura» (la estrategia pide quitar exclamaciones de entusiasmo y la jerga de juego). |
| **LearningMapScreen** | Las lecturas como **hojas** en una lista vertical; cada `ReadingCard` con el icono de su nivel + etiqueta y «Tramo 2 · Intermedio» como texto; el filtro «Nivel de Comprensión Lector» como tres chips con icono y texto. Sin color de progresión. |
| **ReaderScreen** | Línea de margen (2 px, decorativa) a la izquierda; texto Atkinson 18 sp sobre papel; los selectores de tamaño ya existen. El aviso `noQuizNotice` pasa a nota de margen. Margo «Lee» en el margen del encabezado, no sobre el texto. |
| **QuizScreen** | Enunciado Atkinson, opciones con borde #8A826D, etiqueta de nivel arriba. Respuesta equivocada: **círculo a lápiz + «Revisa el párrafo 2»** en naranja quemado, nunca rojo. Reintento: la marca se borra (120 ms). Sin Margo durante la respuesta. |
| **CelebrationModal** | Se reemplaza el emoji y «¡Excelente trabajo!» por **ideas subrayadas**: aparece una línea de resaltador por cada idea entendida (máx. 5) y una nota: «Entendiste la idea central». Sin puntos como incentivo anunciado (estrategia 1.8). |
| **ProfileScreen** | Tres filas con icono + «Literal / Inferencial / Crítico» + «N de M lecturas completadas» (cobertura, no dominio, H8) y la página de 5 renglones. |
| **SyncStatusBanner** | Fondo #454A52, texto #FFFDF7 (8,77:1), nota de margen: «Tus respuestas están guardadas en el teléfono.» |

## 11. Aplicación en admin (pantallas reales)

`[HECHO]` Hoy: `DashboardPage` («Hola, {nombre}», secciones «Contenido Editorial», «Banco de Preguntas», «Estudiantes y Evaluación», `StatCard`), `ReadingsPage` («Lecturas»), `QuestionsPage`, `ui/Badge` con variantes `draft/published/archived/approved/brand/ai`, íconos `lucide-react`.

- El admin es una herramienta de trabajo editorial, **no el cuaderno**: se aplican **tokens y tipografía**, no el decorado. Atkinson 14-16 en tablas y formularios; Patrick Hand solo en el `h1` de página y en estados vacíos.
- **Paleta:** el azul de marca pasa a #17407A; `color-sidebar-bg` puede ser grafito #22252B; fondo papel. Se mantienen las dos familias de estado: «pendiente» = naranja quemado; **peligro rojo solo en eliminar** (`ConfirmDialog`).
- **Badge de nivel de pregunta** (`QuestionCard`, `QuestionFormModal`): mismo trío de iconos con etiqueta; se corrige que los niveles de estudiante en las gráficas (`StudentsByLevelChart`) usen un solo tono de grafito con patrón de relleno + etiqueta.
- **Revisión editorial:** la lógica de «aprobada / borrador / IA» ya usa texto; se agrega icono (marca ✓, lápiz, hoja) para no depender de color.
- Margo **no aparece** en el admin (público docente/editor, sin necesidad).

## 12. Relación con la identidad guatemalteca (columna A)

`[HECHO]` Restricción del cliente: solo inspiración abstracta propia (investigación 9.1, 13.16). Esta dirección **no toma nada** de trajes, glifos, calendario, idiomas mayas, bandera, escudo ni quetzal. Lo guatemalteco entra por:

1. **El uso real de la escuela** (cuaderno, lápiz, borrador) como acto cotidiano `[INTERPRETACIÓN]`, con la reserva del punto 1 de la dirección sobre si anotar es práctica extendida.
2. **El contenido de las lecturas** (lo local vive ahí, estrategia 1.7): leyendas y textos guatemaltecos que el equipo editorial publica; la identidad no los decora.
3. **Paleta**: papel cálido, tinta azul y resaltadores. **No** se deriva del territorio ni de un traje; se declara explícitamente: es un acuerdo sobre «lo que hay en una mesa de estudio», no un color de Guatemala. `[INTERPRETACIÓN]` El azul marino y el amarillo son comunes a cualquier útil escolar; la combinación amarillo + azul + rosa **no** fue contrastada contra trajes (no hay consulta externa por decisión del cliente). Riesgo residual en sección 14.
4. **Voz**: tuteo, español llano, sin modismos en enunciados (estrategia 1.7).

La dirección es la **menos arraigada visualmente** de las posibles; su arraigo es de uso y de contenido, no de forma. Es una decisión honesta, no un olvido.

## 13. Evidencia que la sustenta y sus límites

| Decisión | Evidencia | Límite |
|---|---|---|
| Servir al nivel bajo sin estigma; tramos | H5, H6 | no hay dato de «confianza» (estrategia fila 1) |
| Niveles = tres gestos | H8 (marco oficial Literal/Inferencial/Crítico) | **no hay evidencia** de que marcar subrayado/nota/pregunta mejore la comprensión; es metáfora, no método |
| Forma + etiqueta + contraste medido | H20 (1.4.1, 1.4.3, 1.4.11) | pruebas de grises y daltonismo pendientes |
| Fuente de texto por legibilidad, no por dislexia | H18, H21 | ninguna familia tiene estudio de eficacia |
| Sin puntos anunciados; información, no moneda | H19 | evidencia de recompensas externas, no de todo diseño de puntos |
| Offline y ligereza | H12, H14 | peso real de assets sin medir en dispositivo |
| Mascota sin emociones condicionadas | 12.1 (trampas de categoría), estrategia 5 | hipótesis sin verificación visual; no hay estudio de mascotas con 7-17 |
| Cuaderno como metáfora cotidiana | ninguna directa | `[HIPÓTESIS A VALIDAR]`, ver punto 1 |

## 14. Riesgos culturales

Contra el checklist 6 del anexo 2.8 (16 puntos) y las líneas rojas de 11.1:

- 5. Imita traje o diseño de comunidad: **no** (sin patrones; LR-1).
- 6. Mezcla culturas o inventa «diseños mayas»: **no** (LR-3, LR-6).
- 7. Ser sagrado o personaje del Popol Vuh cómico: **no**; Margo es un objeto.
- 8. Bandera, escudo o parecido: **no**. Azul, blanco y marfil son comunes; el azul #17407A no se usa junto a blanco en franjas ni con ave (riesgo de lectura «colores patrios»: se evita el par azul + blanco en bandas horizontales). `[INTERPRETACIÓN]`
- 9. Personas indígenas exageradas o solo como sabio: las ilustraciones con personas usan ropa de diario y vida actual (LR-7, LR-9); Margo no es un «guía ancestral».
- 10. Avatares/tienda: ningún traje; la tienda de Fase 3 no está en este alcance.
- 11. Texto en idioma maya: **ninguno**.
- 1-4, 12-16 (autoría, licencias, anterioridades, IA, consejo, canal, alternativa neutral): **pendientes** de procedimiento del cliente. Licencias tipográficas: OFL 1.1 verificadas (puntos 1-2 cubiertos para las fuentes); marca y logotipo requieren abogado (punto 12). Las ilustraciones de esta dirección son de autoría propia por construcción; si se generan con IA, aplica el punto 13 y debe revisarse.

Riesgo residual: no hay consulta externa (decisión del cliente, 30-nov-2026), así que la ausencia de coincidencias con trajes o símbolos se verificó solo contra la checklist, no con terceros.

## 15. Diferenciación

`[HIPÓTESIS A VALIDAR]` frente a las trampas de categoría de 12.1 (la 12 no verificó ninguna identidad visual; nada de esto describe una marca real):

| Trampa de categoría (12.1) | Cómo se separa MARGEN |
|---|---|
| Mascota animal que se entristece | Mascota **objeto** sin repertorio emocional, sin reacción a ausencia, ocultable; y un plan de salida si no funciona. |
| Fuentes redondeadas infantiles y colores primarios iguales para 7 y 17 | Texto en una fuente de formas abiertas sobria; la manuscrita solo en títulos; paleta de papel y resaltadores en vez de primarios saturados. |
| Insignias como único lenguaje de logro | El logro es **qué idea quedó subrayada**; no hay insignia. |
| «Pierdes tu racha» | Sin lenguaje de pérdida; el error se borra y se reescribe. |
| Cuentos europeos sin contexto local | Sin escenas de cuento; objetos del cuaderno. |

Frente a las otras dos direcciones de esta fase (capas y profundidad; cartografía y señalética), MARGEN es la única cuya **unidad de diseño es el gesto** (marcar) en vez del espacio, y la única con mascota. Es la más cálida y expresiva, y por eso la que más depende de ejecución sobria.

---

## Movimiento

`[HECHO]` Tokens existentes: fast 120, base 220, slow 320 ms; `useReducedMotion` ya existe; WCAG 2.3.1 (≤3 destellos/s).

| Evento | Duración | Curva | Reducir movimiento |
|---|---|---|---|
| Subrayar idea entendida (celebración) | 320 ms por línea, escalonadas 120 ms, **máximo 5 líneas** (≈ 800 ms) | cubic-bezier(0.4, 0, 0.2, 1) | aparece de golpe (0 ms), con el mismo mensaje |
| Borrar respuesta (reintento) | 120 ms, desvanecimiento | lineal | sin transición |
| Entrada de nota de margen | 220 ms, opacidad + 8 dp de desplazamiento | ease-out | solo opacidad, 0 ms |
| Cambio de pose de Margo | corte seco, sin animación | n/a | n/a |

**La celebración premia comprensión, no velocidad:** el **número de líneas subrayadas es el número de ideas entendidas**, no el tiempo; no hay bono ni mensaje por rapidez. Cierre ≤ 2 s en total, sin confeti, sin sonido, sin destellos. La cantidad nunca se presenta como puntaje: «Subrayaste 4 ideas» es información.

## Frase de promesa

> **«Lee con lápiz: subraya lo que dice, anota lo que deduces, pregunta lo que piensas. Sin internet, sin vergüenza.»**

(Cada parte es verificable: offline, reintento sin costo, tres niveles; no promete mejorar notas ni confianza, estrategia 1.1.)

## Cuatro mensajes reales (registro B, voz de MARGEN)

| Momento | Mensaje |
|---|---|
| Bienvenida | «Hola, Ana. Hoy leemos algo corto. Yo te dejo notas en el margen.» |
| Pregunta | «¿Por qué el pueblo necesitaba agua? Busca la pista en el segundo párrafo.» |
| Acierto | «Entendiste la idea central. La subrayé en tu cuaderno.» |
| Error | «Esta no era. Relee el segundo párrafo y prueba otra; la borro por ti.» |

Sin signos de exclamación en el error, sin «incorrecto», sin elogio vacío (estrategia 1.4 y 1.8). Registro C: sin «la borro por ti» ni notas humorísticas por defecto; solo la información.

## Qué costaría adoptarla

| Área | Cambio | Esfuerzo |
|---|---|---|
| **Tokens** | Reescribir valores de `mobile.colors` y `admin` en `contracts/design-tokens.json` (misma forma de grupos); agregar `warning*` como grupo en lugar de `pending*`, `progressFill/progressEmpty`; quitar los tokens `goldBg/streakBg` (rosas y oro de gamificación) y reemplazar la rampa de progresión por grafito; regenerar con `pnpm tokens:build`. | Bajo-medio |
| **Componentes** | `Badge` (separar progresión de comprensión, agregar icono), `ReadingCard`, `CelebrationModal`, `SyncStatusBanner`, `ProfileScreen`, nuevo `LevelIcon`, `ProgressPage` (icono de 5 renglones), `MarginNote`, `Margo`. Admin: `Badge`, `StatCard`, gráfico por nivel. | Medio |
| **Assets** | 3 íconos de nivel + 1 de progresión + 4 poses de Margo + logotipo + íconos de sello, todos en vector (SVG → path). Texturas: ninguna imagen. | Bajo en peso; medio en dibujo. |
| **Fuentes** | 2 familias, ≈ 0,33 MB. | Bajo |
| **Dependencias (requieren consulta, AGENTS.md)** | `react-native-svg` y `expo-font` **no figuran** hoy en `mobile/package.json` (verificado); son necesarias para íconos vectoriales y carga de fuentes. No se instalan aquí. Alternativa sin SVG: íconos como fuente de íconos o PNG, peor para escalado. | Decisión pendiente |
| **Copy** | Reescribir «¡Bienvenido a tu Aventura!», «¡Buen intento!», «¡Excelente trabajo!»; catálogo de 3 variantes (A/B/C) para bienvenida, acierto y error. | Bajo |

**Riesgo técnico.** (1) Fuentes variables en Expo 54 sin confirmar: mitigado con estáticas. (2) `react-native-svg` agrega un módulo nativo (peso y compatibilidad en gama baja sin medir; el APK <30 MB no se midió). (3) La **imperfección a mano** no se puede lograr con filtros: exige dibujar los paths a mano, con costo de producción. (4) Patrick Hand como fuente de display depende de la carga offline: si falla, cae a la fuente del sistema, y los títulos deben aguantar ese caso. (5) El texto de la nota de Margo debe medirse con tamaños de letra grandes (1.4.12): el layout de margen **debe poder colapsar a una nota en línea** en pantallas angostas.

---

```json
{"name":"MARGEN","slug":"margen","tagline":"Lee con lápiz.","palette":{"bgApp":"#FAF6EC","bgSurface":"#FFFDF7","textPrimary":"#22252B","textSecondary":"#454A52","brand":"#17407A","brandText":"#FFFDF7","literal":"#8A6400","inferential":"#0B7285","critical":"#B3216B","success":"#2E6B34","warning":"#9A4D00","danger":"#B3261E","border":"#8A826D"},"fonts":{"display":"Patrick Hand","text":"Atkinson Hyperlegible Next"},"mascot":true}
```
