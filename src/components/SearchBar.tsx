import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './searchbar.css'
import {
  useDebouncedValue,
  useImagePreload,
  useKeyboardNavigation,
  usePokemonSearch,
  useSessionStorage,
} from '../lib/hooks'

type SearchBarProps = {
  placeholder?: string
}

// Search bar component with autocomplete suggestions
export const SearchBar = ({ placeholder = 'search eg, ditto or pikachu' }: SearchBarProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()
  const [term, setTerm, resetTerm] = useSessionStorage<string>('search:term', '')
  const normalized = useMemo(() => term.trim().toLowerCase(), [term])
  const debounced = useDebouncedValue(normalized, 100)
  const { suggestions } = usePokemonSearch(debounced)
  useImagePreload(suggestions)

  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadedIds, setLoadedIds] = useState<Set<number>>(() => new Set())

  const isOpen = open && suggestions.length > 0

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current) return
      if (!wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  // Handle selection of a suggestion
  const handleSelect = () => {
    const pick = suggestions[activeIndex] ?? suggestions[0]
    if (pick) {
      navigate(`/pokemon/${pick.id}`)
      resetTerm()
    }
  }

  // Keyboard navigation for suggestions
  const onKeyDown = useKeyboardNavigation(
    isOpen,
    suggestions.length,
    activeIndex,
    setActiveIndex,
    handleSelect,
    () => setOpen(false),
  )

  return (
    <section ref={wrapperRef} className="searchbar">
      <form
        name="search"
        role="search"
        aria-label="Search"
        onSubmit={handleSelect}
        className="searchbar__form"
      >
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
