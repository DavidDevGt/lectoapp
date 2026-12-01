# Estrategia de marca de LectoApp

**Versión:** 1.0 · **Fecha:** 30 de noviembre de 2026 · **Fase 3 de identidad**
**Base de evidencia:** [investigacion.md](investigacion.md) (H1 a H22, secciones 1 a 14). Aquí no se agrega evidencia nueva ni se usó la web.
**Texto real de la app revisado:** `mobile/src/screens/*.tsx`, `mobile/src/components/*.tsx`, `docs/PRD.md`, `backend/prisma/seed/index.ts` (Popol Vuh parafraseado, La Llorona, El valor del agua).

**Rótulos.** `[HECHO]` está en la investigación o en el repo. `[INTERPRETACIÓN]` es una lectura mía de esos hechos. `[HIPÓTESIS A VALIDAR]` es una apuesta sin respaldo; se dice cómo probarla. Nada de este documento es asesoría legal.

**Restricciones aplicadas (no se discuten aquí):** identidad solo en la columna A de la sección 9.1 (sin patrones de traje, glifos, calendario, idiomas mayas sin validar, bandera, escudo ni trajes en avatares); niveles nunca solo por color (H20); progreso como información, sin velocidad, sin ranking público, el error no resta ni avergüenza (H19, secciones 10 y 13).

---

## 0. Qué se sostuvo y qué no (leer primero)

Antes de la estrategia, el resultado de contrastar las ideas del brief con la investigación:

| Idea esperada | Veredicto | Por qué |
|---|---|---|
| Brechas de lectura justifican apuntar a la confianza | **Parcial** | La necesidad está medida (H5, H6, H7). Que la app aumente la *confianza* no tiene ningún dato: es hipótesis. |
| Barreras lingüísticas justifican un sistema multilingüe | **Parcial** | Se sostiene como capacidad técnica y editorial (sección 8, H16). **No** hay datos de comprensión por lengua materna (sección 14.2), y la decisión del cliente impide incluir idiomas mayas sin validar. Resultado: sistema listo, contenido solo en español en el MVP. |
| Desigualdad económica: la tienda no debe excluir | **Se sostiene** como principio (H11, H12). **No** hay evidencia de que una tienda de avatares ayude; y H19 la pone bajo sospecha. |
| Conectividad limitada: offline y ligereza | **Se sostiene** (H12, H14). |
| Edades distintas: no parecer preescolar | **Débil** | Solo hay quejas de usuarios en Common Sense Media y la "trampa de categoría" de la sección 12, que es hipótesis sin verificación visual. No hay estudio sobre tono por edad. |
| Dificultades de comprensión: jerarquía visual que ayude | **No se sostiene como causal** | Ninguna fuente muestra que la jerarquía visual mejore la comprensión. H18 dice lo contrario para tipografías "especiales". Se decide por accesibilidad (H20), no por efecto en comprensión. |
| El país mide las tres dimensiones | **No** | H8: ERCE y DIGEDUCA las usan para diseñar la prueba pero no las reportan por separado. |
| Alfabetismo bajo como problema | **No** | H4: los jóvenes de 14-24 años están en 94-95 %. El problema es comprender. Ojo: **no hay dato de alfabetismo para 7-13 años** en la investigación. |

---

## 1. Estrategia de marca (3.1)

### 1.1 Propósito, visión, misión, promesa

| Elemento | Texto propuesto | Sustento |
|---|---|---|
| **Propósito** | Que cada estudiante entienda lo que lee y pueda saberlo. | `[HECHO]` 60,7 % de 3.º en Nivel I (H5); 64,47 % sin logro en Graduandos 2024 (H7). `[INTERPRETACIÓN]` el propósito es la comprensión, no la lectura mecánica (H4). |
| **Visión** | Que la lectura con comprensión sea una práctica diaria y propia en las escuelas y hogares de Guatemala, con lecturas que el propio equipo editorial crea y cuida. | `[HECHO]` autonomía editorial es la razón del proyecto (AGENTS.md, PRD 2.2). |
| **Misión** | Ofrecer lecturas y preguntas graduadas por profundidad de comprensión (Literal, Inferencial, Crítico), que funcionan sin internet, donde equivocarse sirve para aprender. | PRD F3-F5; H12, H14; H19. |
| **Promesa** | "Lee, entiende y mira cómo avanzas. Sin internet, sin vergüenza." | Cada parte es comprobable: offline (PRD sección 6), error sin penalización (PRD F3: reintentos ilimitados), progreso visible (F5). **No se promete gratuidad ni "mejorar tu nota"**: no hay decisión de precio ni evidencia de efecto. |

Límite de honestidad `[HECHO]` (sección 5.1): LectoApp sirve a quien **está dentro** del sistema y no desarrolla la habilidad. No alcanza a quien salió por dinero o trabajo (H11). La marca no debe insinuar lo contrario.

### 1.2 Posicionamiento y diferenciación

**Posicionamiento (una frase):** la app de lectura para primaria y secundaria que mide *qué entendiste* en tres profundidades, funciona sin conexión y no te compara con nadie.

**Contra lo hallado en la sección 12** (evidencia débil: no se verificó ninguna identidad visual; todo lo "visual" es hipótesis de trabajo):

| Oportunidad (12.1) | Cómo se concreta en LectoApp | Estado |
|---|---|---|
| Premiar comprensión, no constancia ni velocidad | Retroalimentación por idea entendida; ningún bonus por rapidez. | `[HECHO]` nadie reportó estructurar progreso por Literal/Inferencial/Crítico, pero eso solo prueba que no se halló, no que no exista. |
| Offline como promesa visible | Estado de sincronización siempre visible y amable (ya existe `SyncStatusBanner`). | `[HECHO]` H12, H14. |
| Sin descensos ni comparación pública | Sin liga, sin Top 10 público. **Choca con PRD F12** (ver sección 7). | H19, 12.1.3. |
| Una marca que crece de 7 a 17 | Tres registros de voz y dos tratamientos visuales (sección 1.6). | `[HIPÓTESIS A VALIDAR]` |
| Multilingüe por diseño | Arquitectura de contenido con idioma como atributo, aunque salga en español. | Sección 8, H16. |
| Transparencia comercial | Nada en la app condiciona el progreso a dinero. | H12. |

