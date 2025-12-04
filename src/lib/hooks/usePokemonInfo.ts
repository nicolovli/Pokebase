import { useEffect } from 'react'
import { fetchPokemon, queryKeys } from '../../api'
import { useQuery, useQueryClient } from '@tanstack/react-query'

// Custom hook to fetch and manage Pokemon info
export const usePokemonInfo = (id?: string) => {
  const queryClient = useQueryClient()
  const numericId = id ? Number(id) : undefined

  const query = useQuery({
    queryKey: queryKeys.pokemon.detail(String(id)), // unique cache key
    queryFn: ({ signal }) => fetchPokemon(Number(id), signal), // pass abort signal
    enabled: !!id, // only run if id is defined
    staleTime: 5 * 60 * 1000, // cache as fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // garbage collect after 10 minutes
  })

  // Prefetch next and previous Pokemon data for smoother navigation
  useEffect(() => {
    if (!numericId) return

    const preload = (target: number) => {
      queryClient.prefetchQuery({
        queryKey: queryKeys.pokemon.detail(target),
        queryFn: ({ signal }) => fetchPokemon(target, signal),
        staleTime: 5 * 60 * 1000,
      })
    }

    if (numericId < 10200) preload(numericId + 1)
    if (numericId > 1) preload(numericId - 1)
  }, [numericId, queryClient])
  return query
}
