# Dirección 1: A FONDO

**Concepto:** leer es ir a profundidad. **Carácter:** la más serena, editorial y contenida de las tres.
**Rótulos:** `[HECHO]` (repo o investigación, con referencia), `[INTERPRETACIÓN]`, `[HIPÓTESIS A VALIDAR]`.
**Entradas leídas:** `_brief.md`, `estrategia.md`, `investigacion.md`, `contracts/design-tokens.json`, `Badge.tsx`, `LearningMapScreen.tsx`, `CelebrationModal.tsx` (parcial), y la estructura de `admin/src/`. De las pantallas que no abrí enteras (Reader, Quiz, Profile, Login) me apoyo en lo que `estrategia.md` ya documentó y lo rotulo así.
**Fuentes nuevas:** solo las verificadas con WebFetch en `google/fonts` (sección 5). Ninguna marca real descrita visualmente (restricción 8).

---

## 1. Concepto estratégico

> **Leer bien no es ir más rápido ni más lejos: es ir más hondo en el mismo texto.**

El mismo texto se lee en tres profundidades `[HECHO]` (marco oficial: literal = información explícita, inferencial = implícita, crítica = evaluar y juzgar; investigacion.md 4.1, H8):

| Profundidad | Metáfora | Pregunta que contesta |
|---|---|---|
| Literal | **Superficie**: lo que se ve a la luz | ¿Qué dice el texto? |
| Inferencial | **Interior**: lo que se ve al mirar a través | ¿Qué deja entender? |
| Crítico | **Horizonte**: lo que se ve al alejarse y ver todo | ¿Qué pienso yo de esto? |

`[HECHO]` investigacion.md 4.1 y 13.8 ya proponen «progreso como profundidad (capas: superficie, interior, horizonte)» y estrategia.md 3.7 la acepta. Esta dirección la convierte en identidad completa.

**Un matiz que la dirección corrige a propósito.** `[HECHO]` H8: los aciertos por dimensión en Graduandos son casi iguales (55,6 / 54,8 / 50,3 %) y estrategia.md 3.6 prohíbe presentar las tres como una escala de menor a mayor jerarquía de la persona. Por eso la metáfora no es «subir»: **las tres son profundidades de un mismo texto, todas necesarias**. Nadie «es» Crítico; una lectura se mira a esa profundidad. La superficie no es lo malo: es donde se empieza y donde se vuelve. `[INTERPRETACIÓN]`

**Por qué sirve a LectoApp** `[INTERPRETACIÓN]`: 1) Ya existe la estructura (tres tipos de pregunta). 2) Es calma, no competencia: el agua profunda es quieta, no tiene ranking. 3) Se dibuja con vector mínimo (círculos, líneas, opacidades), cabe en 30 MB. 4) Funciona a los 7 y a los 17 años porque no depende de personajes ni de registro infantil.

## 2. Nombre conceptual

**A FONDO.** Nota de coordinación: `estrategia.md` 3.4 usa «A fondo» como alternativa para renombrar «Experto». **No lo hago**: recomiendo conservar los cinco nombres de progresión (estrategia 3.3a). Aquí «A fondo» es el nombre de la dirección y el verbo de la promesa, no un nivel. Además, para no mezclar metáforas (la estrategia lo advierte en 3.4), la progresión no usa agua ni altura: es una barra de cinco tramos en tono roca (sección 9).

## 3. Moodboard textual

**Se ve:** una pantalla de fondo niebla clara, mucho aire; un título en serifa de lectura; un círculo cortado en tres capas translúcidas que se superponen como vidrios apilados; líneas finas de nivel que asoman fuera de una forma; un único acento de agua profunda. Imágenes mentales propias: la superficie de un estanque a las 6 de la mañana, la luz que baja por capas en agua clara, la niebla que se despega del suelo, el aire quieto en altura donde se ve lejos. Curvas de nivel como una sola línea suave, nunca un mapa.

**Se siente:** calma, nitidez, descubrimiento sin sorpresa (se descubre porque uno mira más despacio). Voz de acompañante: no celebra, confirma.

**NO se ve:** mascota, caritas, confeti, estrellas, rayos, medallas, fuego de racha, gradientes brillantes, sombras de «botón 3D», colores primarios saturados, volcán + lago + traje, líneas de ruta con pines (eso es territorio de otra dirección), patrón repetido de franjas, cuadrículas ni rombos.

## 4. Paleta cromática

