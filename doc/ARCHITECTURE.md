# Arquitectura técnica — ProyectADO

## 1. Introducción

ProyectADO es una plataforma web comunitaria dedicada a la cantante japonesa Ado. Su objetivo inicial es ofrecer un foro sencillo donde los usuarios puedan registrarse, compartir publicaciones, responder a otros usuarios y debatir sobre diferentes temas relacionados con la artista.

La arquitectura se plantea para desarrollar una primera versión funcional, sencilla de mantener y con posibilidad de ampliación futura.

Se priorizará la simplicidad, evitando tecnologías, dependencias y servicios que no sean necesarios.

## 2. Arquitectura general

El proyecto utilizará una arquitectura basada en React y Supabase.

- **Frontend:** React.
- **Backend:** Supabase.
- **Base de datos:** PostgreSQL.
- **Autenticación:** Supabase Auth.
- **Almacenamiento:** Supabase Storage.
- **Despliegue:** Vercel.
- **Control de versiones:** Git y GitHub.

No se desarrollará un servidor propio con Node.js y Express. Supabase proporcionará los servicios necesarios para gestionar los datos, los usuarios y los archivos.

## 3. Tecnologías utilizadas

### 3.1. Frontend

**React + JavaScript**

React se utilizará para construir la interfaz de usuario mediante componentes reutilizables.

JavaScript será el lenguaje principal del frontend. Se elige para mantener el desarrollo sencillo y aprovechar los conocimientos existentes.

**Vite** será la herramienta utilizada para crear, ejecutar y compilar el proyecto React.

### 3.2. Diseño y estilos

**Bootstrap + CSS personalizado**

Bootstrap facilitará la creación de componentes y diseños adaptables a diferentes dispositivos.

Se utilizará CSS personalizado para adaptar la interfaz a la identidad visual de ProyectADO:

- Tema oscuro.
- Tonalidades azul noche.
- Detalles en cian y rojo.
- Diseño responsive.
- Interfaz sencilla e intuitiva.

### 3.3. Backend y base de datos

**Supabase + PostgreSQL**

Supabase proporcionará los servicios de backend y utilizará PostgreSQL como sistema de gestión de base de datos.

Se encargará de almacenar y gestionar:

- Usuarios y perfiles.
- Publicaciones.
- Respuestas y comentarios.
- Categorías.
- Votos.
- Favoritos.
- Información necesaria para la moderación.

### 3.4. Autenticación

**Supabase Auth**

Se utilizará para gestionar el registro, el inicio de sesión y la autenticación de los usuarios.

La aplicación utilizará la sesión del usuario autenticado para determinar qué operaciones puede realizar.

### 3.5. Almacenamiento

**Supabase Storage**

Se utilizará para almacenar archivos e imágenes.

Inicialmente se priorizarán los avatares de los usuarios. El almacenamiento de imágenes en publicaciones podrá incorporarse posteriormente.

### 3.6. Despliegue

**Vercel**

Se utilizará para publicar el frontend de ProyectADO.

El proyecto se conectará con GitHub para facilitar los despliegues y las actualizaciones.

## 4. Funcionamiento general

La aplicación seguirá este flujo:

1. El usuario accede a ProyectADO desde su navegador.
2. Vercel sirve la aplicación React.
3. React muestra la interfaz y gestiona la interacción del usuario.
4. Cuando se necesita consultar o modificar información, la aplicación se comunica con Supabase.
5. Supabase comprueba la autenticación y los permisos correspondientes.
6. PostgreSQL almacena o recupera los datos.
7. Supabase devuelve el resultado a la aplicación.
8. React actualiza la información mostrada.

## 5. Navegación de la aplicación

Para mantener una primera versión sencilla, no se incorporará inicialmente una librería adicional de navegación.

Se utilizará el estado de React para controlar las vistas principales de la aplicación.

Las vistas iniciales serán:

- Inicio / Foro.
- Registro e inicio de sesión.
- Perfil de usuario.
- Detalle de publicación y respuestas.

Si el proyecto crece y la navegación necesita rutas independientes, se podrá incorporar React Router posteriormente.

