// hearticon.test.tsx
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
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

  it('calls onClick when clicked', () => {
    const onClick = vi.fn()
    const { container } = render(<HeartIcon liked={false} onClick={onClick} />)
    const svg = container.querySelector('svg')
    fireEvent.click(svg!)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
