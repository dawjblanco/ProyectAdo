function RegisterPage({ onNavigate }) {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section className="registration-page compact-page">
      <div className="registration-layout">
        <aside className="registration-aside" aria-labelledby="titulo-registro">
          <div>
            <p className="eyebrow">Únete a la comunidad</p>
            <h1 id="titulo-registro">Crea tu perfil.</h1>
            <p>
              Comparte tus ideas, descubre nuevas conversaciones y guarda lo
              que te interese.
            </p>
          </div>

          <ul className="registration-perks" aria-label="Beneficios de registro">
            <li>Participa en conversaciones</li>
            <li>Guarda temas favoritos</li>
            <li>Construye tu perfil público</li>
          </ul>
        </aside>

        <form
          className="registration-form"
          aria-label="Formulario de registro visual"
          onSubmit={handleSubmit}
        >
          <p className="eyebrow">Datos imaginarios</p>
          <h2>Registro de usuario</h2>

          <fieldset>
            <legend className="visually-hidden">Datos personales</legend>

            <div className="form-field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Lucía"
                autoComplete="off"
              />
            </div>

            <div className="form-field">
              <label htmlFor="usuario">Nombre de usuario</label>
              <input
                id="usuario"
                name="usuario"
                type="text"
                placeholder="lucia_onda"
                autoComplete="off"
              />
            </div>

            <div className="form-field form-field-wide">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="lucia@example.com"
                autoComplete="off"
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="8 caracteres o más"
                autoComplete="off"
              />
            </div>

            <div className="form-field">
              <label htmlFor="password-confirm">Repetir contraseña</label>
              <input
                id="password-confirm"
                name="password-confirm"
                type="password"
                placeholder="Repite la contraseña"
                autoComplete="off"
              />
            </div>

            <div className="form-check">
              <input id="terminos" name="terminos" type="checkbox" />
              <label htmlFor="terminos">
                Acepto las condiciones de uso de este boceto visual.
              </label>
            </div>
          </fieldset>

          <div className="form-actions">
            <button className="button" type="submit">Crear cuenta</button>
            <button
              className="form-back-link"
              type="button"
              onClick={() => onNavigate('inicio')}
            >
              Volver al inicio
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default RegisterPage
