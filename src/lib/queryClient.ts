import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '../api/apiError'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute by default
      gcTime: 5 * 60 * 1000, // cache garbage collect after 5 minutes
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        const status =
          error instanceof ApiError
            ? error.status
            : typeof error === 'object' && error !== null && 'status' in error
              ? (error as { status?: number }).status
              : undefined
        if (status && status < 500) return false
        return failureCount < 2
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 3000),
    },
  },
})
