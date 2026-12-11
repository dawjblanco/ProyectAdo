function SongPage({ song, onBack }) {
  return (
    <div className="song-page compact-page">
      <section className="provisional-page" aria-labelledby="titulo-cancion">
        <p className="eyebrow">Destino provisional</p>
        <h1 id="titulo-cancion">
          {song ? `${song.title} (${song.year})` : 'Página de la canción'}
        </h1>
        <p>Contenido completo pendiente</p>
        <button className="catalog-button" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span> Volver al catálogo
        </button>
      </section>
    </div>
  )
}

export default SongPage