Tintes del territorio de forma abstracta `[INTERPRETACIÓN]` (no se toman de ningún textil): **agua profunda** (marca), **niebla** (fondos), **roca volcánica** (texto y progresión; neutro azul-grisáceo), **bosque** (acierto), **ocre de tierra** (Crítico), más un **basalto azulado** (Inferencial) y **agua somera** (Literal). Regla anticolisión con trajes `[INTERPRETACIÓN]`: **como máximo un acento por pantalla**; los tres colores de comprensión no se muestran juntos en una misma tira repetida, solo como tres chips con forma y etiqueta distintas.

### 4.1 Tokens (modo claro)

| Grupo | Token | Hex | Nota |
|---|---|---|---|
| Fondos | bgApp | `#F2F5F4` | niebla |
| | bgSurface | `#FBFCFB` | tarjeta |
| | bgSunken | `#E4EAE9` | campos, hundido |
| Texto | textPrimary | `#0F2A33` | roca con agua |
| | textSecondary | `#41565D` | |
| | textMuted | `#4F6369` | |
| Bordes | border | `#76878C` | campos y componentes (≥3:1) |
| | borderSoft | `#D3DCDB` | divisor decorativo (exento de 1.4.11) |
| Marca | brand | `#0D4A57` | agua profunda |
| | brandText | `#FFFFFF` | texto sobre marca |
| | brandSoft | `#DCEBEE` | fondo tenue |
| Comprensión | literal / literalBg | `#1B6585` / `#E0EEF4` | agua somera |
| | inferential / inferentialBg | `#5E5790` / `#E9E7F3` | basalto azulado |
| | critical / criticalBg | `#85530F` / `#F3EAD8` | ocre |
| Progresión | progress | `#4C5B63` | **un solo tono roca**; sin color por nivel |
| Estados | success / successBg | `#2D6A3A` / `#DFEEE2` | bosque |
| | warning / warningBg | `#7A5200` / `#F5ECD3` | pendiente; ver riesgo |
| | danger / dangerBg | `#9A3A2C` / `#F6E3DF` | ladrillo apagado, solo texto e icono |

### 4.2 Contrastes calculados con script

Script: `contrast.mjs` (fórmula WCAG de luminancia relativa), guardado en el directorio temporal de la sesión, fuera del repo. Salida literal:

| Modo | Pareja | Frente | Fondo | Razón | Mínimo | Resultado |
|---|---|---|---|---|---|---|
| claro | Texto principal / fondo app | #0F2A33 | #F2F5F4 | 13.68 | 4.5 | OK |
| claro | Texto principal / superficie | #0F2A33 | #FBFCFB | 14.59 | 4.5 | OK |
| claro | Texto principal / hundido | #0F2A33 | #E4EAE9 | 12.32 | 4.5 | OK |
| claro | Texto secundario / superficie | #41565D | #FBFCFB | 7.52 | 4.5 | OK |
| claro | Texto secundario / fondo app | #41565D | #F2F5F4 | 7.05 | 4.5 | OK |
| claro | Texto secundario / hundido | #41565D | #E4EAE9 | 6.35 | 4.5 | OK |
| claro | Texto atenuado / superficie | #4F6369 | #FBFCFB | 6.15 | 4.5 | OK |
| claro | Texto atenuado / hundido | #4F6369 | #E4EAE9 | 5.19 | 4.5 | OK |
| claro | Botón primario: texto / marca | #FFFFFF | #0D4A57 | 9.84 | 4.5 | OK |
| claro | Marca como texto / superficie | #0D4A57 | #FBFCFB | 9.57 | 4.5 | OK |
| claro | Marca como texto / fondo app | #0D4A57 | #F2F5F4 | 8.97 | 4.5 | OK |
| claro | Marca / superficie (anillo de foco, componente) | #0D4A57 | #FBFCFB | 9.57 | 3 | OK |
| claro | Literal texto / su fondo | #1B6585 | #E0EEF4 | 5.45 | 4.5 | OK |
| claro | Literal texto / superficie | #1B6585 | #FBFCFB | 6.29 | 4.5 | OK |
| claro | Literal icono / superficie | #1B6585 | #FBFCFB | 6.29 | 3 | OK |
| claro | Inferencial texto / su fondo | #5E5790 | #E9E7F3 | 5.30 | 4.5 | OK |
| claro | Inferencial texto / superficie | #5E5790 | #FBFCFB | 6.30 | 4.5 | OK |
| claro | Crítico texto / su fondo | #85530F | #F3EAD8 | 5.42 | 4.5 | OK |
| claro | Crítico texto / superficie | #85530F | #FBFCFB | 6.30 | 4.5 | OK |
| claro | Acierto texto / su fondo | #2D6A3A | #DFEEE2 | 5.40 | 4.5 | OK |
| claro | Acierto texto / superficie | #2D6A3A | #FBFCFB | 6.31 | 4.5 | OK |
| claro | Aviso texto / su fondo | #7A5200 | #F5ECD3 | 5.87 | 4.5 | OK |
| claro | Error texto / su fondo | #9A3A2C | #F6E3DF | 5.63 | 4.5 | OK |
| claro | Error texto / superficie | #9A3A2C | #FBFCFB | 6.77 | 4.5 | OK |
| claro | Borde de campo / superficie | #76878C | #FBFCFB | 3.64 | 3 | OK |
| claro | Borde de campo / fondo app | #76878C | #F2F5F4 | 3.41 | 3 | OK |
| claro | Progreso (segmento lleno) / superficie | #4C5B63 | #FBFCFB | 6.84 | 3 | OK |
| claro | Progreso lleno / segmento vacío (borderSoft) | #4C5B63 | #D3DCDB | 5.04 | 3 | OK |
| oscuro | Texto principal / fondo app | #E8F0F0 | #0B1A20 | 15.35 | 4.5 | OK |
| oscuro | Texto principal / superficie | #E8F0F0 | #12282F | 13.25 | 4.5 | OK |
| oscuro | Texto secundario / superficie | #AFC2C6 | #12282F | 8.29 | 4.5 | OK |
| oscuro | Botón primario: texto / marca | #06232A | #7CC7D6 | 8.58 | 4.5 | OK |
| oscuro | Literal / superficie | #7DBBDA | #12282F | 7.29 | 4.5 | OK |
| oscuro | Inferencial / superficie | #B4AEE6 | #12282F | 7.40 | 4.5 | OK |
| oscuro | Crítico / superficie | #E3B561 | #12282F | 8.06 | 4.5 | OK |
| oscuro | Acierto / superficie | #86C896 | #12282F | 7.82 | 4.5 | OK |
| oscuro | Error / superficie | #F29F90 | #12282F | 7.40 | 4.5 | OK |
| oscuro | Borde de campo / superficie | #6A878F | #12282F | 4.00 | 3 | OK |

