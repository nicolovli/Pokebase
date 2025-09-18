import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { InformationPage } from '../pages/InformationPage'

vi.mock('../components/ArrowLeft', () => ({
  ArrowLeft: () => <section data-testid="arrow-left">ArrowLeft</section>,
}))

vi.mock('../components/ArrowRight', () => ({
  ArrowRight: () => <section data-testid="arrow-right">ArrowRight</section>,
}))

vi.mock('../components/PokeInfo', () => ({
  PokeInfo: () => <section data-testid="poke-info">PokeInfo</section>,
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
    expect(screen.getByRole('button', { name: /home/i })).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('Home button redirects to "/" when clicked', async () => {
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
    await userEvent.click(button)

    expect(assignMock).toHaveBeenCalledWith('/')
  })
})
