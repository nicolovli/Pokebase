import '../components/filterButton.css'

type FilterButtonProps = {
  showFavoritesOnly: boolean
  onToggle: () => void
}

export const FilterButton = ({ showFavoritesOnly, onToggle }: FilterButtonProps) => {
  return (
    <button type="button" className="filterbutton" onClick={onToggle}>
      {showFavoritesOnly ? 'Show All' : 'Sort by favorite'}
    </button>
  )
}
