# Estructura del proyecto — ProyectADO

## 1. Objetivo

Este documento describe la organización de carpetas de ProyectADO y la responsabilidad de cada una.

La estructura mantiene el proyecto sencillo, separa la interfaz de los servicios de datos y permite añadir nuevas funcionalidades sin reorganizar todo el código.

---

## 2. Diagrama general

```text
proyectAdo/
├── bocetos/
├── doc/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── comments/
│   │   ├── common/
│   │   ├── posts/
│   │   └── profile/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── test/
│   └── utils/
├── supabase/
│   ├── migrations/
│   └── tests/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## 3. Funcionamiento de las carpetas

### 3.1. `doc/`

Contiene la documentación técnica y de planificación del proyecto.

Responsabilidades:

- Definir los requisitos y el alcance.
- Registrar las decisiones de arquitectura.
- Documentar el modelo de datos.
- Mantener el backlog.
- Explicar el flujo de trabajo de los agentes.
- Definir la estrategia de pruebas.
- Recopilar las herramientas aprobadas.
- Documentar la estructura del proyecto.

Los documentos de esta carpeta deben mantenerse coherentes con la implementación real.

### 3.2. `bocetos/`

Contiene los bocetos visuales estáticos que sirven como referencia previa al desarrollo del frontend.

Responsabilidades:

- Representar las vistas afectadas antes de modificar `src/`.
- Mostrar la composición, la jerarquía visual, la navegación y la dirección visual propuestas.
- Permitir revisar el diseño en tamaños responsive y comprobar criterios básicos de accesibilidad.
- Funcionar como HTML y CSS estático, sin depender de React, Vite, instalaciones ni servicios externos.

Los bocetos se abren directamente en el navegador. No forman parte del frontend real y no sustituyen la implementación de `src/`.

El usuario debe aprobar explícitamente los bocetos antes de que Frontend Developer pueda modificar `src/`. Los cambios menores de corrección pueden aplicarse sin boceto nuevo únicamente si no alteran la composición, la jerarquía, la navegación ni la dirección visual.

### 3.3. `public/`

Contiene recursos estáticos que se sirven directamente desde la raíz de la aplicación.

Ejemplos:

- Favicon.
- Imágenes públicas que no requieren procesamiento.
- Archivos que deben conservar su nombre original.

Los recursos colocados aquí se pueden consultar desde una ruta como `/favicon.svg`.

### 3.4. `src/`

Contiene todo el código fuente de la aplicación React.

El archivo `src/main.jsx` inicia React, carga Bootstrap y los estilos globales, y monta la aplicación dentro del elemento `#root`.

El archivo `src/App.jsx` representa el componente principal de la aplicación.

### 3.5. `src/components/`

Contiene componentes reutilizables de React.

Los componentes deben ser pequeños, comprensibles y centrarse en una responsabilidad concreta.

#### `src/components/auth/`

Componentes relacionados con autenticación:

- Formularios de registro.
- Formularios de inicio de sesión.
- Controles de cierre de sesión.
- Indicadores de sesión autenticada.

#### `src/components/comments/`

Componentes relacionados con respuestas y comentarios:

- Lista de comentarios.
- Formulario para crear comentarios.
- Comentario individual.
- Controles de edición y eliminación.

#### `src/components/common/`

Componentes generales reutilizados en varias partes de la aplicación:

- Botones.
- Campos de formulario.
- Alertas.
- Indicadores de carga.
- Mensajes de error.
- Componentes de navegación.

#### `src/components/posts/`

Componentes relacionados con las publicaciones:

- Tarjeta de publicación.
- Lista de publicaciones.
- Formulario de creación.
- Formulario de edición.
- Controles de votos y favoritos.

#### `src/components/profile/`

Componentes relacionados con perfiles de usuario:

- Información pública del perfil.
- Formulario de edición.
- Selector o vista del avatar.
- Datos básicos del usuario.

### 3.6. `src/pages/`

Contiene las vistas principales de la aplicación.

Cada página agrupa componentes y representa una pantalla completa:

- Inicio o foro.
- Registro.
- Inicio de sesión.
- Perfil.
- Detalle de una publicación.

La navegación inicial se gestionará mediante el estado de React, tal como establece `ARCHITECTURE.md`.

### 3.7. `src/services/`

Contiene la configuración y las operaciones relacionadas con servicios externos.

El archivo `src/services/supabase.js` crea el cliente de Supabase utilizando las variables públicas:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Cuando existan operaciones de datos reutilizables, podrán añadirse aquí servicios específicos, por ejemplo:

- `auth.js`
- `posts.js`
- `profiles.js`

Esta carpeta no debe contener claves secretas ni información privada.

### 3.8. `src/styles/`

Contiene los estilos de la aplicación.

#### `src/styles/bootstrap-custom.css`

Personalizaciones de Bootstrap:

- Colores.
- Botones.
- Formularios.
- Tarjetas.
- Componentes de navegación.

#### `src/styles/global.css`

Estilos generales de la aplicación:

- Fondo.
- Tipografía.
- Variables de color.
- Estilos básicos del documento.
- Reglas comunes.

### 3.9. `src/test/`

Contiene la configuración compartida de las pruebas.

El archivo `src/test/setup.js` carga las extensiones de `jest-dom` utilizadas por React Testing Library.

Las pruebas específicas se colocarán junto al archivo que comprueban, por ejemplo:

```text
src/components/common/
├── Button.jsx
└── Button.test.jsx
```

### 3.10. `src/utils/`

Contiene funciones auxiliares pequeñas y reutilizables.

Ejemplos:

- Validación de formularios.
- Formateo de fechas.
- Transformación de datos.
- Comprobación de valores permitidos.

Las funciones de esta carpeta deben ser independientes de React cuando sea posible.

### 3.11. `supabase/`

Contiene archivos relacionados con la configuración y las pruebas de Supabase.

#### `supabase/migrations/`

Guardará las migraciones SQL que definan o modifiquen el esquema de PostgreSQL.

Las migraciones deberán respetar `DATABASE.md` y no podrán ejecutarse sobre producción sin autorización.

#### `supabase/tests/`

Guardará pruebas relacionadas con la base de datos y las políticas RLS.

Las pruebas deberán utilizar un entorno separado de producción.

---

## 4. Flujo de la aplicación

```text
index.html
    │
    ▼
src/main.jsx
    │
    ├── Bootstrap
    ├── src/styles/bootstrap-custom.css
    └── src/styles/global.css
    │
    ▼
src/App.jsx
    │
    ▼
src/pages/
    │
    ▼
src/components/
    │
    ▼
src/services/supabase.js
    │
    ▼
Supabase / PostgreSQL
```

El flujo esperado es:

1. `index.html` carga el punto de entrada de React.
2. `src/main.jsx` inicia la aplicación y carga los estilos.
3. `src/App.jsx` selecciona la vista actual.
4. Las páginas usan componentes reutilizables.
5. Los componentes solicitan datos mediante los servicios.
6. `src/services/supabase.js` comunica la aplicación con Supabase.
7. Supabase aplica autenticación, RLS y restricciones de PostgreSQL.

---

## 5. Archivos de configuración

### `.env.example`

Muestra los nombres de las variables públicas necesarias para Supabase.

No contiene valores reales ni claves secretas.

### `.gitignore`

Evita subir archivos generados, dependencias y variables de entorno privadas.

### `index.html`

Documento HTML de entrada de la aplicación.

Contiene el elemento `#root` y carga `src/main.jsx`.

### `package.json`

Define las dependencias y los scripts disponibles:

- `npm run dev`: iniciar el servidor de desarrollo.
- `npm run build`: generar la versión de producción.
- `npm test`: ejecutar las pruebas.
- `npm run test:watch`: ejecutar las pruebas en modo observación.

### `package-lock.json`

Fija las versiones exactas de las dependencias instaladas.

Debe mantenerse actualizado cuando cambien las dependencias.

### `vite.config.js`

Configura Vite, React y Vitest.

### `README.md`

Ofrece una introducción rápida al proyecto, los comandos principales y la configuración necesaria.

---

## 6. Normas de organización

- Los bocetos visuales se colocarán en `bocetos/` y deberán aprobarse antes de tocar `src/`.
- Los componentes reutilizables se colocarán en `src/components/`.
- Las vistas completas se colocarán en `src/pages/`.
- Las operaciones con Supabase se colocarán en `src/services/`.
- Las funciones auxiliares pequeñas se colocarán en `src/utils/`.
- Las pruebas se colocarán junto al archivo que comprueban.
- Las migraciones SQL se colocarán en `supabase/migrations/`.
- Las pruebas de base de datos se colocarán en `supabase/tests/`.
- No se crearán carpetas adicionales hasta que exista una necesidad concreta.
- No se introducirán TypeScript, React Router, Redux u otras tecnologías sin aprobación.
- No se añadirán claves secretas ni credenciales al repositorio.

---

## 7. Relación con otros documentos

Esta estructura se complementa con:

- `DESCRIPCION.md`: propósito y funcionalidades.
- `BACKLOG.md`: tareas y prioridades.
- `ARCHITECTURE.md`: arquitectura y tecnologías.
- `DATABASE.md`: tablas, relaciones y seguridad.
- `WORKFLOW.md`: organización del trabajo.
- `TESTING.md`: estrategia de pruebas.
- `HERRAMIENTAS.md`: herramientas aprobadas.
- `AGENTS.md`: normas de los agentes.

Si se añade una nueva carpeta o cambia la responsabilidad de una existente, este documento deberá actualizarse.
