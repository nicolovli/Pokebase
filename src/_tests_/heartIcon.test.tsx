// hearticon.test.tsx
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { HeartIcon } from '../components/HeartIcon'

describe('HeartIcon', () => {
  it('renders without crashing', () => {
    const { container } = render(<HeartIcon />)
    expect(container.querySelector('svg')).toBeTruthy()
  })

  it('uses the default size when no size prop is provided', () => {
    const { container } = render(<HeartIcon />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('30')
    expect(svg?.getAttribute('height')).toBe('30')
  })

  it('uses the provided size prop', () => {
    const { container } = render(<HeartIcon size={50} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('50')
    expect(svg?.getAttribute('height')).toBe('50')
  })

  it('toggles fill color on click', () => {
    const { container } = render(<HeartIcon />)
    const svg = container.querySelector('svg')

    expect(svg?.getAttribute('fill')).toBe('none')

    fireEvent.click(svg!)
    expect(svg?.getAttribute('fill')).toBe('pink')

    fireEvent.click(svg!)
    expect(svg?.getAttribute('fill')).toBe('none')
  })
})