**Diferenciación que NO se puede afirmar:** "somos los únicos", "los primeros" o "lo que el país no mide". La investigación no halló una marca guatemalteca comparable, pero la ausencia de hallazgo no prueba inexistencia.

### 1.3 Personalidad y valores

Personalidad: **acompañante sereno** (no mascota, no maestro severo). Un compañero un poco mayor que lee contigo y te dice qué entendiste.

| Valor | Se nota en | Contra-señal (qué evitar) |
|---|---|---|
| Claridad | Una acción principal por pantalla; frases cortas. | Jerga pedagógica ("estímulo", "reactivo"). |
| Respeto | El error se trata como información; no se infantiliza a nadie. | "Tontito", "casi lo logras" como consuelo, diminutivos con adolescentes. |
| Honestidad | Dice cuándo algo se guardó offline, cuándo se calificará, cuántos puntos sí y no. | Prometer efectos no medidos. |
| Arraigo sobrio | Lecturas y paisajes de Guatemala en estilo propio, vida cotidiana actual. | Postal turística, "estilo maya" (columna C). |
| Autonomía | El equipo editorial controla el contenido. | Contenido cerrado. |

### 1.4 Tono de voz (reglas generales)

1. Hablar de **tú** al estudiante (ver 1.7 sobre voseo). Verbos en positivo: "Revisemos", no "No lograste".
2. Nombrar qué se entendió o qué falta, no cuánto se falló.
3. Nunca comparar con otros estudiantes ni con un tiempo.
4. Una idea por frase. Sin sarcasmo, sin ironía (el estudiante que lee en su segunda lengua `[HIPÓTESIS]` la entiende peor).
5. Sin signos de exclamación en errores. Máximo uno por mensaje en aciertos. La app hoy abusa del "¡...!" (ver 1.8).
6. Sin emoji en mensajes de error. Los emojis actuales (🎉 💪 🔍 🧠 💡) no son accesibles como señal única y varían por dispositivo `[INTERPRETACIÓN]`.

### 1.5 Audiencias

| Audiencia | Rol | Evidencia / límite |
|---|---|---|
| **Principal: estudiante de 7 a 17 años**, primaria y secundaria, hogar probablemente pobre, teléfono compartido, datos limitados | Usuario | `[HECHO]` H12 (64,7 % de pobreza en menores de 18; 76,9 % celular, 36,9 % internet). Interpretación sección 2. |
| **Secundaria 1: docente** | Asigna y valida contenido; es quien publica (Giovanni y su equipo son editores) | `[HECHO]` PRD persona 2. La app dice "tu docente aún no ha publicado lecturas": asume un docente que no necesariamente existe en el flujo real `[INTERPRETACIÓN]`. |
| **Secundaria 2: familia** | Adulto que presta el teléfono, a veces con poca escolaridad | `[HECHO]` H1-H2: 19,19 % de adultos no sabe leer y escribir; peor en población maya y en Quiché. **No hay dato de cuántos hogares de estudiantes tienen adultos lectores** (sección 14.2). |
| **Secundaria 3: cliente / equipo editorial** | Admin | Fuera del alcance de la voz al estudiante. |

**Edades más difíciles de servir** `[INTERPRETACIÓN]`: un niño de 7 años (2.º primaria) probablemente no lee solo un texto de cuestionario. No hay evidencia en la investigación sobre lectura de 7 años, y el PRD descarta audio en la Fase 1. `[HIPÓTESIS A VALIDAR]`: el perfil de 7 años necesita un adulto o hermano mayor al lado; probar con 5-8 niños antes de diseñar para ellos. El registro por correo (PRD F1) también es un tema de datos de menores (sección 6 del PRD) que corresponde al cliente.

### 1.6 Cómo habla LectoApp a cada audiencia

Mapeo operativo `[HECHO]`: el registro pide grado escolar (PRD F1), así que la app puede elegir registro sin pedir edad. `[HIPÓTESIS A VALIDAR]`: 1.º-3.º primaria = Registro A; 4.º-6.º = B; básico y diversificado = C. Costo mínimo: un catálogo de textos con tres variantes solo en bienvenida, acierto y error; el resto es común.

Longitud de frase: máximo de palabras por frase.

#### Registro A: niño de 7 años (con adulto cerca) `[HIPÓTESIS]`
- Frases de **hasta 8 palabras**. Vocabulario cotidiano. Un verbo por frase. Letra más grande por defecto.
- Sin porcentajes ni "aprobar". Se habla de "pistas", "partes" y "cosas que dice el texto".

| Momento | Mensaje |
|---|---|
| Bienvenida | "Hola, [nombre]. Vamos a leer juntos." |
| Pregunta | "¿Qué hizo el niño primero?" |
| Acierto | "Eso dice el texto. Lo encontraste." |
| Error | "Miremos otra vez el texto. Ahí está la pista." |

Contraejemplo: "¡Incorrecto! Inténtalo de nuevo." (juicio, no pista).

#### Registro B: estudiante de 10 años `[HIPÓTESIS]`
- Frases de **hasta 12 palabras**. Puede entender "idea principal". Tono de compañero que explica.

| Momento | Mensaje |
|---|---|
| Bienvenida | "Hola, [nombre]. Hoy te toca una lectura corta." |
| Pregunta | "¿Por qué el pueblo necesitaba agua?" |
| Acierto | "Entendiste la idea principal. Ahora la siguiente." |
| Error | "Esta no era. Relee el segundo párrafo y prueba otra." |

Contraejemplo: "¡Buen intento! 💪" cuando no se dijo qué falló: es consuelo vacío y, en niños, el elogio verbal casi no mueve la motivación (H19: d = 0,11, no significativo).

#### Registro C: adolescente de 15 años `[HIPÓTESIS]`
- Frases de **hasta 16 palabras**. Directo, sin diminutivos, sin exclamaciones de entusiasmo, sin gamer-habla forzada. Respeta que puede estar en "Principiante" sin que eso lo defina.
- Se le da el control: "puedes saltarte la explicación".

| Momento | Mensaje |
|---|---|
| Bienvenida | "Hola, [nombre]. Retoma donde quedaste o elige otra lectura." |
| Pregunta | "¿Qué opinas de la decisión del narrador? Justifícalo con el texto." |
| Acierto | "Tu respuesta se apoya en el texto. Pasas a la siguiente." |
| Error | "Esa conclusión no aparece en el texto. Revisa el último párrafo." |

