# Dirección 3: RUTA

**Concepto estratégico:** «Leer es trazar un camino». **Fecha:** 30 de noviembre de 2026 · **Fase 3.4** · Brief: [_brief.md](_brief.md).
**Logotipo:** [svg/direccion-3-logo.svg](svg/direccion-3-logo.svg)

**Rótulos.** `[HECHO]` está en el repo o la investigación (con referencia). `[INTERPRETACIÓN]` es lectura mía. `[HIPÓTESIS A VALIDAR]` es una apuesta sin respaldo. Referencias: H# = `investigacion.md`; E# = `estrategia.md`. No se verificó la identidad visual de ninguna marca (sección 12 de la investigación): aquí no se describe ninguna.

---

## 1. Concepto estratégico

**Una frase:** la comprensión se aprende recorriéndola; por eso LectoApp se dibuja como un plano de ruta donde cada lectura es una parada, cada nivel un tramo y las tres profundidades de comprensión son tres líneas que se cruzan en el mismo mapa.

**Desarrollo.**

1. **La persona siempre sabe dónde está y qué sigue.** Es la traducción visual de dos ideas ya aceptadas: «Tramo 1 de 5» y «Mostrar siempre la posición» (E 3.3, ajustes 1 y 2) y de «progreso es información» (E principio 5). Un plano de ruta es, por definición, un objeto de información.
2. **Los dos ejes del producto se dibujan con dos lenguajes distintos, para que no vuelvan a colisionar** (hallazgo de `Badge.tsx`, E 3.1):
   - **Progresión = el trazado.** Cinco tramos en una sola ruta, en tinta, sin tono propio. Posición, no color.
   - **Comprensión = las líneas.** Literal, Inferencial y Crítico son tres líneas que recorren el mismo mapa, cada una con **forma de estación + trazo + etiqueta**. Son «tres profundidades de lectura de un mismo texto» (E 3.6), no una escala de jerarquía de la persona: las tres líneas son paralelas y se **cruzan en estaciones**; ninguna está «arriba» de otra.
3. **«Entretejer» llevado a líneas de ruta, no a textil.** La investigación propone «leer es entretejer sentido» con «líneas que se cruzan» (H13.13, E 5). Aquí el cruce ocurre en **estaciones de correspondencia** (una lectura que se trabaja en las tres líneas), nunca como trama sobre/bajo ni como retícula repetida. Esa diferencia es la que mantiene el diseño fuera de la columna C (ver 14).
4. **Tono:** claro, orientador, energético, directo. Respeta al adolescente (no lo infantiliza, le da control) y orienta al niño (una instrucción por pantalla, «aquí estás»). `[INTERPRETACIÓN]`.

**Lo que ya existe en el repo y esta dirección aprovecha** `[HECHO]`: la pestaña inferior ya se llama «Ruta» (`mobile/src/navigation`, `tabBarLabel: 'Ruta'`, accesibilidad «Ruta de lectura»), la pantalla es `LearningMapScreen`, y los botones ya dicen «Volver a la ruta» y «Continuar mi ruta». El PRD pide un «mapa». El concepto no es un injerto: nombra lo que la app ya hace.

**Matiz de producto que hay que respetar** `[HECHO]` (AGENTS.md, dominio): para avanzar de nivel hay que completar *todas* las lecturas de ese nivel, sin que el repo diga que deban hacerse en un orden fijo. `[HIPÓTESIS A VALIDAR]`: dentro de un tramo, las paradas son un conjunto (ramales paralelos), no una fila obligatoria; el sistema de señalización debe poder mostrar «faltan 3 de 7», no «sigue la parada 5». Hay que confirmarlo con el cliente.

## 2. Nombre conceptual de la dirección

**RUTA.** Nombre de trabajo de la dirección, no del producto (LectoApp se conserva, E 5). Subtítulo de sistema: «Plano de ruta».

---

## 3. Moodboard textual

**Qué se ve** (todo construido desde cero, abstracto):
- Un **plano esquemático de líneas gruesas** sobre papel claro: trazos de 4 a 6 px, giros solo a **90° y 45°**, esquinas de ángulo vivo (sin curvas suaves).
- **Paneles de señal**: rectángulos de esquina casi recta con **borde de tinta de 2 a 4 px** y relleno plano amarillo señal; botones como paneles de rótulo.
- **Estaciones**: círculo, cuadrado y triángulo con borde de tinta; un «marcador de posición» (anillo con punto) para «estás aquí».
- **Coordenadas y retícula**: una cuadrícula de 8 px/24 px que se ve **solo en los márgenes** como pequeñas marcas de registro (ticks) y en etiquetas como «Tramo 2 · Parada 4/7». No hay fondos cuadriculados.
- **Pictogramas funcionales** de un solo trazo (24 px, trazo 2,5, cabos rectos, giros a 45°/90°).
- Tipografía de rótulo en mayúsculas pequeñas para etiquetas de línea.

**Qué se siente:** orientación, decisión, claridad de «mapa del metro» entendido como idea general (líneas, nodos, transbordos), energía de cartel, seguridad de saber dónde estás. `[INTERPRETACIÓN]`

**Qué NO:**
- Camino sinuoso con nodos redondos y estrellas (la ruta aquí es **ortogonal/diagonal a 45°**, con estaciones de tres formas y con etiqueta de texto).
- Nada de «camino de ficha» tipo juego de mesa, mapas de tesoro, pergamino, brújula decorativa ni rosa de los vientos (sería también geografía cardinal: ver 14).
- Ninguna escalera, greca, zigzag repetido ni rombos: ver «Salvaguarda de patrón» en 7.
- Sin mascota, sin emoji como señal, sin rojo a pantalla completa, sin destellos, sin degradados.
- Sin referencias a ninguna marca real.

---

## 4. Paleta cromática

Paleta **señalética de alto contraste**: tinta casi negra, papel claro, un **amarillo señal** como único acento enérgico y tres colores de línea para la comprensión. Cada color de línea se puede leer solo si lleva forma + trazo + etiqueta (restricción 2).

### 4.1 Valores (modo claro)

| Grupo | Token propuesto | Hex | Uso |
|---|---|---|---|
| Fondos | `bgApp` | `#F6F6F1` | Fondo de pantalla (papel) |
| | `bgSurface` | `#FFFFFF` | Tarjetas, hojas |
| | `bgSunken` | `#ECEDE6` | Zonas hundidas, chips inactivos |
| | `bgDark` | `#10131A` | Cabecera de ruta, barra lateral admin |
| Texto | `textPrimary` | `#10131A` | «Tinta» |
| | `textSecondary` | `#3F4654` | Metadatos |
| | `textMuted` | `#4B5361` | Placeholders, ayudas |
| | `textOnBrand` | `#10131A` | Texto sobre el amarillo (no blanco) |
| Bordes | `border` (control) | `#6B7280` | Contorno de campos y controles (≥3:1) |
| | `borderInk` | `#10131A` | Contorno de panel señal y botón primario |
| | `divider` | `#D6D8D0` | Divisor decorativo (no es componente) |
| Marca | `brand` | `#FFC400` | **Amarillo señal**: fondo de acción primaria y de «estás aquí» |
| | `brandText` | `#10131A` | Texto e iconos sobre `brand` |
| | `brandInk` | `#10131A` | Tinte de iconos/pestañas activas sobre fondo claro |
| | `focus` | `#0B58C9` | Anillo de foco |
| Comprensión (línea) | `literal` | `#0B58C9` | Azul, trazo continuo, círculo |
| | `inferential` | `#7A2FC0` | Violeta, trazo discontinuo, cuadrado |
| | `critical` | `#00778B` | Turquesa, trazo punteado, triángulo |
| | `literalBg` / `inferentialBg` / `criticalBg` | `#E4EEFC` / `#F0E6FA` / `#DFF3F6` | Fondos suaves de chip |
| Progresión | (sin matiz) | tinta `#10131A` + `brand` | Completado = lleno de tinta; actual = amarillo con borde de tinta; pendiente = vacío con borde de tinta |
| Estado | `success` / `successBg` | `#1E7B34` / `#E3F4E7` | Acierto (con icono de «parada alcanzada») |
| | `warning` / `warningBg` | `#7A4B00` / `#FFF1CC` | Revisar, sin conexión pendiente |
| | `danger` / `dangerBg` | `#B3261E` / `#FCE8E6` | Solo errores de formulario/sistema, texto pequeño + icono; **nunca** en respuestas del cuestionario ni a pantalla completa |

