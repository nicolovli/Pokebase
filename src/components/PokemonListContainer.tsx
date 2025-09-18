import { useQueries, useQuery } from '@tanstack/react-query'
import { useFavorites } from '../context/FavoritesContext'
import { fetchPokemonByTypeName, fetchPokemonList, PokemonFromTypeResponse } from '../api/pokeApi'
import { PokeCard } from './PokeCard'
import { Pagination } from './Pagination'
import { useSessionStorage } from '../lib/useSessionStorage'

type PokemonListContainerProps = {
  selectedTypes: string[]
  showFavoritesOnly: boolean
}

const ITEMS_PER_PAGE = 9

// Helper to extract Pokémon ID from URL
const getPokemonIdFromUrl = (url: string): number => {
  const parts = url.split('/').filter(Boolean)
  return parseInt(parts[parts.length - 1], 10)
}

export const PokemonListContainer = ({
  selectedTypes,
  showFavoritesOnly,
}: PokemonListContainerProps) => {
  const { favorites } = useFavorites()
  const [currentPage, setCurrentPage] = useSessionStorage<number>('currentPage', 1)

  const { data: allPokemonData, isLoading: isLoadingAllPokemon } = useQuery({
    queryKey: ['pokemon-list', currentPage],
    queryFn: () => fetchPokemonList(ITEMS_PER_PAGE, (currentPage - 1) * ITEMS_PER_PAGE),
    enabled: selectedTypes.length === 0,
  })

  const typeQueries = useQueries({
    queries: selectedTypes.map((type) => ({
      queryKey: ['pokemon-by-type', type],
      queryFn: () => fetchPokemonByTypeName(type),
      enabled: selectedTypes.length > 0,
    })),
  })

  if (showFavoritesOnly) {
    return (
      <>
        {favorites.map((id) => (
          <PokeCard key={id} id={id} />
        ))}
      </>
    )
  }

  if (selectedTypes.length > 0) {
    const isLoading = typeQueries.some((query) => query.isLoading)
    if (isLoading) return <p>Filtering Pokémon...</p>

    // Consolidate results and map to IDs
    const pokemonLists = typeQueries.map(
      (query) =>
        (query.data as PokemonFromTypeResponse)?.pokemon.map((p) =>
          getPokemonIdFromUrl(p.pokemon.url),
        ) || [],
    )

    if (pokemonLists.length === 0 || pokemonLists.every((list) => list.length === 0)) {
      return <p>No Pokémon found for the selected type(s).</p>
    }

    // Calculate perfect and partial matches
    const idCounts = new Map<number, number>()
    pokemonLists.flat().forEach((id) => {
      idCounts.set(id, (idCounts.get(id) || 0) + 1)
    })

    const perfectMatches: number[] = []
    const partialMatches: number[] = []

    idCounts.forEach((count, id) => {
      if (count === selectedTypes.length) {
        perfectMatches.push(id)
      } else {
        partialMatches.push(id)
      }
    })

    // Sort for consistent order
    perfectMatches.sort((a, b) => a - b)
    partialMatches.sort((a, b) => a - b)

    const finalPokemonIds = [...perfectMatches, ...partialMatches]
    const totalPages = Math.ceil(finalPokemonIds.length / ITEMS_PER_PAGE)
    const paginatedIds = finalPokemonIds.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE,
    )

    return (
      <>
        {paginatedIds.map((id) => (
          <PokeCard key={id} id={id} />
        ))}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </>
    )
  }

  // Default view
  if (isLoadingAllPokemon) return <p>Loading Pokémon...</p>

  const pokemonIds =
    allPokemonData?.results.map((p: { url: string }) => getPokemonIdFromUrl(p.url)) || []
  const totalPages = allPokemonData ? Math.ceil(allPokemonData.count / ITEMS_PER_PAGE) : 0

  return (
    <>
      {pokemonIds.map((id: number) => (
        <PokeCard key={id} id={id} />
      ))}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </>
  )
}