Contraejemplo: "¡Eres un crack, patojo!" (caricatura y condescendencia, ver 1.7).

#### Familia (adulto que presta el teléfono)
- Frases de **hasta 20 palabras**, español llano, **sin jerga educativa y sin asumir que lee con fluidez** (H1, H2). Ustedeo/tuteo según 1.7.
- Sirve para: explicar sin conexión, privacidad, qué ve el niño, cuánto cuesta (hoy nada se promete).
- `[INTERPRETACIÓN]` La app hoy no tiene pantalla para familias; este registro aplica a la tienda de apps, onboarding de un solo paso y avisos.

| Momento | Mensaje |
|---|---|
| Bienvenida | "LectoApp funciona sin internet. Su hijo o hija puede leer y responder en este teléfono." |
| Pregunta (instrucción) | "Puede acompañarle a leer. No hay límite de intentos." |
| Acierto | "Terminó la lectura y entendió las ideas principales." |
| Error / sin conexión | "Sus respuestas están guardadas en el teléfono. Se calificarán cuando haya datos." |

Registro de trato `[HIPÓTESIS A VALIDAR]`: "usted" con adultos; no hay investigación que lo confirme para la comunidad objetivo.

#### Docente
- Frases de **hasta 22 palabras**, vocabulario técnico bienvenido y **ya usado por el cliente** (Literal, Inferencial, Crítico). Trato de colega, "usted" o "tú" según lo pruebe con Giovanni.
- Ver datos con límites: la app no debe decir "mide dominio" cuando solo registra lecturas completadas.

| Momento | Mensaje |
|---|---|
| Bienvenida | "Cree o revise una lectura. Cada una necesita al menos 5 preguntas aprobadas para publicarse." (PRD F2) |
| Pregunta (editorial) | "¿Esta pregunta exige inferir o solo ubicar un dato?" |
| Acierto | "Lectura publicada. Los estudiantes la verán la próxima vez que se conecten." |
| Error | "Faltan 2 preguntas aprobadas. Revise las generadas por IA en borrador." |

### 1.7 Modismos chapines y trato (voseo / tuteo / ustedeo)

> **Aviso de honestidad.** La investigación (investigacion.md) **no contiene ninguna investigación lingüística** sobre cómo se habla o se espera que se le hable a un estudiante en el aula guatemalteca. La sección 13.17 solo pide "usar con criterio y probar". Lo que sigue es criterio de diseño, no hecho. `[HIPÓTESIS A VALIDAR]` en cada línea que parezca afirmación.

**Hecho del repo:** la app ya usa **tuteo** ("Ingresa tu correo", "Revísalos", "Tendrás que ingresar...", "¿No tienes cuenta?"). PRD sección 6: interfaz "Español (Guatemala)" sin precisar trato.

**Dato que sí existe y condiciona:** el 29,6 % de la población de 4+ años tiene como idioma materno un idioma maya (sección 8, **[S]**). Para esos estudiantes el español es segunda lengua (`[INTERPRETACIÓN]`). Un modismo es carga de comprensión extra en una app cuyo fin es medir comprensión.

| Pregunta | Recomendación | Razón | Estatus |
|---|---|---|---|
| Trato por defecto | **Tuteo** en la interfaz, tal como está. | Es lo que ya hay y es el más neutro entre regiones. No sabemos si "vos" suena más natural: no hay datos. | `[HIPÓTESIS A VALIDAR]` |
| Voseo ("vos") | **No usar en v1**; probarlo. | Es muy usado en Guatemala en el habla informal (conocimiento general, **no está en la investigación**), pero en texto escolar escrito puede sentirse informal o variar por región y clase. | `[HIPÓTESIS A VALIDAR]` |
| Modismos en enunciados de preguntas, instrucciones, errores | **Evitarlos totalmente.** | Un cuestionario de comprensión no debe medir dialecto. Equidad para hablantes de segunda lengua. | `[INTERPRETACIÓN]` |
| Modismos en celebraciones y bienvenida | **Ninguno en v1.** Candidatos a probar con estudiantes de 10+: un único "¡Cabal!" o "¡Qué bien!" como confirmación. | Una palabra puede dar identidad; en cantidad se vuelve caricatura (línea roja 13.17). | `[HIPÓTESIS A VALIDAR]` |
| "Patojo/a", "chilero", jerga adolescente | **Evitar.** | Condescendiente en boca de una app; envejece rápido; cambia con la región. | `[INTERPRETACIÓN]` |
| Voz de adulto que imita al adolescente | **Evitar.** | Riesgo de verse forzado. | `[INTERPRETACIÓN]` |
| Palabras en idiomas mayas | **Ninguna** (restricción del cliente, línea roja 13.16). | Requiere validación que no se hará. | `[HECHO]` |
| Vocabulario guatemalteco en las *lecturas* | **Sí, en el contenido**, no en la voz de la app; con glosa si es poco común. | El contenido editorial es de Giovanni; es donde vive lo local. | `[INTERPRETACIÓN]` |

**Prueba mínima propuesta:** 8 a 12 estudiantes y 2-3 docentes de al menos dos regiones leen en voz alta 6 mensajes en tuteo, voseo y neutro. Se pregunta: ¿cuál suena natural?, ¿cuál suena a regaño o a niño chiquito? Resultado esperado: una decisión por mayoría y una lista de palabras que alguien no entendió. No sirve para generalizar al país.

### 1.8 Cómo se comunica el ERROR, el PROGRESO y la DIFICULTAD

**Estado actual `[HECHO]`** (`CelebrationModal.tsx`, `QuizScreen.tsx`, `LoginScreen.tsx`):
- Fallo: título "¡Buen intento!" con 💪 y "Necesitas 70% o más para aprobar este reto. Repasa la lectura e inténtalo otra vez." No hay rojo de fallo (usa `pendingFg`): bien.
- Acierto: "¡Excelente trabajo!" con 🎉, "+N puntos · M en total", "Mejor puntaje: X% · Intento N".
- Diálogos: "¿Salir de la evaluación? Si sales ahora perderás las respuestas..." (aviso de pérdida; es información útil, pero ver "Contraejemplos").
- Offline: "¡Respuestas guardadas! ... Tu cuestionario está seguro en tu celular." (buen tono).
- Login: "¡Bienvenido a tu Aventura!"; error de login informativo y sin culpa.

