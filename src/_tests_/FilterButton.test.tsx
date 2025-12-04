import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { FilterButton } from '../components/Buttons/FilterButton'

describe('FilterButton', () => {
  it('renders "Sort by favorite" when showFavoritesOnly is false', () => {
    const { asFragment } = render(<FilterButton showFavoritesOnly={false} onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('Show favorite')
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders "Show All" when showFavoritesOnly is true', () => {
    const { asFragment } = render(<FilterButton showFavoritesOnly={true} onToggle={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('Show All')
    expect(asFragment()).toMatchSnapshot()
  })

  it('calls onToggle when clicked', async () => {
    const onToggle = vi.fn()
    const { asFragment } = render(<FilterButton showFavoritesOnly={false} onToggle={onToggle} />)

    await userEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })
})
