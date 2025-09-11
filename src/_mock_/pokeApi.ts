import { vi } from 'vitest'

export const fetchPokemon = vi.fn(
  () =>
    new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            id: 25,
            name: 'pikachu',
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
              latest:
                'https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/25.ogg',
            },
          }),
        50,
      ),
    ),
)
