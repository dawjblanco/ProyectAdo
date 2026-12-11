const categories = [
  { icon: '♪', title: 'Música', count: '24 conversaciones' },
  { icon: '✦', title: 'Descubrimientos', count: '16 conversaciones' },
  { icon: '●', title: 'Actualidad', count: '11 conversaciones' },
  { icon: '#', title: 'General', count: '31 conversaciones' },
]

function CategoriesPage() {
  return (
    <div className="compact-page">
      <section className="page-intro" aria-labelledby="titulo-categorias">
        <p className="eyebrow">Explora por tema</p>
        <h1 id="titulo-categorias">Categorías</h1>
        <p>Elige un tema y entra en una conversación cercana a tus intereses.</p>
      </section>

      <section aria-label="Listado de categorías">
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.title}>
              <span className="category-icon" aria-hidden="true">{category.icon}</span>
              <span>
                <strong>{category.title}</strong>
                <small>{category.count}</small>
              </span>
              <span aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <aside className="compact-note" aria-label="Consejo de navegación">
        <strong>¿No sabes por dónde empezar?</strong>
        <p>Consulta Popular para ver las conversaciones con más actividad.</p>
      </aside>
    </div>
  )
}

export default CategoriesPage
