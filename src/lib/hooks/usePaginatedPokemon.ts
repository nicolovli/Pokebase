import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { fetchPokemonList, queryKeys } from '../../api'
import { useSessionStorage } from './useSessionStorage'

const ITEMS_PER_PAGE = 9

type PokemonListResponse = {
  count: number
  results: { url: string }[]
}

// helper function to extract Pokémon ID from URL
const getPokemonIdFromUrl = (url: string) => parseInt(url.split('/').filter(Boolean).pop()!, 10)

// hook to manage paginated fetching of Pokémon list
export const usePaginatedPokemon = (enabled = true) => {
  const queryClient = useQueryClient()
  const [currentPage, setCurrentPage] = useSessionStorage<number>('currentPage', 1)

  const { data, isLoading } = useQuery<PokemonListResponse>({
    queryKey: queryKeys.pokemon.list(currentPage),
    queryFn: ({ signal }) =>
      fetchPokemonList(
        ITEMS_PER_PAGE,
        (currentPage - 1) * ITEMS_PER_PAGE,
        signal,
      ) as Promise<PokemonListResponse>,
    enabled,
    staleTime: 2 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    placeholderData: (prev) => prev as PokemonListResponse,
  })

  // prefetch neighboring pages
  useEffect(() => {
    if (!enabled) return
    ;[currentPage - 1, currentPage + 1].forEach((page) => {
      if (page < 1) return
      queryClient.prefetchQuery({
        queryKey: queryKeys.pokemon.list(page),
        queryFn: ({ signal }) =>
          fetchPokemonList(
            ITEMS_PER_PAGE,
            (page - 1) * ITEMS_PER_PAGE,
            signal,
          ) as Promise<PokemonListResponse>,
        staleTime: 2 * 60 * 1000,
      })
    })
  }, [currentPage, enabled, queryClient])

  const pokemonIds = data?.results?.map((p) => getPokemonIdFromUrl(p.url)) || []
  const totalPages = data ? Math.ceil(data.count / ITEMS_PER_PAGE) : 0

  return { pokemonIds, currentPage, setCurrentPage, totalPages, isLoading }
}
