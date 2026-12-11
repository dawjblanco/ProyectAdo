# Estrategia de pruebas y control de calidad — ProyectADO

## 1. Introducción

Este documento define la estrategia de pruebas y control de calidad de ProyectADO.

Su objetivo es garantizar que las funcionalidades de la aplicación funcionen correctamente, que los datos sean consistentes y que los permisos de los usuarios se respeten.

Las pruebas se realizarán durante todo el desarrollo, no solamente al finalizar el proyecto.

Se establecerá un procedimiento común para desarrollar, comprobar, revisar y validar cada funcionalidad.

Los agentes deberán seguir las instrucciones de este documento y no podrán considerar terminada una tarea sin haber realizado las comprobaciones correspondientes.

## 2. Objetivos de las pruebas

La estrategia de pruebas tendrá los siguientes objetivos:

- Comprobar que cada funcionalidad funciona según sus requisitos.
- Detectar errores antes de incorporar nuevas funcionalidades.
- Verificar que los componentes React se comportan correctamente.
- Comprobar la comunicación entre React y Supabase.
- Verificar las relaciones y restricciones de PostgreSQL.
- Comprobar que las políticas RLS protegen los datos.
- Evitar que los usuarios accedan a operaciones no autorizadas.
- Comprobar que los formularios validan correctamente la información.
- Garantizar que la aplicación sea utilizable en diferentes tamaños de pantalla.
- Evitar que los cambios nuevos rompan funcionalidades existentes.
- Mantener evidencias de las pruebas realizadas.

## 3. Herramientas de pruebas

Se utilizarán tres herramientas o procedimientos principales.

### 3.1. Vitest

Vitest será la herramienta principal para realizar pruebas unitarias.

Se utilizará para comprobar:

- Funciones JavaScript.
- Validaciones de datos.
- Funciones auxiliares.
- Transformaciones de información.
- Cálculos relacionados con los votos.
- Lógica independiente de los componentes React.

Las pruebas deberán comprobar tanto los resultados correctos como los casos de error.

Documentación: https://vitest.dev/

### 3.2. React Testing Library

Se utilizará para comprobar el comportamiento de los componentes React.

Permitirá verificar:

- Que los componentes se muestran correctamente.
- Que los botones realizan las acciones esperadas.
- Que los formularios responden correctamente.
- Que los mensajes de error aparecen cuando corresponde.
- Que los datos se muestran correctamente.
- Que las interacciones del usuario actualizan la interfaz.

Las pruebas deberán centrarse en el comportamiento observable de la aplicación, evitando depender innecesariamente de los detalles internos de implementación.

Documentación: https://testing-library.com/docs/react-testing-library/intro/

### 3.3. Pruebas manuales

Las pruebas manuales permitirán comprobar aspectos que no quedan cubiertos completamente mediante pruebas automatizadas.

Se utilizarán para verificar:

- El funcionamiento general del foro.
- La navegación entre vistas.
- El diseño visual.
- La adaptación a diferentes dispositivos.
- La experiencia de usuario.
- La autenticación real con Supabase.
- Los permisos de diferentes tipos de usuarios.
- El comportamiento ante errores de conexión.
- Las operaciones sobre publicaciones, comentarios, votos y favoritos.

Las pruebas manuales deberán documentarse cuando formen parte de la validación de una tarea.

### 3.4. Herramientas fuera del alcance inicial

No se incorporarán inicialmente herramientas adicionales de automatización del navegador como Playwright o Cypress.

Tampoco se crearán sistemas complejos de pruebas de rendimiento o monitorización.

Estas herramientas podrán estudiarse si el tamaño del proyecto o sus necesidades lo justifican.

## 4. Tipos de pruebas

Las comprobaciones se dividirán en cuatro niveles.

### 4.1. Pruebas unitarias

Comprueban pequeñas unidades de código de manera independiente.

Responsable principal: Frontend Developer.

QA & Documentation realizará una revisión independiente.

Ejemplos:

- Validar un nombre de usuario.
- Comprobar campos obligatorios.
- Validar el contenido de una publicación.
- Comprobar que un voto solo admite los valores permitidos.
- Calcular la puntuación de una publicación.
- Comprobar funciones de transformación de datos.