**Valoración `[INTERPRETACIÓN]`:** la base ya es respetuosa. Dos ajustes con respaldo:
1. **El elogio genérico no es lo que sostiene la motivación en niños** (H19: feedback verbal positivo en niños d = 0,11, no significativo; el promedio lo sostienen universitarios). Reemplazar "¡Excelente trabajo!" por *información* ("Entendiste la idea central").
2. **"Aprobar/aprobaste"** es vocabulario de nota. No hay evidencia sobre su efecto; `[HIPÓTESIS A VALIDAR]` que "lograste el 70 %" / "completaste la lectura" sea menos amenazante. Se puede mantener la regla (≥70 %) y cambiar la palabra.

#### Reglas para el error

| Regla | Ejemplo bueno | Contraejemplo |
|---|---|---|
| Decir qué pasó y qué hacer, sin juicio | "Esta respuesta no aparece en el texto. Relee el párrafo 2." | "Incorrecto." / "¡Fallaste!" |
| Mostrar la explicación siempre (PRD F2 la exige) | "La respuesta es B porque el texto dice que..." | Solo un X rojo. |
| Reintento visible y sin costo | "Puedes intentarlo otra vez cuando quieras." | "Te quedan 2 vidas." |
| Sin pérdida | "Tus respuestas siguen guardadas." | "¡Perdiste tu racha!" |
| Distinguir el error de la persona | "Esta respuesta no coincide con el texto." | "Eres malo en inferencias." |
| No pintar la pantalla de rojo ni usar sonido de fallo (13.2) | Color neutro + texto + icono de "revisar". | Pantalla roja, sonido grave. |
| El aviso de salida cuenta qué se conserva | "Si sales, tus respuestas de este intento no se guardan. Tu progreso anterior sí." | "Perderás todo." |

Texto de resultado sin aprobar, propuesta `[HIPÓTESIS A VALIDAR]` (registro B):
> "Lograste 5 de 8. Para completar esta lectura necesitas 6. Mira estas 3 preguntas y vuelve cuando quieras."

#### Reglas para el progreso

- Se comunica con **qué se entendió** y **qué sigue** (H19, 13.2), no con moneda ni velocidad.
- **Lo que mide el perfil hoy es cobertura, no dominio** `[HECHO]` (`ProfileScreen.tsx`: "X de Y lecturas completadas" por dimensión). Rotularlo "lecturas completadas", jamás "dominas la comprensión crítica". Es la consecuencia directa de H8.
- Los puntos: `[HECHO]` hoy "Aprueba con 70% o más para ganar puntos" es una **recompensa esperada por rendir**, el tipo que H19 asocia con menos motivación intrínseca (d = −0,28 por rendir; −0,46 en niños cuando depende del compromiso). `[INTERPRETACIÓN]` Los puntos pueden mantenerse como retroalimentación para la tienda (Fase 3), pero **no deben usarse como incentivo anunciado** ("gana puntos si..."). Confianza: media. Ver tabla 2, fila 7.

| Bueno | Contraejemplo |
|---|---|
| "Ya completaste 4 de 7 lecturas en este tramo." | "Vas atrasado." |
| "Hoy leíste 1 lectura. Mañana hay otra esperando." | "¡Pierdes tu racha en 3 horas!" |
| "Entendiste lo que dice el texto y lo que deja entender." | "Eres el número 3 de tu escuela." |
| "Esta lectura te tomó 12 minutos." (neutral; **sin** bonus de rapidez) | "¡Récord de velocidad!" |

Racha `[HECHO]`: existe en el perfil ("Racha de lectura: N días", PRD F5). H19 y la sección 12 dicen que no hay estudios de rachas en niños de 7-17 años. `[INTERPRETACIÓN]`, confianza baja: si se mantiene, con perdón automático (12.1.3), sin lenguaje de pérdida.

#### Reglas para la dificultad

- La dificultad es una propiedad de la **lectura**, no de la persona. "Esta lectura es de nivel Intermedio", no "eres Principiante".
- Decir **cuánto falta** y **cuánto dura** (ya está: "N minutos de lectura", "N preguntas").
- Ofrecer ayuda antes del fracaso: tamaño de letra (ya existe), releer sin límite.
- La mayoría de quien está en dificultad estará en el nivel más bajo (H5, H6), así que "nivel inicial" no puede sonar a castigo.

| Bueno | Contraejemplo |
|---|---|
| "Lectura de nivel Principiante · 6 minutos · 5 preguntas" | "Nivel fácil (para novatos)" |
| "Esta lectura pide leer entre líneas." | "¡Cuidado, esta es difícil!" |
| "¿Quieres releer antes de responder?" | "Última oportunidad." |

---

## 2. Tabla investigación a decisión (3.2)

Confianza: **alta** = hallazgo [P] y decisión casi mecánica; **media** = hallazgo sólido, decisión interpretativa; **baja** = decisión sin evidencia propia (hipótesis).

