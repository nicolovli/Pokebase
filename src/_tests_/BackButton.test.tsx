import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackButton } from '../components/Buttons/BackButton'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

describe('BackButton', () => {
  it('renders correctly', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <BackButton />
      </MemoryRouter>,
    )
    const button = screen.getByRole('button', { name: /home/i })
    expect(button).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('redirects to "/" when clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/some-initial-route']}>
        <Routes>
          <Route path="/some-initial-route" element={<BackButton />} />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>,
    )

    const button = screen.getByRole('button', { name: /home/i })
    await userEvent.click(button)

    expect(screen.getByText('Home Page')).toBeInTheDocument()
  })
})
