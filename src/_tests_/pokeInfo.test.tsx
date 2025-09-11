import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import { PokeInfo } from '../components/PokeInfo'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Create a fresh QueryClient for each test to avoid cache pollution
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // disable retries to avoid unwanted delays in tests
      },
    },
  })

describe('PokeInfo', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders loading state', () => {
    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/pokemon/25']}>
          <Routes>
            <Route path="/pokemon/:id" element={<PokeInfo />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  test('renders pokemon info after load', async () => {
    const queryClient = createTestQueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/pokemon/25']}>
          <Routes>
            <Route path="/pokemon/:id" element={<PokeInfo />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const pokemonName = await screen.findByText('pikachu')
    expect(pokemonName).toBeInTheDocument()
    expect(screen.getByText('#025')).toBeInTheDocument()
    expect(screen.getByText('pikachu')).toBeInTheDocument()
    expect(screen.getByText('HP')).toBeInTheDocument()
    expect(screen.getByText('35')).toBeInTheDocument()
    expect(screen.getByText('ATK')).toBeInTheDocument()
    expect(screen.getByText('static')).toBeInTheDocument()
  })

  let audioInstance: { src?: string; play: () => void } | undefined

  beforeEach(() => {
    vi.clearAllMocks()
    audioInstance = undefined // reset before each test
  })

  test('plays sound when clicking sound icon', async () => {
    const queryClient = createTestQueryClient()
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

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/pokemon/25']}>
          <Routes>
            <Route path="/pokemon/:id" element={<PokeInfo />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const soundIcon = await screen.findByAltText('Play Sound')
    await userEvent.click(soundIcon)

    expect(playMock).toHaveBeenCalled()
    expect(audioInstance?.src).toBe(
      'https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/25.ogg',
    )
  })

  test('shows alert when audio play fails', async () => {
    const queryClient = createTestQueryClient()
    const playMock = vi.fn().mockRejectedValue(new Error('fail'))
    const alertMock = vi.fn()
    vi.stubGlobal('alert', alertMock)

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

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/pokemon/25']}>
          <Routes>
            <Route path="/pokemon/:id" element={<PokeInfo />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const soundIcon = await screen.findByAltText('Play Sound')
    await userEvent.click(soundIcon)

    expect(playMock).toHaveBeenCalled()
    expect(alertMock).toHaveBeenCalledWith('Audio not supported on this browser.')
  })
})
