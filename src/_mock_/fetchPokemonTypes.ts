import { vi } from 'vitest'

export const fetchPokemonTypes = vi.fn(() =>
  Promise.resolve([{ name: 'fire' }, { name: 'water' }, { name: 'grass' }]),
)
