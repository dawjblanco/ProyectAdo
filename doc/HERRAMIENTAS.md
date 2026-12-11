# HERRAMIENTAS.md

# ProyectADO - Herramientas y tecnologías

## 1. Objetivo del documento

Este documento recoge las herramientas, tecnologías y servicios que utilizaremos para desarrollar, probar, documentar y desplegar ProyectADO.

Su finalidad es establecer un conjunto tecnológico común para todo el proyecto y evitar que los agentes incorporen herramientas diferentes sin autorización.

Se especifica:

- Qué herramientas utilizaremos.
- Para qué sirve cada una.
- En qué parte del proyecto interviene.
- Qué agente será responsable de utilizarlas.
- Qué herramientas quedan fuera del alcance inicial.

La selección prioriza la simplicidad, el aprendizaje y la facilidad de mantenimiento.

---

## 2. Resumen tecnológico

| Área | Herramienta | Finalidad |
|---|---|---|
| Desarrollo asistido | OpenCode | Gestionar los agentes de IA |
| Editor de código | Visual Studio Code | Editar y organizar el proyecto |
| Lenguaje frontend | JavaScript | Programar la aplicación |
| Biblioteca frontend | React | Crear la interfaz |
| Entorno de desarrollo | Vite | Ejecutar y construir la aplicación |
| Estilos | Bootstrap | Diseño responsive y componentes visuales |
| Estilos personalizados | CSS | Personalizar la apariencia |
| Backend | Supabase | Servicios de backend |
| Base de datos | PostgreSQL | Almacenar la información |
| Autenticación | Supabase Auth | Gestionar usuarios y sesiones |
| Archivos | Supabase Storage | Almacenar imágenes y avatares |
| Seguridad | Row Level Security | Controlar el acceso a los datos |
| Control de versiones | Git | Registrar cambios |
| Repositorio remoto | GitHub | Alojar el código |
| Despliegue | Vercel | Publicar la aplicación |
| Pruebas | Vitest | Ejecutar pruebas automatizadas |
| Pruebas de interfaz | React Testing Library | Comprobar componentes React |
| Pruebas manuales | Navegador web | Verificar el funcionamiento |
| Documentación | Markdown | Documentar el proyecto |

---

## 3. Herramientas de desarrollo

### 3.1. OpenCode

**Categoría:** desarrollo asistido por inteligencia artificial.

OpenCode será la herramienta utilizada para trabajar con los agentes de inteligencia artificial.

Permitirá organizar los agentes especializados y asignarles tareas siguiendo las normas establecidas en `AGENTS.md` y `WORKFLOW.md`.

Uso en ProyectADO:

- Gestionar los cuatro agentes.
- Coordinar las tareas mediante Coordinator.
- Desarrollar funcionalidades.
- Revisar código.
- Ejecutar pruebas.
- Consultar y actualizar documentación.

Agentes:

1. Coordinator.
2. Frontend Developer.
3. Backend & Data Developer.
4. QA & Documentation.

OpenCode no sustituye al desarrollador: el usuario mantiene el control de las decisiones importantes y de las operaciones sobre el repositorio.

### 3.2. Visual Studio Code

**Categoría:** editor de código.

Utilizaremos Visual Studio Code como entorno principal para editar los archivos del proyecto.

Funciones:

- Editar JavaScript, JSX y CSS.
- Trabajar con archivos Markdown.
- Consultar el proyecto.
- Utilizar la terminal integrada.
- Revisar cambios realizados por los agentes.
- Gestionar el repositorio Git.

Los agentes podrán modificar archivos del proyecto, pero el usuario podrá revisar los cambios desde el editor.

### 3.3. Node.js y npm

**Categoría:** entorno de ejecución y gestor de paquetes.

Node.js permitirá ejecutar las herramientas necesarias para el desarrollo frontend.

npm permitirá instalar y administrar las dependencias del proyecto.

Se utilizarán para:

- Crear el proyecto con Vite.
- Instalar React.
- Instalar Bootstrap.
- Instalar Supabase JavaScript.
- Ejecutar el servidor de desarrollo.
- Ejecutar las pruebas.
- Generar la versión de producción.

Comandos habituales:

```bash
npm install
npm run dev
npm run build
npm run test
```

Los comandos disponibles dependerán de los scripts definidos en `package.json`.

---

## 4. Tecnologías frontend

### 4.1. JavaScript

**Categoría:** lenguaje de programación.

JavaScript será el lenguaje principal del frontend.

Se utilizará para implementar:

- Lógica de la aplicación.
- Eventos e interacciones.
- Gestión de estados.
- Validaciones.
- Comunicación con Supabase.
- Tratamiento de errores.

No utilizaremos TypeScript en la primera versión.

### 4.2. React

**Categoría:** biblioteca de interfaz.

React permitirá construir la aplicación mediante componentes reutilizables.

Se utilizará para desarrollar:

- Página principal.
- Registro e inicio de sesión.
- Perfiles.
- Publicaciones.
- Comentarios.
- Categorías.
- Favoritos.
- Votaciones.
- Paneles de moderación.

Se priorizarán componentes sencillos y reutilizables.

### 4.3. Vite

**Categoría:** herramienta de desarrollo y construcción.

Vite será el entorno utilizado para crear y ejecutar el proyecto React.

Funciones:

- Crear el proyecto inicial.
- Ejecutar el servidor de desarrollo.
- Actualizar los cambios durante el desarrollo.
- Generar los archivos de producción.
- Gestionar la configuración de construcción.

### 4.4. Bootstrap

**Categoría:** framework CSS.

Bootstrap facilitará la creación de una interfaz responsive.

Se utilizará para:

- Sistema de rejilla.
- Formularios.
- Botones.
- Tarjetas.
- Barras de navegación.
- Modales.
- Distribución de elementos.
- Adaptación a dispositivos móviles.

### 4.5. CSS personalizado

**Categoría:** hojas de estilos.

Además de Bootstrap, utilizaremos CSS propio para definir la identidad visual de ProyectADO.

Se empleará para:

- Colores.
- Tipografías.
- Fondos.
- Espaciados.
- Animaciones sencillas.
- Estados visuales.
- Personalización de componentes.

La estética estará inspirada en la identidad visual de Ado, con una base oscura y acentos de color.

---

## 5. Backend y almacenamiento

### 5.1. Supabase

**Categoría:** plataforma Backend as a Service (BaaS).

Supabase será el servicio principal del backend.

Permitirá disponer de servicios de servidor sin tener que desarrollar inicialmente una API propia con Node.js y Express.

Utilizaremos:

- Base de datos PostgreSQL.
- Autenticación.
- Almacenamiento de archivos.
- Políticas de seguridad.
- Cliente JavaScript para conectar React con Supabase.

### 5.2. PostgreSQL

**Categoría:** sistema gestor de bases de datos relacional.

PostgreSQL almacenará la información de ProyectADO.

Tablas iniciales definidas en `DATABASE.md`:

- `profiles`
- `posts`
- `comments`
- `categories`
- `votes`
- `favorites`

Se utilizarán relaciones, claves primarias, claves foráneas y restricciones para mantener la integridad de los datos.

### 5.3. Supabase Auth

**Categoría:** autenticación y gestión de usuarios.

Gestionará el registro, el inicio de sesión y las sesiones de los usuarios.

Se utilizará para:

- Registrar usuarios.
- Iniciar sesión.
- Cerrar sesión.
- Mantener sesiones.
- Identificar al usuario autenticado.

La información adicional de los perfiles se almacenará en la tabla `profiles`.

### 5.4. Supabase Storage

**Categoría:** almacenamiento de archivos.

Permitirá guardar archivos e imágenes.

Uso inicial:

- Avatares de usuarios.

Posible ampliación:

- Imágenes adjuntas a publicaciones.

El acceso a los archivos deberá respetar las políticas de seguridad correspondientes.

### 5.5. Row Level Security (RLS)

**Categoría:** seguridad de base de datos.

RLS permitirá establecer qué operaciones puede realizar cada usuario sobre los datos.

Se utilizará para proteger:

- Perfiles.
- Publicaciones.
- Comentarios.
- Votos.
- Favoritos.
- Información de moderación.

Los permisos no dependerán exclusivamente de los controles visuales del frontend.

Los roles previstos son:

- `user`
- `moderator`
- `admin`

Las políticas deberán comprobarse y probarse antes de considerar segura una funcionalidad.

---

## 6. Control de versiones

### 6.1. Git

**Categoría:** sistema de control de versiones.

Git permitirá registrar y consultar los cambios realizados durante el desarrollo.

Se utilizará para:

- Consultar el historial.
- Identificar modificaciones.
- Recuperar versiones anteriores.
- Organizar el trabajo mediante ramas cuando sea necesario.

El usuario será responsable de aprobar y realizar los commits, pushes, merges y demás operaciones de Git.

### 6.2. GitHub

**Categoría:** plataforma de alojamiento de repositorios.

GitHub alojará el repositorio remoto de ProyectADO.

Permitirá:

- Mantener una copia remota del código.
- Consultar el historial.
- Gestionar ramas.
- Revisar cambios.
- Compartir el proyecto.

Los agentes no realizarán publicaciones ni integraciones remotas sin autorización.

---

## 7. Pruebas y control de calidad

Las pruebas seguirán las decisiones recogidas en `TESTING.md`.

### 7.1. Vitest

**Categoría:** framework de pruebas.

Vitest será la herramienta principal para ejecutar las pruebas automatizadas.

Se utilizará para comprobar:

- Funciones JavaScript.
- Lógica de componentes.
- Validaciones.
- Comportamientos de la aplicación.
- Funcionalidades que puedan probarse de forma automatizada.

### 7.2. React Testing Library

**Categoría:** biblioteca de pruebas de componentes.

Permitirá comprobar los componentes React desde la perspectiva del usuario.

Se utilizará para verificar:

- Renderizado.
- Interacciones.
- Formularios.
- Mensajes de error.
- Estados de carga.
- Comportamientos visibles.

### 7.3. Pruebas manuales

**Categoría:** comprobación funcional.

También se utilizarán pruebas manuales desde un navegador web.

Se comprobarán:

- Registro e inicio de sesión.
- Navegación.
- Creación de publicaciones.
- Comentarios.
- Votaciones.
- Favoritos.
- Moderación.
- Diseño responsive.
- Errores de funcionamiento.

QA & Documentation será el agente responsable de realizar las revisiones independientes.

---

## 8. Despliegue

### 8.1. Vercel

**Categoría:** plataforma de despliegue.

Vercel será el servicio utilizado para publicar la aplicación web.

Permitirá:

- Desplegar el frontend.
- Generar versiones de producción.
- Alojar la aplicación.
- Configurar variables de entorno.
- Vincular el proyecto con GitHub.

La configuración de producción y la publicación de nuevas versiones permanecerán bajo el control del usuario.

---

## 9. Herramientas por agente

| Agente | Herramientas principales |
|---|---|
| Coordinator | OpenCode, Markdown, documentación y Git |
| Frontend Developer | React, JavaScript, Vite, Bootstrap, CSS y Vitest |
| Backend & Data Developer | Supabase, PostgreSQL, Auth, Storage y RLS |
| QA & Documentation | Vitest, React Testing Library, navegador y Markdown |

Todos los agentes podrán consultar la documentación y utilizar las herramientas que necesiten dentro de sus responsabilidades y autorizaciones.

---

## 10. Herramientas que no utilizaremos inicialmente

Para mantener el proyecto sencillo, quedan fuera del alcance inicial:

