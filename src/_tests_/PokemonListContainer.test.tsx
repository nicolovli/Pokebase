import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PokemonListContainer } from '../components/PokemonListContainer'
import { FavoritesContext } from '../context/FavoritesContext'
import { vi } from 'vitest'

// Mock the PokeCard component to simplify testing
vi.mock('../components/PokeCard', () => ({
  PokeCard: ({ id }) => <section data-testid={`poke-card-${id}`}>{`Pokemon ${id}`}</section>,
}))

const createWrapper = (favorites: number[] = []) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // Disable retries for tests
      },
    },
  })
  const favoritesValue = { favorites, toggleFavorite: vi.fn() }
  return ({ children }) => (
    <QueryClientProvider client={queryClient}>
      <FavoritesContext.Provider value={favoritesValue}>{children}</FavoritesContext.Provider>
    </QueryClientProvider>
  )
}

describe('PokemonListContainer', () => {
  beforeEach(() => {
    vi.restoreAllMocks() // Reset mocks before each test
    sessionStorage.clear()
  })

  it('renders the default paginated list of pokemon', async () => {
    const pokemonList = {
      count: 20,
      results: Array.from({ length: 9 }, (_, i) => ({
        name: `p${i}`,
        url: `.../${i + 1}/`,
      })),
    }
    vi.stubGlobal('fetch', () =>
      Promise.resolve({ ok: true, json: () => Promise.resolve(pokemonList) }),
    )

    render(<PokemonListContainer selectedTypes={[]} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })

    expect(screen.getByText('Loading Pokémon...')).toBeInTheDocument()

    await waitFor(() => {
      for (let i = 1; i <= 9; i++) {
        expect(screen.getByText(`Pokemon ${i}`)).toBeInTheDocument()
      }
      expect(screen.queryByText('Pokemon 10')).not.toBeInTheDocument()
    })
  })

  it('paginates the default list of pokemon', async () => {
    const firstPage = {
      count: 20,
      results: Array.from({ length: 9 }, (_, i) => ({
        name: `p${i}`,
        url: `.../${i + 1}/`,
      })),
    }
    const secondPage = {
      count: 20,
      results: Array.from({ length: 9 }, (_, i) => ({
        name: `p${i + 9}`,
        url: `.../${i + 10}/`,
      })),
    }

    const fetchMock = vi.fn()
    fetchMock.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(firstPage) })
    fetchMock.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(secondPage) })
    vi.stubGlobal('fetch', fetchMock)

    render(<PokemonListContainer selectedTypes={[]} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(screen.getByText('Pokemon 9')).toBeInTheDocument()
    })

    await userEvent.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(() => {
      expect(screen.getByText('Pokemon 18')).toBeInTheDocument()
      expect(screen.queryByText('Pokemon 9')).not.toBeInTheDocument()
    })
  })

  it('renders only favorite pokemon when showFavoritesOnly is true', () => {
    const favorites = [1, 4, 7]
    render(<PokemonListContainer selectedTypes={[]} showFavoritesOnly={true} />, {
      wrapper: createWrapper(favorites),
    })
    expect(screen.getByText('Pokemon 1')).toBeInTheDocument()
    expect(screen.getByText('Pokemon 4')).toBeInTheDocument()
    expect(screen.getByText('Pokemon 7')).toBeInTheDocument()
    expect(screen.queryByText('Pokemon 2')).not.toBeInTheDocument()
  })

  it('shows a loading message while filtering', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    ) // Never resolves
    render(<PokemonListContainer selectedTypes={['grass']} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })
    expect(screen.getByText('Filtering Pokémon...')).toBeInTheDocument()
  })

  it('shows perfect matches before partial matches', async () => {
    const grassPokemon = {
      pokemon: [
        { pokemon: { name: 'bulbasaur', url: '.../1/' } }, // Perfect
        { pokemon: { name: 'chikorita', url: '.../152/' } }, // Partial
      ],
    }
    const poisonPokemon = {
      pokemon: [
        { pokemon: { name: 'bulbasaur', url: '.../1/' } }, // Perfect
        { pokemon: { name: 'ekans', url: '.../23/' } }, // Partial
      ],
    }

    vi.stubGlobal('fetch', (url) => {
      if (url.toString().includes('grass')) {
        return Promise.resolve({ ok: true, json: () => Promise.resolve(grassPokemon) })
      }
      if (url.toString().includes('poison')) {
        return Promise.resolve({ ok: true, json: () => Promise.resolve(poisonPokemon) })
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
    })

    render(<PokemonListContainer selectedTypes={['grass', 'poison']} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      const cards = screen.getAllByTestId(/poke-card-/)
      // Bulbasaur (ID 1) should be first as it's a perfect match
      expect(cards[0].textContent).toBe('Pokemon 1')
    })
  })

  it('paginates the results for a filtered list', async () => {
    const manyPokemon = {
      pokemon: Array.from({ length: 20 }, (_, i) => ({
        pokemon: { name: `p${i}`, url: `.../${i + 1}/` },
      })),
    }

    vi.stubGlobal('fetch', () =>
      Promise.resolve({ ok: true, json: () => Promise.resolve(manyPokemon) }),
    )

    render(<PokemonListContainer selectedTypes={['normal']} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      // Should see the first 9 cards
      expect(screen.getByText('Pokemon 9')).toBeInTheDocument()
      expect(screen.queryByText('Pokemon 10')).not.toBeInTheDocument()
    })

    // Go to the next page
    await userEvent.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(() => {
      // Should see the remaining 11 cards
      expect(screen.queryByText('Pokemon 9')).not.toBeInTheDocument()
      expect(screen.getByText('Pokemon 10')).toBeInTheDocument()
      expect(screen.getByText('Pokemon 18')).toBeInTheDocument()
      expect(screen.queryByText('Pokemon 20')).not.toBeInTheDocument()
    })
  })
})
