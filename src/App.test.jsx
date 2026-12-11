import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('muestra el contenido principal de Inicio', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'La conversación empieza aquí.',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Conversaciones recientes' }),
    ).toBeInTheDocument()
  })

  it('navega entre las vistas mediante estado', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Catálogo' }))
    expect(
      screen.getByRole('heading', { name: 'Catálogo de canciones' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Categorías' }))
    expect(
      screen.getByRole('heading', { name: 'Categorías' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Popular' }))
    expect(
      screen.getByRole('heading', { name: 'Popular' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Inicio' }))
    expect(
      screen.getByRole('heading', {
        name: 'La conversación empieza aquí.',
      }),
    ).toBeInTheDocument()
  })

  it('muestra seis canciones y abre la página provisional seleccionada', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Catálogo' }))

    expect(
      screen.getAllByRole('button', { name: /^Abrir / }),
    ).toHaveLength(6)

    const songs = [
      ['Usseewa', '2020'],
      ['Luz de neón', '2024'],
      ['Órbita azul', '2023'],
      ['Marea baja', '2022'],
      ['Bosque eléctrico', '2021'],
      ['Calle del eco', '2025'],
    ]

    songs.forEach(([title, year]) => {
      fireEvent.click(
        screen.getByRole('button', { name: `Abrir ${title}` }),
      )
      expect(
        screen.getByRole('heading', { name: `${title} (${year})` }),
      ).toBeInTheDocument()
      expect(
        screen.getByText('Contenido completo pendiente'),
      ).toBeInTheDocument()

      fireEvent.click(
        screen.getByRole('button', { name: 'Volver al catálogo' }),
      )
      expect(
        screen.getByRole('heading', { name: 'Catálogo de canciones' }),
      ).toBeInTheDocument()
    })
  })

  it('la acción principal lleva a Categorías', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Explorar categorías' }),
    )
    expect(
      screen.getByRole('heading', { name: 'Categorías' }),
    ).toBeInTheDocument()
  })
})
