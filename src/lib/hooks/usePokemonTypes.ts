import { useQuery } from '@tanstack/react-query'
import { fetchPokemonTypes, queryKeys } from '../../api'
import { useMemo } from 'react'

const SKELETON_COUNT = 8

// Hook to fetch and return sorted Pokemon types
export const usePokemonTypes = () => {
  // Fetch types with React Query
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: queryKeys.types.all,
    queryFn: ({ signal }) => fetchPokemonTypes(signal),
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 3 * 24 * 60 * 60 * 1000,
  })

  const types = data?.results ?? []

  // Sort types alphabetically
  const sortedTypes = useMemo(
    () => [...types].sort((a, b) => a.name.localeCompare(b.name)),
    [types],
  )

  // Skeleton keys for loading state
  const skeletonKeys = useMemo(
    () => Array.from({ length: SKELETON_COUNT }, (_, i) => `skeleton-${i}`),
    [],
  )

  return { sortedTypes, isLoading, error, refetch, skeletonKeys }
}
