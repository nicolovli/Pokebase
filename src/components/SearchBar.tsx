import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchPokemonList } from '../api/pokeApi'
import { useSessionStorage } from '../lib/useSessionStorage'
import './searchbar.css'

type SearchBarProps = {
  placeholder?: string
}

// Simple debounce hook to limit API calls while typing
const useDebouncedValue = (value: string, delay = 300) => {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

type PokeListItem = { name: string; url: string }

export const SearchBar = ({ placeholder = 'search eg, ditto or pikachu' }: SearchBarProps) => {
  const navigate = useNavigate()
  const [term, setTerm, resetTerm] = useSessionStorage<string>('search:term', '')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadedIds, setLoadedIds] = useState<Set<number>>(() => new Set())
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  // Normalize input for cache key and API
  const normalized = useMemo(() => term.trim().toLowerCase(), [term])
  const debounced = useDebouncedValue(normalized, 100)

  // One-time fetch of all names; small payload and heavily cached
  const listQuery = useQuery<{ results: PokeListItem[] }>({
    queryKey: ['pokemon', 'all-names'],
    enabled: debounced.length >= 1,
    staleTime: 1000 * 60 * 60 * 24, // 24h
    gcTime: 1000 * 60 * 60 * 24 * 3, // 3 days
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async ({ signal }) =>
      fetchPokemonList(2000, 0, signal) as Promise<{ results: PokeListItem[] }>,
  })

  // Compute suggestions locally (fast)
  const suggestions = useMemo(() => {
    if (!listQuery.data || debounced.length < 1)
      return [] as Array<{ id: number; name: string; img: string }>
    const items = listQuery.data.results
    const filtered = items.filter((p) => p.name.includes(debounced))
    // prioritize startsWith, then length
    filtered.sort((a, b) => {
      const aStarts = a.name.startsWith(debounced) ? 0 : 1
      const bStarts = b.name.startsWith(debounced) ? 0 : 1
      if (aStarts !== bStarts) return aStarts - bStarts
      return a.name.length - b.name.length
    })

    const pick = filtered.slice(0, 8).map((p) => {
      const parts = p.url.split('/').filter(Boolean)
      const id = Number(parts[parts.length - 1])
      const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
      return { id, name: p.name, img }
    })
    return pick
  }, [listQuery.data, debounced])

  // Preload small sprite images for current suggestions to make them appear faster.
  useEffect(() => {
    if (!suggestions.length) return
    const imgs = suggestions.map((s) => {
      const img = new Image()
      img.decoding = 'async'
      img.setAttribute('fetchpriority', 'high')
      img.loading = 'eager'
      img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${s.id}.png`
      return img
    })
    return () => {
      imgs.forEach((i) => {
        // release references; avoid unnecessary network if suggestions change quickly
        i.src = ''
      })
    }
  }, [suggestions])

  // Derived visibility: we only render the list when explicitly open AND we have suggestions.
  const isOpen = open && suggestions.length > 0

  // Click outside to close
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current) return
      if (!wrapperRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const pick = suggestions[activeIndex] ?? suggestions[0]
    if (pick) {
      navigate(`/pokemon/${pick.id}`)
      resetTerm()
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % suggestions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + suggestions.length) % suggestions.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const pick = suggestions[activeIndex] ?? suggestions[0]
      if (pick) {
        navigate(`/pokemon/${pick.id}`)
        resetTerm()
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <section ref={wrapperRef} className="searchbar">
      <form role="search" aria-label="Search" onSubmit={handleSubmit} className="searchbar__form">
        <input
          aria-label="Search eg, ditto or pikachu"
          placeholder={placeholder}
          value={term}
          onChange={(e) => {
            setTerm(e.target.value)
            setActiveIndex(0)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="searchbar__input"
          name="search"
        />
      </form>

      {isOpen && (
        <section role="listbox" aria-label="Searchresults" className="searchbar__list">
          {suggestions.map((s, i) => (
            <section
              key={s.id}
              role="option"
              aria-selected={i === activeIndex}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                navigate(`/pokemon/${s.id}`)
                resetTerm()
              }}
              className="searchbar__item"
            >
              {(() => {
                const small = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${s.id}.png`
                const isLoaded = loadedIds.has(s.id)
                return (
                  <figure className="searchbar__thumb" aria-hidden={false}>
                    {!isLoaded && <section className="searchbar__placeholder" aria-hidden="true" />}
                    <img
                      src={small}
                      loading="eager"
                      decoding="async"
                      ref={(el) => {
                        if (el) el.setAttribute('fetchpriority', 'high')
                      }}
                      alt={s.name}
                      width={42}
                      height={42}
                      className={`searchbar__img ${isLoaded ? 'isLoaded' : ''}`}
                      onLoad={() =>
                        setLoadedIds((prev) => {
                          if (prev.has(s.id)) return prev
                          const next = new Set(prev)
                          next.add(s.id)
                          return next
                        })
                      }
                    />
                  </figure>
                )
              })()}
              <p className="searchbar__name">{s.name}</p>
              <strong className="searchbar__id">#{s.id}</strong>
            </section>
          ))}
        </section>
      )}
    </section>
  )
}

export default SearchBar
