import { useState } from 'react'
import HomePage from './pages/HomePage'
import PopularPage from './pages/PopularPage'
import CatalogPage from './pages/CatalogPage'
import SongPage from './pages/SongPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'

const views = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'popular', label: 'Popular' },
  { id: 'registro', label: 'Registro' },
  { id: 'perfil', label: 'Perfil' },
]

function App() {
  const [activeView, setActiveView] = useState('inicio')
  const [selectedSong, setSelectedSong] = useState(null)

  const handleSelectSong = (song) => {
    setSelectedSong(song)
    setActiveView('cancion')
  }

  const pages = {
    inicio: <HomePage onNavigate={setActiveView} />,
    catalogo: <CatalogPage onSelectSong={handleSelectSong} />,
    popular: <PopularPage />,
    registro: <RegisterPage onNavigate={setActiveView} />,
    perfil: <ProfilePage onNavigate={setActiveView} />,
    cancion: (
      <SongPage
        song={selectedSong}
        onBack={() => setActiveView('catalogo')}
      />
    ),
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <button
            className="brand"
            type="button"
            onClick={() => setActiveView('inicio')}
            aria-label="ProyectADO, ir a Inicio"
          >
            <span className="brand-mark" aria-hidden="true">P</span>
            <span>ProyectADO</span>
          </button>

          <div className="header-actions">
            <nav aria-label="Navegación principal">
              <ul className="nav-list">
                {views
                  .filter((view) =>
                    ['inicio', 'catalogo', 'popular'].includes(view.id)
                  )
                  .map((view) => (
                    <li key={view.id}>
                      <button
                        type="button"
                        aria-current={activeView === view.id ? 'page' : undefined}
                        onClick={() => setActiveView(view.id)}
                      >
                        {view.label}
                      </button>
                    </li>
                  ))}
              </ul>
            </nav>

            <button
              className="header-user"
              type="button"
              onClick={() => setActiveView('perfil')}
              aria-label="Abrir perfil de Lucía Marea"
            >
              <span className="header-avatar" aria-hidden="true">LM</span>
              <span className="header-user-name">Lucía Marea</span>
            </button>
          </div>
        </div>
      </header>

      <main id="contenido" className="container" aria-live="polite">
        {pages[activeView]}
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>ProyectADO · Comunidad de conversación</p>
        </div>
      </footer>
    </div>
  )
}

export default App