| # | Hallazgo | Decisión de marca / producto | Confianza | Cómo se validaría |
|---|---|---|---|---|
| 1 | H5, H6: 60,7 % de 3.º y 38,8 % de 6.º en Nivel I (ERCE 2019) | Servir al nivel más bajo con peldaños pequeños entre Nivel I y II (H6). La mayoría empieza en "Principiante": el nombre y el tono no pueden avergonzar. | **Alta** (necesidad) / **Baja** (que genere "confianza": **ningún dato**) | Piloto: % que completa las 3 primeras lecturas de Principiante; pregunta de autoconcepto antes/después. Sin medición de confianza, no se promete. |
| 2 | H4: alfabetismo juvenil 94-95 % (14-24); H1: 80,81 % en 15+ | Posicionar en **comprensión**, no en "aprender a leer". No afirmar nada sobre 7-13 años: no hay dato. | **Alta** (≥14) / **Baja** (<14) | Prueba de lectura con 5-8 niños de 7-9 años sobre si leen solos las preguntas. |
| 3 | H9: la cifra del 60 % del README no tiene fuente | Usar solo cifras con etiqueta [P] y alcance exacto ("60,7 % de 3.º en Nivel I, ERCE 2019"). | **Alta** | Revisión de todo copy de tienda y web contra investigacion.md. |
| 4 | H8: tres dimensiones usadas por ERCE/DIGEDUCA, sin reporte separado (55,6 / 54,8 / 50,3 %) | Conservar Literal/Inferencial/Crítico (alinea con el marco oficial). Prohibido decir "el país mide cada una" o "dominas X". | **Alta** (conservar) / **Media** (no diferenciar dificultad) | Revisión editorial: pedir a docentes que clasifiquen 20 preguntas a ciegas; ver acuerdo. |
| 5 | Sección 8, H16, H2: 29,6 % con lengua materna maya [S]; reglamento lista 24 idiomas indígenas | Contenido con **idioma como atributo** en el modelo y el CMS; interfaz en español en el MVP; **cero** palabras mayas hasta que haya validación. No se afirma que esto reduzca la brecha: no hay datos de comprensión por lengua materna. | **Media** (capacidad) / **Baja** (impacto) | Revisión técnica del esquema de datos: confirmar si las lecturas ya tienen un atributo de idioma (no se verificó en este análisis). |
| 6 | H12 (64,7 % pobreza en menores), H11 (dinero y trabajo como causa principal) | Ningún elemento de la tienda condiciona el avance. Ningún pago en dinero real en la app. Ningún artículo de rareza ni azar (línea roja 13.2). | **Alta** (principio) / **Baja** (que la tienda sea buena idea) | Antes de construir la tienda de Fase 3: probar con 10 estudiantes si el avatar les importa y si genera comparación o envidia. |
| 7 | H19: recompensas tangibles esperadas reducen la motivación intrínseca (−0,36); en niños, −0,46 | Puntos como retroalimentación, no incentivo anunciado. No premiar velocidad. La tienda se financia con puntos que se ganan siempre al completar, **sin condición de rendimiento**. | **Media** (H19 es de recompensas externas, no de todo diseño de puntos, y no hay datos locales) | Prueba A/B en piloto: con y sin mensaje "gana puntos"; medir regreso espontáneo en la semana 2. |
| 8 | H19: feedback verbal positivo en niños d = 0,11, no significativo | Reemplazar el elogio genérico por información ("Entendiste la idea central"). | **Media** | Revisión de los mensajes con 6 estudiantes: "¿qué aprendiste de este mensaje?" |
| 9 | H20: 1.4.1 (color no puede ser único medio), 1.4.3, 1.4.11, 2.5.8 | Cada nivel con forma + icono + etiqueta de texto; contraste 4,5:1 y 3:1; objetivos táctiles ≥48 dp. | **Alta** | Test automatizado (ya existe `contrast.test.ts`) más revisión en escala de grises. |
| 10 | H18: sin ventaja demostrada de fuentes "para dislexia" (g = −0,04) | Fuente por legibilidad general; ofrecer tamaño y espaciado; no vender ninguna como ayuda para dislexia. | **Alta** | Medir lectura en dispositivo real con 3 tamaños. |
| 11 | H21: pesos y licencias de Lexend, Atkinson, Nunito, Andika; variables en Expo 54 **sin confirmar** | Preferir fuentes estáticas por peso; elegir tras medir en un Android de gama baja. No elegir hoy. | **Media** | Piloto técnico en dispositivo con 2 GB de RAM; tiempo de carga y peso del APK (<30 MB). |
| 12 | H12 (36,9 % internet; 76,9 % celular), H14 (≈89 % de escuelas oficiales sin internet; 23,9 % sin electricidad) | Offline como promesa central y visible; ligereza (<30 MB, sin imágenes pesadas); mensajes de sincronización claros. | **Alta** | Prueba en modo avión; medir tamaño del APK y tiempo de carga de una lectura. |
| 13 | Sección 12 (Common Sense Media, [S]): catálogos "se quedan jóvenes" para adolescentes | Dos tratamientos visuales y tres registros de voz; no parecer preescolar a los 15. | **Baja**: la sección 12 dice que la evidencia visual es "la más débil" | Mostrar dos pantallas a 6 estudiantes de 14-17 años y 6 de 7-10 y preguntar "¿esto es para ti?". |
| 14 | H6, H7: nombres oficiales de niveles de logro (Insatisfactorio, Debe Mejorar...) | LectoApp no copia esos nombres; evita uno que suene a nota oficial. | **Media** | Preguntar a Giovanni si su estrategia nacional ya usa nombres propios. |
| 15 | Sección 5.1, H10, H11 | La marca no promete llegar a quien está fuera de la escuela. | **Alta** | Revisión de copy. |
| 16 | H15, 13.15 | Personajes de distintos pueblos con ropa de diario, ilustración propia, vida actual; **sin trajes** en avatares (restricción del cliente). | **Media** | Revisión interna con la checklist del anexo 2.8; se acepta riesgo residual sin consulta externa. |
| 17 | H17 | Popol Vuh solo como paráfrasis propia y atribuida; documentar la edición de referencia; sin citas literales. | **Media** | Revisión por abogado (no se hará según decisión del cliente: riesgo residual aceptado por él). |
| 18 | Dificultades de comprensión | Jerarquía visual por **accesibilidad** (H20), no por efecto en comprensión. No se afirma que mejore la comprensión. | **Baja** (efecto) | Medir comprensión con/sin ajustes: quizá requiera un piloto con pregunta de control. |

**Hallazgos que NO sostienen una decisión esperada:** (a) confianza como resultado (fila 1); (b) multilingüe como mejora de comprensión (fila 5); (c) jerarquía visual y comprensión (fila 18); (d) edades distintas (fila 13); (e) la tienda como mejora (fila 6).

---

## 3. Arquitectura de progresión y comprensión (3.3)

### 3.1 Qué se evalúa

**Nombres de progresión actuales** `[HECHO]` (`Badge.tsx`, enum `BEGINNER...SUPREME`): Principiante, Intermedio, Avanzado, Experto, Supremo. Se muestran como "Nivel Principiante" en el encabezado y "¡Subiste a nivel X!".
**Dimensiones actuales** `[HECHO]`: "Comprensión Literal / Inferencial / Crítica" con 🔍 🧠 💡 y descripciones en el perfil ("Identificación directa de hechos en el texto", "Deducción de significados implícitos", "Evaluación y opinión propia fundamentada").

**Hallazgos del código que importan:**
1. `Badge.tsx` colorea los niveles de **progresión** Intermedio, Avanzado y Experto con los mismos fondos que Literal, Inferencial y Crítico (`literalBg`, `inferentialBg`, `criticalBg`). Dos ejes distintos comparten color: confusión y violación de la idea de no depender del color (H20). `[HECHO]`
2. Los badges ya llevan etiqueta de texto; lo que falta es **forma o icono** propio y estable (los emoji del mapa no están en el badge). `[HECHO]`

