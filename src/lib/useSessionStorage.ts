// useSessionStorage.ts
'use client'
import { useCallback, useSyncExternalStore } from 'react'

function isBrowser() {
  return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined'
}

function getInitial<T>(initial: T | (() => T)): T {
  return typeof initial === 'function' ? (initial as () => T)() : initial
}

// Per-key cache so getSnapshot can return a stable reference
type CacheEntry = { raw: string | null; parsed: unknown }
const cache = new Map<string, CacheEntry>()

function readParsed<T>(key: string, initial: T | (() => T)): T {
  if (!isBrowser()) return getInitial(initial)
  try {
    const raw = window.sessionStorage.getItem(key)
    if (raw === null) {
      // Use cached initial if present to keep identity stable
      const cached = cache.get(key)
      if (cached && cached.raw === null) return cached.parsed as T
      const value = getInitial(initial)
      cache.set(key, { raw: null, parsed: value })
      return value
    }
    const cached = cache.get(key)
    if (cached && cached.raw === raw) return cached.parsed as T
    const parsed = JSON.parse(raw) as T
    cache.set(key, { raw, parsed })
    return parsed
  } catch {
    const value = getInitial(initial)
    const cached = cache.get(key)
    if (!cached) cache.set(key, { raw: null, parsed: value })
    return value
  }
}

// Lightweight pub/sub per key
const listeners = new Map<string, Set<() => void>>()
function subscribeKey(key: string, cb: () => void) {
  let set = listeners.get(key)
  if (!set) listeners.set(key, (set = new Set()))
  set.add(cb)
  return () => {
    set!.delete(cb)
    if (set!.size === 0) listeners.delete(key)
  }
}
function notify(key: string) {
  const set = listeners.get(key)
  if (!set) return
  for (const cb of set) cb()
}

/** useSessionStorage — same API as useState, plus reset() */
export function useSessionStorage<T>(key: string, initial: T | (() => T)) {
  const getSnapshot = useCallback(() => readParsed<T>(key, initial), [key, initial])
  const getServerSnapshot = useCallback(() => getInitial(initial), [initial])

  const value = useSyncExternalStore(
    (onChange) => subscribeKey(key, onChange),
    getSnapshot,
    getServerSnapshot,
  )

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readParsed<T>(key, initial)
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
      if (isBrowser()) {
        try {
          const raw = JSON.stringify(resolved)
          window.sessionStorage.setItem(key, raw)
          cache.set(key, { raw, parsed: resolved })
        } catch {
          // ignore quota/private mode
        }
      } else {
        cache.set(key, { raw: null, parsed: resolved })
      }
      notify(key)
    },
    [key, initial],
  )

  const reset = useCallback(() => {
    const initVal = getInitial(initial)
    if (isBrowser()) {
      try {
        window.sessionStorage.removeItem(key)
      } catch {
        // ignore
      }
    }
    cache.set(key, { raw: null, parsed: initVal })
    notify(key)
  }, [key, initial])

  return [value as T, setValue, reset] as const
}