Cada función importante deberá comprobar sus casos normales y sus posibles errores.

### 4.2. Pruebas de componentes

Comprueban el comportamiento de los componentes React.

Responsable principal: Frontend Developer.

QA & Documentation realizará comprobaciones independientes.

Ejemplos:

- Mostrar una publicación.
- Mostrar un formulario de inicio de sesión.
- Comprobar la validación de un formulario.
- Comprobar los botones de edición y eliminación.
- Mostrar correctamente los comentarios.
- Mostrar los mensajes de carga y error.

Las pruebas deberán comprobar lo que percibiría un usuario al interactuar con la interfaz.

### 4.3. Pruebas de integración

Comprueban que diferentes partes de la aplicación funcionan correctamente cuando se utilizan conjuntamente.

Responsables principales:

- Frontend Developer: integración de los componentes con los servicios de datos.
- Backend & Data Developer: consultas, operaciones, relaciones y seguridad de Supabase.
- QA & Documentation: revisión independiente.

Ejemplos:

- Registrar un usuario y generar su perfil.
- Iniciar sesión y recuperar la información del usuario.
- Crear una publicación y almacenarla en PostgreSQL.
- Consultar publicaciones y sus categorías.
- Crear comentarios asociados a una publicación.
- Registrar un voto y actualizar su valor.
- Guardar y retirar favoritos.
- Comprobar que las políticas RLS impiden operaciones no autorizadas.

Las pruebas de integración que necesiten Supabase utilizarán un entorno de pruebas separado del entorno de producción.

### 4.4. Pruebas funcionales

Comprueban que una funcionalidad completa cumple su objetivo desde el punto de vista del usuario.

Se realizarán principalmente de forma manual.

Ejemplos:

- Un usuario se registra, inicia sesión y completa su perfil.
- Un usuario crea una publicación.
- Otro usuario responde a esa publicación.
- Un usuario vota positiva o negativamente.
- Un usuario guarda una publicación en favoritos.
- Un moderador elimina contenido inapropiado.
- Un administrador gestiona las categorías.

Se comprobarán tanto los recorridos correctos como las situaciones en las que la aplicación debe impedir una operación.

## 5. Entorno de pruebas

### 5.1. Separación de entornos

Las pruebas que interactúen con la base de datos deberán realizarse en un entorno separado del entorno de producción.

Se utilizará un proyecto o entorno de Supabase destinado a pruebas.

No se realizarán pruebas destructivas sobre los datos reales de producción.

### 5.2. Datos de prueba

Se crearán usuarios y publicaciones de prueba para comprobar las funcionalidades.

Se utilizarán cuentas que representen los tres roles:

- Usuario normal.
- Moderador.
- Administrador.

También se crearán publicaciones, comentarios, categorías, votos y favoritos de ejemplo.

Los datos de prueba deberán poder identificarse y eliminarse sin afectar a los datos reales.

### 5.3. Credenciales

Las credenciales utilizadas en las pruebas deberán mantenerse fuera del código público.

Nunca se utilizarán claves secretas de Supabase en el frontend.

Las pruebas de seguridad deberán comprobar los permisos utilizando clientes y usuarios con diferentes niveles de acceso.

## 6. Casos de prueba por funcionalidad

Los siguientes casos representan las comprobaciones mínimas para las funcionalidades iniciales de ProyectADO.

### 6.1. Registro de usuarios

Se comprobará:

| ID | Prueba | Resultado esperado |
|---|---|---|
| REG-01 | Registrar un usuario con datos válidos. | La cuenta se crea correctamente. |
| REG-02 | Registrar un correo electrónico ya utilizado. | Se muestra un error. |
| REG-03 | Enviar el formulario vacío. | Se indican los campos obligatorios. |
| REG-04 | Introducir un correo electrónico inválido. | Se rechaza el formulario. |
| REG-05 | Introducir una contraseña que no cumple los requisitos configurados. | Se muestra un error. |
| REG-06 | Completar el registro correctamente. | Se genera el perfil correspondiente. |
| REG-07 | Comprobar el nombre de usuario duplicado. | Se impide registrar un nombre ya utilizado. |

