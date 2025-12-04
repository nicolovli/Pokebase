// @vitest-environment jsdom
import { it, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen, within, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { FavoritesProvider } from '../lib'

// Use the centralized PokeAPI mock calls
vi.mock('../api/pokeApi', async () => await import('../_mock_/pokeApi'))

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

it('HomePage: per element — placeholder OR component assertions', async () => {
  const { HomePage } = await import('../pages')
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

  // Wait for the grid to settle with all 9 cards rendered
  await waitFor(() => {
    const count = container.querySelectorAll('.home__grid article').length
    expect(count).toBe(9)
  })
  // With shared mock defaults, wait for names to load then assert
  await waitFor(() => {
    const nameEls = container.querySelectorAll('.poke-name')
    expect(nameEls.length).toBe(9)
  })
  const names = Array.from(container.querySelectorAll('.poke-name')).map(
    (el) => el.textContent?.toLowerCase() || '',
  )
  expect(names.some((n) => /pokemon-\d+/.test(n))).toBe(true)
})
