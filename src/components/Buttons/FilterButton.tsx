import './filterButton.css'

// Button to show different filter options
type FilterButtonProps = {
  showFavoritesOnly: boolean
  onToggle: () => void
}

export const FilterButton = ({ showFavoritesOnly, onToggle }: FilterButtonProps) => {
  const ariaLabel = showFavoritesOnly ? 'Show all.' : 'Show favorite.'

  return (
    <button
      type="button"
      className="filterbutton clickable"
      onClick={onToggle}
      aria-label={ariaLabel}
    >
      {showFavoritesOnly ? 'Show All' : 'Show favorite'}
    </button>
  )
}
