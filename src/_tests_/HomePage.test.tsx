// @vitest-environment jsdom
import { it, expect, beforeEach, vi, Mock } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen, within } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { fetchPokemon } from '../_mock_/pokeApi'
import { fetchPokemonTypes } from '../_mock_/fetchPokemonTypes'
import { FavoritesProvider } from '../context/FavoritesContext'
import { fetchPokemonList } from '../api/pokeApi'

// Mock pokemon and types from queries
vi.mock('../api/pokeApi', () => ({
  fetchPokemon,
  fetchPokemonTypes,
  fetchPokemonList: vi.fn(),
  fetchPokemonByTypeName: vi.fn(),
}))

const withProviders = (ui: React.ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return render(
    <QueryClientProvider client={client}>
      <FavoritesProvider>
        <BrowserRouter>{ui}</BrowserRouter>
      </FavoritesProvider>
    </QueryClientProvider>,
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  ;(fetchPokemon as Mock).mockResolvedValue({
    id: 25,
    name: 'pikachu',
    types: [{ type: { name: 'electric' } }],
    sprites: { front_default: 'pikachu.png' },
  })
  ;(fetchPokemonList as Mock).mockResolvedValue({
    count: 20,
    results: Array.from({ length: 9 }, (_, i) => ({
      name: `p${i}`,
      url: `.../${i + 1}/`,
    })),
  })
})

it('HomePage: loaded state matches snapshot (focused)', async () => {
  const { HomePage } = await import('../pages/HomePage')
  withProviders(<HomePage />)

  await screen.findAllByRole('article')

  const gridSection = screen.getByLabelText(/card list/i)
  expect(gridSection).toMatchSnapshot()
})

it('HomePage: per element — placeholder OR component assertions', async () => {
  const { HomePage } = await import('../pages/HomePage')
  const { container } = withProviders(<HomePage />)

  // Sections always present
  const searchSection = screen.getByLabelText(/search/i, { selector: 'section' })
  const toolbarSection = screen.getByLabelText(/filters and sorting/i)
  const gridSection = screen.getByLabelText(/card list/i)

  expect(searchSection).toBeInTheDocument()
  expect(toolbarSection).toBeInTheDocument()
  expect(gridSection).toBeInTheDocument()

  // Big homepage logo should be present (distinct from header logo)
  expect(screen.getByAltText(/pok[eé]base logo/i)).toBeInTheDocument()

  // Search: placeholder OR input
  const searchPlaceholder = within(searchSection).queryByText(/search input/i)
  const searchInput = within(searchSection).queryByRole('textbox')
  expect(searchPlaceholder || searchInput).toBeTruthy()
  if (searchPlaceholder) expect(searchInput).toBeNull()
  if (searchInput) expect(searchPlaceholder).toBeNull()

  // Filter bar: placeholder OR any non-shell content (future filter component)
  const filterRegion = container.querySelector('.home__filterbar') as HTMLElement
  expect(filterRegion).toBeTruthy()
  const filterPlaceholder = within(filterRegion).queryByText(/filter bar/i)
  const hasFilterContent = !!filterRegion.querySelector('*:not(.shell)')
  expect(filterPlaceholder || hasFilterContent).toBeTruthy()

  // Sort: placeholder OR an interactive control (button/combobox/listbox)
  const sortRegion = container.querySelector('.home__sort') as HTMLElement
  expect(sortRegion).toBeTruthy()
  const sortPlaceholder = within(sortRegion).queryByText(/sort by type/i)
  const sortControl =
    within(sortRegion).queryByRole('button') ||
    within(sortRegion).queryByRole('combobox') ||
    within(sortRegion).queryByRole('listbox')
  expect(sortPlaceholder || sortControl).toBeTruthy()

  // Waits for a card to be present and checks for 9 cards
  await screen.findAllByRole('article')

  const articles = container.querySelectorAll('.home__grid article')
  expect(articles.length).toBe(9)
  expect(screen.getAllByText(/pikachu/i).length).toBe(9)
})
