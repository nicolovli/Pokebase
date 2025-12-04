import { useState, useEffect } from 'react'

// hook to manage state synchronized with sessionStorage
export const useSessionStorage = <T>(key: string, initial: T) => {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return initial
    try {
      const item = window.sessionStorage.getItem(key)
      return item ? JSON.parse(item) : initial
    } catch {
      return initial
    }
  })

  // sync state to sessionStorage on change
  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(state))
    } catch {
      // Ignore write errors
    }
  }, [key, state])

  const reset = () => setState(initial)

  return [state, setState, reset] as const
}
