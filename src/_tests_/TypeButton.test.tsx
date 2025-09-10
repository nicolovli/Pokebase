// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TypeButton } from '../components/TypeButton'

describe('TypeButton', () => {
  it('renders with the given name and type class', () => {
    render(<TypeButton name="Fire" />)
    const btn = screen.getByRole('button', { name: /fire type/i })
    expect(btn).toBeInTheDocument()
    expect(btn).toHaveClass('type-button', 'type-fire')
  })

  it('sets aria-pressed when selected', () => {
    render(<TypeButton name="Water" selected />)
    const btn = screen.getByRole('button', { name: /water type/i })
    expect(btn).toHaveAttribute('aria-pressed', 'true')
  })

  it('does not set aria-pressed when selected is undefined', () => {
    render(<TypeButton name="Grass" />)
    const btn = screen.getByRole('button', { name: /grass type/i })
    // attribute should be absent, not "false"
    expect(btn).not.toHaveAttribute('aria-pressed')
  })

  it('respects disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<TypeButton name="Ghost" disabled onClick={onClick} />)
    const btn = screen.getByRole('button', { name: /ghost type/i })
    expect(btn).toBeDisabled()
    await user.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('calls onClick when enabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<TypeButton name="Fairy" onClick={onClick} />)
    await user.click(screen.getByRole('button', { name: /fairy type/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
