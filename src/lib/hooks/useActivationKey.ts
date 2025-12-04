import { useCallback } from 'react'

// hook to handle activation key events (Enter and Space) for accessibility
export const useActivationKey = <T extends Element = Element>(action: () => void) => {
  return useCallback<React.KeyboardEventHandler<T>>(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        action()
      }
    },
    [action],
  )
}