Todas las parejas pasan. **Dos limitaciones que el script revela y que no escondo:** 1) la razón entre marca (#0D4A57) y Literal (#1B6585) es solo 1,52:1, es decir, **son colores parientes y no se distinguen por color**: es intencional (Literal es el agua de la superficie, la marca es el agua honda), pero confirma que la distinción de niveles descansa en forma + etiqueta, como exige la restricción 2. 2) `warning` y `critical` son ambos ocres; el aviso se distingue por icono (reloj) y etiqueta, y se usa muy poco (sincronización pendiente).

### 4.3 Modo oscuro (esbozo)
Fondo `#0B1A20` (agua nocturna), superficie `#12282F`, texto `#E8F0F0` / secundario `#AFC2C6`, marca `#7CC7D6` con texto `#06232A`, Literal `#7DBBDA`, Inferencial `#B4AEE6`, Crítico `#E3B561`, acierto `#86C896`, error `#F29F90`, borde `#6A878F`. Las capas del logo pasan a la marca clara con las mismas opacidades. En pantallas de gama baja bajo sol el modo claro es el principal `[INTERPRETACIÓN]`.

## 5. Tipografía

Dos familias, ambas **OFL 1.1 sin Reserved Font Name**, verificadas con WebFetch en `google/fonts` (OFL.txt y listado de archivos vía API de GitHub):

| Familia | Rol | Licencia | Archivos y peso (bytes del repo) | KB (÷1024) |
|---|---|---|---|---|
| **Literata** (Literata Project Authors, 2017) | Texto de lectura y títulos | OFL 1.1, sin RFN | `Literata[opsz,wght].ttf` 955.132 B; `Literata-Italic[opsz,wght].ttf` 902.728 B | 932,7 / 881,6 |
| **Atkinson Hyperlegible Next** (2020-2024) | Interfaz, preguntas, opciones, retroalimentación | OFL 1.1, sin RFN | `AtkinsonHyperlegibleNext[wght].ttf` 114.552 B; Italic 123.916 B | 111,9 / 121,0 |

URLs: `https://github.com/google/fonts/tree/main/ofl/literata` y `.../ofl/atkinsonhyperlegiblenext`. Atkinson Next ya estaba verificada en H21 (111,9 KB, coincide); **Literata es nueva y no figura en H21**, por eso se verificó aquí.

**Peso total:** solo las dos variables upright ≈ 1,04 MB sin subset `[HECHO]`. Es poco frente a 30 MB, pero Literata es la fuente pesada; con subset Latín y sin cursiva baja bastante `[HIPÓTESIS A VALIDAR]` (no medido).

**Fuentes variables en Expo 54: sin confirmar** (H21). Alternativa de **fuentes estáticas por peso**: Literata Regular 400 y SemiBold 600 (más Italic 400 si hace falta) generadas con `fonttools instancer` fijando `opsz` (la OFL permite derivados y no hay RFN, así que no hay que renombrar); Atkinson Hyperlegible Next 400/600 igual, o la Atkinson Hyperlegible original estática (Regular 53,1 KB / Bold 54,0 KB, H21). Peso de los estáticos generados: **no medido** `[HIPÓTESIS A VALIDAR]`; se mide en el piloto técnico de H21.

**Por qué Literata:** familia diseñada para lectura prolongada en pantalla `[INTERPRETACIÓN]`, con ritmo editorial que da la sensación de «libro» sin ser infantil, y un contraste con la interfaz sans que separa el texto (se lee) de la acción (se toca). **No se afirma que ayude con dislexia ni con comprensión** (H18); se elige por criterio editorial y por licencia. **Riesgo propio:** una serifa puede resultar menos clara que una sans a tamaños pequeños en pantallas baratas y para quien lee en segunda lengua (no hay evidencia en un sentido ni en otro). Ver riesgos y prueba.

### Escala propuesta (sp) `[HIPÓTESIS A VALIDAR]` (H20, 13.9: respaldo débil)

| Uso | Familia / peso | Tamaño / interlineado |
|---|---|---|
| Texto de lectura | Literata 400 | 18 sp / 1,6 (20 sp en 1.º a 3.º); 35-60 caracteres por línea; 3 tamaños ajustables |
| Título de lectura | Literata 600 | 26 / 1,25 |
| Título de pantalla | Literata 600 | 22 / 1,3 |
| Pregunta | Atkinson Next 600 | 18 / 1,45 |
| Opciones | Atkinson Next 400 | 17 / 1,4, objetivo ≥48 dp |
| Retroalimentación | Atkinson Next 400 | 16 / 1,5 |
| Etiquetas y chips | Atkinson Next 600 | 13-14 / 1,3 |

**Lectura larga:** párrafo corto, sin justificar, espacio entre párrafos ≥ 0,8 de línea, sin cursiva extensa, sin negrita decorativa; la interfaz debe soportar el espaciado de 1.4.12. **Preguntas y opciones:** siempre en sans, nunca en la serifa, para que lo que se debe responder sea visualmente distinto de lo que se leyó. **Retroalimentación:** sans, una a dos frases, sin mayúsculas sostenidas.

## 6. Logotipo conceptual

**Descripción.** Un círculo dividido en **tres capas horizontales translúcidas** del mismo azul de agua (opacidades 18 %, 50 % y 100 %, de arriba hacia abajo): superficie, interior, horizonte (la más densa es la más profunda). Dos **líneas finas de nivel** lo cruzan y asoman por los lados, a alturas distintas y sin repetirse. Al lado, «Lecto» en Literata SemiBold y «App» en peso normal color marca. Es el único lugar donde aparecen las tres capas juntas, y no es un patrón: aparece una vez.

**Archivo:** `docs/brand/direcciones/svg/direccion-1-logo.svg` (viewBox 240×80, sin fuentes externas: `font-family` con serifas genéricas como respaldo). Variantes por especificación: sobre oscuro (capas `#7CC7D6`, texto `#E8F0F0`); monocromo (una sola tinta, capas como trama de opacidad o como tres líneas); ícono de app: solo el círculo en capas sobre `#F2F5F4`.

**Prueba de control** `[INTERPRETACIÓN]`: círculo + bandas horizontales + línea. No hay patrón repetido, ni rombos, ni escalonados, ni colores combinados; es una forma geométrica elemental. El riesgo de que las bandas evoquen franjas de tejido se trata en la sección 14.

## 7. Lenguaje de ilustración

- Solo **vector con formas puras**: círculos, arcos, líneas de 1,5 a 2 px, rectángulos de esquinas redondeadas.
- **Transparencia como recurso narrativo**: capas con 15-25 %, 50 % y 100 % de opacidad; solapadas dan una tercera tonalidad sin gradientes.
- **Curvas de nivel**: una o dos líneas suaves, abiertas, nunca llenas ni etiquetadas con cotas, nunca como mapa.
- Escenas de estado vacío y error de red: superficie quieta (línea horizontal con un círculo), niebla (dos arcos translúcidos). Sin personas ni animales en la identidad base.
- Si una lectura necesita ilustración, la hace el equipo editorial con las mismas reglas: monocroma o bicroma, sin sombra, sin textura. `[INTERPRETACIÓN]`
- **Peso:** SVG inline < 2 KB por pieza. Sin ráster salvo el ícono de Android.

## 8. Mascota: no

Argumento: 1) La estrategia la lista como trampa de categoría (mascota que se entristece) y fija «acompañante sereno» como personalidad (estrategia 1.3, 5; investigacion 12.1). 2) Una mascota necesita expresión; cualquier expresión es una señal emocional ligada al desempeño, que la restricción 8 del brief prohíbe condicionar. 3) El concepto es el contrario de un personaje: el protagonista es el texto y el estudiante. 4) Costo de assets: cero. 5) Adolescentes: sin personaje no hay forma de parecer preescolar.

