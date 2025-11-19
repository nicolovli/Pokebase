import { useQuery } from '@tanstack/react-query'
import { fetchPokemonList, queryKeys } from '../../api'
import { useMemo } from 'react'

type PokeListItem = { name: string; url: string }

// Hook to search Pokémon by name with pre-fetched list
export const usePokemonSearch = (searchTerm: string) => {
  // One-time fetch of all names; small payload and heavily cached
  const listQuery = useQuery<{ results: PokeListItem[] }>({
    queryKey: queryKeys.search.allNames,
    enabled: searchTerm.length >= 1,
    staleTime: 24 * 60 * 60 * 1000, // 24h
    gcTime: 3 * 24 * 60 * 60 * 1000, // 3 days
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async ({ signal }) =>
      fetchPokemonList(2000, 0, signal) as Promise<{ results: PokeListItem[] }>,
    retry: (failureCount, error) => {
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? (error as { status?: number }).status
          : undefined
      // Don’t retry for 404/validation; do for network/server up to 2 times
      if (status && status < 500) return false
      return failureCount < 2
    },
  })

  // Compute suggestions locally (fast)
  const suggestions = useMemo(() => {
    if (!listQuery.data || searchTerm.length < 1)
      return [] as Array<{ id: number; name: string; img: string }>

    // Filter, sort, slice, and map to include ID and image URL
    const filtered = listQuery.data.results
      .filter((p) => p.name.includes(searchTerm))
      .sort((a, b) => {
        const aStarts = a.name.startsWith(searchTerm) ? 0 : 1
        const bStarts = b.name.startsWith(searchTerm) ? 0 : 1
        if (aStarts !== bStarts) return aStarts - bStarts
        return a.name.length - b.name.length
      })
      .slice(0, 8)
      .map((p) => {
        const parts = p.url.split('/').filter(Boolean)
        const id = Number(parts[parts.length - 1])
        const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
        return { id, name: p.name, img }
      })
    return filtered
  }, [listQuery.data, searchTerm])

  return { suggestions, listQuery }
}
