import './typeColors.css'
import './typeButton.css'

/**
 * Props for TypeButton
 * - name: Display name of the Pokémon type (e.g., "Fire", "Water").
 * - onClick: Optional click handler for selecting/deselecting this type.
 * - selected: Whether this button is currently selected.
 * - disabled: Whether this button should be non-interactive.
 * - ariaLabel: Optional override for screen reader label.
 */
type TypeButtonProps = {
  name: string
  onClick?: () => void
  selected?: boolean
  disabled?: boolean
  ariaLabel?: string
}

/**
 * TypeButton
 *
 * A reusable button representing a Pokémon type, styled dynamically based on the
 * `name` prop. The component:
 * - Applies a CSS class based on the lowercase type name (e.g., `type-fire`) for styling.
 * - Uses `aria-pressed` to announce selection state to assistive tech (best practice for toggle buttons).
 * - Falls back to a default `aria-label` if none is provided, improving accessibility.
 *
 * Styling is split into:
 * - `type-button.css`: Base styles for all buttons.
 * - `type-colors.css`: Per-type color tokens (e.g., Fire = red, Water = blue).
 */
export const TypeButton = ({ name, onClick, selected, disabled, ariaLabel }: TypeButtonProps) => {
  // Normalize type name to lowercase to match CSS class naming conventions.
  const typeKey = name.toLowerCase()

  // Use a provided ariaLabel if given, otherwise create a descriptive default.
  const label = ariaLabel ?? `${name} type`

  // Build className string; keep BEM-like naming for maintainability.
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
