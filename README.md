# ProyectADO

Proyecto académico para desarrollar una comunidad web dedicada a Ado.

## Tecnologías

- React + JavaScript
- Vite
- Bootstrap + CSS personalizado
- Supabase
- PostgreSQL
- Vitest + React Testing Library

## Desarrollo

```bash
npm install
npm run dev
```

## Pruebas

```bash
npm test
```

## Agentes

El proyecto utiliza cuatro perfiles de agentes en `.github/agents/`:

- [Coordinator](.github/agents/coordinator.agent.md): organiza el trabajo y comunica el resultado.
- [Frontend Developer](.github/agents/frontend-developer.agent.md): desarrolla React, JavaScript, Bootstrap y CSS.
- [Backend & Data Developer](.github/agents/backend-data-developer.agent.md): gestiona Supabase, PostgreSQL y RLS.
- [QA & Documentation](.github/agents/qa-documentation.agent.md): revisa las tareas y mantiene la documentación.

Los agentes deben respetar las normas generales de [AGENTS.md](agents.md).

## Configuración

Copia `.env.example` como `.env` y añade las variables públicas de Supabase:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

No incluyas claves secretas de Supabase en el frontend.

## Estructura

```text
bocetos/
doc/
public/
src/
├── components/
│   ├── auth/
│   ├── comments/
│   ├── common/
│   ├── posts/
│   └── profile/
├── pages/
├── services/
├── styles/
├── test/
└── utils/
supabase/
├── migrations/
└── tests/
```

La carpeta `bocetos/` contiene diseños visuales estáticos de las vistas
afectadas. Se abre directamente en el navegador mediante HTML y CSS,
sin depender de React, Vite, instalaciones ni servicios externos.

Antes de modificar `src/`, Frontend Developer debe crear o actualizar
los bocetos necesarios y el usuario debe aprobarlos explícitamente.
Los cambios menores que no alteren composición, jerarquía, navegación
ni dirección visual pueden aplicarse sin boceto nuevo.

La documentación técnica está disponible en la carpeta `doc/`.

Consulta [ESTRUCTURA.md](doc/ESTRUCTURA.md) para conocer la
responsabilidad de cada carpeta y el flujo de la aplicación.

Consulta [BOCETO.md](doc/BOCETO.md) para ver los diagramas de la
estructura y del flujo de HTML, JavaScript y CSS.
