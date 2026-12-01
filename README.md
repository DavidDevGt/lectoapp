<div align="center">

# LectoApp
### Plataforma educativa gamificada de comprensión lectora

[![CI](https://github.com/DavidDevGt/lectoapp/actions/workflows/ci.yml/badge.svg)](https://github.com/DavidDevGt/lectoapp/actions/workflows/ci.yml)
![Tests](https://img.shields.io/badge/tests-797%20passing-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.13-5fa04e?logo=node.js&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?logo=postgresql&logoColor=white)

Lecturas y cuestionarios por niveles de comprensión para estudiantes de Guatemala, con autonomía editorial total para el equipo docente, IA local para asistir la redacción de preguntas y una app móvil que funciona sin conexión.

[Producto](#producto) · [Estado](#estado-del-proyecto) · [Arquitectura](#arquitectura) · [Decisiones](#decisiones-de-arquitectura) · [Seguridad](#seguridad) · [Calidad](#calidad) · [Inicio rápido](#inicio-rápido) · [Documentación](#documentación)

</div>

---

## Producto

En Guatemala, saber leer no basta para comprender. En la evaluación regional ERCE 2019, el 60,7 % de los estudiantes de 3.º de primaria quedó en el nivel más bajo de lectura, y en 6.º ese nivel pasó de 20,5 % (2013) a 38,8 % (2019). En Graduandos 2024, el 64,47 % no alcanzó el logro en Lectura (DIGEDUCA-MINEDUC; fuentes y límites en [`docs/brand/investigacion.md`](docs/brand/investigacion.md)).

LectoApp ataca esa brecha con cuatro apuestas de producto:

| Apuesta | Qué significa en el sistema |
|---|---|
| **Autonomía editorial total** | El equipo docente crea, revisa y publica lecturas y preguntas desde el panel, sin desarrolladores. Es la razón de existir del proyecto. |
| **Progresión pedagógica** | Cada pregunta mide una dimensión: *Literal*, *Inferencial* o *Crítico*. El estudiante avanza de Principiante a Supremo. |
| **Retención** | Puntos, racha diaria y retroalimentación inmediata. |
| **Acceso real** | Pensada para Android de gama baja (2 GB de RAM), con lectura y cuestionarios sin conexión y objetivo de accesibilidad WCAG 2.2 AA. |

---

## Estado del proyecto

| Componente | Estado | Detalle |
|---|---|---|
| Backend (`backend/`) | ✅ MVP | API REST, auth, lecturas, preguntas, progreso, sincronización, métricas |
| Panel admin (`admin/`) | ✅ MVP | Gestión editorial, vista previa, dashboard |
| App móvil (`mobile/`) | ✅ MVP | Ruta de lectura, lector, cuestionario, perfil, motor offline-first, mascota LectoBot |
| IA local (`backend/src/modules/ai`) | 🚧 En curso | Generación de preguntas con Ollama; síncrona, sin cola (ADR-008) |
| Gamificación avanzada | 🔲 Fase 3 | Avatar, tienda, ranking, notificaciones. El esquema ya existe; no hay lógica |
| Redis y cola de jobs | 🔲 Diferido | Sin consumidor real hoy (ADR-009) |
| Despliegue en producción | ⏸ Bloqueado | Hosting y presupuesto pendientes del cliente; lineamientos de privacidad de menores sin consultar |

El detalle por sprint está en [`docs/TASKS.md`](docs/TASKS.md).

---

## Arquitectura

LectoApp es un **monolito modular** con dos clientes y una frontera de red mínima. La decisión de no usar microservicios es deliberada (equipo pequeño, un solo despliegue); los módulos tienen límites claros para que extraer uno sea un refactor y no una reescritura.

### 1. Contexto del sistema

```mermaid
flowchart LR
    estudiante(["Estudiante<br/>(Android, a veces sin red)"])
    docente(["Docente / Editor<br/>(navegador)"])

    subgraph lectoapp ["LectoApp"]
        mobile["App móvil<br/>Expo + React Native"]
        admin["Panel admin<br/>React + Vite"]
        api["API REST<br/>Node + Express"]
    end

    ollama["Ollama<br/>LLM local"]

    estudiante --> mobile
    docente --> admin
    mobile -->|"HTTPS · REST"| api
    admin -->|"HTTPS · REST"| api
    api -->|"HTTP interno"| ollama
```

No hay servicios de terceros en el camino crítico: la IA corre en infraestructura propia (ADR-008) y las imágenes en disco propio (ADR-007).

### 2. Contenedores y frontera de red

Caddy es el **único** servicio con puertos publicados. Todo lo demás vive en la red interna de Docker.

```mermaid
flowchart TB
    internet(["Internet"])

    subgraph host ["Host Docker"]
        caddy["Caddy 2<br/>TLS automático · HSTS<br/>:80 / :443"]

        subgraph interna ["Red interna (sin puertos publicados)"]
            nginx["nginx (contenedor admin)<br/>sirve la SPA<br/>proxy de /api y /uploads"]
            backend["Backend<br/>Express :3000"]
            postgres[("PostgreSQL 16")]
            ollama["Ollama :11434"]
            uploads[/"Volumen uploads"/]
        end
    end

    internet -->|"HTTPS"| caddy
    caddy -->|"HTTP"| nginx
    nginx -->|"/api · /uploads"| backend
    backend --> postgres
    backend --> ollama
    backend --> uploads
```

Decisiones de esta topología (ver `compose.yml` y `Caddyfile`):

- Postgres y Ollama no se publican: Ollama no tiene autenticación y Postgres guarda datos de menores.
- Un solo origen público: el panel no necesita CORS y la cookie de refresh es *same-site*.
- `X-Forwarded-For` se **reemplaza** en Caddy (no se acumula) y Express confía en exactamente 2 saltos (`TRUST_PROXY_HOPS=2`), nunca en `true`, para que un cliente no pueda falsear su IP y esquivar el rate limiting.
- La app móvil habla con la misma API por HTTPS; en builds de release la URL es obligatoria y debe ser HTTPS.

### 3. Backend: capas y módulos

Cada petición atraviesa siempre la misma tubería; la lógica de negocio vive solo en los servicios.

```mermaid
flowchart LR
    req(["Request"]) --> sec["helmet · cors<br/>rate limiter"]
    sec --> auth["Auth JWT<br/>+ RBAC"]
    auth --> val["Validador Zod"]
    val --> ctrl["Controller<br/>solo HTTP"]
    ctrl --> svc["Service<br/>reglas de negocio"]
    svc --> prisma[("Prisma → PostgreSQL")]
    svc -.->|"puerto"| storage["StorageProvider"]
    svc -.->|"fetch"| llm["Ollama"]
    svc --> res(["Response<br/>success · data · error · meta"])
```

Todo endpoint responde con el sobre `{ success, data, error, meta? }` y nunca devuelve trazas de pila.

| Módulo | Ruta | Responsabilidad |
|---|---|---|
| `auth` | `/api/auth` | Registro, login, rotación de refresh token, bloqueo de cuenta |
| `readings` | `/api/readings` | CRUD editorial; publicar exige **≥ 5 preguntas aprobadas** |
| `questions` | `/api/readings/:id/questions` | Preguntas por lectura, estados `DRAFT` / `APPROVED` |
| `progress` | `/api/progress` | Califica en el servidor, puntos, racha, subida de nivel |
| `sync` | `/api/sync` | Contenido delta para el modo offline |
| `users` · `stats` | `/api/users` · `/api/stats` | Gestión de usuarios y métricas del dashboard |
| `media` | `/api/media` | Subida de imágenes tras la interfaz `StorageProvider` |
| `ai` | `/api/ai` | Generación de preguntas con Ollama, siempre como borrador |

### 4. Flujo crítico: un intento sin conexión

El servidor es la única fuente de verdad: el celular **nunca califica ni suma puntos**. Un intento queda pendiente hasta que el servidor responde, y reenviarlo no lo duplica.

```mermaid
sequenceDiagram
    autonumber
    actor E as Estudiante
    participant M as App móvil
    participant DB as SQLite local
    participant A as API
    participant P as PostgreSQL

    E->>M: Responde el cuestionario (sin red)
    M->>DB: Guarda el intento en la bandeja de salida con clientAttemptId
    M-->>E: Muestra "pendiente de calificar"

    Note over M,A: Vuelve la conexión
    M->>A: POST /api/progress/submit (clientAttemptId)
    A->>P: Busca un intento previo con ese clientAttemptId
    alt Ya existía
        A-->>M: Devuelve el resultado guardado (idempotente)
    else Es nuevo
        A->>A: Califica, aplica la regla de 70 %
        A->>P: Intento, progreso, puntos, racha y nivel en una transacción
        A-->>M: Resultado, recompensas y subida de nivel
    end
    M->>DB: Marca el intento como calificado
    M->>A: GET /api/sync/content?since=...
    A-->>M: Lecturas nuevas o modificadas
    M->>DB: Actualiza el contenido local
```

### 5. Modelo de datos

```mermaid
erDiagram
    USER ||--o{ REFRESH_TOKEN : tiene
    USER ||--o{ READING : redacta
    USER ||--o{ QUIZ_ATTEMPT : realiza
    USER ||--o{ STUDENT_PROGRESS : acumula
    USER ||--o{ USER_AVATAR_ITEM : posee
    READING ||--o{ QUESTION : contiene
    READING ||--o{ QUIZ_ATTEMPT : recibe
    READING ||--o{ STUDENT_PROGRESS : mide
    AVATAR_ITEM ||--o{ USER_AVATAR_ITEM : se_entrega_como

    USER {
        string id PK
        enum role "STUDENT o ADMIN"
        enum currentLevel "Principiante a Supremo"
        int totalPoints
        int streak
        datetime lockedUntil
    }
    READING {
        string id PK
        enum status "DRAFT, PUBLISHED o ARCHIVED"
        enum progressionLevel
        enum comprehensionLevel
    }
    QUESTION {
        string id PK
        enum type
        enum status "DRAFT o APPROVED"
        int order
    }
    QUIZ_ATTEMPT {
        string id PK
        float percentage
        boolean passed "porcentaje mayor o igual a 70"
        string clientAttemptId "unico por usuario"
    }
    STUDENT_PROGRESS {
        string id PK
        float bestScore
        int attempts
        boolean completed
    }
```

Las restricciones de integridad importan más que los campos: `(userId, clientAttemptId)` es único (idempotencia offline) y `(userId, readingId)` es único en `StudentProgress`. Detalle completo en [`docs/data-model.md`](docs/data-model.md).

### 6. Cliente móvil

```mermaid
flowchart TB
    ui["Pantallas y componentes<br/>FlatList · LectoBot"]
    ctx["Context API<br/>Auth · Sync"]
    sync["Motor de sincronización<br/>push de bandeja · pull delta"]
    store[("SQLite<br/>lecturas, progreso, bandeja")]
    http["api/http.ts<br/>timeout · refresh · errores tipados"]
    secure[("expo-secure-store<br/>tokens")]
    api["API REST"]

    ui --> ctx
    ctx --> sync
    ctx --> http
    sync --> store
    sync --> http
    http --> secure
    http --> api
```

Todo el HTTP pasa por un único cliente (`src/api/http.ts`) que maneja timeout, rotación del refresh token y errores tipados. Sin librerías de estado global.

---

## Decisiones de arquitectura

Registro completo con razones y costos en [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

| ADR | Decisión | Por qué | Costo asumido |
|---|---|---|---|
| 001 | Monolito modular | Equipo pequeño, un solo despliegue | Un único punto de falla en ejecución |
| 002 | PostgreSQL | Datos relacionales: lectura → pregunta → intento → progreso | — |
| 003 | JWT con rotación de refresh token | Cliente móvil sin estado; la rotación detecta robo | Revocar un access token exige esperar su expiración (15 min) |
| 004 | React Native con Expo | Un solo lenguaje y contratos de tipos compartidos | Menos rendimiento que nativo en gama baja |
| 005 | Prisma | Tipos generados desde el esquema, migraciones declarativas | Dependencia del generador |
| 006 | REST | Endpoints predecibles, caché HTTP | — |
| 007 | Almacenamiento local detrás de `StorageProvider` | 100 % self-hosted | Migrar a S3 o GCS es un cambio de implementación, no de servicio |
| 008 | IA con Ollama | Privacidad total, costo cero por token | Generación síncrona: la petición espera la inferencia (corte a 120 s) |
| 009 | Redis diferido | Ningún caso de uso en Fase 1 | Rehacer la decisión al llegar la cola de IA |

Dos reglas transversales del proyecto:

- **Humano en el circuito:** todo lo generado por IA nace en `DRAFT` y requiere aprobación explícita.
- **Contratos como fuente única:** `contracts/api.contract.json` (API) y `contracts/design-tokens.json` (diseño) alimentan a los tres paquetes; los tokens se generan, no se editan a mano.

### Riesgos conocidos

| Riesgo | Mitigación hoy | Pendiente |
|---|---|---|
| IA síncrona bloquea una petición hasta 120 s | Rate limit de 3 por minuto y fallback de edición manual | Cola con reintentos al introducir Redis |
| Punto único de falla del monolito | Reinicio automático de contenedores | Decidir hosting con redundancia |
| Datos de menores | Sin puertos publicados, TLS, mínimo de datos personales | Consultar lineamientos de MINEDUC |
| Rendimiento en gama baja | `FlatList`, animaciones con driver nativo | Medición sistemática en más dispositivos |

---

## Modelo pedagógico

| Nivel de comprensión | Qué evalúa |
|---|---|
| **Literal** | Información explícita: personajes, lugares, secuencia |
| **Inferencial** | Lo implícito: causas, intenciones, conclusiones |
| **Crítico** | Evaluar al autor, juzgar argumentos y opinar con fundamento |

**Reglas de negocio** (viven en `backend/src/modules/progress/progress.service.ts`):

- Un cuestionario se aprueba con **≥ 70 %**, y entonces la lectura cuenta como completada.
- El estudiante debe completar todas las lecturas de su nivel para subir al siguiente: Principiante → Intermedio → Avanzado → Experto → Supremo.
- Se otorgan **100 puntos** la primera vez que se completa una lectura; reintentar no suma.
- La racha cuenta días calendario consecutivos con actividad.
- Una lectura solo se publica con al menos 5 preguntas aprobadas.

> Pendiente de decisión del cliente: si el umbral de 70 % debe ser configurable y si el registro de estudiantes es libre o por institución.

---

## Seguridad

Plan completo y estado en [`docs/SEC_IMPLEMENTATION.md`](docs/SEC_IMPLEMENTATION.md).

| Capa | Control |
|---|---|
| Borde | TLS automático con Caddy, HSTS de un año, sin cabecera `Server`, único servicio con puertos publicados |
| Sesión | Access token de 15 min y refresh de 7 días con rotación y detección de reutilización. El panel lo recibe en cookie `HttpOnly`; el móvil lo guarda en `expo-secure-store` (Android Keystore / iOS Keychain) |
| Fuerza bruta | Bloqueo de cuenta de 15 min tras 5 intentos fallidos; sin enumeración de usuarios |
| Rate limiting | General, y específico en login (10/min), registro (5/min), subida (20/min) e IA (3/min) |
| Entrada | Validación con Zod en la frontera; el HTML se elimina de todo contenido editorial antes de persistir |
| Archivos | Validación por firma binaria real (*magic bytes*), nombres UUID, escritura exclusiva contra sobrescritura |
| Secretos | Solo en `.env`, nunca versionado; el arranque falla si faltan |
| Hooks y CI | Lint antes de cada commit; lint, pruebas con umbral de cobertura y build en cada PR |

---

## Calidad

| Paquete | Pruebas | Qué cubre |
|---|---|---|
| `backend/` | 329 en 28 archivos | Servicios, rutas, validadores, middleware, contrato |
| `admin/` | 256 en 39 archivos | Componentes, páginas, accesibilidad con axe-core |
| `mobile/` | 212 en 28 suites | Componentes, pantallas, motor offline, cliente HTTP |

**Puertas de calidad:**

- `pnpm check` en `backend/` y `admin/` equivale al CI: lint, pruebas con cobertura y build. En `admin/` suma presupuesto de tamaño de bundle y Storybook.
- En `mobile/` la puerta es `pnpm typecheck && pnpm test`.
- Hook de `pre-commit` (husky + lint-staged): ESLint sobre los archivos `.ts` y `.tsx` en staging de `backend/` y `admin/`.
- Los colores literales fuera de la capa de tokens fallan las pruebas.

---

## Estructura del repositorio

Cada paquete tiene su propio `package.json` y lockfile; **no hay workspace raíz**. El `package.json` de la raíz existe solo para los hooks de git.

```text
.
├── backend/        API REST: Node 22, Express 4, Prisma 5, Zod 3
│   ├── prisma/       Esquema, migraciones y seed
│   ├── src/
│   │   ├── config/     Variables de entorno (Zod), logger, base de datos
│   │   ├── middleware/ Auth, validación, rate limiting, subida de archivos
│   │   ├── modules/    auth · readings · questions · progress · sync · users · stats · media · ai
│   │   └── shared/     Errores de dominio, StorageProvider, sanitización
│   └── tests/
├── admin/          Panel editorial: React 18, Vite 5, TanStack Query, Zustand (solo sesión)
├── mobile/         App del estudiante: Expo SDK 54, Context API, SQLite
│   └── src/        api · components · context · navigation · offline · screens · theme
├── contracts/      Fuente única: contrato de la API y tokens de diseño
├── docs/           Producto, arquitectura, seguridad, API, datos y marca
├── portfolio/      Landing estática de presentación
├── compose.yml     Stack completo: Caddy, panel, API, Postgres, Ollama
└── Caddyfile       Borde público y TLS
```

---

## Inicio rápido

**Requisitos:** Node ≥ 22.13, `pnpm` y Docker. Usa siempre `pnpm` (y `pnpm exec`), nunca npm ni yarn.

### Opción A: stack completo en Docker

Levanta Caddy, panel, API, Postgres y Ollama tal como irían en producción.

```bash
cp .env.example .env     # define POSTGRES_PASSWORD, JWT_ACCESS_SECRET y JWT_REFRESH_SECRET
docker compose up -d --build
# Panel: https://localhost  (certificado interno de Caddy)
```

Los secretos se generan con `openssl rand -base64 48`. Variantes con Ollama externo o en el host: `compose.override.external-ollama.yml` y `compose.override.baremetal-ollama.yml`.

### Opción B: desarrollo por paquete

Postgres **no** publica su puerto al host a propósito (ver *Frontera de red*). Para desarrollar, levanta una base local solo en loopback:

```bash
docker run -d --name lectoapp-dev-db -p 127.0.0.1:5432:5432 \
  -e POSTGRES_USER=lectoapp -e POSTGRES_PASSWORD=dev_local -e POSTGRES_DB=lectoapp \
  postgres:16-alpine
```

```bash
# Backend  → http://localhost:3000
cd backend
cp .env.example .env     # ajusta DATABASE_URL y los secretos JWT
pnpm install
pnpm exec prisma generate
pnpm exec prisma migrate dev
pnpm exec prisma db seed
pnpm dev

# Panel admin  → http://localhost:5173  (el proxy de Vite reenvía /api)
cd admin && pnpm install && pnpm dev

# App móvil  → Expo Go
cd mobile && pnpm install && pnpm start
```

En desarrollo, la app móvil deduce la IP del servidor Metro para alcanzar tu API por WiFi; en builds de release `EXPO_PUBLIC_API_URL` es obligatoria (valores por perfil en `mobile/eas.json`).

### Verificación

```bash
cd backend && pnpm check                  # lint + test + build (equivale a CI)
cd admin   && pnpm check                  # lint + test + build + presupuesto de bundle
cd mobile  && pnpm typecheck && pnpm test
```

Corre las verificaciones de a un paquete: en paralelo saturan la máquina y producen falsos timeouts.

---

## Documentación

| Documento | Contenido |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | Qué se construye y por qué |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | ADRs, flujos, escalabilidad, riesgos y topología |
| [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) | Nombres y patrones de código |
| [`docs/TECHSTACK.md`](docs/TECHSTACK.md) | Versiones y librerías prohibidas |
| [`docs/SEC_IMPLEMENTATION.md`](docs/SEC_IMPLEMENTATION.md) | Plan de seguridad |
| [`docs/api-reference.md`](docs/api-reference.md) | Referencia de endpoints |
| [`docs/data-model.md`](docs/data-model.md) | Modelo de datos |
| [`docs/TASKS.md`](docs/TASKS.md) | Estado actual y bitácora de sprints |
| [`docs/brand/`](docs/brand/) | Estrategia de marca y sistema de diseño |
| [`AGENTS.md`](AGENTS.md) | Reglas para agentes de IA que trabajan en el repo |

La landing de [`portfolio/`](portfolio/) presenta el sistema; ábrela con `portfolio/index.html`.

---

## Licencia

Proyecto desarrollado con fines educativos y de portafolio técnico.
