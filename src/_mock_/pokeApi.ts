import { vi } from 'vitest'

// Small helpers to produce consistent mock data across tests
export const buildPokemon = (id = 25) => ({
  id,
  name: id === 25 ? 'pikachu' : `pokemon-${id}`,
  height: 4,
  weight: 60,
  sprites: { front_default: 'pikachu.png' },
  types: [{ type: { name: 'electric' } }],
  stats: [
    { base_stat: 35, stat: { name: 'hp' } },
    { base_stat: 55, stat: { name: 'attack' } },
  ],
  abilities: [{ ability: { name: 'static' } }],
  cries: {
    latest: 'https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/25.ogg',
    legacy: 'https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/legacy/25.ogg',
  },
})

// Default mock responses
export const defaultList = (count = 20, length = 9) => ({
  count,
  results: Array.from({ length }, (_, i) => ({
    name: `p${i}`,
    url: `https://pokeapi.co/api/v2/pokemon/${i + 1}/`,
  })),
})

// Default mock types response
export const defaultTypes = () => ({
  results: [
    { name: 'fire', url: 'https://pokeapi.co/api/v2/type/10' },
    { name: 'water', url: 'https://pokeapi.co/api/v2/type/11' },
    { name: 'grass', url: 'https://pokeapi.co/api/v2/type/12' },
  ],
})

// Default mock response for fetching pokemon by type
export const defaultByType = (typeName: string, ids: number[] = [1, 2]) => ({
  pokemon: ids.map((id) => ({
    pokemon: { name: `p${id}`, url: `https://pokeapi.co/api/v2/pokemon/${id}/` },
  })),
})

// Module-level mocks mirroring the real API surface
export const fetchPokemon = vi.fn((id: number) => Promise.resolve(buildPokemon(id ?? 25)))
export const fetchPokemonList = vi.fn(() => Promise.resolve(defaultList()))
export const fetchPokemonTypes = vi.fn(() => Promise.resolve(defaultTypes()))
export const fetchPokemonByTypeName = vi.fn((typeName: string) =>
  Promise.resolve(defaultByType(typeName)),
)

// Utilities to reset all mocks at once between tests if desired
export const resetPokeApiMocks = () => {
  fetchPokemon.mockReset()
  fetchPokemonList.mockReset()
  fetchPokemonTypes.mockReset()
  fetchPokemonByTypeName.mockReset()
}
