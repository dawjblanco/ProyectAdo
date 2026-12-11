# Boceto de la estructura — ProyectADO

Este documento reúne los bocetos de la organización del proyecto. Su finalidad es servir como referencia visual mientras se desarrolla la aplicación.

---

## 1. Diagrama general de carpetas

```text
proyectAdo/
├── doc/
│   ├── ARCHITECTURE.md
│   ├── BACKLOG.md
│   ├── DATABASE.md
│   ├── DESCRIPCION.md
│   ├── ESTRUCTURA.md
│   ├── HERRAMIENTAS.md
│   ├── TESTING.md
│   └── WORKFLOW.md
├── public/
│   └── favicon.svg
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

## 2. Responsabilidad de cada zona

```text
┌────────────────────────────────────────────────────────────┐
│                        proyectAdo                          │
└────────────────────────────────────────────────────────────┘
                 │
        ┌────────┼────────────────┐
        │        │                │
        ▼        ▼                ▼
┌───────────┐ ┌───────────┐ ┌────────────────┐
│   doc/    │ │ public/   │ │     src/       │
│ Document. │ │ Recursos  │ │ Código React   │
│ técnica   │ │ públicos  │ │ y aplicación   │
└───────────┘ └───────────┘ └────────────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
                    ▼            ▼            ▼
             ┌──────────┐  ┌──────────┐  ┌──────────┐
             │ components│  │ pages/   │  │ services │
             │ Reutiliz. │  │ Vistas   │  │ Datos    │
             └──────────┘  └──────────┘  └──────────┘
                    │
         ┌──────────┼──────────┐
         ▼          ▼          ▼
    ┌────────┐ ┌────────┐ ┌────────┐
    │ styles │ │ test/  │ │ utils/ │
    │ CSS    │ │ Pruebas│ │ Ayudas │
    └────────┘ └────────┘ └────────┘

┌────────────────────────────────────────────────────────────┐
│                        supabase/                           │
│  migrations/ = estructura SQL  |  tests/ = pruebas RLS     │
└────────────────────────────────────────────────────────────┘
```

---

## 3. Cómo se conectan HTML, JavaScript y CSS

```text
┌────────────────────────────────────────────────────────────┐
│                       index.html                           │
│                                                            │
│  - Documento HTML inicial                                  │
│  - Contiene <div id="root"></div>                          │
│  - Carga /src/main.jsx                                     │
│  - Incluye el favicon                                      │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                     src/main.jsx                           │
│                                                            │
│  - Importa React                                           │
│  - Importa App.jsx                                         │
│  - Importa Bootstrap                                       │
│  - Importa bootstrap-custom.css                             │
│  - Importa global.css                                       │
│  - Renderiza App dentro de #root                           │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                       src/App.jsx                          │
│                                                            │
│  - Componente principal                                    │
│  - Organiza la aplicación                                  │
│  - Selecciona la vista actual                              │
│  - Renderiza páginas y componentes                         │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                     src/pages/                             │
│                                                            │
│  HomePage.jsx       Registro y inicio                      │
│  LoginPage.jsx      Perfil                                 │
│  RegisterPage.jsx   Detalle de publicación                 │
│  ProfilePage.jsx                                           │
│  PostDetailPage.jsx                                        │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                   src/components/                          │
│                                                            │
│  auth/       Registro e inicio de sesión                   │
│  comments/   Comentarios y respuestas                      │
│  common/     Botones, alertas y carga                      │
│  posts/      Publicaciones, votos y favoritos              │
│  profile/    Información y edición del perfil              │
└────────────────────────────────────────────────────────────┘
```

---

## 4. Flujo de datos y eventos

```text
Usuario
   │
   │ Hace clic, escribe o envía un formulario
   ▼
Componente React
   │
   ├── Ejecuta onClick / onSubmit / onChange
   ├── Valida datos
   └── Actualiza el estado de React
   │
   ▼
src/services/
   │
   ├── auth.js       (cuando exista)
   ├── posts.js      (cuando exista)
   ├── profiles.js   (cuando exista)
   └── supabase.js   (cliente configurado)
   │
   ▼