**Único elemento guía (no es mascota): el «nivel de agua»** `[INTERPRETACIÓN]`. Una línea horizontal fina con un pequeño trazo de agua que aparece en el lector y en el resultado:
- En el lector, junto al margen, una línea de capas indica en qué parte del texto estás (posición, no tiempo).
- En el resultado, muestra qué capas del texto trabajaste en esa evaluación.
- **Reglas:** no tiene cara, ojos ni gestos; **solo sube o se queda** (nunca baja, nunca se «seca»); no depende de racha ni de velocidad; si no hay actividad no cambia. No habla. Es un indicador, no un personaje.

## 9. Iconografía

**Estilo:** trazo de 2 px, esquinas redondeadas, 24 dp, forma geométrica pura. Sustituye a los emoji actuales 🔍 🧠 💡 🌟 🎉 💪 `[HECHO]` (LearningMapScreen, CelebrationModal; estrategia 1.4.6 los marca como no accesibles como señal única y variables por dispositivo).

### 9.1 Los tres niveles de comprensión: forma + etiqueta (WCAG 1.4.1)

La misma idea de círculo en capas, **con cantidad de relleno distinta y contorno distinto**, para distinguirse en escala de grises:

| Nivel | Forma | Etiqueta | Distinción sin color |
|---|---|---|---|
| Literal | Círculo con **solo la capa superior** rellena (1/3) | «Literal · Lo que dice el texto» | 1 capa llena |
| Inferencial | Círculo con **las dos capas superiores** rellenas (2/3) | «Inferencial · Lo que el texto deja entender» | 2 capas llenas |
| Crítico | Círculo con las **tres capas** rellenas **más un anillo exterior** (el horizonte) | «Crítico · Lo que tú piensas del texto» | 3 capas + anillo |