También se comprobará que las contraseñas no se almacenan directamente en la tabla profiles.

### 6.2. Inicio y cierre de sesión

| ID | Prueba | Resultado esperado |
|---|---|---|
| AUTH-01 | Iniciar sesión con credenciales correctas. | El usuario accede correctamente. |
| AUTH-02 | Iniciar sesión con contraseña incorrecta. | Se muestra un error. |
| AUTH-03 | Iniciar sesión con un correo inexistente. | Se muestra un error. |
| AUTH-04 | Cerrar sesión. | La sesión finaliza. |
| AUTH-05 | Acceder a una vista protegida sin autenticación. | Se impide la operación protegida. |
| AUTH-06 | Recargar la aplicación con una sesión válida. | Se mantiene la sesión según la configuración de autenticación. |
| AUTH-07 | Consultar el perfil autenticado. | Se muestran los datos del usuario correcto. |

### 6.3. Perfiles de usuario

| ID | Prueba | Resultado esperado |
|---|---|---|
| PROF-01 | Consultar un perfil. | Se muestra la información correcta. |
| PROF-02 | Modificar el nombre de usuario. | Se actualiza correctamente. |
| PROF-03 | Modificar la descripción. | Se guarda el nuevo texto. |
| PROF-04 | Cambiar el avatar. | Se actualiza la imagen. |
| PROF-05 | Introducir un nombre de usuario duplicado. | Se rechaza el cambio. |
| PROF-06 | Intentar modificar el perfil de otro usuario. | La operación se deniega. |
| PROF-07 | Intentar modificar el rol desde un usuario normal. | La operación se deniega. |

### 6.4. Publicaciones

| ID | Prueba | Resultado esperado |
|---|---|---|
| POST-01 | Consultar las publicaciones. | Se muestran las publicaciones disponibles. |
| POST-02 | Crear una publicación válida. | Se almacena correctamente. |
| POST-03 | Crear una publicación sin título. | Se rechaza el formulario. |
| POST-04 | Crear una publicación sin contenido. | Se rechaza el formulario. |
| POST-05 | Crear una publicación sin autenticación. | Se deniega la operación. |
| POST-06 | Editar una publicación propia. | Se actualiza correctamente. |
| POST-07 | Editar una publicación ajena. | Se deniega la operación. |
| POST-08 | Eliminar una publicación propia. | Se elimina correctamente. |
| POST-09 | Eliminar una publicación ajena como usuario normal. | Se deniega la operación. |
| POST-10 | Consultar una publicación inexistente. | Se muestra un mensaje adecuado. |
| POST-11 | Seleccionar una categoría inexistente. | Se rechaza la operación. |
| POST-12 | Comprobar la fecha de modificación. | Se actualiza correctamente al editar. |

### 6.5. Comentarios

| ID | Prueba | Resultado esperado |
|---|---|---|
| COM-01 | Crear un comentario válido. | Se almacena correctamente. |
| COM-02 | Crear un comentario vacío. | Se rechaza el formulario. |
| COM-03 | Comentar sin autenticación. | Se deniega la operación. |
| COM-04 | Consultar comentarios de una publicación. | Se muestran los correspondientes. |
| COM-05 | Editar un comentario propio. | Se actualiza correctamente. |
| COM-06 | Editar un comentario ajeno. | Se deniega la operación. |
| COM-07 | Eliminar un comentario propio. | Se elimina correctamente. |
| COM-08 | Comentar una publicación inexistente. | Se rechaza la operación. |
| COM-09 | Comprobar la fecha de modificación. | Se actualiza correctamente al editar. |

### 6.6. Categorías

