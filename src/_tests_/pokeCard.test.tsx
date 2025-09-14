import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { vi, Mock } from 'vitest'
import { PokeCard } from '../components/PokeCard'
import { fetchPokemon } from '../api/pokeApi'
import { MemoryRouter } from 'react-router-dom'

vi.mock('../api/pokeApi', () => ({
  fetchPokemon: vi.fn(),
}))

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

describe('PokeCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders loading state', () => {
    ;(fetchPokemon as Mock).mockReturnValue(new Promise(() => {}))

    const queryClient = createTestQueryClient()
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PokeCard id={25} />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  test('renders error state', async () => {
    ;(fetchPokemon as Mock).mockRejectedValue(new Error('fail'))

    const queryClient = createTestQueryClient()
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PokeCard id={25} />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(await screen.findByText('Not found')).toBeInTheDocument()
  })

  test('renders pokemon info after load', async () => {
    ;(fetchPokemon as Mock).mockResolvedValue({
      id: 25,
      name: 'pikachu',
      types: [{ type: { name: 'electric' } }],
      sprites: { front_default: 'pikachu.png' },
    })

    const queryClient = createTestQueryClient()
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PokeCard id={25} />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(await screen.findByText('pikachu')).toBeInTheDocument()
    expect(screen.getByText('#025')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /learn more/i })).toBeInTheDocument()
    expect(screen.getByAltText('pikachu')).toHaveAttribute('src', 'pikachu.png')
    expect(screen.getByText('electric')).toBeInTheDocument()
  })

  test('clicking learn more button', async () => {
    ;(fetchPokemon as Mock).mockResolvedValue({
      id: 25,
      name: 'pikachu',
      types: [{ type: { name: 'electric' } }],
      sprites: { front_default: 'pikachu.png' },
    })

    const queryClient = createTestQueryClient()
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PokeCard id={25} />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const learnMoreBtn = await screen.findByRole('button', { name: /learn more/i })
    await userEvent.click(learnMoreBtn)
  })
})