La cantidad de relleno y el anillo hacen la diferencia aun en blanco y negro; la etiqueta de texto es obligatoria en todo uso. `[HIPÓTESIS A VALIDAR]` con la prueba de 3.8 de la estrategia (≥ 9/10 en escala de grises). El color es complemento (literal agua somera, inferencial basalto, crítico ocre), no el medio.

### 9.2 Los cinco niveles de progresión: forma distinta a la de comprensión

Barra horizontal de **cinco segmentos rectos** en un solo tono roca `#4C5B63`; completados llenos, el actual con contorno y una marca, el resto vacíos (`borderSoft`). Texto: «Tramo 2 de 5 · Intermedio». Es un eje de otra forma (segmentos rectos) y de otro color (neutro) que los círculos de comprensión, **lo que resuelve la colisión actual en `Badge.tsx`** `[HECHO]`: hoy INTERMEDIATE, ADVANCED y EXPERT usan `literalBg`, `inferentialBg` y `criticalBg`. Se conservan los cinco nombres (estrategia 3.3a). Dentro de cada tramo: «4 de 7 lecturas completadas».

### 9.3 Otros íconos
Sincronización: círculo con una línea (conectado) / círculo con trazo discontinuo (pendiente), con texto. Revisar: círculo con una línea a la mitad. Acierto: marca de verificación. Error: **no usa X ni rojo**; usa el ícono «revisar» (lupa-capa) y `danger` solo en texto. Tab de ruta, perfil y tamaño de texto: trazo simple.

## 10. Aplicación en mobile (pantallas reales)

`[HECHO]` Hoy: `LearningMapScreen` tiene el banner «Tu Ruta de Lectura / Supera cada reto de comprensión, acumula puntos y eleva tu nivel», `SyncStatusBanner`, chips de filtro con emoji («Todas las Lecturas», «Comprensión Literal» etc.) y lista de `ReadingCard`. `CelebrationModal` usa «¡Buen intento!» con 💪, «Necesitas 70% o más para aprobar este reto», y «Aprueba con 70% o más para ganar puntos». `Badge` colorea con la misma rampa los dos ejes. Login: «¡Bienvenido a tu Aventura!» (estrategia 1.8).

