import { useQueries } from '@tanstack/react-query'
import { fetchPokemonByTypeName, queryKeys, PokemonFromTypeResponse } from '../../api'

const getPokemonIdFromUrl = (url: string) => parseInt(url.split('/').filter(Boolean).pop()!, 10)

// hook to filter Pokémon by selected types + pagination logic
export const useFilteredPokemon = (
  selectedTypes: string[],
  currentPage: number,
  itemsPerPage = 9,
) => {
  const typeQueries = useQueries({
    queries: selectedTypes.map((type) => ({
      queryKey: queryKeys.pokemon.byType(type),
      queryFn: ({ signal }) => fetchPokemonByTypeName(type, signal),
      enabled: selectedTypes.length > 0,
      staleTime: 10 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
    })),
  })

  const isLoading = typeQueries.some((q) => q.isLoading)
  const pokemonLists = typeQueries.map(
    (q) =>
      (q.data as PokemonFromTypeResponse)?.pokemon.map((p) => getPokemonIdFromUrl(p.pokemon.url)) ||
      [],
  )

  // count IDs to find matches across multiple types
  const idCounts = new Map<number, number>()
  pokemonLists.flat().forEach((id) => idCounts.set(id, (idCounts.get(id) || 0) + 1))

  // separate perfect matches (appear in all selected types) and partial matches
  const perfectMatches: number[] = []
  const partialMatches: number[] = []

  idCounts.forEach((count, id) => {
    if (count === selectedTypes.length) perfectMatches.push(id)
    else partialMatches.push(id)
  })

  perfectMatches.sort((a, b) => a - b)
  partialMatches.sort((a, b) => a - b)

  const allFiltered = [...perfectMatches, ...partialMatches]

  // ddjust currentPage if it's out of bounds after filtering
  const totalPages = Math.max(1, Math.ceil(allFiltered.length / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedIds = allFiltered.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage)

  return { pokemonIds: paginatedIds, totalPages, isLoading }
}
