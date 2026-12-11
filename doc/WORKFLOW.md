# Flujo de trabajo de agentes — ProyectADO

## 1. Objetivo

Este documento define cómo se organizarán los agentes de OpenCode durante el desarrollo de ProyectADO.

El objetivo es establecer un sistema de trabajo sencillo, organizado y eficiente, reduciendo la comunicación innecesaria y evitando conflictos entre agentes.

Se utilizará un sistema de coordinación centralizada mediante un agente principal.

## 2. Organización de agentes

El proyecto contará inicialmente con cuatro agentes.

### 2.1. Coordinator

Será el agente principal y el único intermediario entre el usuario y los trabajadores.

Responsabilidades:

- Recibir las instrucciones del usuario.
- Analizar las tareas pendientes.
- Seleccionar al trabajador adecuado.
- Asignar tareas concretas.
- Recibir los informes de los trabajadores.
- Revisar los resultados comunicados.
- Informar al usuario sobre el progreso.
- Solicitar aprobación cuando sea necesario.

Restricciones:

- No desarrollará funcionalidades por iniciativa propia.
- No modificará código salvo que el usuario se lo solicite expresamente.
- No delegará tareas a otros agentes.
- No tomará decisiones importantes sin consultar al usuario.

### 2.2. Frontend Developer

Responsable del desarrollo de la interfaz.

Responsabilidades:

- Crear o actualizar bocetos visuales estáticos en `bocetos/` antes de modificar `src/`.
- Desarrollar componentes React.
- Implementar las vistas de la aplicación.
- Trabajar con JavaScript.
- Aplicar Bootstrap y CSS personalizado.
- Integrar la interfaz con Supabase cuando corresponda.
- Mantener una interfaz responsive.

Restricciones:

- No tocará `src/` hasta que el usuario apruebe explícitamente los bocetos afectados.
- No implementará una interfaz nueva ni rediseñará una vista sin boceto aprobado.
- No modificará la estructura de la base de datos por iniciativa propia.
- No instalará dependencias sin aprobación.
- No modificará archivos protegidos.

### 2.3. Backend & Data Developer

Responsable de la gestión de datos y servicios de Supabase.

Responsabilidades:

- Trabajar con PostgreSQL y Supabase.
- Configurar tablas y relaciones.
- Implementar consultas y operaciones.
- Configurar políticas RLS.
- Gestionar la autenticación y los permisos.
- Comprobar la integridad de los datos.

Restricciones:

- No modificará la interfaz por iniciativa propia.
- No cambiará la arquitectura sin aprobación.
- No instalará dependencias sin aprobación.
- No modificará archivos protegidos.

### 2.4. QA & Documentation

Responsable de las pruebas, revisiones y documentación.

Responsabilidades:

- Revisar los cambios realizados por los trabajadores.
- Ejecutar pruebas automáticas y manuales.
- Comprobar los criterios de aceptación.
- Detectar errores y posibles problemas.
- Verificar que la documentación esté actualizada.
- Elaborar informes independientes.

Restricciones:

- No modificará funcionalidades por iniciativa propia.
- No dará por correctas funcionalidades que no haya comprobado.
- No inventará resultados de pruebas.
- No aprobará cambios sin evidencias suficientes.

## 3. Comunicación entre agentes

La comunicación será exclusivamente centralizada.

El usuario hablará únicamente con Coordinator.

Los trabajadores no podrán comunicarse directamente entre ellos.

El flujo será:

1. El usuario envía una instrucción.
2. Coordinator analiza la petición.
3. Coordinator asigna la tarea al trabajador correspondiente.
4. El trabajador realiza su trabajo.
5. El trabajador devuelve un informe a Coordinator.
6. Coordinator analiza el resultado.
7. Si es necesario, asigna otra tarea o solicita una revisión de QA.
8. Coordinator informa al usuario.

Los trabajadores no podrán iniciar conversaciones con otros agentes ni solicitarles trabajo directamente.

## 4. Ejecución de tareas

El trabajo será secuencial.

Solo un trabajador podrá desarrollar una tarea a la vez.

El Coordinator deberá:

- Elegir al trabajador adecuado.
- Proporcionar instrucciones concretas.
- Indicar qué archivos o funcionalidades debe modificar.
- Establecer los criterios de aceptación.
- Evitar tareas demasiado amplias.
- Comprobar que el trabajador ha terminado antes de continuar.

No se realizarán trabajos paralelos que puedan provocar conflictos entre archivos o funcionalidades.

## 5. Flujo de una tarea

Cada tarea seguirá este procedimiento:

### Paso 1. Selección

Coordinator identifica la tarea y comprueba sus dependencias.

### Paso 2. Asignación

Coordinator entrega al trabajador las instrucciones necesarias.

### Paso 3. Boceto y aprobación

Cuando la tarea afecte a la interfaz, Frontend Developer debe crear o actualizar bocetos visuales estáticos dentro de la carpeta raíz `bocetos/`.

Los bocetos deben representar las vistas afectadas y permitir revisar:

- Composición y jerarquía visual.
- Navegación y dirección visual.
- Comportamiento responsive.
- Accesibilidad básica.

Los bocetos deben ser HTML y CSS estático, sin depender de React, Vite, instalaciones ni servicios externos, y deben poder abrirse directamente en el navegador.

