import { useCallback, KeyboardEvent } from 'react'

// hook to manage keyboard navigation in a list of suggestions
export const useKeyboardNavigation = (
  isOpen: boolean,
  suggestionsLength: number,
  activeIndex: number,
  setActiveIndex: (i: number) => void,
  onSelect: () => void,
  close: () => void,
) => {
  return useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (!isOpen || suggestionsLength === 0) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((activeIndex + 1) % suggestionsLength)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((activeIndex - 1 + suggestionsLength) % suggestionsLength)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        onSelect()
      } else if (e.key === 'Escape') {
        close()
      }
    },
    [isOpen, suggestionsLength, activeIndex, setActiveIndex, onSelect, close],
  )
}
