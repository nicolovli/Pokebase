import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { vi } from 'vitest'
import { InformationPage } from '../pages'

// Mock only the InfoCard barrel to avoid react-query usage in PokeInfo
vi.mock('../components/InfoCard', () => ({
  PokeInfo: () => <section data-testid="poke-info">PokeInfo</section>,
}))

describe('InformationPage', () => {
  it('renders ArrowLeft, ArrowRight and PokeInfo components', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <InformationPage />
      </MemoryRouter>,
    )

    // Arrows are rendered from Buttons barrel (real components)
    expect(screen.getByTestId('arrow_left')).toBeInTheDocument()
    expect(screen.getByTestId('arrow_right')).toBeInTheDocument()
    expect(screen.getByTestId('poke-info')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /home/i })).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('Home button redirects to "/" when clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/information/25']}>
        <Routes>
          <Route path="/information/25" element={<InformationPage />} />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>,
    )

    const button = screen.getByRole('button', { name: /home/i })
    await userEvent.click(button)

    expect(screen.getByText('Home Page')).toBeInTheDocument()
  })
})
