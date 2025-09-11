// @vitest-environment jsdom
import { it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen, within } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Minimal provider wrapper
const withProviders = (ui: React.ReactElement) => {
  const client = new QueryClient()
  return render(
    <QueryClientProvider client={client}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>,
  )
}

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

  // Grid: placeholder cards OR real cards
  const placeholderCards = container.querySelectorAll('.home__grid .shell--card')
  if (placeholderCards.length) {
    expect(placeholderCards.length).toBe(6)
  } else {
    // Expect 6 articles (real cards) when placeholders are gone
    expect(container.querySelectorAll('.home__grid article').length).toBe(6)
  }
})