Decisiones deliberadas:
- **El amarillo nunca va como texto ni como único borde sobre fondo claro** (1,60:1 sobre blanco, ver tabla). Siempre se acompaña de borde de tinta y de texto de tinta. Es un panel de señal, no una pintura.
- **La progresión no usa ningún matiz de comprensión** (arregla la colisión de `Badge.tsx`, E 3.1): se lee por posición («Tramo 2 de 5»), llenado y número.
- **Cuidado con la bandera `[INTERPRETACIÓN]`:** hay un azul y blanco en la paleta. Regla: nunca tres bandas verticales azul-blanco-azul ni azul sobre blanco como emblema; el azul aparece solo como línea Literal.

### 4.2 Contrastes calculados (script real)

Script: `c.mjs` (Node, fórmula WCAG 2 de luminancia relativa), guardado en el directorio temporal de la sesión, fuera del repo. Reproducible con `node c.mjs`. Salida literal:

| Modo | Pareja | Primer plano | Fondo | Razón | Mínimo | Resultado |
|---|---|---|---|---|---|---|
| CLARO | Texto principal sobre fondo app | #10131A | #F6F6F1 | 17.14:1 | 4.5:1 | cumple |
| CLARO | Texto principal sobre superficie | #10131A | #FFFFFF | 18.58:1 | 4.5:1 | cumple |
| CLARO | Texto secundario sobre fondo app | #3F4654 | #F6F6F1 | 8.74:1 | 4.5:1 | cumple |
| CLARO | Texto secundario sobre superficie | #3F4654 | #FFFFFF | 9.48:1 | 4.5:1 | cumple |
| CLARO | Texto tenue/placeholder sobre superficie | #4B5361 | #FFFFFF | 7.75:1 | 4.5:1 | cumple |
| CLARO | Botón primario: texto tinta sobre amarillo señal | #10131A | #FFC400 | 11.63:1 | 4.5:1 | cumple |
| CLARO | Botón primario: borde tinta sobre superficie (componente) | #10131A | #FFFFFF | 18.58:1 | 3:1 | cumple |
| CLARO | Amarillo señal solo sobre superficie (NO basta como borde) | #FFC400 | #FFFFFF | 1.60:1 | 3:1 | **NO cumple** (por eso lleva borde de tinta) |
| CLARO | Borde de campo/control sobre superficie | #6B7280 | #FFFFFF | 4.83:1 | 3:1 | cumple |
| CLARO | Borde de campo/control sobre fondo app | #6B7280 | #F6F6F1 | 4.46:1 | 3:1 | cumple |
| CLARO | Divisor decorativo sobre superficie (no exigido) | #D6D8D0 | #FFFFFF | 1.44:1 | 3:1 | **NO cumple** (decorativo; no delimita un control) |
| CLARO | Anillo de foco sobre superficie | #0B58C9 | #FFFFFF | 6.45:1 | 3:1 | cumple |
| CLARO | Error: texto sobre superficie | #B3261E | #FFFFFF | 6.54:1 | 4.5:1 | cumple |
| CLARO | Error: texto sobre su fondo suave | #B3261E | #FCE8E6 | 5.55:1 | 4.5:1 | cumple |
| CLARO | Error: botón/etiqueta texto blanco sobre rojo | #FFFFFF | #B3261E | 6.54:1 | 4.5:1 | cumple |
| CLARO | Acierto: texto sobre superficie | #1E7B34 | #FFFFFF | 5.33:1 | 4.5:1 | cumple |
| CLARO | Acierto: texto sobre su fondo suave | #1E7B34 | #E3F4E7 | 4.66:1 | 4.5:1 | cumple |
| CLARO | Aviso/pendiente: texto sobre su fondo | #7A4B00 | #FFF1CC | 6.60:1 | 4.5:1 | cumple |
| CLARO | Literal: texto sobre superficie | #0B58C9 | #FFFFFF | 6.45:1 | 4.5:1 | cumple |
| CLARO | Literal: texto sobre su fondo suave | #0B58C9 | #E4EEFC | 5.51:1 | 4.5:1 | cumple |
| CLARO | Literal: línea/forma sobre superficie (gráfico) | #0B58C9 | #FFFFFF | 6.45:1 | 3:1 | cumple |
| CLARO | Literal: texto blanco sobre sólido | #FFFFFF | #0B58C9 | 6.45:1 | 4.5:1 | cumple |
| CLARO | Inferencial: texto sobre superficie | #7A2FC0 | #FFFFFF | 7.01:1 | 4.5:1 | cumple |
| CLARO | Inferencial: texto sobre su fondo suave | #7A2FC0 | #F0E6FA | 5.81:1 | 4.5:1 | cumple |
| CLARO | Inferencial: línea/forma sobre superficie (gráfico) | #7A2FC0 | #FFFFFF | 7.01:1 | 3:1 | cumple |
| CLARO | Inferencial: texto blanco sobre sólido | #FFFFFF | #7A2FC0 | 7.01:1 | 4.5:1 | cumple |
| CLARO | Crítico: texto sobre superficie | #00778B | #FFFFFF | 5.23:1 | 4.5:1 | cumple |
| CLARO | Crítico: texto sobre su fondo suave | #00778B | #DFF3F6 | 4.56:1 | 4.5:1 | cumple |
| CLARO | Crítico: línea/forma sobre superficie (gráfico) | #00778B | #FFFFFF | 5.23:1 | 3:1 | cumple |
| CLARO | Crítico: texto blanco sobre sólido | #FFFFFF | #00778B | 5.23:1 | 4.5:1 | cumple |
| CLARO | Línea Literal vs línea Inferencial (adyacentes) | #0B58C9 | #7A2FC0 | 1.09:1 | (informativo) | ver nota |
| OSCURO | Texto principal sobre fondo | #F2F4F8 | #0E1117 | 17.16:1 | 4.5:1 | cumple |
| OSCURO | Texto principal sobre superficie | #F2F4F8 | #171C26 | 15.50:1 | 4.5:1 | cumple |
| OSCURO | Texto secundario sobre superficie | #B8C0CE | #171C26 | 9.32:1 | 4.5:1 | cumple |
| OSCURO | Botón primario: tinta sobre amarillo | #10131A | #FFC400 | 11.63:1 | 4.5:1 | cumple |
| OSCURO | Amarillo señal sobre superficie (borde/forma) | #FFC400 | #171C26 | 10.68:1 | 3:1 | cumple |
| OSCURO | Borde de control sobre superficie | #8791A3 | #171C26 | 5.37:1 | 3:1 | cumple |
| OSCURO | Literal sobre superficie | #7DB2FF | #171C26 | 7.87:1 | 4.5:1 | cumple |
| OSCURO | Inferencial sobre superficie | #C3A2FF | #171C26 | 8.07:1 | 4.5:1 | cumple |
| OSCURO | Crítico sobre superficie | #3CC8E0 | #171C26 | 8.56:1 | 4.5:1 | cumple |
| OSCURO | Acierto sobre superficie | #5FD07A | #171C26 | 8.77:1 | 4.5:1 | cumple |
| OSCURO | Error sobre superficie | #FF8A80 | #171C26 | 7.48:1 | 4.5:1 | cumple |

