import { useMemo } from 'react'
import { useSessionStorage } from './useSessionStorage'

const MAX_SELECTION = 2

// Hook to manage selected types with a max limit, persisted in session storage
export const useTypeSelection = (max: number, inital: string[]) => {
  const [selected, setSelected] = useSessionStorage<string[]>('filters:selectedTypes', inital)

  const selectedSet = useMemo(() => new Set(selected), [selected])
  const isMaxSelected = selected.length >= MAX_SELECTION

  // Toggle type selection
  const toggleType = (name: string) => {
    const key = name.toLowerCase()
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else if (prev.length < MAX_SELECTION) next.add(key)
      return Array.from(next)
    })
  }

  const clearAll = () => setSelected([])

  return { selected, selectedSet, isMaxSelected, toggleType, clearAll }
}
