import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HeartIcon } from '../components/HeartIcon'

describe('HeartIcon', () => {
  it('renders without crashing', () => {
    const { container } = render(<HeartIcon liked={false} onClick={() => {}} />)
    expect(container.querySelector('svg')).toBeTruthy()
  })

  it('uses the default size when no size prop is provided', () => {
    const { container } = render(<HeartIcon liked={false} onClick={() => {}} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('30')
    expect(svg?.getAttribute('height')).toBe('30')
  })

  it('uses the provided size prop', () => {
    const { container } = render(<HeartIcon size={50} liked={false} onClick={() => {}} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('50')
    expect(svg?.getAttribute('height')).toBe('50')
  })

  it('renders with pink fill when liked or true', () => {
    const { container } = render(<HeartIcon liked={true} onClick={() => {}} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('fill')).toBe('pink')
  })

  it('renders with no fill when liked is false', () => {
    const { container } = render(<HeartIcon liked={false} onClick={() => {}} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('fill')).toBe('none')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<HeartIcon liked={false} onClick={onClick} />)
    const btn = screen.getByRole('button', { name: /add to favorites/i })
    await userEvent.click(btn)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('can be activated with Enter and Space', async () => {
    const onClick = vi.fn()
    render(<HeartIcon liked={false} onClick={onClick} />)
    const btn = screen.getByRole('button', { name: /add to favorites/i })
    btn.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ') // space
    expect(onClick).toHaveBeenCalledTimes(2)
  })
})
