import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { vi } from 'vitest'
import { PokeCard } from '../components/PokeCard'
import { MemoryRouter } from 'react-router-dom'
import { FavoritesProvider } from '../context/FavoritesContext'

vi.mock('../api/pokeApi', async () => {
  const { fetchPokemon } = await import('../_mock_/pokeApi')
  return { fetchPokemon }
})

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

const renderWithProviders = (ui: React.ReactNode) => {
  const queryClient = createTestQueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <FavoritesProvider>{ui}</FavoritesProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('PokeCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading state', () => {
    const { asFragment } = renderWithProviders(<PokeCard id={25} />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders error state', async () => {
    const { fetchPokemon } = await import('../_mock_/pokeApi')
    fetchPokemon.mockRejectedValueOnce(new Error('fail'))

    renderWithProviders(<PokeCard id={25} />)
    expect(await screen.findByText('Not found')).toBeInTheDocument()
  })

  it('renders pokemon info after load', async () => {
    renderWithProviders(<PokeCard id={25} />)

    expect(await screen.findByText('pikachu')).toBeInTheDocument()
    expect(screen.getByText('#025')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /learn more/i })).toBeInTheDocument()
    expect(screen.getByAltText('pikachu')).toHaveAttribute('src', 'pikachu.png')
    expect(screen.getByText('electric')).toBeInTheDocument()
  })

  it('clicking heart icon toggles favorite', async () => {
    const { container } = renderWithProviders(<PokeCard id={25} />)

    await screen.findByText('pikachu')

    const heartIcon = container.querySelector('svg')
    expect(heartIcon).toBeTruthy()
    expect(heartIcon).toHaveAttribute('fill', 'none')

    await userEvent.click(heartIcon!)

    expect(heartIcon).toHaveAttribute('fill', 'pink')
  })

  it('clicking learn more button', async () => {
    renderWithProviders(<PokeCard id={25} />)
    const learnMoreBtn = await screen.findByRole('button', { name: /learn more/i })
    await userEvent.click(learnMoreBtn)
  })
})
