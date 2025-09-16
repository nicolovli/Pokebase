import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { InformationPage } from '../pages/InformationPage'

vi.mock('../components/ArrowLeft', () => ({
  ArrowLeft: () => <div data-testid="arrow-left">ArrowLeft</div>,
}))

vi.mock('../components/ArrowRight', () => ({
  ArrowRight: () => <div data-testid="arrow-right">ArrowRight</div>,
}))

vi.mock('../components/PokeInfo', () => ({
  PokeInfo: () => <div data-testid="poke-info">PokeInfo</div>,
}))

vi.mock('../components/BackButton', async () => {
  const actual = await vi.importActual('../components/BackButton')
  return {
    ...actual,
    BackButton: actual.BackButton,
  }
})

describe('InformationPage', () => {
  it('renders ArrowLeft, ArrowRight and PokeInfo components', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <InformationPage />
      </MemoryRouter>,
    )

    expect(screen.getByTestId('arrow-left')).toBeInTheDocument()
    expect(screen.getByTestId('arrow-right')).toBeInTheDocument()
    expect(screen.getByTestId('poke-info')).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('Home button redirects to "/" when clicked', () => {
    const assignMock = vi.fn()
    Object.defineProperty(window, 'location', {
      value: { assign: assignMock },
      writable: true,
    })

    render(
      <MemoryRouter>
        <InformationPage />
      </MemoryRouter>,
    )

    const button = screen.getByRole('button', { name: /home/i })
    fireEvent.click(button)

    expect(assignMock).toHaveBeenCalledWith('/')
  })
})
