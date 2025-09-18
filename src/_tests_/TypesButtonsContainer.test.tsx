import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import '@testing-library/jest-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'

vi.mock('../api/pokeApi', () => {
  type TypesResp = { results: { name: string }[] }
  return {
    fetchPokemonTypes: vi.fn<() => Promise<TypesResp>>(),
  }
})

import * as pokeApi from '../api/pokeApi'

const mockTypes = [{ name: 'fire' }, { name: 'water' }, { name: 'grass' }]

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })

describe('TypesButtonsContainer', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('shows loading skeletons then renders type buttons', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer />
      </QueryClientProvider>,
    )

    expect(screen.getByRole('status')).toBeInTheDocument()
    const fireBtn = await screen.findByRole('button', { name: /fire/i })
    expect(fireBtn).toBeInTheDocument()
  })

  test('handles API error and can retry', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockRejectedValueOnce(new Error('API error'))
    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer />
      </QueryClientProvider>,
    )

    const retryBtn = await screen.findByRole('button', { name: /Try again/i })
    expect(retryBtn).toBeInTheDocument()

    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    await userEvent.click(retryBtn)

    const waterBtn = await screen.findByRole('button', { name: /water/i })
    expect(waterBtn).toBeInTheDocument()
  })

  test('supports multi-select and emits changes to parent', async () => {
    const handleChange = vi.fn()
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer onTypesChange={handleChange} initialSelected={[]} />
      </QueryClientProvider>,
    )

    const fireBtn = await screen.findByRole('button', { name: /fire/i })
    const waterBtn = await screen.findByRole('button', { name: /water/i })
    await userEvent.click(fireBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire']))
    })

    await userEvent.click(waterBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire', 'water']))
    })

    expect(handleChange).toHaveBeenCalledTimes(3)
    expect(handleChange).toHaveBeenCalledWith([])
    expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire']))
    expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire', 'water']))
  })

  test('respects initialSelected', async () => {
    vi.mocked(pokeApi.fetchPokemonTypes).mockResolvedValueOnce({ results: mockTypes })

    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer initialSelected={['grass']} />
      </QueryClientProvider>,
    )

    const grassBtn = await screen.findByRole('button', { name: /grass/i })
    expect(grassBtn).toHaveClass('isSelected')
  })
})