| Pantalla | Cómo cambia |
|---|---|
| **LearningMapScreen** | Fondo niebla; título en Literata «Tu ruta de lectura»; subtítulo sin «acumula puntos» ni «eleva»: «Elige una lectura. Cada una tiene sus preguntas.» Chips de filtro con el ícono de capas + etiqueta (sin emoji); el chip activo con contorno de marca y relleno `brandSoft`. Barra de 5 tramos fija arriba. |
| **ReadingCard** | Título Literata; metadatos «Tramo 2 · Intermedio · 6 min · 5 preguntas» como texto; el ícono de capas del nivel dominante con etiqueta; sin segundo badge de color. |
| **ReaderScreen** | Superficie de lectura clara, Literata 18-20 sp, columna ≤680 pt (ya existe `maxReadingWidth`); el nivel de agua en el margen como indicador de posición; tres tamaños de texto. |
| **QuizScreen** | Cada pregunta abre con su chip de nivel (ícono + etiqueta + glosa). Pregunta en Atkinson 600; opciones de ≥48 dp con borde `border` de 3,6:1. Se mantiene «Volver a la pregunta anterior» (estrategia 7). |
| **CelebrationModal** | Se reemplaza el modal festivo por una **hoja de resultado**: capas que se revelan, el texto dice qué se entendió. Sin 🎉/💪. Ver sección de movimiento y mensajes. «Aprobar» pasa a «completar la lectura» (estrategia 1.8, `[HIPÓTESIS]`). |
| **ProfileScreen** | Tres filas (una por nivel de comprensión): ícono + nombre + «N de M lecturas completadas» + barra neutral; la barra de 5 tramos de progresión aparte. Nunca «dominas». |
| **LoginScreen / RegisterScreen** | Logo + frase de promesa; «¡Bienvenido a tu Aventura!» cambia a «Hola. Retoma tu lectura.» |
| **SyncStatusBanner** | Mismo contenido; fondo `brandSoft` o `warningBg` con ícono y texto, no fondo gris oscuro. |

## 11. Aplicación en admin

`[HECHO]` Existen `DashboardPage`, `ReadingsPage`, `QuestionsPage`, `ReadingPreviewPage`, `LoginPage`; componentes `layout/AppLayout`, `ui/Badge`, `Button`, `Modal`, `Select`, `Input`, `Skeleton`, `dashboard/`, `questions/`, `readings/`. Tokens actuales: sidebar `slate-900`, marca `#0072CE`, comprensión con rampa celeste/índigo/fucsia, progresión con cinco tonos propios (índigo, teal, azul, violeta, ámbar).

- **AppLayout:** sidebar en `#0F2A33` (roca con agua) con el logo en versión sobre oscuro; el resto en niebla. Cambio de tokens.
- **Badge (admin/ui):** mismos íconos de capas con etiqueta; badges de estado de lectura (borrador, publicado, archivado) por **forma de punto + texto** y no solo color.
- **ReadingsPage / QuestionsPage:** tablas sobrias, bordes `borderSoft`, filtro de nivel con el ícono. La edición de preguntas muestra la profundidad como selector con glosa (para que el equipo editorial elija «Literal / Inferencial / Crítico» con la explicación al lado: favorece la autonomía editorial).
- **ReadingPreviewPage:** debe renderizar en Literata y Atkinson **igual que la app**, para que el editor vea lo que verá el estudiante.
- **DashboardPage:** las gráficas por nivel de comprensión usan forma de ícono y etiqueta, no solo color; la progresión en tono roca con tramo etiquetado.
- Hay que distinguir en admin lo que es «danger» (acción destructiva) y mantenerlo con forma y texto; el rojo a pantalla completa solo está prohibido en el estudiante.

## 12. Relación con la identidad guatemalteca (solo columna A)

`[INTERPRETACIÓN]` La relación es **de atmósfera, no de motivo**: el agua quieta, la niebla de la mañana, la roca volcánica oscura, el bosque y la tierra son los tintes del territorio (investigacion 9.1: «el tono verde y los tintes naturales como inspiración de color», «formas y colores del territorio en estilo propio»). Se evita deliberadamente la postal (volcán + lago + traje): **no hay ni volcán ni lago dibujados**, solo tonalidades y quietud. No usa nombres ni palabras mayas, calendario, glifos, nawales, bandera, escudo ni quetzal. No usa «urdimbre y trama» (columna A de textiles) para no acercarse a un telar. Se propone que el contenido editorial, que es el de Giovanni, sea el que aporte lo local (estrategia 1.7).

**Prueba de control** `[HIPÓTESIS A VALIDAR]` sin contactar a terceros (decisión del cliente): una tejedora que viera el logo vería un círculo con tres bandas translúcidas y dos líneas finas; ni el color ni el ritmo corresponden a un traje. Verificación interna con la checklist del anexo 2.8.

