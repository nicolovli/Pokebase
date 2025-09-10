// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { HomePage } from '../pages/HomePage'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const renderWithQueryClient = (ui: React.ReactElement) => {
  const queryClient = new QueryClient()
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

describe('HomePage (shell)', () => {
  it('renders the main sections', () => {
    const { container } = renderWithQueryClient(<HomePage />)

    // Section landmarks via aria-labels used in the shell
    expect(screen.getByLabelText(/search/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/filters and sorting/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/card list/i)).toBeInTheDocument()

    // Structural containers used for layout
    expect(container.querySelector('.home__filterbar')).toBeTruthy()
    expect(container.querySelector('.home__sort')).toBeTruthy()
    expect(container.querySelector('.home__grid')).toBeTruthy()
  })

  it('shows six placeholder cards inside the grid', () => {
    const { container } = renderWithQueryClient(<HomePage />)
    const grid = container.querySelector('.home__grid')
    const cards = grid?.querySelectorAll('article')
    expect(cards?.length).toBe(6)
  })
})
