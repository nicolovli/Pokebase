import { render, screen } from '@testing-library/react'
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

describe('InformationPage', () => {
  // TODO: Need test for homebutton

  it('renders ArrowLeft, ArrowRight and PokeInfo components', () => {
    render(
      <MemoryRouter>
        <InformationPage />
      </MemoryRouter>,
    )

    expect(screen.getByTestId('arrow-left')).toBeInTheDocument()
    expect(screen.getByTestId('arrow-right')).toBeInTheDocument()
    expect(screen.getByTestId('poke-info')).toBeInTheDocument()
  })
})
