# Licencias y procedencia de activos

Regla del proyecto: **ningún activo entra al repo sin licencia clara y procedencia registrada aquí.**
Este archivo se actualiza en el mismo commit que agrega un activo.

## Tipografías

| Archivo | Familia | Licencia | Autoría | Origen | SHA-256 | Bytes |
|---|---|---|---|---|---|---|
| `mobile/assets/fonts/AtkinsonHyperlegible-Regular.ttf` (copia en `admin/public/fonts/`) | Atkinson Hyperlegible | SIL OFL 1.1 | Braille Institute of America, Inc. (2020) | `github.com/google/fonts` → `ofl/atkinsonhyperlegible/` | `7fb917c89019896d0b52ee84b7cbb3304c18cb90b19a62f5e32712bd23e97669` | 54.348 |
| `mobile/assets/fonts/AtkinsonHyperlegible-Bold.ttf` (copia en `admin/public/fonts/`) | Atkinson Hyperlegible | SIL OFL 1.1 | Braille Institute of America, Inc. (2020) | `github.com/google/fonts` → `ofl/atkinsonhyperlegible/` | `5a3b0c8cc8ca545155150b4512a1fa248298df121c50d6557e651e61fbdab92f` | 55.256 |
| `mobile/assets/fonts/PatrickHand-Regular.ttf` (copia en `admin/public/fonts/`) | Patrick Hand | SIL OFL 1.1 | Patrick Wagesreiter (2010-2012) | `github.com/google/fonts` → `ofl/patrickhand/` | `0f173b3e6cb6d1af25babf7f0057c5ac4ee11f9992b0469bb817e967ef4ad0fc` | 214.772 |

- **Descargadas el 30-nov-2026** de la rama `main` de `google/fonts` (commit `3be84ecb1cb6f259e6766badc72d86fcb28f5232`), con autorización expresa del cliente.
- **Texto de las licencias:** [`fuentes-licencias/OFL-AtkinsonHyperlegible.txt`](fuentes-licencias/OFL-AtkinsonHyperlegible.txt) y [`fuentes-licencias/OFL-PatrickHand.txt`](fuentes-licencias/OFL-PatrickHand.txt). **Ninguna de las dos declara «Reserved Font Name»**, así que se pueden empaquetar sin restricciones de nombre. La OFL 1.1 permite incrustarlas en una aplicación y en un sitio, pero **no** venderlas ni redistribuirlas por separado.
- **Peso total:** 324.376 bytes (≈ 316,8 KiB) por superficie.
- **Se usa la Atkinson estática (Regular y Bold), no la variable «Next»,** porque las fuentes variables en Expo SDK 54 no están confirmadas en dispositivo (investigación, H21).
- **Patrick Hand solo trae un peso (400).** No se le aplica `fontWeight`: Android simularía una negrita sintética.
- **No se afirma que ninguna de estas fuentes ayude con la dislexia** (investigación, H18).

## Logotipos, íconos, mascota e ilustración

*(se completa a medida que se producen; cada fila indica autoría y si se usó alguna herramienta generativa)*

| Activo | Autoría | Herramienta | Licencia | Estado |
|---|---|---|---|---|
| — | — | — | — | pendiente |

**Criterio:** los activos gráficos de LectoApp son de **autoría propia**, dibujados como vector (SVG) por el equipo del proyecto. No se usan fotos, ilustraciones, íconos ni patrones de terceros. El nombre «LectoApp», el logotipo y el nombre de la mascota («LectoBot») **no han pasado búsqueda de anterioridades**; requieren revisión de un abogado antes de registrarse (Decreto 57-2000, art. 20).