### 3.2 Evaluación de los nombres de progresión

Criterios: **claridad** (¿se entiende el orden sin explicar?), **motivación** (¿quién está al inicio se siente mal?), **identidad** (¿es propio?), y **riesgo** con las columnas B y C.

| Nombre | Claridad | Motivación / estigma | Observación |
|---|---|---|---|
| Principiante | Alta: todos entienden "empezar". | **Sensible**: la mayoría estará aquí (H5, H6). Para un adolescente de 15 años, "Principiante" puede sonar a "no sé nada" `[HIPÓTESIS]`. | Se resuelve **cambiando qué designa**: el tramo del camino, no a la persona. |
| Intermedio | Alta. | Neutro. | Es una palabra de escuela de idiomas; no es mala. |
| Avanzado | Alta. | Neutro. | Ver orden con Experto. |
| Experto | Media: ¿"Experto" es más que "Avanzado"? | Puede sonar a título. | No hay evidencia de que los niños ordenen bien Avanzado/Experto/Supremo. |
| Supremo | Media: el orden es intuitivo, el significado no. | **Riesgo**: suena a jerarquía y a exclusividad `[INTERPRETACIÓN]`. | Es el nombre más débil; es el que más sobra. |

**Sin evidencia:** nada en la investigación dice cómo estos nombres afectan motivación o comprensión. Cualquier conclusión sobre ellos es interpretación.

**"Inicial"** (alternativa obvia a Principiante) se descarta: en Guatemala "Inicial" designa la educación de 0-3 años (sección 2, `[HECHO]`: aparece "educación inicial" en las cifras de inscritos); suena a preescolar, justo lo que se quiere evitar.

### 3.3 (a) Recomendación principal: conservar los cinco nombres con tres ajustes

| Ajuste | Razón | Respaldo |
|---|---|---|
| 1. El nivel nombra el **tramo de la ruta**, no a la persona: "Estás en el tramo Principiante", no "Eres Principiante". Mostrar "Tramo 1 de 5: Principiante". | Evita estigma sin cambiar nada pedagógico. | H5, H6 (la mayoría está abajo); H19 (no avergonzar). `[INTERPRETACIÓN]` |
| 2. Mostrar siempre la **posición** ("2 de 5") además del nombre. | Resuelve la ambigüedad de Avanzado/Experto/Supremo sin cambiar nombres. | `[INTERPRETACIÓN]`; verificable con prueba de ordenamiento. |
| 3. No usar el color de los niveles de comprensión para los de progresión. Progresión sin tono propio; solo llenado de ruta. | Evita la colisión de ejes (hallazgo 1). | H20, 1.4.1. |

**Costo:** nulo en backend (los enums se conservan); son solo cadenas y componentes en `mobile/src/components/Badge.tsx` y encabezados. **Los nombres ya están en el PRD y probablemente en la estrategia del cliente**: cambiarlos exige su aprobación.

**Qué se conserva de pedagogía:** orden, cantidad, regla de 70 %, "completar todas las lecturas del nivel para avanzar".

**Sobre "Supremo":** se recomienda mantenerlo en la v1 *salvo* que la prueba de ordenamiento falle o que el cliente prefiera otro. El motivo para cambiarlo es débil (riesgo de jerarquía, sin dato). Si se cambia, la alternativa más sobria es "Maestría".

### 3.4 (b) Alternativa narrativa (solo si mejora algo medible)

Una nomenclatura narrativa se justifica **solo** si en una prueba con estudiantes mejora al menos una de estas: (1) % que ordena los cinco nombres correctamente; (2) % que dice "me gusta estar aquí" estando en el primero; (3) comprensión de qué significa subir de tramo.

Propuesta (`[HIPÓTESIS A VALIDAR]`), verbos del propio acto de leer, sin cosmovisión, sin animales sagrados, sin calendario ni cuatro puntos cardinales:

| Actual | Alternativa | Qué intenta mejorar |
|---|---|---|
| Principiante | Primeros pasos | Quita el rótulo de persona; suena a camino. |
| Intermedio | En marcha | Movimiento. |
| Avanzado | Con rumbo | Autonomía. |
| Experto | A fondo | Conecta con la metáfora de profundidad. |
| Supremo | Cumbre | Meta sin jerarquía social. |

**Por qué no es la recomendación principal:**
- Mezcla metáforas (camino, profundidad, altura). Cumbre ≈ altura contradice "a fondo" ≈ profundidad `[INTERPRETACIÓN]`.
- No hay evidencia de que mejore nada; **es una apuesta**.
- Rompe correspondencia con el PRD, el CMS del cliente y la documentación.
- Costo: cambios de copy, docs, contrato; riesgo de inconsistencia.

### 3.5 Riesgos de cada una

| Riesgo | Conservar (a) | Narrativa (b) |
|---|---|---|
| Estigma en el primer tramo | Medio (se mitiga con ajuste 1) | Bajo si la prueba lo confirma; sin evidencia |
| Invadir columna B/C | Ninguno | **Medio**: "Cumbre", "Rumbo" evocan geografía y cardinalidad; evitar "cuatro rumbos" o cualquier número sagrado. Se mantiene fuera de calendario/nawales (línea 13.6). |
| Jerarquía social ("Supremo") | Medio | Bajo |
| Confusión entre ejes (dos escalas) | Bajo si se aplica ajuste 3 | Medio: tres metáforas |
| Coste de cambio y consistencia | Bajo | Alto |
| Parecer preescolar | Bajo | Medio ("Primeros pasos" puede sonar infantil para un adolescente) |
| Base empírica | Ninguna (ni a favor ni en contra) | Ninguna |

### 3.6 Las tres dimensiones

**Recomendación:** conservar los términos técnicos Literal, Inferencial, Crítico como etiqueta principal (son los del cliente y los del marco oficial, H8) y agregar una **glosa corta** de una línea; la glosa se prueba con estudiantes.

| Dimensión | Etiqueta | Glosa propuesta (registro B/C) | Fuente de la definición |
|---|---|---|---|
| Literal | Literal | "Lo que dice el texto" | AGENTS.md; 4.1 |
| Inferencial | Inferencial | "Lo que el texto deja entender" | AGENTS.md; 4.1 |
| Crítico | Crítico | "Lo que tú piensas del texto" | AGENTS.md; 4.1 (evaluar y juzgar) |