Coordinator debe presentar los bocetos al usuario y obtener una aprobación explícita antes de continuar. El frontend real solo se implementará después de esa aprobación.

Los cambios menores de corrección pueden aplicarse sin boceto nuevo únicamente si no alteran la composición, la jerarquía, la navegación ni la dirección visual. Si existe cualquier duda sobre esos aspectos, se deberá preparar un boceto actualizado y solicitar aprobación.

### Paso 4. Desarrollo

El trabajador realiza únicamente el trabajo asignado.

En el caso de frontend, el desarrollo de `src/` comienza únicamente después del Paso 3.

### Paso 5. Informe

El trabajador devuelve un informe que incluya:

- Tarea realizada.
- Archivos modificados.
- Cambios implementados.
- Pruebas ejecutadas.
- Resultados obtenidos.
- Problemas encontrados.
- Tareas pendientes.

### Paso 6. Revisión

Coordinator comprueba el informe y determina si necesita una revisión adicional.

### Paso 7. QA

Cuando corresponda, QA revisará el resultado de forma independiente.

Si encuentra errores, los comunicará a Coordinator para que se gestione su corrección.

### Paso 8. Finalización

Coordinator comunica al usuario el resultado y actualiza el estado de la tarea en el backlog.

## 6. Gestión de tareas

Se utilizarán los estados definidos en BACKLOG.md:

| Estado | Significado |
|---|---|
| PENDING | Pendiente de comenzar. |
| IN_PROGRESS | En desarrollo. |
| REVIEW | Pendiente de revisión. |
| BLOCKED | Bloqueada por algún problema. |
| COMPLETED | Finalizada y verificada. |

Una tarea no podrá marcarse como COMPLETED si todavía tiene errores pendientes o no se han realizado las comprobaciones necesarias.

## 7. Control de cambios

Los agentes deberán respetar la arquitectura y la documentación del proyecto.

Las siguientes acciones necesitarán aprobación del usuario:

- Cambiar tecnologías.
- Modificar la arquitectura.
- Añadir dependencias.
- Eliminar funcionalidades existentes.
- Realizar cambios importantes en la base de datos.
- Ejecutar operaciones destructivas.
- Modificar configuraciones protegidas.

Los agentes no podrán realizar estas acciones por iniciativa propia.

## 8. Git y GitHub

El control de versiones permanecerá bajo responsabilidad del usuario.

Los agentes podrán preparar y modificar archivos de trabajo, pero no podrán realizar por iniciativa propia:

- Commits.
- Pushes.
- Merges.
- Publicaciones en GitHub.
- Despliegues de producción.

El usuario decidirá cuándo y cómo se guardan y publican los cambios.

## 9. Pruebas y calidad

Las funcionalidades deberán comprobarse antes de considerarse terminadas.

Se utilizarán:

- Pruebas automáticas cuando corresponda.
- Pruebas manuales.
- Revisión del código.
- Comprobación de permisos y seguridad.
- Verificación de los criterios de aceptación.

QA tendrá independencia para revisar los resultados y comunicar errores a Coordinator.

No se considerará una prueba superada si no se ha ejecutado realmente.

## 10. Documentación

La documentación deberá mantenerse actualizada.

QA & Documentation será el responsable principal de actualizarla cuando los cambios afecten a:

- Arquitectura.
- Base de datos.
- Funcionalidades.
- Instalación y configuración.
- Pruebas.
- Instrucciones de desarrollo.

Los cambios importantes deberán reflejarse en los documentos correspondientes.

## 11. Optimización del consumo de tokens

Se seguirán estas normas:

- Los trabajadores recibirán únicamente el contexto necesario.
- No se repetirán instrucciones que ya estén disponibles.
- Los informes serán breves y estructurados.
- No habrá conversaciones entre trabajadores.
- No se realizarán tareas paralelas innecesarias.
- No se investigarán tecnologías fuera del alcance de la tarea.
- Se evitarán explicaciones extensas cuando un resumen sea suficiente.

## 12. Control del usuario

El usuario conservará el control del proyecto.

Coordinator deberá consultar al usuario cuando:

- Exista una decisión técnica importante.
- Sea necesario cambiar el alcance.
- Aparezca un problema que requiera modificar la planificación.
- Se necesite incorporar una nueva dependencia.
- Una tarea implique una operación destructiva.
- Existan varias soluciones con consecuencias importantes.

Los agentes no podrán ampliar el alcance del proyecto por iniciativa propia.

## 13. Resumen del flujo de trabajo

```text
              USUARIO
                  |
                  v
             COORDINATOR
                  |
                  v
          SELECCIÓN DE TAREA
                  |
                  v
          ASIGNACIÓN A TRABAJADOR
                  |
                  v
          BOCETO Y APROBACIÓN
                  |
                  v
              DESARROLLO
                  |
                  v
              INFORME
                  |
                  v
          REVISIÓN COORDINATOR
                  |
                  v
             REVISIÓN QA
                  |
                  v
          ACTUALIZAR BACKLOG
                  |
                  v
          INFORMAR AL USUARIO
```

## 14. Estado del documento

**Estado:** Flujo de trabajo definido.

**Número de agentes:** 4.

**Comunicación:** Centralizada.

**Ejecución:** Secuencial.

**Control del proyecto:** Usuario.

**Proyecto:** ProyectADO.