**Lectura honesta de la tabla:**
- Las dos filas «NO cumple» son **intencionales y se compensan**: el amarillo siempre lleva borde de tinta (18,58:1) y el divisor es decorativo. Quien las implemente como único contorno rompería 1.4.11.
- **Los tres colores de línea tienen luminancia casi igual** (relativa: azul 0,113; violeta 0,100; turquesa 0,151). Entre azul y violeta la razón es 1,09:1: **en escala de grises o con daltonismo no se distinguen por tono**. Es justo la razón de que la regla sea forma + trazo + etiqueta (WCAG 1.4.1). Es una debilidad real de la paleta y se prueba en la validación (ver «Qué se validaría antes de decidir», punto 1). `[HECHO]` calculado.
- Los sólidos de línea con texto blanco superan 4,5:1 en los tres casos (5,23 a 7,01).
- Contrastes de sol directo: ningún valor de texto baja de 4,5:1 y el texto principal está en 17:1; `[HIPÓTESIS A VALIDAR]` que eso baste bajo luz exterior en pantalla económica; se prueba en un teléfono de gama baja al sol.

### 4.3 Esbozo en oscuro

| Token | Hex |
|---|---|
| `bgApp` | `#0E1117` |
| `bgSurface` | `#171C26` |
| `textPrimary` / `textSecondary` | `#F2F4F8` / `#B8C0CE` |
| `border` | `#8791A3` |
| `brand` (el amarillo no cambia) | `#FFC400` con `brandText` `#10131A` |
| `literal` / `inferential` / `critical` | `#7DB2FF` / `#C3A2FF` / `#3CC8E0` |
| `success` / `danger` | `#5FD07A` / `#FF8A80` |

Todos los pares del esbozo oscuro están en la tabla y cumplen. El oscuro no es prioridad (hoy no existe); se propone solo porque la paleta lo permite sin reinventarla.

---

## 5. Tipografía

**Dos familias:**

| Rol | Familia | Licencia verificada | Peso real (bytes → KiB) |
|---|---|---|---|
| Display / etiquetas de línea / números | **Barlow** (estática) | SIL OFL 1.1, «Copyright 2017 The Barlow Project Authors», **sin** Reserved Font Name | Bold 108.220 B = 105,7 KiB; ExtraBold 110.228 B = 107,6 KiB (SemiBold 108.348 B = 105,8 KiB) |
| Texto de lectura, preguntas, opciones, retroalimentación | **Atkinson Hyperlegible Next** (variable) | OFL 1.1, sin RFN (H21) | `AtkinsonHyperlegibleNext[wght].ttf` 114.552 B = 111,9 KiB (coincide con H21) |