| ID | Prueba | Resultado esperado |
|---|---|---|
| CAT-01 | Consultar las categorías. | Se muestran las categorías existentes. |
| CAT-02 | Comprobar las seis categorías iniciales. | Todas están disponibles. |
| CAT-03 | Crear una categoría como administrador. | Se crea correctamente. |
| CAT-04 | Crear una categoría como usuario normal. | Se deniega la operación. |
| CAT-05 | Modificar una categoría como administrador. | Se actualiza correctamente. |
| CAT-06 | Eliminar una categoría como administrador. | Se aplica la política de eliminación definida. |
| CAT-07 | Modificar una categoría como moderador. | Se deniega la operación. |
| CAT-08 | Crear una publicación con una categoría válida. | Se asocia correctamente. |

### 6.7. Votos

| ID | Prueba | Resultado esperado |
|---|---|---|
| VOTE-01 | Emitir un voto positivo. | Se registra el valor 1. |
| VOTE-02 | Emitir un voto negativo. | Se registra el valor -1. |
| VOTE-03 | Cambiar un voto positivo por uno negativo. | Se actualiza el voto existente. |
| VOTE-04 | Retirar un voto. | Se elimina el voto del usuario. |
| VOTE-05 | Intentar emitir dos votos para la misma publicación. | No se generan duplicados. |
| VOTE-06 | Intentar votar sin autenticación. | Se deniega la operación. |
| VOTE-07 | Intentar utilizar un valor diferente de 1 o -1. | Se rechaza el valor. |
| VOTE-08 | Consultar la puntuación de una publicación. | El resultado coincide con los votos registrados. |

### 6.8. Favoritos

| ID | Prueba | Resultado esperado |
|---|---|---|
| FAV-01 | Guardar una publicación. | Se añade a favoritos. |
| FAV-02 | Consultar favoritos. | Se muestran las publicaciones guardadas. |
| FAV-03 | Eliminar un favorito. | Se retira correctamente. |
| FAV-04 | Guardar dos veces la misma publicación. | No se generan duplicados. |
| FAV-05 | Consultar favoritos sin autenticación. | Se impide el acceso a los favoritos privados. |
| FAV-06 | Consultar favoritos de otro usuario. | Se deniega el acceso. |
| FAV-07 | Guardar una publicación inexistente. | Se rechaza la operación. |

### 6.9. Moderación

| ID | Prueba | Resultado esperado |
|---|---|---|
| MOD-01 | Eliminar una publicación como moderador. | Se elimina correctamente. |
| MOD-02 | Eliminar un comentario como moderador. | Se elimina correctamente. |
| MOD-03 | Eliminar contenido como usuario normal si no es propio. | Se deniega la operación. |
| MOD-04 | Gestionar categorías como moderador. | Se deniega la operación. |
| MOD-05 | Gestionar usuarios como administrador. | Se permite según los permisos definidos. |
| MOD-06 | Intentar obtener privilegios modificando el perfil propio. | Se deniega la operación. |
| MOD-07 | Acceder a operaciones administrativas sin permisos. | Se deniega la operación. |

## 7. Pruebas de seguridad

La seguridad será una parte obligatoria del proceso de calidad.

No será suficiente con ocultar botones o vistas en React.

Los permisos deberán comprobarse también en Supabase mediante políticas RLS y las restricciones correspondientes de la base de datos.

### 7.1. Pruebas de RLS

Se comprobarán las operaciones de lectura, inserción, actualización y eliminación en las tablas protegidas.

Se utilizarán diferentes cuentas para verificar que cada usuario solamente puede realizar las operaciones permitidas.

Casos obligatorios:

- Un usuario no puede modificar el perfil de otro.
- Un usuario no puede cambiar su propio rol.
- Un usuario no puede editar publicaciones ajenas.
- Un usuario no puede editar comentarios ajenos.
- Un usuario no puede consultar los favoritos privados de otro usuario.
- Un usuario no puede modificar los votos de otro usuario.
- Un moderador no puede realizar operaciones reservadas al administrador.
- Un usuario sin autenticación no puede realizar operaciones privadas.

### 7.2. Protección de credenciales

Se comprobará que:

- No existen claves secretas dentro del código frontend.
- No se almacenan contraseñas directamente en profiles.
- Las variables de entorno no se publican accidentalmente.
- Los archivos de configuración sensibles no se incorporan al repositorio.
- No se utiliza la clave de servicio de Supabase desde React.

