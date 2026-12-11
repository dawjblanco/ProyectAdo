const categories = [
  {
    icon: '♪',
    title: 'Música',
    count: '24 conversaciones',
    tone: 'cyan',
  },
  {
    icon: '✦',
    title: 'Descubrimientos',
    count: '16 conversaciones',
    tone: 'coral',
  },
  {
    icon: '●',
    title: 'Actualidad',
    count: '11 conversaciones',
    tone: 'cyan',
  },
  {
    icon: '#',
    title: 'General',
    count: '31 conversaciones',
    tone: 'coral',
  },
]

function HomePage({ onNavigate }) {
  return (
    <>
      <section className="category-hero" aria-labelledby="titulo-categorias">
        <div className="category-hero-copy">
          <p className="eyebrow">Inicio · Categorías</p>
          <h1 id="titulo-categorias">Categorías</h1>
          <p>
            Elige un tema y entra directamente en una conversación cercana a tus intereses.
          </p>
        </div>

        <div className="category-hero-stats" aria-label="Resumen de categorías">
          <div><strong>4</strong><span>Categorías</span></div>
          <div><strong>82</strong><span>Conversaciones</span></div>
        </div>
      </section>

      <section className="category-section" aria-labelledby="titulo-explora">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explora por tema</p>
            <h2 id="titulo-explora">Elige por dónde empezar</h2>
          </div>
          <button
            className="text-link"
            type="button"
            onClick={() => onNavigate('popular')}
          >
            Ver populares <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="home-category-grid">
          {categories.map((category) => (
            <button
              className={`home-category-card home-category-card-${category.tone}`}
              type="button"
              key={category.title}
              onClick={() => onNavigate('popular')}
              aria-label={`Ver conversaciones populares de ${category.title}`}
            >
              <span className="home-category-icon" aria-hidden="true">
                {category.icon}
              </span>
              <span className="home-category-copy">
                <strong>{category.title}</strong>
                <small>{category.count}</small>
              </span>
              <span className="home-category-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

export default HomePage
