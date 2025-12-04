import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fetchPokemon } from '../api/pokeApi'
import { buildPokemon } from '../_mock_/pokeApi'
import { ReactNode } from 'react'
import { PokeInfo } from '../components/InfoCard'
import { FavoritesProvider, Pokemon } from '../lib'

// Use the centralized PokeAPI mock module
vi.mock('../api/pokeApi', async () => await import('../_mock_/pokeApi'))

// Create a fresh QueryClient for each it to avoid cache pollution
const createitQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // disable retries to avoid unwanted delays in its
      },
    },
  })

const renderWithProviders = (ui: ReactNode) => {
  const queryClient = createitQueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <MemoryRouter initialEntries={['/pokemon/25']}>
          <Routes>
            <Route path="/pokemon/:id" element={ui} />
          </Routes>
        </MemoryRouter>
      </FavoritesProvider>
    </QueryClientProvider>,
  )
}

describe('PokeInfo', () => {
  let audioInstance: { src?: string; play: () => void } | undefined

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchPokemon).mockImplementation((id: number) =>
      Promise.resolve(buildPokemon(id ?? 25) as Pokemon),
    )
    audioInstance = undefined // reset before each it
  })

  it('renders loading state', () => {
    const { asFragment } = renderWithProviders(<PokeInfo />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders pokemon info after load (structure assertions, no brittle snapshot)', async () => {
    renderWithProviders(<PokeInfo />)

    const pokemonName = await screen.findByText('pikachu')
    expect(pokemonName).toBeInTheDocument()
    expect(screen.getByText('#025')).toBeInTheDocument()
    expect(screen.getByText('HP')).toBeInTheDocument()
    expect(screen.getByText('35')).toBeInTheDocument()
    expect(screen.getByText('ATK')).toBeInTheDocument()
    expect(screen.getByText('static')).toBeInTheDocument()

    // Assert that stats container has at least the two mocked stats (hp & attack)
    const statEls = screen
      .getAllByRole('generic', { hidden: true })
      .filter((el) => el.className.includes('stat '))
    expect(statEls.length).toBeGreaterThanOrEqual(2)
  })

  it('plays sound when clicking sound icon', async () => {
    const playMock = vi.fn().mockResolvedValue(undefined)

    vi.stubGlobal(
      'Audio',
      class {
        src?: string
        constructor(url: string) {
          this.src = url
          audioInstance = { src: this.src, play: this.play }
        }
        play = playMock
      },
    )

    renderWithProviders(<PokeInfo />)

    const soundIconImg = await screen.findByAltText('Play Sound')
    const soundButton = soundIconImg.closest('button') as HTMLButtonElement
    expect(soundButton).toBeTruthy()
    await userEvent.click(soundButton)

    expect(playMock).toHaveBeenCalled()
    expect(audioInstance?.src).toBe(
      'https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/25.ogg',
    )
  })

  it('shows alert when audio play fails', async () => {
    const playMock = vi.fn().mockRejectedValue(new Error('fail'))
    const alertMock = vi.fn()
    vi.stubGlobal('alert', alertMock)

    const originalConsoleError = console.error
    console.error = vi.fn()

    vi.stubGlobal(
      'Audio',
      class {
        src?: string
        constructor(url: string) {
          this.src = url
          audioInstance = { src: this.src, play: this.play }
        }
        play = playMock
      },
    )

    renderWithProviders(<PokeInfo />)

    const soundIconImg = await screen.findByAltText('Play Sound', {}, { timeout: 1000 })
    const soundButton = soundIconImg.closest('button') as HTMLButtonElement
    await userEvent.click(soundButton)

    expect(playMock).toHaveBeenCalled()
    expect(alertMock).toHaveBeenCalledWith('Audio not supported on this browser.')

    console.error = originalConsoleError
  })

  it('prefetches neighbor pokemon ids', async () => {
    const navigateCallsBefore = vi.mocked(fetchPokemon).mock.calls.length

    renderWithProviders(<PokeInfo />)
    await screen.findByText('pikachu')

    // Called with current id (25) and neighbors (24, 26) due to prefetch
    const calls = vi.mocked(fetchPokemon).mock.calls.map((c) => c[0]) as number[]
    expect(calls).toEqual(expect.arrayContaining([25, 24, 26]))
    expect(vi.mocked(fetchPokemon).mock.calls.length).toBeGreaterThanOrEqual(
      navigateCallsBefore + 3,
    )
  })
})
