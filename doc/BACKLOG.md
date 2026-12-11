# BACKLOG — ProyectADO

## 1. Introducción

Este documento recoge la planificación del desarrollo de ProyectADO.

El backlog organiza las funcionalidades y tareas necesarias para construir la plataforma, estableciendo prioridades, dependencias y criterios de aceptación.

El Coordinator será responsable de organizar las tareas y asignarlas a los agentes correspondientes.

Los agentes trabajadores ejecutarán exclusivamente las tareas asignadas.

## 2. Organización del backlog

Las tareas se distribuirán en siete fases:

| Fase | Nombre | Objetivo |
|---|---|---|
| 1 | Preparación | Definir y preparar el proyecto. |
| 2 | Usuarios | Implementar cuentas y perfiles. |
| 3 | Foro | Implementar publicaciones. |
| 4 | Interacción | Añadir respuestas, votos y favoritos. |
| 5 | Categorías | Organizar las conversaciones. |
| 6 | Moderación | Incorporar herramientas de administración. |
| 7 | Finalización | Pruebas, documentación y revisión. |

## 3. Prioridades

Se utilizarán tres niveles:

- **P0 — Crítica:** imprescindible para el funcionamiento de la primera versión.
- **P1 — Alta:** necesaria para completar las funcionalidades principales.
- **P2 — Media:** mejora la experiencia y completa la plataforma.

## 4. Estados de las tareas

Cada tarea tendrá uno de los siguientes estados:

- `PENDING`: pendiente.
- `IN_PROGRESS`: en desarrollo.
- `REVIEW`: pendiente de revisión.
- `BLOCKED`: bloqueada.
- `COMPLETED`: completada técnicamente.

El Coordinator será responsable de actualizar el estado técnico de las tareas.

El cierre definitivo de las incidencias en GitHub corresponderá al usuario.

---

# FASE 1 — Preparación del proyecto

**Objetivo:** establecer las bases del proyecto antes de comenzar el desarrollo.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-001 | Definir los requisitos funcionales iniciales. | P0 | PENDING |
| ADO-002 | Definir la arquitectura técnica. | P0 | PENDING |
| ADO-003 | Seleccionar las tecnologías. | P0 | PENDING |
| ADO-004 | Diseñar el modelo de datos. | P0 | PENDING |
| ADO-005 | Definir la estructura general de la aplicación. | P0 | PENDING |
| ADO-006 | Preparar el entorno de desarrollo. | P0 | PENDING |
| ADO-007 | Establecer las normas de desarrollo y coordinación. | P0 | PENDING |

**Criterios de aceptación:**

- La arquitectura está definida y aprobada.
- Las tecnologías están seleccionadas.
- El modelo de datos está documentado.
- El entorno de desarrollo está preparado.
- Los agentes conocen sus responsabilidades.

---

# FASE 2 — Gestión de usuarios

**Objetivo:** implementar el sistema de cuentas y perfiles.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-008 | Implementar el registro de usuarios. | P0 | PENDING |
| ADO-009 | Implementar el inicio de sesión. | P0 | PENDING |
| ADO-010 | Implementar el cierre de sesión. | P0 | PENDING |
| ADO-011 | Gestionar las sesiones de usuario. | P0 | PENDING |
| ADO-012 | Crear el perfil de usuario. | P0 | PENDING |
| ADO-013 | Permitir modificar los datos del perfil. | P1 | PENDING |
| ADO-014 | Permitir configurar el avatar. | P1 | PENDING |
| ADO-015 | Implementar la visualización de perfiles públicos. | P1 | PENDING |

**Criterios de aceptación:**

- Los usuarios pueden registrarse e iniciar sesión.
- Las sesiones funcionan correctamente.
- Cada usuario dispone de un perfil.
- Los usuarios pueden modificar sus propios datos.
- La información privada está protegida.

---

# FASE 3 — Sistema principal del foro

**Objetivo:** implementar la funcionalidad central de ProyectADO.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-016 | Crear la estructura de publicaciones. | P0 | PENDING |
| ADO-017 | Implementar la creación de publicaciones. | P0 | PENDING |
| ADO-018 | Implementar la visualización de publicaciones. | P0 | PENDING |
| ADO-019 | Implementar la edición de publicaciones propias. | P0 | PENDING |
| ADO-020 | Implementar la eliminación de publicaciones propias. | P0 | PENDING |
| ADO-021 | Mostrar el autor de cada publicación. | P0 | PENDING |
| ADO-022 | Mostrar la fecha de creación y modificación. | P1 | PENDING |
| ADO-023 | Implementar el listado de publicaciones recientes. | P0 | PENDING |
| ADO-024 | Implementar la navegación entre publicaciones. | P1 | PENDING |

**Criterios de aceptación:**

- Los usuarios pueden crear publicaciones.
- Las publicaciones se muestran correctamente.
- Cada publicación identifica a su autor.
- Los usuarios solo pueden modificar o eliminar sus propias publicaciones.
- Las publicaciones pueden consultarse desde el foro.

---

# FASE 4 — Interacción entre usuarios

