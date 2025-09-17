import { useMemo, useState, useRef, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchPokemonTypes } from '../api/pokeApi'
import { TypeButton } from './TypeButton'
import './typesButtonsContainer.css'

/**
 * Shape returned from API for each Pokémon type.
 */
type ApiTypeItem = { name: string; url: string }

/**
 * Props for TypesButtonsContainer.
 * onTypesChange: notifies parent of current selected types (lowercased).
 * initialSelected: pre-selected types (case-insensitive).
 */
type TypesButtonsContainerProps = {
  onTypesChange?: (types: string[]) => void
  initialSelected?: string[]
}

// Default to no selected types
const DEFAULT_SELECTED: string[] = []

export const TypesButtonsContainer = ({
  onTypesChange,
  initialSelected = DEFAULT_SELECTED,
}: TypesButtonsContainerProps) => {
  // Normalize to lowercase so selection is case-insensitive and stable even if API casing changes.
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(initialSelected.map((t) => t.toLowerCase())),
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Keep refs for better focus management
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null)
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null)

  const { data, isLoading, error, refetch } = useQuery<{ results: ApiTypeItem[] }>({
    queryKey: ['pokemonTypes'],
    queryFn: fetchPokemonTypes,
  })

  const types = data?.results ?? []

  const SKELETON_COUNT = 8
  const skeletonKeys = useMemo(
    () => Array.from({ length: SKELETON_COUNT }, (_, i) => `skeleton-${i}`),
    [],
  )

  // Bubble selection changes to parent
  useEffect(() => {
    onTypesChange?.(Array.from(selected))
  }, [selected, onTypesChange])

  const sortedTypes = useMemo(
    () => [...types].sort((a, b) => a.name.localeCompare(b.name)),
    [types],
  )

  const toggleType = (name: string) => {
    const key = name.toLowerCase()
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  const clearAll = () => setSelected(new Set())

  useEffect(() => {
    if (isModalOpen) modalCloseBtnRef.current?.focus()
    else mobileTriggerRef.current?.focus()
  }, [isModalOpen])

  // Scroll lock & escape handling
  useEffect(() => {
    if (!isModalOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsModalOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.classList.add('types-modal-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('types-modal-open')
    }
  }, [isModalOpen])

  // Loading UI: keep skeleton count modest; announce via ARIA for assistive tech.
  if (isLoading) {
    return (
      <section role="status" aria-live="polite" aria-busy="true" className="types-loading">
        {skeletonKeys.map((key) => (
          <section key={key} className="skeleton-chip" />
        ))}
      </section>
    )
  }

  // Error UI: provide a quick retry path; keep copy short and clear.
  if (error) {
    return (
      <section role="alert" className="error-inline">
        <span>Can't fetch types, try again</span>
        <button
          type="button"
          className="type-button"
          onClick={() => refetch()}
          aria-label="Try again"
        >
          Try again
        </button>
      </section>
    )
  }

  const noneSelected = selected.size === 0

  return (
    <section role="group" aria-label="Filter by Pokémon type">
      {/* Desktop / tablet inline row (hidden via CSS at mobile sizes) */}
      <nav className="types-row">
        <button
          type="button"
          onClick={clearAll}
          className={`type-button clear ${noneSelected ? 'isDisabled' : ''}`}
          aria-label="clear filter"
          disabled={noneSelected}
        >
          Clear
        </button>

        {sortedTypes.map((t) => {
          const isSelected = selected.has(t.name.toLowerCase())
          return (
            <TypeButton
              key={t.name}
              name={t.name}
              selected={isSelected}
              onClick={() => toggleType(t.name)}
              // Announce state changes to screen readers; keep copy consistent with locale
              ariaLabel={`${t.name} type ${isSelected ? 'selected' : 'not selected'}`}
            />
          )
        })}
      </nav>

      {/* Mobile trigger (visible at mobile sizes via CSS) */}
      <section className="mobile-trigger" aria-hidden={false}>
        <button
          ref={mobileTriggerRef}
          type="button"
          className="type-button"
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          onClick={() => setIsModalOpen(true)}
        >
          Choose Types
        </button>
      </section>

      {/* Modal */}
      <section
        className={`types-modal-backdrop ${isModalOpen ? 'isOpen' : ''}`}
        role="presentation"
        onClick={(e) => {
          // Close only when clicking the backdrop, not inside the dialog
          if (e.target === e.currentTarget) setIsModalOpen(false)
        }}
      >
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="types-modal-title"
          className={`types-modal ${isModalOpen ? 'isOpen' : ''}`}
        >
          <header className="types-modal__header">
            <h2 id="types-modal-title" className="types-modal__title">
              Choose Types
            </h2>
            <section>
              <button
                type="button"
                className={`type-button clear ${noneSelected ? 'isDisabled' : ''}`}
                onClick={clearAll}
                disabled={noneSelected}
              >
                Clear
              </button>
              <button
                type="button"
                ref={modalCloseBtnRef}
                className="icon-btn"
                aria-label="Close"
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </section>
          </header>

          <section className="types-modal__body">
            <section className="types-grid">
              {sortedTypes.map((t) => {
                const isSelected = selected.has(t.name.toLowerCase())
                return (
                  <TypeButton
                    key={`modal-${t.name}`}
                    name={t.name}
                    selected={isSelected}
                    onClick={() => toggleType(t.name)}
                    ariaLabel={`${t.name} type ${isSelected ? 'selected' : 'not selected'}`}
                  />
                )
              })}
            </section>
          </section>
        </section>
      </section>
    </section>
  )
}
