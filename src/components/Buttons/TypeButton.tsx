import './typeColors.css'
import './typeButton.css'

/**
 * Props for TypeButton
 */
type TypeButtonProps = {
  name: string
  onClick?: () => void
  selected?: boolean
  disabled?: boolean
  ariaLabel?: string
}

// Button to display Pokemon type with corresponding color
export const TypeButton = ({ name, onClick, selected, disabled, ariaLabel }: TypeButtonProps) => {
  const typeKey = name.toLowerCase()

  const label = ariaLabel ?? `${name} type`

  const classes = [
    'type-button',
    `type-${typeKey}`, // Maps to color styles per type
    selected ? 'isSelected' : 'isUnselected',
  ].join(' ')

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={label}
      aria-pressed={selected ?? undefined} // Best practice for toggle buttons
    >
      {name}
    </button>
  )
}
