# Bocetos visuales

Propuesta estática para revisar antes de implementar el frontend real.

## Cómo abrir

Abre `index.html` directamente en el navegador. Desde allí puedes navegar a
`catalogo.html`, `popular.html`, `registro.html` y `perfil.html`.

No necesita servidor, instalación ni dependencias.

## Vistas

- `index.html`: Inicio convertido en una página de Categorías, con título,
  explicación breve y tarjetas ficticias de temas.
- `catalogo.html`: catálogo visual ficticio de canciones con tipos, nota ficticia,
  valoración y enlaces provisionales a `cancion.html`.
- `cancion.html`: página provisional de destino para los identificadores del catálogo.
- `categorias.html`: archivo legado compacto con cuatro categorías. Ya no aparece
  en la navegación; `index.html` conserva Inicio como vista inicial de categorías.
- `popular.html`: vista compacta con un ranking breve.
- `registro.html`: registro visual compacto con datos ficticios y sin lógica.
- `perfil.html`: perfil personal ficticio con resumen, estadísticas, hilos creados
  y comentarios realizados.

## Criterios de revisión

- Dirección rosa/azul propia, con base azul profunda y acentos rosa.
- Rosas estilizadas construidas con capas CSS, pétalos superpuestos y espiral
  interna, sin imágenes externas.
- Profundidad mediante bordes translúcidos, sombras, halos y variación de tonos.
- Tipografía sans-serif compacta y contraste pensado para lectura nocturna.
- Navegación coherente entre Inicio, Catálogo, Popular, Registro y Perfil.
- Encabezado común con usuario ficticio, avatar y acceso al perfil.
- Navegación desde Inicio al catálogo y destino provisional de cada canción.
- Composición responsive para móvil y escritorio.
- Contraste, foco visible y texto alternativo básico.
- Contenido ficticio y sin llamadas a servicios.

La investigación breve y las fuentes públicas consultadas están en
`investigacion-ado.md`. El rosa/azul se presenta como dirección de boceto, no
como identidad oficial única de Ado.