**Verificación hecha en esta fase (WebFetch, repositorio `google/fonts`):**
- `https://raw.githubusercontent.com/google/fonts/main/ofl/barlow/OFL.txt` → «SIL Open Font License, Version 1.1», copyright «The Barlow Project Authors (https://github.com/jpt/barlow)», sin Reserved Font Name. `[HECHO]` verificado el 30-nov-2026.
- `https://api.github.com/repos/google/fonts/contents/ofl/barlow` → 23 archivos, entre ellos los TTF estáticos por peso con los tamaños de la tabla y un `OFL.txt`. `[HECHO]`
- `https://api.github.com/repos/google/fonts/contents/ofl/atkinsonhyperlegiblenext` → `AtkinsonHyperlegibleNext[wght].ttf` 114.552 B (y el itálico variable 123.916 B, no se usa); `OFL.txt` presente. `[HECHO]`

**Por qué Barlow y no Lexend** `[INTERPRETACIÓN]`: Lexend (ya verificada en H21) es una buena opción, pero sus formas son más redondeadas y amistosas; esta dirección pide rótulo, lados rectos y compacidad para etiquetas cortas («TRAMO 2 DE 5»). Barlow es **estática por peso** (resuelve de entrada el riesgo de las fuentes variables en Expo SDK 54, H21: sin confirmar) y trae solo dos pesos necesarios. Lexend queda como plan B si la prueba en dispositivo muestra que Barlow no se lee bien en tamaños pequeños. Que Barlow evoque rotulación es mi lectura de sus formas; **no** se verificó ninguna afirmación de su autor al respecto.

**Alternativa estática para el texto (por si la variable falla en Expo 54):** Atkinson Hyperlegible (no Next) Regular y Bold, 53,1 y 54,0 KB (H21, `[HECHO]`), que cubren 400 y 700. Se pierde el peso intermedio, que esta dirección no necesita.

**Peso total:** 2 estáticas de Barlow (Bold + ExtraBold) = 218.448 B = 213,3 KiB, más Atkinson Next variable 111,9 KiB = **≈325 KiB** (≈320 KiB con las estáticas de Atkinson). Sobre un presupuesto de APK de 30 MB es ~1 % `[HECHO]` aritmética. **Pendiente de comprobar** en el dispositivo: cobertura de `¿ ¡ á é í ó ú ñ ü` en Barlow y Atkinson (se espera completa por ser fuentes latinas de Google Fonts, no se abrió el archivo de cobertura) y tiempo de carga.

**No se afirma que ninguna de las dos ayude con la dislexia** (H18: g = −0,04). Se eligen por legibilidad general y licencia, y se ofrecen tres tamaños y espaciado ajustable (WCAG 1.4.12).

### Escala propuesta (puntos/sp)

| Rol | Familia / peso | Tamaño / interlineado | Notas |
|---|---|---|---|
| Título de pantalla | Barlow 800 | 28 / 32 | Una sola línea idealmente; sin mayúsculas en frases |
| Etiqueta de línea / tramo | Barlow 700, mayúsculas, +0,06 em | 13 / 16 | «LITERAL», «TRAMO 2 DE 5». Nunca como único portador de significado largo |
| Número de parada | Barlow 800 | 20 / 20 | «4/7» |
| **Lectura larga** | Atkinson Next 400 | **18 (Normal) · 20 (Grande) · 24 (Extra)** / **×1,55** | 35 a 60 caracteres por línea (usar `maxReadingWidth`), párrafos con 1,0 em de separación, texto alineado a la izquierda, sin justificar. Los valores por tamaño son punto de partida con respaldo débil (H13.9). Los tres tamaños existen hoy en `ReaderScreen` («Normal/Grande/Extra grande») |
| **Pregunta** | Atkinson Next 700 | 20 / 28 | Antecedida por la etiqueta de línea con forma, en su propia línea; una pregunta por pantalla |
| **Opciones** | Atkinson Next 500 | 17 / 24 | Letra de opción (A, B, C, D) en Barlow 800 dentro de un cuadrado de borde de tinta; objetivo táctil ≥48 dp (`touchTarget.comfortable`) |
| **Retroalimentación** | Atkinson Next 400, primera línea 700 | 16 / 24 | Icono + etiqueta + una frase; la explicación siempre visible (PRD F2) |
| Botón | Barlow 800 | 17 / 20 | Mayúscula inicial solo |

Reglas para la lectura larga: nunca Barlow en párrafos; sin cursivas largas; sin texto sobre amarillo salvo botones y el marcador; sin sombra de texto.

---

## 6. Logotipo conceptual

**Descripción.** Un **panel de señal** (cuadrado amarillo señal, borde de tinta de 4 px, esquina casi recta) que contiene **tres líneas de ruta** que entran por la izquierda, giran a 45° y **convergen en una estación blanca** con borde de tinta: arriba la línea Literal (azul, continua), al centro la Inferencial (violeta, discontinua) y abajo la Crítica (turquesa, punteada). Tras la estación sale un solo tramo de tinta. Al lado, el nombre **LectoApp** en Barlow ExtraBold (la «App» en SemiBold), con una línea de ruta de tinta debajo que hace un giro de 45° y termina en una parada amarilla.

**Lectura del símbolo:** tres formas de leer (literal, inferencial, crítica) que llegan a un mismo punto: entender. Es también un «tramo» de plano: se entiende sin saber qué significa «Literal».

**Prueba sin color** `[INTERPRETACIÓN]`: en negro sobre blanco las tres líneas siguen distinguiéndose por continua / discontinua / punteada (el SVG usa `stroke-dasharray`, no solo color).

**SVG:** [svg/direccion-3-logo.svg](svg/direccion-3-logo.svg), `viewBox="0 0 240 80"`, sin fuentes externas: el nombre es `<text>` con `font-family` genérica (Barlow si está instalada, con respaldos Arial Narrow/Arial). Para producción, convertir el texto a trazos. Versión principal solamente; las variantes (monocroma de tinta, en negativo sobre `#10131A`, ícono de app = solo el panel) se derivan quitando el color y cambiando el relleno. El logo **no usa ningún elemento de las columnas B/C**; no contiene bandera, escudo ni quetzal. No se evaluó disponibilidad de marca (abogado, Decreto 57-2000, E 5).

Riesgo de lectura del logo `[HIPÓTESIS A VALIDAR]`: un cuadrado amarillo con borde negro puede leerse como señal de advertencia. Se mitiga porque dentro no hay un signo de exclamación ni un triángulo, solo la ruta; se prueba (ver riesgos).

---

## 7. Lenguaje de ilustración

**Principio:** **ilustración = plano**, no escena. Casi todo lo que en otras identidades sería un dibujo de personaje, aquí es una **composición de líneas, estaciones y pictogramas** sobre papel claro.

- **Trazo:** 4 a 6 px en plano, 2,5 px en pictograma, siempre del mismo grosor dentro de una pieza, cabos rectos, uniones en ángulo vivo.
- **Ángulos:** solo 0°, 45° y 90°. Los giros se hacen con un solo codo.
- **Color:** plano, sin degradados ni sombras; relleno amarillo solo en estaciones «actual» y paneles de acción.
- **Retícula:** módulo base de 8 px; los elementos se alinean a ella.
- **Escenas** (portada de lectura, estado vacío, celebración): un **plano de ruta** que representa el tema de la lectura de manera esquemática (por ejemplo, para «El valor del agua»: una línea que baja y desemboca en una estación; **sin** gotas decorativas ni personajes). El tema se sugiere con un pictograma en la parada; la ilustración narrativa de las lecturas queda a cargo del equipo editorial, bajo las reglas de E 5 (personas con ropa de diario, sin trajes).
- **Personas:** si aparece alguna (retratos de autor en una lectura, por ejemplo), se dibujan fuera de este sistema, con ilustración propia y sin trajes, según la restricción 6 y la checklist 2.8. El plano no necesita personas para funcionar.
- **Peso:** todo es vector (SVG o `react-native-svg`/Views); cero rasters.

**Salvaguarda de patrón (obligatoria).** Para no caer en pseudo-geometría ni en la trama textil:
1. Nunca más de **un giro consecutivo** en una misma línea decorativa; **prohibido** el zigzag y la escalera (varios giros alternados del mismo tamaño).
2. **Nada se repite como fondo ni como borde** (sin teselado, sin cenefa, sin retícula visible como textura).
3. Los cruces entre líneas ocurren **solo en estaciones**, nunca con efecto «por encima/por debajo» (que sería una trama).
4. Sin rombos: una estación cuadrada nunca se gira 45°.
5. Las formas de estación (círculo, cuadrado, triángulo) son las primarias del lenguaje de señalización general, no motivos de ninguna cultura.

---

## 8. Mascota

**No se propone mascota.** Argumentos:
1. **Coherencia con el concepto:** un plano de ruta es información; un personaje con cara compite con ella. `[INTERPRETACIÓN]`
2. **Trampa de categoría:** «mascota animal que entristece si no vuelves» (investigación 12.1, hipótesis de trabajo) contradice «el error no resta ni avergüenza» y «sin presión de racha» (restricción 6). Una mascota sin emoción es una mascota sin función.
3. **Edad:** un personaje atrae a los 7 años, pero puede empujar a los de 14-17 años a sentir «es para niños» (hipótesis débil: E 2, fila 13). Un plano no tiene esa carga. `[HIPÓTESIS A VALIDAR]`
4. **Riesgo cultural:** cualquier animal o figura «guía» obliga a decidir quetzal, jaguar, rasgos humanos, etc. (líneas rojas 11.1). Evitarlo reduce a cero esa superficie.

**Lo que hace de mascota: el «marcador de posición».** Un anillo de tinta con un punto central amarillo (24 px), sin ojos, sin boca, sin emociones, que se coloca en la parada actual de la ruta: «estás aquí». No reacciona a la conducta: **solo cambia de lugar**. Es un símbolo funcional y se usa también como cursor de «continuar» en la barra de tramo. Para personalizar (tienda de avatares, Fase 3 del producto) se propone **personalizar el marcador, no a una persona** (formas, remates, color de relleno entre un conjunto fijo y accesible), todo desbloqueado por completar, sin pago, sin azar, sin rareza y sin trajes. `[HIPÓTESIS A VALIDAR]` con 10 estudiantes si les importa; no hay evidencia de que una tienda ayude (E 2, fila 6).

---

## 9. Iconografía

**Reglas del sistema de pictogramas:** cuadrícula de 24 px, trazo 2,5 px, cabos rectos, giros a 45°/90°, un solo trazo cuando se pueda, siempre con **etiqueta de texto adyacente** salvo en la barra de pestañas (donde la etiqueta ya existe). Sin emoji como señal (E 1.4 regla 6). Se reemplazan 🌟 🔍 🧠 💡 🗺️ y los demás emoji de pantallas.

### 9.1 Tres niveles de comprensión: forma + trazo + etiqueta

| Nivel | Forma de estación | Trazo de la línea | Etiqueta | Glosa (E 3.6) | Pictograma interior (12 px) |
|---|---|---|---|---|---|
| **Literal** | Círculo | Continuo | «Literal» | Lo que dice el texto | Una barra horizontal (un renglón) |
| **Inferencial** | Cuadrado | Discontinuo | «Inferencial» | Lo que el texto deja entender | Una flecha que sale de una barra y gira 90° |
| **Crítico** | Triángulo (vértice arriba, vértices redondeados 1 px, no rotado) | Punteado | «Crítico» | Lo que tú piensas del texto | Un punto sobre una barra (un juicio sobre el texto) |

- La distinción no depende del color: forma + trazo + etiqueta (+ pictograma). Es la regla de 1.4.1 que el brief exige. Se verifica con capturas en escala de grises (E 3.8: ≥9/10 correctas).
- Unificar «Crítica»/«Crítico» (E 3.6).
- Nota: el triángulo sobre una línea punteada puede leerse como «señal de peligro» `[HIPÓTESIS A VALIDAR]`; si ocurre, se cambia por un hexágono de lados rectos (forma de reserva) y se mantiene todo lo demás. El triángulo se dibuja con vértice hacia arriba y nunca en rojo ni amarillo para evitar la semántica de advertencia vial.

### 9.2 Cinco niveles de progresión: posición en la ruta, sin matiz

Una barra de ruta horizontal con **cinco estaciones numeradas 1 a 5** (Barlow 800 dentro de cada una), unidas por tramos:

| N.º | Nombre | Pictograma de la estación | Estado: completado / actual / pendiente |
|---|---|---|---|
| 1 | Principiante | Estación con «1» | lleno de tinta / amarillo con borde de tinta + marcador / vacío con borde de tinta |
| 2 | Intermedio | «2» | igual |
| 3 | Avanzado | «3» | igual |
| 4 | Experto | «4» | igual |
| 5 | Supremo | «5» | igual |

Texto siempre: «Tramo 2 de 5 · Intermedio» (E 3.3). El nombre nombra el **tramo**, no a la persona. **Ninguno de los cinco usa el color de una línea de comprensión** (arregla `Badge.tsx`). Sobre «Supremo»: se mantiene (E 3.3); en este sistema el 5 es simplemente «la última estación», lo que le quita parte del peso jerárquico `[INTERPRETACIÓN]`. Sin significado simbólico del cinco (E 3.7).

### 9.3 Pictogramas funcionales (conjunto base)

| Pictograma | Significado | Uso |
|---|---|---|
| Parada | Una lectura | Tarjeta de lectura |
| Parada alcanzada | Lectura completada (≥70 %) | Mapa, perfil |
| Parada actual | Marcador «estás aquí» | Mapa |
| Transbordo | Repaso del tramo (sustituye «Boss», E 3.7) | Final del tramo |
| Tramo | Segmento de ruta | Barra de progreso |
| Revisar | Releer un párrafo (círculo con flecha de giro a 90°) | Error de pregunta |
| Sin conexión | Línea interrumpida con un punto | `SyncStatusBanner` |
| Guardado | Parada rellena con un tick | «Respuestas guardadas» |
| Sincronizado | Dos tramos unidos | Banner |
| Tamaño de letra | A pequeña/grande | Lector |
| Anterior / siguiente | Flecha en ángulo | Cuestionario |

Los pictogramas de estado tienen **forma propia** (no solo color) y todos llevan texto.

---

## 10. Aplicación en mobile (pantallas reales)

Descripción de hoy `[HECHO]` (código del repo) y cómo cambiaría. Los tokens actuales de `mobile.colors` usan `brandPrimary #2563EB`, texto blanco sobre marca, emoji en filtros y pestaña, y `Badge` que reutiliza colores entre ejes.

| Pantalla | Hoy | Con RUTA |
|---|---|---|
| **LearningMapScreen** («Ruta») | Banner azul de marca con título y subtítulo; fila de filtros en chip con emoji («Todas las Lecturas 🌟», «Comprensión Literal 🔍», «Inferencial 🧠», «Crítica 💡»); `FlatList` de `ReadingCard`; pull-to-refresh; banner de sincronización. | Cabecera de ruta en tinta con **«Tramo 2 de 5 · Intermedio»**, la barra de 5 estaciones y «Completaste 4 de 7 lecturas en este tramo». Filtros = **tres líneas + «Todas»**, cada una con forma + trazo + etiqueta (se elimina el emoji). La lista pasa a **riel vertical**: línea de 4 px a la izquierda con una estación por lectura (lleno = completada, amarillo = siguiente sugerida, vacío = pendiente) y la tarjeta a la derecha. Sigue siendo `FlatList` (el riel se dibuja por ítem con borde izquierdo, sin `ScrollView.map`). Pestaña «Ruta» con pictograma propio (no 🗺️). |
| **ReadingCard** | Tarjeta con título, badges y «Leer →». | Estación a la izquierda + título + línea de comprensión (forma + etiqueta) + «6 min · 5 preguntas». «Leer» como botón de panel señal. |
| **ReaderScreen** | Selector de tamaño («Normal / Grande / Extra grande»), botón «Comenzar Cuestionario», «Volver a la ruta». | Barra superior mínima con «Parada 4 de 7 · Tramo 2». Texto en Atkinson Next 18/20/24 con ×1,55 sobre `bgSurface`. Botón primario amarillo con borde de tinta. Sin cambios de comportamiento. |
| **QuizScreen** | Una pregunta por pantalla, «Selecciona una respuesta», «Anterior», aviso de salida con pérdida, `CelebrationModal` con 🎉/💪. | Cada pregunta abre con su **línea** (forma + «Inferencial: lo que el texto deja entender»). Progreso «Pregunta 3 de 6» como mini-ruta. Opciones como paneles con letra en cuadrado; seleccionado = borde de tinta 3 px + marca (no solo color). Error de respuesta: icono «Revisar» + frase + explicación, sin rojo. Aviso de salida: «Si sales, este intento no se guarda. Tu progreso anterior sí.» (E 1.8). |
| **CelebrationModal** | Título «¡Excelente trabajo!» (🎉) o «¡Buen intento!» (💪), puntos totales, mejor puntaje, botón de continuar. | **«Parada alcanzada»** o **«Revisemos esto»**: la línea llega a la estación y la sella. Dice qué se entendió (información, no elogio, E 1.8). Sin emoji. Los puntos como dato secundario, sin «ganaste». |
| **ProfileScreen** | «Lecturas completadas», «Puntos totales», «Racha de lectura», una fila por dimensión (X de Y), «Cerrar sesión». | **Plano del perfil**: la ruta de 5 tramos arriba con posición y tres filas, una por línea (forma + nombre + «N de M lecturas completadas»), con barra neutra. Se rotula «lecturas completadas», nunca «dominio» (H8, E 1.8). Racha, si se conserva, con perdón automático. |
| **LoginScreen / RegisterScreen** | «¡Bienvenido a tu Aventura!», campos, «Entrar a LectoApp», «Acceso rápido (solo desarrollo)». | Logo + «Lee, entiende, sigue.» Campos con borde de control 3:1; el error de login es texto + icono en `danger`, pequeño. «Aventura» se reemplaza por lenguaje de ruta (ver mensajes). |
| **SyncStatusBanner** | Banner de sincronización pendiente en `slate.600` con texto. | Pictograma «Sin conexión» (línea interrumpida) + «Guardado en este teléfono. Se enviará cuando haya internet.» Fondo `warningBg` + texto `warning` (6,60:1). |
| **Tab bar** | `brandPrimary` como tinte activo. | Tinte activo `brandInk` (tinta) + **barra amarilla de 4 px** sobre la pestaña. Esto es obligatorio: el amarillo como tinte de icono sobre blanco sería 1,60:1. |

**Registros de voz:** esta dirección conserva los tres registros A/B/C de E 1.6; la ruta les da un lenguaje común («tramo», «parada», «sigue»). Para 7 años el plano se simplifica a: 3 estaciones visibles, una instrucción, tamaño grande, sin porcentajes. `[HIPÓTESIS A VALIDAR]` (E 1.5 sobre 7 años).

## 11. Aplicación en admin (pantallas reales)

`[HECHO]` Admin: `DashboardPage`, `ReadingsPage`, `QuestionsPage`, `ReadingPreviewPage`, `LoginPage`; componentes `layout/AppLayout`, `dashboard/StatCard`, `ChartCard`, `ReadingsByStatusChart`, `StudentsByLevelChart`, `TopReadingsChart`, `ui/Badge`, `Button`, `Input`, `Modal`, `ConfirmDialog`, `DropdownMenu`, `Select`, `Skeleton`. Hoy usa `brand-solid #0072CE`, barra lateral `slate.900`, badges con rampas para comprensión y progresión (`--color-level-*` en hex distintos, aunque la rampa de comprensión usa `literal/inferential/critical` celeste/índigo/fucsia).

| Pieza | Con RUTA |
|---|---|
| **AppLayout** | Barra lateral en tinta (`#10131A`), ítem activo con **barra amarilla de 4 px** a la izquierda y texto blanco: el ítem activo es «la parada actual». Cabecera en Barlow 800. |
| **Button (primario)** | Panel señal: amarillo, texto tinta 11,63:1, borde de tinta 2 px; hover = tinta con texto amarillo (misma razón 11,63:1). Secundario: borde `#6B7280`, fondo blanco. Destructivo: `danger` con texto blanco (6,54:1). El amarillo **no** se usa para acciones destructivas. |
| **Badge de comprensión** | Forma de estación + etiqueta + fondo suave (`literalBg`…). Es el cambio de mayor valor para el editor: ver la línea de cada pregunta sin depender del color. |
| **Badge de estado de lectura** | Texto + pictograma propio: borrador, publicada, archivada. |
| **StatCard / charts** | Cifras en Barlow 800. **StudentsByLevelChart** pasa de un matiz por nivel a **un solo tono de tinta con posición y etiqueta** en el eje (1-5); las barras de comprensión usan el color de línea + forma en la leyenda. Esto elimina la colisión de ejes en gráficas (`--color-level-*`). |
| **ReadingsPage / QuestionsPage** | Tabla con línea superior de tinta de 2 px, filas con divisor decorativo, columna «Línea» con forma. |
| **ReadingPreviewPage** | Reproduce el lector móvil (Atkinson Next 18) para que el editor vea lo que ve el estudiante. |
| **Formularios (Input/Select/Textarea)** | Borde `#6B7280` (4,83:1), foco con anillo `#0B58C9` 2 px + 2 px de separación. |

Valor para el cliente (autonomía editorial, AGENTS.md): el editor trabaja con el **mismo lenguaje de líneas** que ve el estudiante.

---

## 12. Relación con la identidad guatemalteca (solo columna A)

`[HECHO]` Restricción del cliente (E, investigación 13.16): la identidad se limita a la columna A de 9.1. Esta dirección **no usa ningún elemento de las filas «Textiles: traje y diseños», «Calendario», «Idiomas», «Popol Vuh» ni «Quetzal»**.

- **Qué sí** (A, abstracta y propia): (a) la **estructura de tejer como metáfora** de la lectura (fila «Textiles: técnica») entendida **solo como estructura de líneas que se cruzan en puntos**, no como trama sobre/bajo; (b) **paisaje como forma y color en estilo propio**: las líneas de ruta recuerdan la idea de recorrer un territorio de relieve y caminos sin dibujar ningún lugar ni la postal (volcán + lago + traje); (c) personas cotidianas (si aparecen) con ropa de diario, en vida actual (LR-7).
- **Arraigo sobrio** (valor de E 1.3): el arraigo no está en motivos sino en **contenido y en los textos** («El valor del agua», La Llorona, Popol Vuh parafraseado, que el editorial controla). `[INTERPRETACIÓN]` La dirección es de las tres la que **menos** arraigo visual explícito tiene; es una decisión consciente: la «tejedora de control» no reconocería nada porque no hay nada que reconocer.
- **Color:** ningún color se escogió por tintes ni por combinación de traje. El amarillo y el azul son de señalización general. Se evita la tríada azul-blanco-azul (bandera) y el uso de verde+dorado juntos como emblema (escudo/quetzal). Nota `[INTERPRETACIÓN]`: la paleta de H13.14 («del territorio: volcán, lago, jade») **no se aplica**; se propone en su lugar una paleta funcional. Es una discrepancia con E 5 que se declara aquí: E 5 es «resultado de aplicar la columna A, no un diseño final».
- **Nombres de niveles:** se conservan los de producto (Principiante a Supremo) y los tres de comprensión; no se agrega ninguna palabra en idioma maya.

## 13. Evidencia que la sustenta

| Decisión | Evidencia | Límite |
|---|---|---|
| Servir al nivel más bajo sin estigma → «tramo» nombra la ruta, no a la persona | H5, H6; E 3.3 (ajuste 1) | Que reduzca el estigma es hipótesis; se valida con 6-10 adolescentes (E 3.8). |
| Posición visible siempre («Tramo 2 de 5») | E 3.3 (ajuste 2) | Sin dato de que los niños ordenen Avanzado/Experto/Supremo; se prueba con tarjetas (≥8/10). |
| Forma + trazo + etiqueta para los tres niveles | H20 (WCAG 1.4.1, 1.4.3, 1.4.11) | Cumplimiento técnico, **no** evidencia de que mejore la comprensión (E 2, fila 18). |
| Progreso como información; sin ranking; sin velocidad | H19, E principio 5 | H19 es sobre recompensas externas, no sobre todo diseño de puntos. |
| Error sin rojo a pantalla completa; icono «Revisar» + explicación | H19, 13.2 | Sin estudio local. |
| Offline visible; ligereza (≈325 KiB de fuentes, vector puro) | H12, H14, PRD §6 | APK y RAM sin medir aún. |
| Fuentes sin afirmaciones sobre dislexia; estáticas por riesgo de Expo 54 | H18, H21 | Variables en Expo 54 sin confirmar. |
| Tres dimensiones como «tres profundidades de un mismo texto», no jerarquía | H8, E 3.6 | Las tres tienen aciertos parecidos (55,6/54,8/50,3 %); **no** se afirma que el país las mida por separado. |
| Un plano atrae a 12-17 años y se entiende a los 7 | **Sin evidencia.** Solo la queja de catálogos que «se quedan jóvenes» (sección 12, [S], débil) | `[HIPÓTESIS A VALIDAR]`: mostrar dos pantallas a 6 estudiantes de 14-17 y a 6 de 7-10 (E 2, fila 13). |
| «Mapa» como idea del producto | PRD (menciona un mapa estilo de una app existente), código real (`Ruta`) | **No se verificó la identidad visual de la marca citada en el PRD ni se describe aquí.** |

**Lo que esta dirección no puede afirmar:** que leer como ruta mejore la comprensión, la motivación o la «confianza»; que un plano orientado sea más legible para un niño de 7 años; que el amarillo señal se lea mejor bajo luz exterior (los números de la tabla son de la fórmula WCAG, no de una prueba al sol).

---

## 14. Riesgos culturales

Contra la checklist del anexo 2.8 (16 puntos) y las líneas rojas de 11.1:

| Punto | Estado |
|---|---|
| 1. Autoría y licencia documentadas | Logo y pictogramas propios (por documentar al cerrar); fuentes OFL con enlace. |
| 2. Licencia de fuentes | OFL 1.1 verificada (Barlow y Atkinson Next) y a archivar. |
| 3. Procedencia de cada motivo cultural | **Ningún motivo cultural** (columna A); registro: «líneas, estaciones, señalética general». |
| 4. Consentimiento de persona o comunidad | No aplica (no hay personas reales ni diseños de comunidad). |
| 5. Copia o imita un güipil o tejido (LR-1) | No. Ver salvaguarda de patrón (7). **Riesgo residual:** líneas que se cruzan + giros a 45° pueden evocar una trama. Controles: cruces solo en estaciones, sin repetición, sin retícula-textura, sin zigzag ni escalera, sin rombos. |
| 6. Mezcla de culturas o «diseño maya» inventado (LR-3, LR-6) | No: las formas son círculo, cuadrado y triángulo de señalética general. |
| 7. Seres sagrados o Popol Vuh como ítem (LR-5, LR-8) | No hay ninguno; los pictogramas no representan personajes. |
| 8. Bandera, escudo o similar (LR-12, LR-13) | No. Aviso: azul + blanco + amarillo en la misma pantalla **puede** sugerir la bandera/escudo; control: nunca tres bandas, nunca emblema; el amarillo es de señal. |
| 9. Personas indígenas exageradas, solo pasado o solo «guía» | No hay personas en el sistema base. |
| 10. Avatares/tienda como skin de traje | La tienda personaliza el **marcador**, no personas: **sin trajes**. |
| 11. Texto en idioma maya | Ninguno. |
| 12. Nombre/logo y Decreto 57-2000 | Sin revisión de abogado (decisión del cliente, riesgo aceptado). El logo no imita escudo, bandera ni emblema. Disponibilidad no evaluada. |
| 13. IA | Nada generado con IA. |
| 14. Consejo de Revisión Cultural | **Diferido** por decisión del cliente (11.2); no se activa mientras se esté en columna A. |
| 15. Canal de reporte | Pendiente. |
| 16. Alternativa neutral | La dirección **es** la alternativa neutral (diseño propio no cultural). |

**Prueba de control** (restricción 1): una tejedora que viera el plano no debería reconocer comunidad ni diseño. `[INTERPRETACIÓN]` Confianza media-alta; el único elemento que podría confundir es la combinación de líneas cruzadas y ángulos de 45° si se usara como patrón repetido, y está prohibida. Verificación posible dentro de las decisiones del cliente: revisión interna con la checklist de 16 puntos (sin contactar terceros).

**Otro riesgo cultural:** la metáfora del camino puede recordar «camino/viaje» como progreso lineal de superación; no hay línea roja para ello, pero conviene no usar la ruta como medida de éxito individual comparativo.

## 15. Diferenciación (hipótesis de trabajo)

Solo se argumenta con las oportunidades y trampas de la sección 12.1, que son **hipótesis sin verificación visual**; no se describe ninguna marca.

| Oportunidad / trampa (12.1) | Cómo responde RUTA | Estado |
|---|---|---|
| Premiar comprensión, no constancia ni velocidad | El hito visual es la **parada alcanzada** (≥70 %); la ruta no avanza con tiempo ni con racha; la celebración no depende de la velocidad. | `[HECHO]` ninguna fuente leída estructura el progreso en Literal/Inferencial/Crítico; no prueba que no exista. |
| Offline como promesa visible | Pictograma «Sin conexión / Guardado» como parte del plano; una línea interrumpida es información, no error. | `[HECHO]` H12, H14. |
| Sin descensos ni comparación pública | Un plano no tiene ranking; no se dibuja a otros estudiantes. | H19. Choca con PRD F12 (E 7). |
| Una marca que crece de 7 a 17 | Un sistema de señalización es legible a cualquier edad; el registro de voz cambia, el plano no. | `[HIPÓTESIS A VALIDAR]` |
| Trampa: mascota que entristece | No hay mascota; el marcador no tiene emociones. | |
| Trampa: fuentes redondeadas infantiles y colores primarios iguales para 7 y 17 años | Rótulo de lados rectos y paleta señalética sobria con un solo acento. **Riesgo:** amarillo + tinta puede acercarse a «cartel de obra»; se prueba. | `[HIPÓTESIS A VALIDAR]` |
| Trampa: insignias como único lenguaje de logro | El logro es «un lugar en el plano» + una frase de qué se entendió, no una medalla. | |
| Trampa: «pierdes tu racha» | Racha opcional y con perdón automático; el plano no retrocede. | E 1.8 |

**Diferencia frente a las otras dos direcciones del encargo `[INTERPRETACIÓN]`:** esta es la más **geométrica, de ángulos vivos y de mayor energía**; el contenido es información espacial («dónde estás»), no profundidad ni anotación. Sus rasgos propios: un lenguaje de **líneas a 45°/90° con estaciones de tres formas**, paneles de señal con borde de tinta, un único acento amarillo, pictogramas funcionales y ausencia de personaje.

---

## Movimiento

| Elemento | Duración | Curva | Nota |
|---|---|---|---|
| Cambio de estado de control (pulsar) | 120 ms (`duration.fast`) | `cubic-bezier(0.2, 0, 0, 1)` | Inversión de panel (amarillo ↔ tinta) |
| Entrada de pantalla / tarjeta | 220 ms (`duration.base`) | igual | Desplazamiento corto de 8 px y opacidad |
| **Celebración «Parada alcanzada»** | **≈1,1 s en total** | línea: 480 ms `cubic-bezier(0.2, 0, 0, 1)`; estación: 220 ms de escala 1→1,12→1; texto: 320 ms | Orden: la línea se dibuja hasta la estación → la estación se sella → aparece la frase con lo que se entendió. Sin repetición, sin destellos, sin partículas. |
| Cambio de tramo (subir de nivel) | ≈1,6 s | igual | Misma coreografía con la barra de 5 estaciones; **≤2 s** (E principio 8) |
| Revisar (no se llegó al 70 %) | 220 ms | igual | La línea **no retrocede**; aparece el tramo de «revisar» (discontinuo) hacia la lectura; sin vibración ni sonido de fallo |

- **Premia comprensión, no velocidad:** la animación se activa solo por el resultado (≥70 % o nivel completado), jamás por el tiempo ni por la cantidad de intentos. No hay contador regresivo ni bonus visual de rapidez.
- **Reducir movimiento** (`useReducedMotion`, ya existe en el repo, E principio 8): sin dibujo de línea ni escala; la estación cambia a «alcanzada» al instante y se muestra la misma frase. El significado es idéntico.
- Sin animaciones continuas (presupuesto de batería y RAM, restricción 4). Sin destellos >3/s.

## Frase de promesa

> **«Siempre sabes dónde estás y qué sigue.»**
> Versión corta de marca: **«Lee. Entiende. Sigue.»**
> Compatible con la promesa estratégica «Lee, entiende y mira cómo avanzas. Sin internet, sin vergüenza.» (E 1.1): cada parte es comprobable con el producto (mapa del tramo, offline, reintentos ilimitados).

## Cuatro mensajes reales en la voz de RUTA

Registro B/C (E 1.6), tuteo (E 1.7), sin modismos, sin emoji, sin exclamación en errores.

| Momento | Mensaje |
|---|---|
| Bienvenida | «Hola, Ana. Estás en el tramo 2 de 5. Sigue con «El valor del agua».» |
| Pregunta | «Pregunta 3 de 6 · Inferencial: lo que el texto deja entender. ¿Por qué el pueblo necesitaba agua?» |
| Acierto | «Entendiste la idea central. Parada alcanzada: 4 de 7 en este tramo.» |
| Error | «Esa respuesta no aparece en el texto. Relee el párrafo 2 y prueba otra. Puedes intentarlo cuando quieras.» |

Registro A (hasta 8 palabras) con el mismo vocabulario: «Hola, Ana. Vamos a leer juntos.» · «¿Qué hizo el niño primero?» · «Eso dice el texto. Lo encontraste.» · «Miremos otra vez el texto. Ahí está la pista.»
Aviso de salida: «Si sales, tus respuestas de este intento no se guardan. Tu progreso anterior sí.»
Sin conexión: «Guardado en este teléfono. Se enviará cuando haya internet.»

---

## Qué costaría adoptarla

**Tokens** (`contracts/design-tokens.json`, no modificado en esta fase; forma compatible: grupos `_marca`, `_fondos`, `_bordes`, `_texto`, `_comprension`, `_progresion`, `_estado`):
- `_marca`: `brandPrimary` pasa de azul a `#FFC400`; `textOnBrand` de blanco a `#10131A`; se **agrega** `brandInk` (`#10131A`) para el tinte activo; se elimina `brandGradientStart/End` y el degradado; `brandTint` y `iconBackground` se recalculan.
- `_comprension`: tres tonos `literal/inferential/critical` (+ `Bg`, `Fg`, `Solid`) con los valores de 4.1.
- `_progresion`: los cinco colores se **eliminan** (tinta + `brand`); la progresión se lee por posición y relleno. Cambio de contrato de tokens en `mobile` y `admin` (`--color-level-*`).
- `_estado`: ajuste menor de hex; `syncBannerBg` pasa a `warningBg`.
- `_bordes`: `border` sube a `#6B7280` (hoy `slate.200` decorativo); se agrega `borderInk`.
- Nuevos: `borderRadius` casi recta (4 px), `strokeWidth` (2,5/4/6), grosor de borde de panel (2/4).
- `touchTarget`, `duration`, `layout` se conservan.

**Componentes** (mobile): `Badge` (reescribir con forma+etiqueta y separar los dos ejes), `ReadingCard`, `LearningMapScreen` (cabecera de tramo y riel), `CelebrationModal`, `SyncStatusBanner`, `Header`, `TabIcon` (hoy emoji), filtros, `ProfileScreen`. **Nuevos:** `RouteBar` (5 estaciones), `StationShape` (círculo/cuadrado/triángulo), `LineLabel`, `StationRail`. En admin: `Badge`, `Button`, `AppLayout`, tres gráficas, formularios (borde y foco).

**Assets:** el logo SVG, ~12 pictogramas de 24 px (vector), dos fuentes (≈325 KiB), ícono de app (panel amarillo con ruta: `iconBackground` pasa a `#FFC400`). **Cero imágenes raster.** Dependencia: probablemente `react-native-svg` para estaciones y dibujo de línea. **Instalar paquetes requiere consulta** (AGENTS.md raíz); se puede evitar dibujando estaciones y riel con `View` y bordes, y limitando el dibujo animado de la línea a una escala de `View` (más barato, menos fiel).

**Tests:** `contrast.test.ts` (existente) se actualiza con los pares de 4.2; se agrega una prueba de «escala de grises» (que no haya dos niveles con la misma forma+trazo) y otra que impida usar `brand` como texto o único borde.

**Riesgo técnico** (ordenado):
1. **Alto en el tinte activo:** todo uso actual de `brandPrimary` como texto o icono sobre claro (pestaña activa, enlaces, chips) pasa a 1,60:1 si no se reemplaza por `brandInk`. Es un cambio transversal y fácil de olvidar; se mitiga con una prueba automática que falle ante `brand` sobre fondo claro como color de texto.
2. **Medio en el riel y la animación** de línea en gama baja (2 GB de RAM): usar solo transformaciones en el hilo nativo y un máximo de ~20 estaciones visibles en `FlatList`; sin `ScrollView.map`.
3. **Medio en las fuentes:** Barlow estática (OK) y Atkinson Next variable en Expo 54 (sin confirmar, H21); plan B = Atkinson estática.
4. **Bajo en el contenido:** el modelo de datos no cambia (los enums se conservan); solo cadenas («tramo», «parada»). Si se renombra algo, el cliente debe aprobarlo (E 3.3).
5. **Mantenimiento:** el sistema depende de **disciplina de uso** (salvaguarda de patrón, reglas de amarillo). Se mitiga con un `README` de la identidad y pruebas.

**Mayor riesgo de la dirección (no técnico):** que el conjunto **amarillo señal + tinta negra + ángulos** se lea como **señal de advertencia/obra** y no como «orientación», lo que contradice la personalidad «acompañante sereno» (E 1.3). `[HIPÓTESIS A VALIDAR]` Esta dirección sacrifica deliberadamente parte de la serenidad por energía y claridad; la mitigación es el uso del amarillo solo para «acción» y «estás aquí», el fondo claro predominante y la ausencia de signos de advertencia. Se prueba con 6 estudiantes de 14-17 y 6 de 7-10 años preguntando qué sienten al verla («¿para qué sirve?», «¿te da miedo o te da ganas?»).

**Qué se validaría antes de decidir:** (1) escala de grises: ≥9/10 distinguen las tres líneas; (2) orden de los cinco tramos con la posición visible: ≥8/10; (3) lectura del logo: ¿señal de aviso o de ruta?; (4) legibilidad de Barlow en tamaños de etiqueta (13 sp) en un Android de 2 GB bajo luz exterior; (5) con el cliente: si las lecturas de un tramo tienen orden obligatorio (afecta cómo se dibuja la ruta). Con tamaños de muestra tan pequeños **no hay significancia estadística** (E 3.8): detectan problemas gruesos, no prueban eficacia.

---

```json
{"name":"RUTA","slug":"ruta","tagline":"Siempre sabes dónde estás y qué sigue.","palette":{"bgApp":"#F6F6F1","bgSurface":"#FFFFFF","textPrimary":"#10131A","textSecondary":"#3F4654","brand":"#FFC400","brandText":"#10131A","literal":"#0B58C9","inferential":"#7A2FC0","critical":"#00778B","success":"#1E7B34","warning":"#7A4B00","danger":"#B3261E","border":"#6B7280"},"fonts":{"display":"Barlow","text":"Atkinson Hyperlegible Next"},"mascot":false}
```
