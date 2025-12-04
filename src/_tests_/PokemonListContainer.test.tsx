import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { PokemonListContainer } from '../components/PokemonListContainer'
import { FavoritesContext } from '../lib'
import { vi } from 'vitest'
import { fetchPokemonList, fetchPokemonByTypeName, PokemonFromTypeResponse } from '../api/pokeApi'

// Use centralized PokeAPI mock for API calls
vi.mock('../api/pokeApi', async () => await import('../_mock_/pokeApi'))

// Mock the InfoCard barrel (correct import path) to simplify testing
vi.mock('../components/InfoCard', () => ({
  PokeCard: ({ id }: { id: number }) => (
    <section data-testid={`poke-card-${id}`}>{`Pokemon ${id}`}</section>
  ),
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
      <FavoritesContext.Provider value={favoritesValue}>
        <MemoryRouter>{children}</MemoryRouter>
      </FavoritesContext.Provider>
    </QueryClientProvider>
  )
}

type PokemonListResponse = { count: number; results: { name: string; url: string }[] }

describe('PokemonListContainer', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
  })

  it('paginates the default list of pokemon', async () => {
    const firstPage: PokemonListResponse = {
      count: 20,
      results: Array.from({ length: 9 }, (_, i) => ({
        name: `p${i}`,
        url: `.../${i + 1}/`,
      })),
    }
    const secondPage: PokemonListResponse = {
      count: 20,
      results: Array.from({ length: 9 }, (_, i) => ({
        name: `p${i + 9}`,
        url: `.../${i + 10}/`,
      })),
    }
    vi.mocked(fetchPokemonList).mockResolvedValueOnce(firstPage).mockResolvedValueOnce(secondPage)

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
    vi.mocked(fetchPokemonByTypeName).mockImplementation(
      () => new Promise<PokemonFromTypeResponse>(() => {}), // never resolves
    )
    render(<PokemonListContainer selectedTypes={['grass']} showFavoritesOnly={false} />, {
      wrapper: createWrapper(),
    })
    expect(screen.getByText('Filtering Pokémon...')).toBeInTheDocument()
  })

  it('shows perfect matches before partial matches', async () => {
    const grassPokemon: PokemonFromTypeResponse = {
      pokemon: [
        { pokemon: { name: 'bulbasaur', url: '.../1/' } }, // Perfect
        { pokemon: { name: 'chikorita', url: '.../152/' } }, // Partial
      ],
    }
    const poisonPokemon: PokemonFromTypeResponse = {
      pokemon: [
        { pokemon: { name: 'bulbasaur', url: '.../1/' } }, // Perfect
        { pokemon: { name: 'ekans', url: '.../23/' } }, // Partial
      ],
    }
    vi.mocked(fetchPokemonByTypeName).mockImplementation((type) => {
      if (type === 'grass') return Promise.resolve(grassPokemon)
      if (type === 'poison') return Promise.resolve(poisonPokemon)
      return Promise.resolve({ pokemon: [] })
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
    const manyPokemon: PokemonFromTypeResponse = {
      pokemon: Array.from({ length: 20 }, (_, i) => ({
        pokemon: { name: `p${i}`, url: `.../${i + 1}/` },
      })),
    }
    vi.mocked(fetchPokemonByTypeName).mockResolvedValue(manyPokemon)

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