### 7.3. Validación de datos

Se comprobará que la base de datos rechaza información que incumpla las restricciones.

Ejemplos:

- Votos con valores no permitidos.
- Relaciones con usuarios inexistentes.
- Publicaciones con categorías inexistentes.
- Registros duplicados de votos.
- Registros duplicados de favoritos.
- Valores obligatorios ausentes.

### 7.4. Seguridad de Storage

Se comprobará que:

- Los usuarios solo pueden modificar los archivos que tienen permiso para gestionar.
- Un usuario no puede sustituir el avatar de otro.
- Las operaciones de subida y eliminación respetan las políticas de acceso.
- Los archivos se validan antes de aceptarse.
- No se permite subir archivos de tipos no admitidos.

## 8. Pruebas de interfaz y diseño

Las comprobaciones visuales se realizarán manualmente.

Se comprobará que:

- La interfaz mantiene la estética de ProyectADO.
- Los elementos son legibles.
- Los botones tienen un comportamiento coherente.
- Los formularios muestran errores de forma clara.
- Las publicaciones y comentarios se distinguen correctamente.
- Los avatares se muestran correctamente.
- Los estados de carga y error son comprensibles.
- No existen elementos superpuestos.
- No aparecen desbordamientos horizontales innecesarios.

Se probará la interfaz en diferentes tamaños:

- Escritorio.
- Tablet.
- Móvil.

No será necesario comprobar todos los modelos de dispositivos existentes, pero sí tamaños representativos.

## 9. Pruebas de errores y situaciones especiales

La aplicación deberá responder correctamente cuando algo no funcione como se espera.

Se comprobarán, cuando corresponda:

- Pérdida de conexión a Internet.
- Error de comunicación con Supabase.
- Sesión caducada.
- Usuario sin permisos.
- Publicación inexistente.
- Comentario inexistente.
- Formulario incompleto.
- Datos duplicados.
- Fallo al subir una imagen.
- Respuesta vacía de una consulta.

La aplicación deberá mostrar mensajes comprensibles y evitar que los errores técnicos se presenten como si fueran operaciones completadas correctamente.

No se deberán mostrar al usuario credenciales, claves, trazas internas ni información sensible.

## 10. Pruebas de regresión

Las pruebas de regresión permiten comprobar que una modificación no rompe funcionalidades que anteriormente funcionaban.

Se realizarán cuando:

- Se modifique una funcionalidad existente.
- Se cambie una consulta de Supabase.
- Se modifique una tabla o una relación.
- Se cambien políticas RLS.
- Se modifique un componente compartido.
- Se realice una corrección que pueda afectar a otras partes de la aplicación.

Se comprobarán especialmente las funcionalidades relacionadas con el cambio.

Antes de finalizar una tarea importante se ejecutará también el conjunto de pruebas automatizadas disponible.

## 11. Responsabilidades de los agentes

### 11.1. Frontend Developer

Será responsable de comprobar su propio desarrollo.

Deberá:

- Escribir pruebas unitarias cuando exista lógica independiente que comprobar.
- Crear pruebas de componentes para las interacciones importantes.
- Comprobar formularios.
- Comprobar estados de carga y error.
- Ejecutar las pruebas relacionadas con sus cambios.
- Corregir los errores encontrados.
- Comunicar los resultados a Coordinator.

No podrá afirmar que una funcionalidad funciona únicamente porque se haya implementado.

### 11.2. Backend & Data Developer

Será responsable de comprobar las operaciones de datos y la seguridad.

Deberá:

- Comprobar las consultas.
- Verificar las relaciones entre tablas.
- Comprobar las restricciones.
- Verificar las políticas RLS.
- Comprobar las operaciones con diferentes roles.
- Verificar que los usuarios no puedan realizar operaciones no autorizadas.
- Comprobar los cambios de datos en el entorno de pruebas.
- Comunicar los resultados a Coordinator.

Las comprobaciones de permisos deberán realizarse realmente contra Supabase o mediante un entorno de pruebas que reproduzca sus políticas.

### 11.3. QA & Documentation

Será responsable de la revisión independiente.

