import {
  fetchPokemon,
  fetchPokemonByTypeName,
  fetchPokemonList,
  fetchPokemonTypes,
} from '../api/pokeApi'
import { Pokemon } from '../lib/types'

describe('pokeapi.ts', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  //Test fetchpokemon
  it('Fetchpokemon returns mocked pokemon', async () => {
    //Mock test for global fetch function
    const mockPokemon: Pokemon = {
      id: 1,
      name: 'bulbasaur',
      abilities: [],
      types: [],
      cries: { latest: '', legacy: '' },
      sprites: { front_default: '' },
      height: 7,
      weight: 69,
      stats: [],
    }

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
    const mockList = {
      results: [
        { name: 'bulbasaur', url: 'url1' },
        { name: 'ivysaur', url: 'url2' },
      ],
    }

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

  describe('fetchPokemonByTypeName', () => {
    it('returns a list of pokemon for a given type', async () => {
      const mockResponse = {
        pokemon: [
          { pokemon: { name: 'bulbasaur', url: '.../1/' } },
          { pokemon: { name: 'ivysaur', url: '.../2/' } },
        ],
      }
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
  const mockTypes = {
    results: [
      { name: 'fire', url: 'https://pokeapi.co/api/v2/type/10/' },
      { name: 'water', url: 'https://pokeapi.co/api/v2/type/11/' },
    ],
  }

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