## 13. Evidencia que la sustenta

| Decisión | Evidencia | Límite |
|---|---|---|
| Profundidad como metáfora de los tres niveles | 4.1 y 13.8 (interpretación); H8: marco oficial usa las tres dimensiones | **Es interpretación.** No hay evidencia de que la metáfora mejore la comprensión; estrategia fila 18. |
| No presentar los niveles como jerarquía de personas | H8 (aciertos 55,6 / 54,8 / 50,3 %) | Son aciertos, no dominio |
| Forma + etiqueta, no solo color | H20 (1.4.1, 1.4.3, 1.4.11) | Prueba en escala de grises pendiente |
| Sin mascota, sin rojo pleno, error informativo | H19; 12.1; 13.2; trampas de categoría (hipótesis) | La sección 12 no verificó identidad visual alguna |
| Elogio genérico → información | H19 (d = 0,11 en niños, no significativo) | Meta-análisis de recompensas, no de todo diseño |
| Fuente por legibilidad, sin promesa de dislexia | H18 (g = −0,04); H21 | Literata y Atkinson no tienen estudio propio |
| Ligereza, offline | H12, H14 | Pesos de estáticos sin medir |
| Para 7-17 años sin parecer preescolar | Sección 12 (quejas de catálogos que «se quedan jóvenes», fuente [S]) | **Débil**; sin estudio de tono por edad |

## 14. Riesgos culturales (checklist 2.8 y líneas rojas 11.1)

| Línea roja / chequeo | Estado |
|---|---|
| 1, 4: patrón o color tomado de un traje | Ninguno. Riesgo residual: **bandas horizontales apiladas pueden leerse como franjas de tejido**. Mitigación: círculo (no rectángulo), opacidades de un solo color (no alternancia de matices), una sola aparición, líneas desiguales. `[HIPÓTESIS A VALIDAR]` con 6 a 8 personas ajenas al proyecto sin sugerirles la pregunta. |
| 3, 8: pseudo-geometría «maya», glifos | No hay rombos, escalonados, grecas ni símbolos. |
| 6: niveles a calendario, nawales o colores sagrados | Cinco tramos son la cantidad que ya existe; no se explica «por qué cinco». Tres capas son tres niveles que ya existen, no «tres mundos». |
| 7: cultura solo en pasado | No aparece cultura; la vida cotidiana actual vive en las lecturas. |
| 12: bandera, escudo | No se usan. Los azules son agua, no «azul y blanco». |
| 16: paleta de ocre + verde + azul | Podría asociarse con combinaciones de un traje. Mitigación: un acento por pantalla; Crítico (ocre) solo como chip o icono, jamás en una tira junto a los otros dos. |
| Paisaje | Sin volcán, lago ni traje. |
| Colisión Literal/marca (1,52:1) | Técnica, no cultural; ver 4.2. |

`[HECHO]` no se contactó a terceros (decisión del cliente, investigacion 11.2); lo anterior es autoevaluación.

## 15. Diferenciación

Solo con las oportunidades y trampas de 12.1 (**hipótesis de trabajo, la sección 12 no verificó ninguna identidad visual**; no describo cómo se ve ninguna marca real).

- Oportunidad «premiar comprensión, no constancia ni velocidad»: aquí es la identidad, no una función. El gráfico central es qué capas del texto se trabajaron.
- Trampa «mascota que entristece»: se evita sin personaje.
- Trampa «fuentes redondeadas infantiles y colores primarios iguales para 7 y 17»: serifa de lectura + paleta apagada.
- Trampa «insignias como único lenguaje de logro»: no hay insignias; hay texto que dice qué se entendió.
- Trampa «pierdes tu racha» y ligas: el nivel de agua solo sube.
- Frente a las otras dos direcciones del estudio: no hay trazo manual ni anotación (otra dirección), ni mapa, ruta, señal o energía (otra dirección). Esta es la **única editorial, con serifa, sin personaje y con transparencia como recurso central**.

## Movimiento

| Elemento | Duración | Curva |
|---|---|---|
| Cambio de estado (chip, selección) | 120 ms (`duration.fast`) | ease-out suave `cubic-bezier(0.2, 0, 0, 1)` |
| Aparición de tarjeta / pantalla | 220 ms (`base`) | igual |
| Revelado de capas del resultado | 3 pasos de 320 ms (`slow`) con 120 ms de intervalo, total ≈ 1,3 s | igual |

