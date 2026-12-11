const popularConversations = [
  {
    rank: '01',
    category: 'Música',
    title: 'La canción que nunca saltas',
    activity: '47 respuestas · 186 votos',
  },
  {
    rank: '02',
    category: 'Descubrimientos',
    title: 'Una voz que deberías conocer',
    activity: '39 respuestas · 154 votos',
  },
  {
    rank: '03',
    category: 'General',
    title: '¿Qué estás escuchando ahora?',
    activity: '32 respuestas · 129 votos',
  },
  {
    rank: '04',
    category: 'Actualidad',
    title: 'Resumen rápido de la semana',
    activity: '21 respuestas · 94 votos',
  },
]

function PopularPage() {
  return (
    <div className="compact-page">
      <section className="page-intro" aria-labelledby="titulo-popular">
        <p className="eyebrow">Lo más activo</p>
        <h1 id="titulo-popular">Popular</h1>
        <p>Las conversaciones que están reuniendo más respuestas hoy.</p>
      </section>

      <section aria-labelledby="titulo-ranking">
        <div className="section-heading compact-heading">
          <h2 id="titulo-ranking">Ranking de hoy</h2>
          <span className="live-pill"><span aria-hidden="true"></span>Actualizado</span>
        </div>

        <ol className="ranking-list">
          {popularConversations.map((conversation) => (
            <li key={conversation.rank}>
              <span className="rank">{conversation.rank}</span>
              <div>
                <span className="tag">{conversation.category}</span>
                <h3>{conversation.title}</h3>
                <p>{conversation.activity}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default PopularPage
