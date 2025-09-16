import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BackButton } from '../components/BackButton'

describe('BackButton', () => {
  it('renders correctly', () => {
    const { asFragment } = render(<BackButton />)
    const button = screen.getByRole('button', { name: /home/i })
    expect(button).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('redirects to "/" when clicked', () => {
    const assignMock = vi.fn()
    Object.defineProperty(window, 'location', {
      value: { assign: assignMock },
      writable: true,
    })

    render(<BackButton />)
    const button = screen.getByRole('button', { name: /home/i })
    fireEvent.click(button)
    expect(assignMock).toHaveBeenCalledWith('/')
  })
})
