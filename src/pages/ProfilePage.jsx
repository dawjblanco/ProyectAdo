const createdThreads = [
  {
    category: 'Descubrimientos',
    title: 'La canción que cambió mi noche',
    description: 'Una selección pequeña de temas para escuchar sin prisa.',
    responses: '12 respuestas',
  },
  {
    category: 'Álbumes',
    title: '¿Qué disco merece otra escucha?',
    description: 'Revisamos álbumes antiguos con una mirada nueva.',
    responses: '8 respuestas',
  },
  {
    category: 'General',
    title: 'Tu banda sonora de domingo',
    description: 'Comparte tres canciones para acompañar el descanso.',
    responses: '21 respuestas',
  },
]

const comments = [
  {
    thread: '¿Qué estás escuchando ahora?',
    comment:
      'El último tema de la lista tiene una energía increíble. Lo añadiría a una ruta nocturna.',
    time: 'hace 35 min',
    reactions: '14 reacciones',
  },
  {
    thread: 'Una voz que deberías conocer',
    comment:
      'Me gusta cómo cambia el ritmo en el estribillo. Tiene un punto muy cinematográfico.',
    time: 'ayer',
    reactions: '9 reacciones',
  },
  {
    thread: 'La canción que nunca saltas',
    comment:
      'Esa intro siempre consigue que vuelva al principio. Es una de esas canciones que no envejecen.',
    time: 'hace 3 días',
    reactions: '22 reacciones',
  },
]

function ProfilePage({ onNavigate }) {
  return (
    <div className="profile-page">
      <section className="profile-hero" aria-labelledby="titulo-perfil">
        <div className="profile-identidad">
          <div className="avatar" aria-hidden="true">LM</div>
          <div>
            <p className="eyebrow">Perfil personal ficticio</p>
            <h1 id="titulo-perfil">Lucía Marea</h1>
            <p className="profile-username">@lucia_onda</p>
            <p className="profile-description">
              Oyente curiosa, coleccionista de hallazgos y fan de los álbumes que
              cuentan historias.
            </p>
          </div>
        </div>

        <dl className="profile-stats" aria-label="Estadísticas visuales del perfil">
          <div>
            <dt>Hilos</dt>
            <dd>4</dd>
          </div>
          <div>
            <dt>Comentarios</dt>
            <dd>18</dd>
          </div>
          <div>
            <dt>Reacciones</dt>
            <dd>126</dd>
          </div>
        </dl>
      </section>

      <section className="profile-section" aria-labelledby="titulo-hilos">
        <div className="section-heading compact-heading">
          <div>
            <p className="eyebrow">Actividad publicada</p>
            <h2 id="titulo-hilos">Hilos creados</h2>
          </div>
          <span className="section-count">4 hilos ficticios</span>
        </div>

        <div className="profile-list">
          {createdThreads.map((thread) => (
            <article className="profile-card" key={thread.title}>
              <div>
                <span className="tag">{thread.category}</span>
                <h3>{thread.title}</h3>
                <p>{thread.description}</p>
              </div>
              <div className="profile-card-meta">
                <span>{thread.responses}</span>
                <button
                  className="profile-card-link"
                  type="button"
                  onClick={() => onNavigate('popular')}
                >
                  Ver conversación <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-labelledby="titulo-comentarios">
        <div className="section-heading compact-heading">
          <div>
            <p className="eyebrow">Participación reciente</p>
            <h2 id="titulo-comentarios">Comentarios realizados</h2>
          </div>
          <span className="section-count">3 comentarios ficticios</span>
        </div>

        <div className="profile-list">
          {comments.map((comment) => (
            <article className="comment-card" key={comment.thread}>
              <div className="comment-context">
                <span>En el hilo</span>
                <strong>{comment.thread}</strong>
              </div>
              <p>“{comment.comment}”</p>
              <div className="comment-meta">
                <span>{comment.time}</span>
                <span>{comment.reactions}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="profile-return">
        <button
          className="button"
          type="button"
          onClick={() => onNavigate('inicio')}
        >
          Volver al inicio <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}

export default ProfilePage
