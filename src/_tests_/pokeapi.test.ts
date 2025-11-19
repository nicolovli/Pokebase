import {
  fetchPokemon,
  fetchPokemonByTypeName,
  fetchPokemonList,
  fetchPokemonTypes,
} from '../api/pokeApi'
import { ApiError } from '../api/apiError'
import { buildPokemon, defaultByType, defaultList, defaultTypes } from '../_mock_/pokeApi'

describe('pokeapi.ts', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  //Test fetchpokemon
  it('Fetchpokemon returns mocked pokemon', async () => {
    const mockPokemon = buildPokemon(1)

    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockPokemon),
        }),
      ),
    )

    const result = await fetchPokemon(1)
    expect(result).toEqual(mockPokemon)
    expect(fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/1')
  })

  it('fetchPokemon throws error if response not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false })),
    )

    await expect(fetchPokemon(1)).rejects.toThrow('Failed to fetch pokemon')
  })

  //Test fetchpokemonlist
  it('fetchpokemonlist retuns the whole pokemonlist', async () => {
    const mockList = defaultList(20, 9)

    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockList),
        }),
      ),
    )

    const result = await fetchPokemonList(2, 0)
    expect(result).toEqual(mockList)
    expect(fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon?limit=2&offset=0')
  })

  it('fetchpokemonlist throws error if response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false })),
    )
    await expect(fetchPokemonList()).rejects.toThrow('Failed to fetch pokemon list')
  })

  // test fetchPokemonByTypeName
  describe('fetchPokemonByTypeName', () => {
    it('returns a list of pokemon for a given type', async () => {
      const mockResponse = defaultByType('grass', [1, 2])
      vi.stubGlobal(
        'fetch',
        vi.fn(() =>
          Promise.resolve({
            ok: true,
            json: () => Promise.resolve(mockResponse),
          }),
        ),
      )

      const result = await fetchPokemonByTypeName('grass')
      expect(result).toEqual(mockResponse)
      expect(fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/type/grass')
    })

    it('throws an error if the fetch fails', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn(() => Promise.resolve({ ok: false })),
      )

      await expect(fetchPokemonByTypeName('grass')).rejects.toThrow(
        'Failed to fetch pokemon for type: grass',
      )
    })
  })
})

//Test fetchPokemonTypes
it('fetchPokemonTypes returns the types list', async () => {
  const mockTypes = defaultTypes()

  // Strongly type the mock to match `fetch`
  const mockFetch: typeof fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTypes),
    } as unknown as Response),
  )

  vi.stubGlobal('fetch', mockFetch)

  const result = await fetchPokemonTypes()
  expect(result).toEqual(mockTypes)
  expect(mockFetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/type')
})

it('fetchPokemonTypes throws if response not ok', async () => {
  const mockFetch: typeof fetch = vi.fn(() => Promise.resolve({ ok: false } as unknown as Response))

  vi.stubGlobal('fetch', mockFetch)

  await expect(fetchPokemonTypes()).rejects.toThrow('Failed to fetch pokemon types')
})

// test api error handling
describe('ApiError and safeFetchJson integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('wraps HTTP errors into ApiError with metadata', async () => {
    const mockResponse = {
      ok: false,
      status: 500,
      statusText: 'Server Error',
      headers: new Headers({ 'content-type': 'text/plain' }),
      text: () => Promise.resolve('Internal error'),
    } as unknown as Response

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(mockResponse)),
    )

    await expect(fetchPokemon(1)).rejects.toBeInstanceOf(ApiError)
    await fetchPokemon(1).catch((e: unknown) => {
      expect(e).toBeInstanceOf(ApiError)
      const err = e as ApiError
      expect(err.message).toBe('Failed to fetch pokemon') // base message preserved for tests/UI
      expect(err.status).toBe(500)
      expect(err.statusText).toBe('Server Error')
      expect(err.url).toContain('/pokemon/1')
      expect(err.userMessage).toContain('Server error') // friendly message
      expect(err.body).toContain('Internal error')
    })
  })

  it('produces user-friendly message for network failures', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new TypeError('Network down'))),
    )

    await fetchPokemon(2).catch((e: unknown) => {
      expect(e).toBeInstanceOf(ApiError)
      const err = e as ApiError
      expect(err.message).toBe('Failed to fetch pokemon')
      expect(err.userMessage).toContain('Network error')
    })
  })

  it('produces user-friendly message for aborted requests', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject({ name: 'AbortError' })),
    )

    await fetchPokemon(3).catch((e: unknown) => {
      expect(e).toBeInstanceOf(ApiError)
      const err = e as ApiError
      expect(err.userMessage).toContain('aborted or timed out')
    })
  })

  it('handles invalid JSON gracefully', async () => {
    const badJsonResponse = {
      ok: true,
      json: () => Promise.reject(new SyntaxError('Unexpected token < in JSON')),
    } as unknown as Response

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(badJsonResponse)),
    )

    await fetchPokemonTypes().catch((e: unknown) => {
      expect(e).toBeInstanceOf(ApiError)
      const err = e as ApiError
      expect(err.message).toBe('Failed to fetch pokemon types')
      expect(err.userMessage).toContain('invalid JSON')
    })
  })

  it('captures JSON error bodies when available', async () => {
    const mockResponse = {
      ok: false,
      status: 404,
      statusText: 'Not Found',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ detail: 'Not here' }),
    } as unknown as Response

    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(mockResponse)),
    )

    await fetchPokemonByTypeName('ghost').catch((e: unknown) => {
      expect(e).toBeInstanceOf(ApiError)
      const err = e as ApiError
      expect(err.message).toBe('Failed to fetch pokemon for type: ghost')
      expect(err.status).toBe(404)
      expect(err.userMessage).toContain('Not found')
      expect(err.body).toContain('"detail":"Not here"')
    })
  })
})
