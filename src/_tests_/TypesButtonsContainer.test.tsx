import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import '@testing-library/jest-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode } from 'react'
import * as pokeApi from '../api'
import { TypesButtonsContainer } from '../components/Buttons'
import { defaultTypes } from '../_mock_/pokeApi'

// Use the centralized PokeAPI mock calls
vi.mock('../api/pokeApi', async () => await import('../_mock_/pokeApi'))

const mockTypes = defaultTypes().results

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

const renderWithRQ = (ui: ReactNode) =>
  render(<QueryClientProvider client={createTestQueryClient()}>{ui}</QueryClientProvider>)

describe('TypesButtonsContainer', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
  })

  it('shows loading skeletons then renders type buttons', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    renderWithRQ(<TypesButtonsContainer />)

    expect(screen.getByRole('status')).toBeInTheDocument()
    const fireBtn = await screen.findByRole('button', { name: /fire/i })
    expect(fireBtn).toBeInTheDocument()
  })

  it('handles API error and can retry', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockRejectedValueOnce(new Error('API error'))
    renderWithRQ(<TypesButtonsContainer />)

    const retryBtn = await screen.findByRole('button', { name: /Try again/i })
    expect(retryBtn).toBeInTheDocument()

    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    await userEvent.click(retryBtn)

    const waterBtn = await screen.findByRole('button', { name: /water/i })
    expect(waterBtn).toBeInTheDocument()
  })

  it('supports multi-select and emits changes to parent', async () => {
    const handleChange = vi.fn()
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    renderWithRQ(<TypesButtonsContainer onTypesChange={handleChange} initialSelected={[]} />)

    const fireBtn = await screen.findByRole('button', { name: /fire/i })
    const waterBtn = await screen.findByRole('button', { name: /water/i })

    await userEvent.click(fireBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(['fire'])
    })

    await userEvent.click(waterBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire', 'water']))
    })

    // First call on mount with [], then after each click
    expect(handleChange.mock.calls[0][0]).toEqual([])
    expect(handleChange.mock.calls[1][0]).toEqual(['fire'])
    expect(new Set(handleChange.mock.calls[2][0])).toEqual(new Set(['fire', 'water']))
  })

  it('respects initialSelected', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })
    renderWithRQ(<TypesButtonsContainer initialSelected={['grass']} />)

    const grassBtn = await screen.findByRole('button', { name: /grass/i })
    expect(grassBtn).toHaveClass('isSelected')
  })

  it('enables reset when a type is selected and clears on click', async () => {
    const onChange = vi.fn()
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    renderWithRQ(<TypesButtonsContainer onTypesChange={onChange} initialSelected={[]} />)

    const resetBtn = await screen.findByRole('button', { name: /reset type/i })
    expect(resetBtn).toBeDisabled()

    const fireBtn = await screen.findByRole('button', { name: /fire type not selected/i })
    await userEvent.click(fireBtn)

    expect(resetBtn).not.toBeDisabled()

    await userEvent.click(resetBtn)
    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith([])
    })
    expect(resetBtn).toBeDisabled()
  })

  it('restores selection from sessionStorage on remount', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    const { unmount } = renderWithRQ(
      <TypesButtonsContainer onTypesChange={vi.fn()} initialSelected={[]} />,
    )

    const grassBtn = await screen.findByRole('button', { name: /grass type not selected/i })
    await userEvent.click(grassBtn)

    // Unmount and mount again – selection should persist from sessionStorage
    unmount()

    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })
    renderWithRQ(<TypesButtonsContainer onTypesChange={vi.fn()} initialSelected={[]} />)

    const grassAfter = await screen.findByRole('button', { name: /grass/i })
    expect(grassAfter).toHaveClass('isSelected')
  })
})
