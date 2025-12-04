import { useMemo, useState, useRef, useEffect } from 'react'
import './typesButtonsContainer.css'
import { TypeButton } from './TypeButton'
import { useModalAccessibility, usePokemonTypes, useTypeSelection } from '../../lib/hooks'

/**
 * Props for TypesButtonsContainer.
 */
type TypesButtonsContainerProps = {
  onTypesChange?: (types: string[]) => void
  initialSelected?: string[]
}

const DEFAULT_SELECTED: string[] = []

// Container for multiple TypeButtons with selection state & mobile modal
export const TypesButtonsContainer = ({
  onTypesChange,
  initialSelected = DEFAULT_SELECTED,
}: TypesButtonsContainerProps) => {
  const normalizedInitial = useMemo(
    () => initialSelected.map((t) => t.toLowerCase()),
    [initialSelected],
  )

  const { selected, selectedSet, isMaxSelected, toggleType, clearAll } = useTypeSelection(
    2,
    normalizedInitial,
  )

  const { sortedTypes, isLoading, error, refetch, skeletonKeys } = usePokemonTypes()

  const [isModalOpen, setIsModalOpen] = useState(false)

  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useModalAccessibility(isModalOpen, () => setIsModalOpen(false), triggerRef, closeRef)

  // Bubble selection changes to parent
  useEffect(() => {
    onTypesChange?.(selected)
  }, [selected, onTypesChange])

  if (isLoading) {
    return (
      <section role="status" aria-live="polite" aria-busy="true" className="types-loading">
        {skeletonKeys.map((key) => (
          <section key={key} className="skeleton-chip" />
        ))}
      </section>
    )
  }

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

  const noneSelected = selected.length === 0

  return (
    <section role="group" aria-label="Filter by Pokémon type">
      {/* Desktop / tablet inline row */}
      <nav className="types-row">
        <button
          type="button"
          onClick={clearAll}
          className={`type-button clear ${noneSelected ? 'isDisabled' : ''}`}
          aria-label="Reset type"
          disabled={noneSelected}
        >
          Reset
        </button>

        {sortedTypes.map((t) => {
          const key = t.name.toLowerCase()
          const isSelected = selectedSet.has(key)
          return (
            <TypeButton
              key={t.name}
              name={t.name}
              selected={isSelected}
              onClick={() => toggleType(t.name)}
              ariaLabel={`${t.name} type ${isSelected ? 'selected' : 'not selected'}`}
              disabled={!isSelected && isMaxSelected}
            />
          )
        })}
      </nav>

      {/* Mobile trigger */}
      <section className="mobile-trigger" aria-hidden={false}>
        <button
          ref={triggerRef}
          type="button"
          className={'choose-types' + ' type-button'}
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
                Reset
              </button>
              <button
                type="button"
                ref={closeRef}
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
                const key = t.name.toLowerCase()
                const isSelected = selectedSet.has(key)
                return (
                  <TypeButton
                    key={`modal-${t.name}`}
                    name={t.name}
                    selected={isSelected}
                    onClick={() => toggleType(t.name)}
                    ariaLabel={`${t.name} type ${isSelected ? 'selected' : 'not selected'}`}
                    disabled={!isSelected && isMaxSelected}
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
