import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import '@testing-library/jest-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
import { fetchPokemonTypes } from '../_mock_/fetchPokemonTypes'

vi.mock('../api/pokemonApi', () => ({
  fetchPokemonTypes,
}))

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
    fetchPokemonTypes.mockResolvedValueOnce(mockTypes)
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
    fetchPokemonTypes.mockRejectedValueOnce(new Error('API error'))
    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer />
      </QueryClientProvider>,
    )

    const retryBtn = await screen.findByRole('button', { name: /Clear/i })
    expect(retryBtn).toBeInTheDocument()

    fetchPokemonTypes.mockResolvedValueOnce(mockTypes)
    fireEvent.click(retryBtn)

    const waterBtn = await screen.findByRole('button', { name: /water/i })
    expect(waterBtn).toBeInTheDocument()
  })

  test('supports multi-select and emits changes to parent', async () => {
    const handleChange = vi.fn()
    fetchPokemonTypes.mockResolvedValueOnce(mockTypes)
    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <TypesButtonsContainer onTypesChange={handleChange} initialSelected={[]} />
      </QueryClientProvider>,
    )

    const fireBtn = await screen.findByRole('button', { name: /fire/i })
    const waterBtn = await screen.findByRole('button', { name: /water/i })
    fireEvent.click(fireBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire']))
    })

    fireEvent.click(waterBtn)
    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire', 'water']))
    })

    expect(handleChange).toHaveBeenCalledTimes(3)
    expect(handleChange).toHaveBeenCalledWith([])
    expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire']))
    expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['fire', 'water']))
  })

  test('respects initialSelected', async () => {
    fetchPokemonTypes.mockResolvedValueOnce(mockTypes)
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