| Herramienta o tecnología | Motivo |
|---|---|
| TypeScript | Se ha elegido JavaScript. |
| Node.js + Express como backend propio | Supabase proporciona los servicios necesarios. |
| MongoDB | Se ha elegido PostgreSQL. |
| React Router | La navegación inicial se gestionará mediante estado de React. |
| Redux | No se considera necesario inicialmente. |
| Tailwind CSS | Se utilizará Bootstrap y CSS personalizado. |
| Docker | No es necesario para la arquitectura inicial. |
| Playwright | No se utilizará automatización de navegador inicialmente. |
| Cypress | No se utilizará automatización de navegador inicialmente. |
| Jest | Se ha elegido Vitest. |
| APIs musicales externas | No forman parte de la primera versión. |

Estas herramientas podrían estudiarse en el futuro, pero no se incorporarán sin una necesidad concreta y la aprobación correspondiente.

---

## 11. Gestión de dependencias

Las dependencias del proyecto se administrarán mediante npm.

Normas:

1. Antes de instalar una dependencia, comprobar si ya existe una alternativa disponible.
2. No instalar paquetes por comodidad sin justificar su necesidad.
3. No añadir dependencias duplicadas.
4. Comprobar la compatibilidad con las tecnologías existentes.
5. Solicitar aprobación antes de incorporar nuevas dependencias.
6. Registrar los cambios en `package.json` y `package-lock.json`.
7. Mantener las versiones y actualizaciones bajo control.

Los agentes no deben actualizar masivamente las dependencias sin autorización.

---

## 12. Variables de entorno y credenciales

La configuración sensible se gestionará mediante variables de entorno.

Para el frontend se utilizarán únicamente las variables públicas que deban estar disponibles en el navegador.

Por ejemplo:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Estas variables deberán configurarse también en el entorno de despliegue.

Normas de seguridad:

- No subir archivos `.env` con credenciales al repositorio.
- Mantener un `.env.example` sin secretos.
- No exponer claves secretas de Supabase.
- No utilizar claves de servicio en React.
- No incluir tokens en la documentación.
- No compartir credenciales en los informes de los agentes.

---

## 13. Relación con la documentación

Este documento debe mantenerse coherente con:

| Documento | Información |
|---|---|
| `DESCRIPCION.md` | Objetivos y funcionalidades. |
| `BACKLOG.md` | Planificación de tareas. |
| `ARCHITECTURE.md` | Arquitectura técnica. |
| `DATABASE.md` | Modelo de datos. |
| `WORKFLOW.md` | Organización del trabajo. |
| `TESTING.md` | Estrategia de pruebas. |
| `AGENTS.md` | Normas de los agentes. |

Si se modifica una herramienta o tecnología aprobada, deberá revisarse la documentación afectada.

---

## 14. Criterio de selección

Las herramientas se han seleccionado siguiendo estos principios:

- Simplicidad.
- Facilidad de aprendizaje.
- Compatibilidad entre tecnologías.
- Mantenimiento sencillo.
- Seguridad.
- Adecuación al alcance académico.
- Posibilidad de ampliar el proyecto en el futuro.

No buscamos utilizar la mayor cantidad posible de tecnologías, sino utilizar las necesarias para construir una aplicación funcional, segura y mantenible.

---

## 15. Conclusión

ProyectADO utilizará un conjunto tecnológico basado en React, JavaScript, Vite, Bootstrap y Supabase.

PostgreSQL almacenará los datos, Supabase Auth gestionará la autenticación y Supabase Storage permitirá guardar archivos.

OpenCode organizará el trabajo de los agentes, mientras que Git y GitHub permitirán controlar las versiones del proyecto.

Vitest y React Testing Library proporcionarán las herramientas principales para las pruebas automatizadas.

Finalmente, Vercel permitirá publicar la aplicación.

**La prioridad será desarrollar ProyectADO de forma progresiva, evitando herramientas innecesarias y manteniendo una arquitectura sencilla.**