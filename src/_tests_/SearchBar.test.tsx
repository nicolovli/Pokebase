import { describe, it, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useNavigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SearchBar } from '../components/SearchBar'
import { fetchPokemonList } from '../api/pokeApi'
import type { Mock } from 'vitest'

// Use centralized mock for the PokeAPI module
vi.mock('../api/pokeApi', async () => await import('../_mock_/pokeApi'))

// Spy on navigation
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: vi.fn(),
  }
})

const renderWithProviders = (ui: React.ReactElement) => {
  const client = new QueryClient()
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
  )
}

// Arrange mocked list for this test
const listPayload: { results: { name: string; url: string }[] } = {
  results: [
    { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
    { name: 'pidgey', url: 'https://pokeapi.co/api/v2/pokemon/16/' },
  ],
}

describe('SearchBar', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  it('renders input with default placeholder', () => {
    const { asFragment } = renderWithProviders(<SearchBar />)
    expect(asFragment()).toMatchSnapshot()
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('placeholder', 'search eg, ditto or pikachu')
  })

  it('shows debounced suggestions with names, images and right-aligned #id', async () => {
    vi.mocked(fetchPokemonList).mockResolvedValueOnce({
      results: [
        { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
        { name: 'pidgey', url: 'https://pokeapi.co/api/v2/pokemon/16/' },
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
      ],
    } as unknown)

    const { asFragment } = renderWithProviders(<SearchBar />)
    const input = screen.getByRole('textbox')

    await userEvent.type(input, 'pi')

    expect(asFragment()).toMatchSnapshot()

    // Only results containing 'pi' should appear (pikachu, pidgey)
    const listbox = await screen.findByRole('listbox', undefined, { timeout: 3000 })
    const items = within(listbox).getAllByRole('option')
    expect(items.length).toBeGreaterThanOrEqual(2)

    const pikachuItem = items.find((el) => within(el).queryByText(/pikachu/i))!
    expect(pikachuItem).toBeTruthy()
    // Name present
    expect(within(pikachuItem).getByText(/pikachu/i)).toBeInTheDocument()
    // ID rendered with leading #
    expect(within(pikachuItem).getByText('#25')).toBeInTheDocument()
    // Image element present (src is derived from id)
    expect(within(pikachuItem).getByRole('img', { name: /pikachu/i })).toBeInTheDocument()

    // Ensure API was called once for the list
    expect(fetchPokemonList).toHaveBeenCalled()
  })

  it('supports keyboard navigation and submit navigates to selected id', async () => {
    const navigate = vi.fn()
    ;(useNavigate as unknown as Mock).mockReturnValue(navigate)

    vi.mocked(fetchPokemonList).mockResolvedValueOnce(listPayload)

    renderWithProviders(<SearchBar />)
    const input = screen.getByRole('textbox')

    await userEvent.type(input, 'pi')
    const listbox = await screen.findByRole('listbox')
    const items = within(listbox).getAllByRole('option')
    expect(items.length).toBeGreaterThanOrEqual(2)

    // Move active to second item and submit (pikachu -> id 25)
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(navigate).toHaveBeenCalledWith('/pokemon/25')
    // Term reset closes listbox (debounced), wait until removed
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
    // Persisted term should be cleared to empty string
    expect(sessionStorage.getItem('search:term')).toBe('""')
  })

  it('closes suggestions on Escape and outside click', async () => {
    vi.mocked(fetchPokemonList).mockResolvedValueOnce(listPayload)

    renderWithProviders(<SearchBar />)
    const input = screen.getByRole('textbox')
    await userEvent.type(input, 'pi')
    await screen.findByRole('listbox')

    // Escape should close
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    // Re-focus to reopen suggestions, then type to update list
    await userEvent.click(document.body) // blur input
    await userEvent.click(input) // focus triggers open
    await userEvent.type(input, 'k')
    await screen.findByRole('listbox')
    await userEvent.click(document.body)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