**Objetivo:** permitir que los miembros participen activamente en las conversaciones.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-025 | Crear la estructura de respuestas. | P0 | PENDING |
| ADO-026 | Implementar respuestas a publicaciones. | P0 | PENDING |
| ADO-027 | Implementar la edición de respuestas propias. | P1 | PENDING |
| ADO-028 | Implementar la eliminación de respuestas propias. | P1 | PENDING |
| ADO-029 | Mostrar las respuestas de cada publicación. | P0 | PENDING |
| ADO-030 | Implementar votos positivos. | P1 | PENDING |
| ADO-031 | Implementar votos negativos. | P1 | PENDING |
| ADO-032 | Evitar votos duplicados. | P1 | PENDING |
| ADO-033 | Implementar publicaciones favoritas. | P1 | PENDING |
| ADO-034 | Crear el apartado de favoritos del usuario. | P1 | PENDING |

**Criterios de aceptación:**

- Los usuarios pueden responder a publicaciones.
- Las respuestas están asociadas a su autor.
- Las votaciones se registran correctamente.
- No se permiten votos duplicados del mismo usuario sobre el mismo contenido.
- Cada usuario puede gestionar sus favoritos.

---

# FASE 5 — Organización mediante categorías

**Objetivo:** organizar las conversaciones para facilitar la navegación.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-035 | Definir las categorías iniciales. | P1 | PENDING |
| ADO-036 | Implementar la gestión de categorías. | P1 | PENDING |
| ADO-037 | Asociar publicaciones a categorías. | P0 | PENDING |
| ADO-038 | Mostrar publicaciones por categoría. | P1 | PENDING |
| ADO-039 | Implementar filtros por categoría. | P2 | PENDING |

**Categorías propuestas:**

- Música.
- Actuaciones.
- Debates.
- Teorías y análisis.
- Noticias.
- Off-topic.

Las categorías definitivas podrán modificarse durante el desarrollo.

**Criterios de aceptación:**

- Las publicaciones pueden asociarse a una categoría.
- Las categorías se muestran correctamente.
- Los usuarios pueden consultar publicaciones de una categoría concreta.

---

# FASE 6 — Moderación y administración

**Objetivo:** proporcionar herramientas para mantener el orden y la seguridad de la comunidad.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-040 | Definir roles y permisos. | P0 | PENDING |
| ADO-041 | Implementar permisos de administrador. | P0 | PENDING |
| ADO-042 | Implementar permisos de moderador. | P1 | PENDING |
| ADO-043 | Permitir moderar publicaciones. | P1 | PENDING |
| ADO-044 | Permitir moderar respuestas. | P1 | PENDING |
| ADO-045 | Gestionar usuarios y sus permisos. | P1 | PENDING |
| ADO-046 | Implementar herramientas básicas de moderación. | P1 | PENDING |

**Criterios de aceptación:**

- Existen roles diferenciados.
- Los permisos se aplican correctamente.
- Los moderadores pueden gestionar contenido según sus permisos.
- Los usuarios normales no pueden ejecutar acciones administrativas.

---

# FASE 7 — Pruebas y finalización

**Objetivo:** verificar que la primera versión funciona correctamente y está preparada para su entrega.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| ADO-047 | Crear pruebas de autenticación y perfiles. | P0 | PENDING |
| ADO-048 | Crear pruebas del sistema de publicaciones e interacciones. | P0 | PENDING |
| ADO-049 | Realizar pruebas funcionales y de seguridad. | P0 | PENDING |
| ADO-050 | Revisar documentación y preparar la entrega. | P0 | PENDING |

**Criterios de aceptación:**

- Las funcionalidades principales superan las pruebas.
- No existen errores críticos conocidos.
- Se ha comprobado el funcionamiento de los permisos.
- La documentación está actualizada.
- El Coordinator ha revisado y aceptado el resultado.

---

## 5. Dependencias entre fases

El desarrollo seguirá el siguiente orden general:

1. Preparación del proyecto.
2. Gestión de usuarios.
3. Sistema principal del foro.
4. Interacción entre usuarios.
5. Organización mediante categorías.
6. Moderación y administración.
7. Pruebas y finalización.

Algunas tareas podrán adelantarse si sus dependencias están resueltas y el Coordinator lo autoriza.

## 6. Organización mediante agentes

La distribución inicial de responsabilidades será:

| Agente | Responsabilidades |
|---|---|
| Coordinator | Planificación, asignación y supervisión. |
| Frontend Developer | Interfaces, páginas, componentes y navegación. |
| Backend & Data Developer | Usuarios, datos, lógica y servicios. |
| QA & Documentation | Pruebas, revisiones y documentación. |

El Coordinator decidirá qué agente debe encargarse de cada issue y podrá dividir tareas cuando sea necesario.

## 7. Futuras ampliaciones

Las siguientes funcionalidades quedan fuera del backlog inicial y no deben implementarse sin una nueva planificación:

- Sistema de notificaciones.
- Mensajería privada.
- Seguimiento de usuarios.
- Sistema de reputación.
- Catálogo musical.
- Reviews de canciones y álbumes.
- Análisis de letras y videoclips.
- Integración con servicios musicales externos.
- Funcionalidades basadas en inteligencia artificial.

Estas ideas podrán convertirse en nuevos issues cuando se decida ampliar ProyectADO.

## 8. Normas de mantenimiento del backlog

- Toda funcionalidad nueva debe tener un issue.
- Cada issue debe disponer de criterios de aceptación.
- No se deben implementar tareas fuera del alcance autorizado.
- El Coordinator debe revisar las dependencias.
- Los agentes deben informar de los problemas encontrados.
- Las tareas no se considerarán completadas hasta superar la revisión correspondiente.
- El usuario mantiene el control sobre GitHub y el cierre de las incidencias.

---

**Fin del documento BACKLOG.md**s