Supabase
   │
   ├── Auth
   ├── PostgreSQL
   ├── RLS
   └── Storage
   │
   ▼
Respuesta con datos o error
   │
   ▼
Estado de React
   │
   ├── Datos
   ├── Estado de carga
   ├── Mensaje de error
   └── Usuario autenticado
   │
   ▼
React vuelve a renderizar el JSX
   │
   ▼
HTML generado dentro de #root
```

---

## 5. Flujo de estilos CSS

```text
src/main.jsx
   │
   ├── bootstrap/dist/css/bootstrap.min.css
   │      └── Rejilla, botones, formularios y componentes
   │
   ├── src/styles/bootstrap-custom.css
   │      └── Personalización de Bootstrap
   │
   └── src/styles/global.css
          └── Colores, tipografía, fondo y estilos generales

Los estilos se cargan en este orden:

1. Bootstrap.
2. Personalización de Bootstrap.
3. Estilos globales propios.

Los componentes utilizan:

- Clases de Bootstrap.
- Clases propias de los archivos CSS.
- Estilos específicos solo si una necesidad concreta lo justifica.
```

---

## 6. Ejemplo de una publicación

```text
src/pages/HomePage.jsx
   │
   │ Solicita publicaciones mediante src/services/
   ▼
src/components/posts/PostList.jsx
   │
   │ Recibe un array de publicaciones
   ▼
src/components/posts/PostCard.jsx
   │
   ├── Recibe una publicación mediante props
   ├── Genera el JSX visible
   ├── Usa clases de Bootstrap
   └── Usa clases CSS propias
   │
   ▼
HTML generado por React
   │
   ├── Tarjeta
   ├── Título
   ├── Autor
   ├── Contenido
   ├── Botones
   └── Contadores de votos
```

---

## 7. Diferencia entre HTML, JSX, JavaScript y CSS

| Tecnología | Archivo principal | Función |
|---|---|---|
| HTML | `index.html` | Contenedor inicial y carga de la aplicación. |
| JSX | Archivos `.jsx` | Describe la interfaz usando una sintaxis similar a HTML. |
| JavaScript | Archivos `.js` y `.jsx` | Gestiona datos, eventos, estado y comunicación. |
| CSS | Archivos `.css` | Controla colores, tamaños, espacios y responsive. |

### HTML

`index.html` es el único archivo HTML completo. Contiene el contenedor `#root`, pero no contiene las vistas del foro.

### JSX

Los archivos `.jsx` describen la interfaz que React debe mostrar. React transforma ese JSX en elementos HTML dentro de `#root`.

### JavaScript

Los archivos `.js` y `.jsx` contienen la lógica:

- Estados.
- Eventos.
- Validaciones.
- Consultas.
- Respuestas de Supabase.
- Control de errores.

### CSS

Los archivos `.css` no generan contenido ni lógica. Se encargan de la apariencia:

- Colores.
- Tipografías.
- Espaciado.
- Distribución.
- Diseño responsive.
- Estados visuales.

---

## 8. Orden de carga

```text
1. El navegador lee index.html.
2. index.html carga /src/main.jsx.
3. main.jsx carga React y los estilos.
4. main.jsx monta App.jsx dentro de #root.
5. App.jsx selecciona la página.
6. La página utiliza componentes.
7. Los componentes ejecutan lógica y solicitan datos.
8. Los servicios comunican con Supabase.
9. React recibe la respuesta y vuelve a renderizar.
10. CSS aplica la apariencia al HTML generado.
```

---

## 9. Reglas del boceto

- `index.html` solo aporta el contenedor inicial.
- Los componentes React generan la interfaz mediante JSX.
- Las páginas agrupan componentes y representan vistas completas.
- Los servicios contienen la comunicación con Supabase.
- Los estilos se cargan desde `src/main.jsx`.
- Las pruebas se colocan junto al archivo que comprueban.
- Las migraciones SQL se mantienen en `supabase/migrations/`.
- Las pruebas de RLS se mantienen en `supabase/tests/`.
- No se deben incluir claves secretas en archivos JavaScript del frontend.

Este boceto deberá actualizarse si cambia la estructura o el flujo de la aplicación.