## 6. Seguridad y permisos

La seguridad se gestionará principalmente mediante las herramientas de Supabase.

### 6.1. Row Level Security (RLS)

Se utilizará RLS en las tablas de la base de datos para controlar qué operaciones puede realizar cada usuario.

Algunos ejemplos:

- Los usuarios podrán consultar las publicaciones públicas.
- Solo los usuarios autenticados podrán crear publicaciones.
- Cada usuario podrá modificar y eliminar sus propias publicaciones.
- Los votos estarán limitados para evitar duplicados.
- Los moderadores tendrán permisos adicionales para gestionar contenido.
- Los administradores podrán gestionar la plataforma.

### 6.2. Roles

La aplicación contará inicialmente con tres roles:

**Usuario**
- Gestionar su perfil.
- Crear publicaciones.
- Editar y eliminar sus propias publicaciones.
- Responder a publicaciones.
- Votar y guardar favoritos.

**Moderador**
- Consultar el contenido del foro.
- Gestionar publicaciones y respuestas que incumplan las normas.
- Realizar tareas básicas de moderación.

**Administrador**
- Gestionar usuarios.
- Gestionar moderadores.
- Administrar el contenido de la plataforma.
- Supervisar el funcionamiento general.

Los permisos deberán comprobarse en Supabase, no únicamente en la interfaz. Los usuarios no podrán asignarse privilegios por sí mismos.

### 6.3. Protección de credenciales

La aplicación utilizará únicamente la clave pública de Supabase que corresponda al acceso desde el frontend.

Las claves secretas y la clave de servicio de Supabase nunca se incluirán en el código público de React.

Las credenciales de despliegue y configuración se gestionarán mediante variables de entorno.

## 7. Control de versiones

Se utilizará Git para controlar los cambios del proyecto y GitHub como repositorio remoto.

El código fuente se mantendrá versionado para facilitar el seguimiento de las modificaciones y el trabajo con agentes.

Las operaciones importantes de Git, como commits, pushes y merges, permanecerán bajo control del usuario.

## 8. Integración de APIs externas

La primera versión no dependerá de APIs musicales externas.

En el futuro se podrá estudiar la integración de servicios como Spotify o MusicBrainz para consultar información sobre canciones, álbumes y artistas.

No se considera necesaria ninguna integración externa para desarrollar el foro inicial.

## 9. Criterios de desarrollo

Durante el desarrollo se seguirán estos principios:

- Mantener una arquitectura sencilla.
- Evitar dependencias innecesarias.
- Reutilizar componentes de React.
- Mantener separada la interfaz de la gestión de datos.
- Aplicar las políticas de seguridad de Supabase.
- No implementar funcionalidades fuera del alcance inicial sin aprobación.
- Priorizar el funcionamiento antes de añadir mejoras visuales.
- Mantener la documentación actualizada cuando cambie la arquitectura.

## 10. Posibles ampliaciones futuras

La arquitectura permitirá estudiar futuras mejoras sin que formen parte del desarrollo inicial:

- Catálogo musical de Ado.
- Sistema de reviews y análisis.
- Integración con APIs musicales.
- Sistema de notificaciones.
- Mejoras en moderación.
- Panel de administración más completo.
- Navegación avanzada mediante React Router.

Estas ampliaciones no se implementarán hasta que el foro básico esté terminado y el usuario decida incorporarlas.

## 11. Resumen de decisiones técnicas

| Área | Tecnología |
|---|---|
| Frontend | React |
| Lenguaje | JavaScript |
| Herramienta de desarrollo | Vite |
| Estilos | Bootstrap + CSS |
| Backend | Supabase |
| Base de datos | PostgreSQL |
| Autenticación | Supabase Auth |
| Almacenamiento | Supabase Storage |
| Seguridad | Supabase RLS |
| Navegación inicial | Estado de React |
| Despliegue | Vercel |
| Control de versiones | Git + GitHub |

---

**Estado del documento:** Arquitectura técnica inicial definida.

**Proyecto:** ProyectADO.