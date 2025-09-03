import { fetchPokemon, fetchPokemonList } from '../api/pokeApi'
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
      forms: [],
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
})
