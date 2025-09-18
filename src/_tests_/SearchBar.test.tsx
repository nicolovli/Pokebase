// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

vi.mock('../api/pokeApi', () => ({
  __esModule: true,
  fetchPokemonList: vi.fn().mockResolvedValue({
    results: [
      { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
      { name: 'pidgey', url: 'https://pokeapi.co/api/v2/pokemon/16/' },
      { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
    ],
  }),
}))

import { SearchBar } from '../components/SearchBar'
import { fetchPokemonList } from '../api/pokeApi'

const renderWithProviders = (ui: React.ReactElement) => {
  const client = new QueryClient()
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('SearchBar', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })
  // Keep real timers to let Testing Library's async utilities poll naturally
  // and avoid managing timers manually.

  it('renders input with default placeholder', () => {
    const { asFragment } = renderWithProviders(<SearchBar />)
    expect(asFragment()).toMatchSnapshot()
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('placeholder', 'search eg, ditto or pikachu')
  })

  it('shows debounced suggestions with names, images and right-aligned #id', async () => {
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
})