**Celebración que premia comprensión y no velocidad:** el resultado revela **una capa por cada nivel de comprensión que se trabajó con ≥70 % en esa evaluación** (información sobre qué se entendió), no por tiempo. Un texto de una línea nombra lo entendido. No hay confeti, destello ni sonido de fallo. Duración total ≤ 2 s (principio 8). **Con «reducir movimiento»** (`useReducedMotion` ya existe `[HECHO]`): las capas aparecen todas a la vez con un cambio de opacidad de 120 ms, o sin transición. Sin animación continua; el único movimiento en reposo es cero. Se usa solo animación de opacidad con driver nativo, barata para 2 GB de RAM `[HIPÓTESIS A VALIDAR]` en dispositivo real.

## Frase de promesa

> **Lee con calma. Entiende a fondo.**

Compatible con la promesa de estrategia 1.1 («Lee, entiende y mira cómo avanzas. Sin internet, sin vergüenza»): no promete mejorar la nota ni gratuidad.

## Cuatro mensajes reales en la voz de la dirección (registro B/C, tuteo, sin modismos)

| Momento | Mensaje |
|---|---|
| Bienvenida | «Hola, [nombre]. Retoma tu lectura o elige otra.» |
| Pregunta (con chip) | **Literal · Lo que dice el texto.** «¿Qué encontró Mateo cuando abrió la puerta?» |
| Acierto | «Esto aparece en el texto. Sigamos con la siguiente.» |
| Error | «Esta respuesta no aparece en el texto. Relee el párrafo 2 y prueba otra. Tus respuestas siguen guardadas.» |

Sin exclamaciones en el error, sin emoji, sin «incorrecto». Para registro A (7 años) se acortan las frases según estrategia 1.6.

## Qué costaría adoptarla

**Tokens (`contracts/design-tokens.json`):** reemplazar los valores de `mobile.colors` (marca, fondos, texto, comprensión, estado) y `admin` por los de 4.1; agregar `progress`, `brandSoft`, `borderSoft`; **eliminar la rampa de cinco tonos de progresión** (`beginner...supreme` pasan a un solo token) y los de `gamificacion` (oro/racha) o rehacerlos sin lenguaje de pérdida; la forma del sistema (grupos semánticos) se respeta. Regenerar con `pnpm tokens:build`. Tras el cambio, `contrast.test.ts` existente debe actualizarse con las parejas de 4.2.

**Componentes:** `Badge` (ambos ejes, mobile y admin), `ReadingCard`, `CelebrationModal`, `SyncStatusBanner`, `Header`, `LearningMapScreen` (filtros sin emoji), `ProfileScreen`, tipografía global, hoja de resultado nueva.

**Assets:** 3 íconos de comprensión, 5 segmentos de progresión, íconos de estado (~12 SVG de <2 KB), logo en 3 variantes, ícono de Android nuevo (los PNG actuales cambian).

**Dependencias (no se instalan sin consultar):** `mobile/package.json` hoy **no incluye** `expo-font` ni `react-native-svg` ni gradientes `[HECHO]` (grep). Opciones: usar `expo-font` (parte de Expo) para las fuentes; para íconos, `react-native-svg` o componerlos con `View` y `borderRadius` (círculo + bandas cabe sin dependencia). Elegir antes de implementar.

**Riesgo técnico:** medio-bajo. 1) Fuentes variables en Expo 54 sin confirmar (fallback estático listo). 2) Literata es la fuente más pesada de la propuesta (≈0,93 MB sin subset). 3) Reemplazar emoji por SVG toca varias pantallas y tests. 4) Una serifa en pantallas baratas y bajo sol: **prueba obligatoria en un Android de gama baja** antes de comprometerse; plan B documentado: todo en Atkinson Next y Literata solo en títulos y en el logo.

**Mayor riesgo de la dirección (de diseño):** que sea *demasiado* contenida: para un niño de 7 años puede resultar fría o «de adultos», y sin personaje depende totalmente del texto y de la voz para ser querida. `[HIPÓTESIS A VALIDAR]`: mostrar dos pantallas a 6 estudiantes de 7-10 y 6 de 14-17 y preguntar «¿esto es para ti?» (estrategia fila 13). Si falla en 7-9 años, el ajuste es letra más grande y más aire (Registro A), no una mascota.

```json
{"name":"A FONDO","slug":"a-fondo","tagline":"Lee con calma. Entiende a fondo.","palette":{"bgApp":"#F2F5F4","bgSurface":"#FBFCFB","textPrimary":"#0F2A33","textSecondary":"#41565D","brand":"#0D4A57","brandText":"#FFFFFF","literal":"#1B6585","inferential":"#5E5790","critical":"#85530F","success":"#2D6A3A","warning":"#7A5200","danger":"#9A3A2C","border":"#76878C"},"fonts":{"display":"Literata","text":"Atkinson Hyperlegible Next"},"mascot":false}
```