Deberá:

- Revisar los cambios realizados.
- Comprobar los criterios de aceptación.
- Ejecutar las pruebas automatizadas necesarias.
- Realizar pruebas manuales.
- Comprobar los permisos de los diferentes roles.
- Revisar posibles errores y regresiones.
- Documentar los resultados.
- Comunicar los problemas a Coordinator.

QA no deberá depender exclusivamente de las pruebas o conclusiones comunicadas por el trabajador que implementó la funcionalidad.

### 11.4. Coordinator

Será responsable de organizar el proceso de calidad.

Deberá:

- Comprobar que las tareas tienen criterios de aceptación.
- Asignar las comprobaciones a los trabajadores correspondientes.
- Solicitar revisiones independientes a QA.
- Recibir los informes.
- Gestionar los errores pendientes.
- Informar al usuario del estado real de las pruebas.

Coordinator no podrá declarar superada una prueba que no se haya ejecutado.

## 12. Procedimiento de pruebas por tarea

Cada tarea del backlog seguirá este procedimiento.

### Paso 1. Identificar los requisitos

Coordinator comprobará qué debe hacer la funcionalidad.

Se identificarán los criterios de aceptación y las comprobaciones necesarias.

### Paso 2. Desarrollo

El trabajador asignado implementará la funcionalidad.

Durante el desarrollo realizará las comprobaciones que correspondan a su responsabilidad.

### Paso 3. Pruebas del desarrollador

El trabajador ejecutará las pruebas necesarias y corregirá los errores encontrados.

### Paso 4. Informe de resultados

El trabajador enviará a Coordinator un informe con:

- Identificador de la tarea.
- Funcionalidad implementada.
- Archivos modificados.
- Pruebas ejecutadas.
- Resultados.
- Errores encontrados.
- Errores pendientes.
- Limitaciones conocidas.

### Paso 5. Revisión independiente

Coordinator asignará la revisión a QA cuando corresponda.

QA realizará sus propias comprobaciones y contrastará los resultados con los criterios de aceptación.

### Paso 6. Corrección

Si QA detecta errores, los comunicará a Coordinator.

Coordinator asignará la corrección al trabajador responsable.

Una vez corregidos, se repetirán las pruebas afectadas.

### Paso 7. Finalización

Una tarea solo podrá considerarse completada cuando cumpla los criterios de aceptación y no tenga errores pendientes que impidan su funcionamiento correcto.

Coordinator actualizará el estado correspondiente en BACKLOG.md e informará al usuario.

## 13. Clasificación de errores

Los errores se clasificarán según su gravedad.

| Nivel | Descripción | Ejemplo |
|---|---|---|
| CRITICAL | Compromete la seguridad o impide el funcionamiento esencial. | Un usuario puede acceder a datos privados de otro. |
| HIGH | Rompe una funcionalidad principal. | No se pueden crear publicaciones. |
| MEDIUM | Afecta a una funcionalidad secundaria o produce un comportamiento incorrecto limitado. | No se actualiza correctamente la puntuación de votos. |
| LOW | Problema visual o menor que no impide utilizar la aplicación. | Un margen incorrecto en una tarjeta. |

### Gestión de errores

- CRITICAL: bloquea la finalización de la tarea.
- HIGH: bloquea la finalización de la funcionalidad afectada.
- MEDIUM: debe corregirse antes de dar por terminada la funcionalidad, salvo excepción expresamente aprobada por el usuario.
- LOW: deberá registrarse y corregirse según su prioridad.

Los errores relacionados con seguridad nunca se considerarán aceptables por el simple hecho de que la interfaz funcione.

## 14. Informes de QA

Cada revisión importante deberá generar un informe.

El informe tendrá esta estructura:

### Informe de revisión

- Identificador de la tarea:
- Funcionalidad revisada:
- Fecha:
- Agente responsable:
- Pruebas realizadas:
- Resultado de cada prueba:
- Errores encontrados:
- Gravedad de los errores:
- Correcciones necesarias:
- Resultado de la revisión:

### Estados de revisión

**PASSED**

Las comprobaciones se han superado y no existen errores bloqueantes.

