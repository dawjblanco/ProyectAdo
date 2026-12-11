const songs = [
  {
    id: 'usseewa',
    title: 'Usseewa',
    year: 2020,
    type: 'Single ficticio',
    rating: 5,
    note: '5/5',
    coverClass: 'song-cover-cyan',
  },
  {
    id: 'luz-neon',
    title: 'Luz de neón',
    year: 2024,
    type: 'Álbum ficticio',
    rating: 4,
    note: '4/5',
    coverClass: 'song-cover-coral',
  },
  {
    id: 'orbita-azul',
    title: 'Órbita azul',
    year: 2023,
    type: 'Colaboración ficticia',
    rating: 4,
    note: '4,3/5',
    coverClass: 'song-cover-violet',
  },
  {
    id: 'marea-baja',
    title: 'Marea baja',
    year: 2022,
    type: 'Single ficticio',
    rating: 3,
    note: '3,8/5',
    coverClass: 'song-cover-gold',
  },
  {
    id: 'bosque-electrico',
    title: 'Bosque eléctrico',
    year: 2021,
    type: 'Álbum ficticio',
    rating: 5,
    note: '4,7/5',
    coverClass: 'song-cover-green',
  },
  {
    id: 'calle-del-eco',
    title: 'Calle del eco',
    year: 2025,
    type: 'Colaboración ficticia',
    rating: 4,
    note: '4,1/5',
    coverClass: 'song-cover-pink',
  },
]

function CatalogPage({ onSelectSong }) {
  return (
    <div className="catalog-page compact-page">
      <section className="page-intro" aria-labelledby="titulo-catalogo">
        <p className="eyebrow">Selección ficticia</p>
        <h1 id="titulo-catalogo">Catálogo de canciones</h1>
        <p>
          Un ejemplo compacto de canciones, tipos y notas visuales para revisar el boceto.
        </p>
      </section>

      <section aria-labelledby="titulo-filtros">
        <h2 id="titulo-filtros" className="visually-hidden">
          Filtros visuales
        </h2>
        <div
          className="filter-list"
          role="group"
          aria-label="Filtros visuales sin funcionalidad"
        >
          <span className="filter-chip filter-chip-active">Todas</span>
          <span className="filter-chip">Singles</span>
          <span className="filter-chip">Álbumes</span>
          <span className="filter-chip">Colaboraciones</span>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="titulo-ejemplos">
        <div className="section-heading compact-heading">
          <h2 id="titulo-ejemplos">Ejemplos del catálogo</h2>
          <span className="catalog-count">6 canciones ficticias</span>
        </div>

        <div className="song-grid">
          {songs.map((song) => (
            <article className="song-card" key={song.id}>
              <div
                className={`song-cover ${song.coverClass}`}
                aria-hidden="true"
              >
                <span>{song.title.charAt(0)}</span>
              </div>

              <div className="song-card-content">
                <div>
                  <span className="song-type">{song.type}</span>
                  <h3>
                    {song.title} <span>({song.year})</span>
                  </h3>
                  <p className="song-subtitle">Review · Análisis</p>
                </div>

                <div className="song-card-footer">
                  <div>
                    <span
                      className="stars"
                      role="img"
                      aria-label={`Valoración ficticia: ${song.rating} de 5 estrellas`}
                    >
                      <span aria-hidden="true">
                        {'★'.repeat(song.rating)}
                        {'☆'.repeat(5 - song.rating)}
                      </span>
                    </span>
                    <span className="fake-note">Nota ficticia: {song.note}</span>
                  </div>

                  <button
                    className="listen-button"
                    type="button"
                    aria-label={`Abrir ${song.title}`}
                    onClick={() => onSelectSong(song)}
                  >
                    Escuchar <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default CatalogPage
