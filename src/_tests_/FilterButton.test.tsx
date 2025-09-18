import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { FilterButton } from '../components/FilterButton'

describe('FilterButton', () => {
  it('renders "Sort by favorite" when showFavoritesOnly is false', () => {
    render(<FilterButton showFavoritesOnly={false} onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('Sort by favorite')
  })

  it('renders "Show All" when showFavoritesOnly is true', () => {
    render(<FilterButton showFavoritesOnly={true} onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('Show All')
  })

  it('calls onToggle when clicked', async () => {
    const onToggle = vi.fn()
    render(<FilterButton showFavoritesOnly={false} onToggle={onToggle} />)

    await userEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })
})
