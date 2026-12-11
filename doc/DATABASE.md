# Base de datos — ProyectADO

## 1. Introducción

ProyectADO utilizará PostgreSQL mediante Supabase para almacenar y gestionar la información del foro.

La base de datos estará diseñada para una primera versión sencilla, evitando estructuras innecesarias y permitiendo futuras ampliaciones.

Se utilizarán identificadores UUID para las entidades principales y relaciones mediante claves foráneas.

## 2. Sistema de autenticación

La autenticación será gestionada por Supabase Auth.

No almacenaremos contraseñas directamente en nuestras tablas.

Supabase Auth se encargará de:
- Registrar usuarios.
- Iniciar y cerrar sesiones.
- Gestionar credenciales.
- Mantener la identidad de los usuarios autenticados.

La información pública de cada usuario se almacenará en la tabla `profiles`.

## 3. Tablas principales

La base de datos contará inicialmente con seis tablas.

### 3.1. profiles

Almacena la información pública de los usuarios.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador vinculado a Supabase Auth. |
| username | VARCHAR | Nombre de usuario único. |
| avatar_url | TEXT | Dirección del avatar. |
| description | TEXT | Descripción personal. |
| role | VARCHAR | Rol del usuario. |
| created_at | TIMESTAMP | Fecha de creación. |

Roles disponibles:
- `user`: usuario normal.
- `moderator`: moderador.
- `admin`: administrador.

Cada perfil estará asociado a una cuenta de Supabase Auth mediante su identificador.

### 3.2. posts

Almacena las publicaciones del foro.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador de la publicación. |
| user_id | UUID | Autor de la publicación. |
| category_id | UUID | Categoría asociada. |
| title | VARCHAR | Título. |
| content | TEXT | Contenido. |
| created_at | TIMESTAMP | Fecha de creación. |
| updated_at | TIMESTAMP | Fecha de última modificación. |

Reglas:
- Solo los usuarios autenticados podrán crear publicaciones.
- Los autores podrán editar y eliminar sus propias publicaciones.
- Los moderadores podrán eliminar publicaciones que incumplan las normas.
- Cada publicación pertenecerá a una categoría.

No se almacenará un historial de modificaciones.

### 3.3. comments

Almacena las respuestas a las publicaciones.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador del comentario. |
| post_id | UUID | Publicación a la que pertenece. |
| user_id | UUID | Autor del comentario. |
| content | TEXT | Contenido del comentario. |
| created_at | TIMESTAMP | Fecha de creación. |
| updated_at | TIMESTAMP | Fecha de última modificación. |

Reglas:
- Los usuarios autenticados podrán comentar.
- Los autores podrán editar y eliminar sus comentarios.
- Los moderadores podrán eliminar comentarios que incumplan las normas.
- Los comentarios serán respuestas directas a publicaciones.

No se permitirán respuestas anidadas inicialmente.

### 3.4. categories

Almacena las categorías del foro.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador de la categoría. |
| name | VARCHAR | Nombre de la categoría. |
| description | TEXT | Descripción. |
| created_at | TIMESTAMP | Fecha de creación. |

Categorías iniciales:

1. Música.
2. Actuaciones.
3. Debates.
4. Teorías y análisis.
5. Noticias.
6. Off-topic.

Reglas:
- Cada publicación estará asociada a una categoría.
- Solo los administradores podrán crear, modificar o eliminar categorías.
- Las categorías iniciales se crearán durante la configuración de la base de datos.

### 3.5. votes

Almacena los votos de los usuarios sobre las publicaciones.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador del voto. |
| user_id | UUID | Usuario que vota. |
| post_id | UUID | Publicación valorada. |
| value | SMALLINT | Valor del voto: 1 o -1. |
| created_at | TIMESTAMP | Fecha del voto. |

Reglas:
- `1` representa un voto positivo.
- `-1` representa un voto negativo.
- Cada usuario podrá tener un único voto por publicación.
- Los usuarios podrán cambiar o retirar su voto.

Se aplicará una restricción UNIQUE sobre la combinación `user_id` y `post_id` para evitar votos duplicados.

### 3.6. favorites

Almacena las publicaciones favoritas de cada usuario.

| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID | Identificador del favorito. |
| user_id | UUID | Usuario que guarda la publicación. |
| post_id | UUID | Publicación guardada. |
| created_at | TIMESTAMP | Fecha en la que se guardó. |

Reglas:
- Los usuarios podrán guardar publicaciones.
- Podrán consultar sus favoritos.
- Podrán eliminar publicaciones de favoritos.
- No podrán guardar dos veces la misma publicación.

Se aplicará una restricción UNIQUE sobre `user_id` y `post_id`.

## 4. Relaciones entre tablas

Las relaciones principales serán:

| Relación | Tipo | Descripción |
|---|---|---|
| Auth - profiles | 1:1 | Cada cuenta tendrá un perfil. |
| profiles - posts | 1:N | Un usuario podrá crear varias publicaciones. |
| categories - posts | 1:N | Una categoría podrá contener varias publicaciones. |
| posts - comments | 1:N | Una publicación podrá tener varios comentarios. |
| profiles - comments | 1:N | Un usuario podrá crear varios comentarios. |
| profiles - votes | 1:N | Un usuario podrá realizar varios votos. |
| posts - votes | 1:N | Una publicación podrá recibir varios votos. |
| profiles - favorites | 1:N | Un usuario podrá guardar varios favoritos. |
| posts - favorites | 1:N | Una publicación podrá ser guardada por varios usuarios. |

### Esquema general

```text
SUPABASE AUTH
     |
     | 1:1
     v
  PROFILES
     |
     | 1:N
     +-------------------+
     |                   |
     v                   v
   POSTS              COMMENTS
     |
     +----------+----------+
     |          |          |
     v          v          v
 CATEGORIES   VOTES     FAVORITES
```

## 5. Restricciones e integridad de datos

Se aplicarán las siguientes restricciones:

- Los identificadores principales serán UUID.
- Las claves foráneas garantizarán las relaciones entre tablas.
- Los nombres de usuario serán únicos.
- Los votos tendrán un valor permitido de `1` o `-1`.
- Un usuario no podrá votar dos veces una misma publicación.
- Un usuario no podrá guardar dos veces una misma publicación.
- Los campos obligatorios no admitirán valores nulos.
- Las fechas de creación se establecerán automáticamente.

También se tendrán en cuenta las relaciones al eliminar registros para evitar datos relacionados inconsistentes.

## 6. Seguridad de la base de datos

Se utilizará Row Level Security (RLS) para proteger las tablas.

Las políticas deberán garantizar que:

- Los usuarios puedan consultar el contenido público del foro.
- Solo los usuarios autenticados puedan crear publicaciones, comentarios y votos.
- Cada usuario pueda modificar sus propios datos y contenido.
- Los moderadores puedan realizar las acciones de moderación autorizadas.
- Los administradores puedan gestionar las categorías y los usuarios.
- Ningún usuario pueda modificar su propio rol para obtener privilegios.

La asignación y modificación de roles se realizará mediante operaciones protegidas.

Los permisos no dependerán exclusivamente de las comprobaciones realizadas en React.

## 7. Almacenamiento de imágenes

Las imágenes no se guardarán directamente en PostgreSQL.

Se utilizará Supabase Storage para almacenar los archivos.

Inicialmente se utilizará para:
- Avatares de usuarios.

En el futuro podrá ampliarse para imágenes adjuntas a publicaciones.

La tabla `profiles` almacenará la dirección del avatar mediante `avatar_url`.

## 8. Elementos fuera del alcance inicial

Para mantener la base de datos sencilla, no se incluirán inicialmente:

- Respuestas anidadas.
- Historial de modificaciones.
- Sistema de denuncias.
- Notificaciones.
- Mensajes privados.
- Listas personalizadas de favoritos.
- Estadísticas avanzadas.
- Catálogo musical independiente.

Estas funcionalidades podrán estudiarse en futuras versiones.

## 9. Resumen de tablas

| Tabla | Función |
|---|---|
| profiles | Perfiles y roles de usuarios. |
| posts | Publicaciones del foro. |
| comments | Respuestas a publicaciones. |
| categories | Categorías del foro. |
| votes | Votos positivos y negativos. |
| favorites | Publicaciones guardadas. |

## 10. Estado del documento

**Estado:** Modelo inicial de datos definido.

**Base de datos:** PostgreSQL mediante Supabase.

**Proyecto:** ProyectADO.