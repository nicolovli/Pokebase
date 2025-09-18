import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackButton } from '../components/BackButton'
import '@testing-library/jest-dom/vitest'

describe('BackButton', () => {
  it('renders correctly', () => {
    const { asFragment } = render(<BackButton />)
    const button = screen.getByRole('button', { name: /home/i })
    expect(button).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('redirects to "/" when clicked', async () => {
    const assignMock = vi.fn()
    Object.defineProperty(window, 'location', {
      value: { assign: assignMock },
      writable: true,
    })

    render(<BackButton />)
    const button = screen.getByRole('button', { name: /home/i })
    await userEvent.click(button)
    expect(assignMock).toHaveBeenCalledWith('/')
  })
})