`[HECHO]` **Cambios al nombre "Comprensión Crítica":** el femenino "Crítica" aparece en pantalla; la etiqueta de badge dice "Crítico". Unificar.

Atención: **H8** muestra que en Graduandos las tres dimensiones tienen aciertos parecidos (55,6 / 54,8 / 50,3 %). `[INTERPRETACIÓN]` Es un dato de que el país no distingue grandes brechas entre ellas, no que ser "Crítico" sea "más avanzado". **No presentar las tres dimensiones como una escala de menor a mayor jerarquía de la persona.** Se pueden presentar como **tres profundidades de lectura de un mismo texto** (4.1).

### 3.7 Representación visual (propuesta)

Metáfora de partida: **capas/profundidad** (sección 4.1) para las dimensiones y **tramos de una ruta** para la progresión. Dos ejes, dos formas distintas, para que no se confundan.

**Dimensiones: forma + etiqueta, nunca solo color**

| Dimensión | Icono (silueta propia, sin rombos ni grecas) | Etiqueta | Distinción sin color |
|---|---|---|---|
| Literal | Una capa: una línea horizontal en un cuadrado redondeado | "Literal" | 1 capa |
| Inferencial | Dos capas: dos líneas, la inferior más corta, en círculo | "Inferencial" | 2 capas |
| Crítico | Tres capas: tres líneas escalonadas, en un cuadrado con una esquina cortada | "Crítico" | 3 capas |

- El **contorno** (cuadrado redondeado / círculo / cuadrado con esquina cortada) y la **cantidad de capas** (1, 2, 3) hacen que se distinga en escala de grises. Prueba: capturas en blanco y negro, 100 % deben distinguirse (WCAG 1.4.1).
- Evitar rombos y zigzag: la sección 13.13 pide "sin rombos, grecas ni formas de traje". Un cuadrado con esquina cortada es una forma geométrica básica `[INTERPRETACIÓN]`; si resulta evocar algo, se simplifica a triángulo redondeado.
- Color: **secundario y acompañante**. Contraste de icono ≥3:1 (1.4.11) y de texto ≥4,5:1 (1.4.3).
- Reemplaza los emoji 🔍🧠💡: dependen del dispositivo y, para el "cerebro" y la "bombilla", son tópicos de aplicación infantil `[INTERPRETACIÓN]`.

**Progresión: ruta de 5 tramos, sin tono propio**

- Una barra horizontal con **cinco segmentos**; los completados llenos, el actual con contorno y marca, los siguientes vacíos. Etiqueta: "Tramo 2 de 5 · Intermedio".
- Es independiente de la dimensión. No se colorea según la dimensión.
- **Sin números sagrados:** cinco es la cantidad que ya existe en el producto (PRD). No se le da significado simbólico, no se alinea con calendario, direcciones ni colores. La marca no explica "por qué cinco".
- Dentro de cada tramo: "4 de 7 lecturas completadas" (información), sin porcentaje punitivo.
- Nada de jefe/"Boss" con tono de combate en el mapa (PRD F3 dice "Boss 1"); `[HIPÓTESIS A VALIDAR]` mejor "Repaso del tramo". Es una sugerencia de tono, no una restricción de la investigación.

**Al combinar ambos ejes** (tarjeta de lectura): icono de dimensión + etiqueta + "Tramo 2 · Intermedio" como texto simple; sin segundo badge de color.

**Perfil:** tres filas, una por dimensión, con icono + nombre + "N de M lecturas completadas" y barra neutral. El perfil **no** dice "dominio". (H8).

**Qué NO se hace:** colores sagrados, mapeo de niveles a nawales o rumbos, números como 13 o 20, patrones que recuerden trajes, glifos (columnas B/C; línea roja 13.6).

### 3.8 Qué se valida de todo esto

| Qué | Prueba | Umbral sugerido (hipótesis) |
|---|---|---|
| Distinción de dimensiones sin color | 10 personas, capturas en escala de grises: ¿cuál es Literal? | ≥ 9/10 correctas |
| Orden de los cinco nombres | 10 estudiantes ordenan tarjetas | ≥ 8/10 correctas con posición visible |
| Sentir del primer tramo | 6-10 adolescentes: "¿cómo te hace sentir estar aquí?" | Sin respuestas de vergüenza (cualitativo) |
| Glosas | 8 estudiantes explican con sus palabras qué es "Inferencial" | ≥ 6/8 se acercan |

Con tamaños de muestra tan pequeños **no hay significancia estadística**: sirven para detectar problemas gruesos, no para demostrar eficacia.

---

## 4. Principios de diseño (medibles cuando se pueda)

| # | Principio | Medida | Respaldo |
|---|---|---|---|
| 1 | **Comprender primero.** El texto manda; una acción principal por pantalla. | Texto de lectura ≥16 sp (18-20 en primaria), interlineado ≥1,5, 35-60 caracteres por línea, 3 tamaños ajustables. | 13.9 (respaldo débil: tamaños por edad con solo un estudio en papel y hebreo). `[HIPÓTESIS A VALIDAR]` los valores. |
| 2 | **Nunca solo color.** | 100 % de indicadores de nivel con forma + etiqueta; contraste texto ≥4,5:1, componentes ≥3:1. | H20. |
| 3 | **El error informa.** | 0 mensajes con "incorrecto/fallaste/perdiste"; 0 pantallas completas rojas; 0 sonidos de fallo; explicación en 100 % de preguntas. | H19, 13.2. |
| 4 | **Ligera y sin conexión.** | APK <30 MB; lectura y cuestionario sin conexión; funciona en 2 GB de RAM. | H12, H14, PRD sección 6. |
| 5 | **Progreso es información.** | 0 bonificaciones por rapidez; 0 ranking público; cada resultado dice qué se entendió. | H19, 12.1. |
| 6 | **Crece contigo.** | Tres registros de voz; estudiantes de 14-17 años dicen que "es para ellos". | Sección 12 (débil). `[HIPÓTESIS A VALIDAR]` |
| 7 | **Propia y sobria.** | Ningún elemento de las columnas B/C; prueba de control: una tejedora no reconocería diseño ni comunidad. | 9.1, 13.13. Restricción del cliente. |
| 8 | **Movimiento breve y omitible.** | Celebración ≤2 s, respeta "reducir movimiento" (ya existe `useReducedMotion`), sin destellos >3/s. | WCAG 2.3.1 (13.11). |