**FAILED**

Se han encontrado errores que impiden aceptar la funcionalidad.

**BLOCKED**

No ha sido posible realizar alguna comprobación debido a un problema externo o una dependencia pendiente.

**PARTIAL**

Se han superado algunas comprobaciones, pero otras siguen pendientes.

No se utilizará PASSED cuando existan comprobaciones obligatorias sin realizar.

## 15. Criterios para considerar una tarea terminada

Una tarea podrá marcarse como COMPLETED en BACKLOG.md cuando:

1. La funcionalidad cumple sus requisitos.
2. Se han respetado las decisiones de ARCHITECTURE.md.
3. Los cambios respetan DATABASE.md cuando afectan a los datos.
4. Se han realizado las pruebas correspondientes.
5. Las pruebas automatizadas aplicables se han ejecutado.
6. Se han comprobado manualmente las partes que lo requieren.
7. No existen errores CRITICAL o HIGH pendientes.
8. No existen errores MEDIUM pendientes sin autorización expresa.
9. Las políticas de seguridad afectadas han sido comprobadas.
10. QA ha realizado la revisión independiente cuando corresponda.
11. La documentación se ha actualizado si los cambios lo requieren.
12. El informe de resultados se ha entregado a Coordinator.

Una tarea no podrá considerarse terminada simplemente porque el código se haya escrito o porque compile correctamente.

## 16. Ejecución de pruebas

Las pruebas automatizadas se ejecutarán mediante los scripts definidos en package.json.

La configuración concreta de Vitest y React Testing Library se establecerá durante la preparación del proyecto.

Como referencia, se utilizarán comandos equivalentes a:

```bash
npm run test
```

Y, cuando esté configurado:

```bash
npm run test -- --run
```

El segundo comando se utilizará para ejecutar las pruebas sin mantener el modo de observación.

Los agentes deberán utilizar los comandos realmente definidos en el proyecto y no inventar scripts que todavía no existan.

También deberán comunicar cualquier prueba que no haya podido ejecutarse y explicar el motivo.

## 17. Limitaciones del sistema de pruebas inicial

La primera versión de ProyectADO priorizará la comprobación de las funcionalidades principales.

No se implementarán inicialmente:

- Pruebas automatizadas completas de navegador.
- Pruebas de carga avanzadas.
- Pruebas de estrés.
- Pruebas de penetración profesionales.
- Sistemas de monitorización complejos.
- Integración continua avanzada.

Estas herramientas podrán incorporarse posteriormente si las necesidades del proyecto aumentan.

Su ausencia no elimina la obligación de comprobar la seguridad, la integridad de los datos y el funcionamiento de las funcionalidades implementadas.

## 18. Principios de calidad

Durante todo el desarrollo se respetarán los siguientes principios:

- No afirmar que una prueba ha sido superada sin ejecutarla.
- No inventar resultados.
- No ocultar errores conocidos.
- No considerar terminada una tarea con errores bloqueantes.
- No modificar las pruebas para hacer desaparecer un error sin solucionar su causa.
- Comprobar los casos normales y los casos de error.
- Mantener las pruebas relacionadas con las funcionalidades actualizadas.
- Priorizar la seguridad de los datos y los permisos.
- Mantener los informes claros y verificables.
- QA deberá realizar revisiones independientes.

## 19. Relación con otros documentos

Este documento se complementa con:

- `DESCRIPCION.md`: define el propósito y las funcionalidades del proyecto.
- `BACKLOG.md`: contiene las tareas y sus criterios de aceptación.
- `ARCHITECTURE.md`: define las tecnologías y la arquitectura.
- `DATABASE.md`: define las tablas, relaciones y restricciones.
- `WORKFLOW.md`: define la organización y comunicación de los agentes.

Todos los documentos deberán mantenerse coherentes entre sí.

## 20. Estado del documento

**Estado:** Estrategia de pruebas definida.

**Herramientas:** Vitest y React Testing Library.

**Comprobaciones adicionales:** Pruebas manuales.

**Responsable de calidad:** QA & Documentation.

**Proyecto:** ProyectADO.