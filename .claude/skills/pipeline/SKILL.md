---
name: pipeline
description: Orquesta el pipeline de 6 subagentes (especificador → codificador → limpiador → arquitecto → hardener → qa) para implementar un feature o cambio de lógica de negocio de LectoApp.
argument-hint: "<descripción de la tarea o ítem de docs/TASKS.md>"
disable-model-invocation: true
---

# Pipeline de desarrollo

Tarea: $ARGUMENTS

Eres el orquestador. Cada subagente arranca sin memoria de los demás: pásale de forma explícita, en su
prompt, el output completo de la fase anterior, junto con los paths de archivo relevantes y el paquete
(`backend/`, `admin/`, `mobile/`).

1. **especificador**: produce la especificación. Si tiene "Preguntas abiertas" que bloquean, detente y
   pregúntale al usuario antes de seguir.
2. **codificador**: recibe la especificación completa e implementa con TDD. Guarda el conteo de tests que reporta.
3. **limpiador**: recibe la lista de archivos tocados. El conteo de tests no debe bajar.
4. **arquitecto**: solo si el cambio toca más de un módulo o introduce un patrón nuevo; si no, sáltalo y dilo.
5. **hardener**: solo sobre lógica de negocio no trivial (services, cálculos, umbrales, autorización).
6. **qa**: recibe la especificación original y la lista de archivos. Es el gate final.

Si `qa` responde **RECHAZADO**, devuelve cada ítem al agente que indica, con el reporte de qa como input,
y vuelve a correr `qa`. Máximo 2 vueltas; después, reporta el estado al usuario en vez de seguir iterando.

Al terminar, resume para el usuario: archivos cambiados, tests agregados, veredicto de qa con la evidencia
de los comandos y cualquier bug real o decisión pendiente que hayan reportado los agentes.