---

## 5. Identidad visual y verbal inicial (para el siguiente paso)

`[INTERPRETACIÓN]` Resultado de aplicar la columna A, no un diseño final.

- **Concepto:** "leer es entretejer sentido" (13.13): líneas que se cruzan y se apilan en capas. **Aquí solo se usa como estructura abstracta** (capas, cruces simples), sin patrón repetido, sin motivos de traje.
- **Paleta:** del territorio (volcán, lago, bosque nuboso, tierra, verde jade) sin combinaciones asociadas a un traje (13.14). La paleta actual está en `contracts/design-tokens.json`; no se modifica aquí.
- **Personajes:** niñas, niños y adolescentes con ropa de diario; sin figura ancestral; sin trajes (restricción).
- **Mascota:** no se propone. La sección 12 la lista como trampa de categoría (mascota que se entristece). Si el cliente la quiere, que no tenga emociones condicionadas a la conducta y que no use quetzal con bandera o escudo.
- **Nombre:** LectoApp se conserva. No se evaluó disponibilidad de marca (Decreto 57-2000 está en la sección 11; requiere abogado).

---

## 6. Qué no se puede afirmar todavía

- Que LectoApp mejora la comprensión: no hay medición.
- Que los puntos o la tienda motivan: no hay estudio local y H19 señala riesgo.
- Que el tuteo es el trato esperable en el aula guatemalteca: sin datos.
- Que la jerarquía visual ayuda a quien tiene dificultad: sin evidencia.
- Que 7 años es un usuario viable: sin evidencia sobre lectura independiente.
- Que los tres registros de voz son necesarios: es una hipótesis; la alternativa simple es un solo registro cálido y claro.

---

## 7. Tensiones con el PRD que conviene resolver

| PRD | Tensión con la estrategia | Referencia |
|---|---|---|
| F12 Leaderboard nacional (Top 10 + posición) | Choca con "sin ranking público" y con H19. | 12.1.3, 13.3 |
| F10 "Puntos por completar retos, rachas, bonus" | Recompensa esperada por rendir; "bonus" puede implicar velocidad. | H19 |
| F11 Tienda de avatar "con puntos ganados" | Aceptable solo si los puntos no se anuncian como incentivo y no hay pago ni azar. | H12, 13.4 |
| F3 "estilo Duolingo", "Boss" | Referente cuya identidad no se verificó (sección 12); rachas con quejas documentadas [S]. | Sección 12 |
| F4 "Preguntas una por una (no se puede volver atrás)" frente a la app (hay botón "Volver a la pregunta anterior" en el código) | Incoherencia entre PRD y app; para el tono, permitir volver ayuda a no sentir castigo. | `QuizScreen.tsx`, PRD F4 |
| Persona del PRD "Motivación: competir con compañeros" | Contradice no comparar. | 13.3 |

---

## Decisiones que necesito del cliente

1. **Leaderboard (PRD F12):** ¿se elimina, o se reemplaza por algo voluntario y colaborativo (por ejemplo, metas de grupo)? La estrategia asume que no hay ranking público.
2. **Puntos y tienda de avatares:** ¿acepta que los puntos no se anuncien como incentivo por rendir, que no exista compra con dinero ni artículos de rareza o azar, y que la racha (si se queda) perdone automáticamente?
3. **Nombres de niveles:** ¿los cinco nombres de progresión y los tres de comprensión son parte de su estrategia nacional y deben quedar tal cual? Esta estrategia recomienda conservarlos con tres ajustes (3.3). Solo usted puede decir si hay una alternativa que prefiere o si "Supremo" tiene un sentido propio.
4. **Acceso a estudiantes y docentes para pruebas de tono y nombres:** ustedes decidieron no contactar ALMG, tejedoras ni docentes mayas. ¿Se permite hacer pruebas breves (8 a 12 estudiantes y 2-3 docentes de su red) sobre voseo/tuteo, nombres de niveles y mensajes de error? Es otro tipo de contacto: no incluye consulta cultural.
5. **Modelo de acceso y de costo para las familias:** ¿la app será gratuita para el estudiante, y el registro será libre o por institución (pregunta pendiente de AGENTS.md)? Condiciona qué se le puede prometer a la familia y cómo se trata la información de menores.

---

## Decisiones del cliente (30 de noviembre de 2026)

Respuestas a las decisiones de la sección anterior y a la elección de dirección.

| Tema | Decisión | Consecuencia |
|---|---|---|
| **Dirección de identidad** | **Margen** («Lee con lápiz»): leer es conversar con el texto, con mascota LectoBot | Se construye el sistema de la Fase 4 desde [`direcciones/direccion-2-margen.md`](direcciones/direccion-2-margen.md) |
| **Leaderboard (PRD F12)** | Reemplazar por **metas de grupo** voluntarias y colaborativas | F12 sale del alcance como ranking público. Hay que reescribir F12 y la persona «competir con compañeros» en el PRD |
| **Puntos y tienda** | Se aceptan las reglas: sin compra con dinero, sin rareza ni azar, sin trajes, puntos no anunciados como incentivo por rendir, racha con perdón automático | El texto «Aprueba con 70% o más para ganar puntos» se reescribe |
| **Nombres de niveles** | Conservar los cinco de progresión y los tres de comprensión, con tres ajustes (el nivel nombra el tramo; se muestra «2 de 5»; la progresión no comparte color con la comprensión) | Cambios solo de cadenas y componentes; cero cambios en backend |
| **Revisión cultural externa** | No se contactará a nadie | La identidad se limita a la columna A |
| **Dependencias de mobile** | Se autorizó `expo-font` y `react-native-svg` | Versiones que recomienda SDK 54 |
| **Fuentes** | Se autorizó descargar Atkinson Hyperlegible (Regular y Bold) y Patrick Hand | Registradas en [`licencias-y-activos.md`](licencias-y-activos.md) |

**Sigue abierta:** la pregunta 4 (pruebas breves con estudiantes y docentes de la red del cliente) y la 5 (modelo de acceso y costo para las familias, registro libre o por institución). Todas las pruebas que propone la dirección elegida (grises, daltonismo, «¿marcas algo cuando lees?», LectoBot con 14-17 años) **siguen sin hacerse**.
