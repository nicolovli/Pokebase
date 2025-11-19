// Centralized query keys to avoid typos and keep caching predictable
// Usage examples:
//   queryKey: queryKeys.pokemon.detail(id)

export const queryKeys = {
  pokemon: {
    detail: (id: string | number) => ['pokemon', String(id)] as const,
    list: (page: number) => ['pokemon-list', page] as const,
    byType: (typeName: string) => ['pokemon-by-type', typeName] as const,
  },
  types: {
    all: ['pokemonTypes'] as const,
  },
  search: {
    allNames: ['pokemon', 'all-names'] as const,
  },
} as const
