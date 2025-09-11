// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { Header } from '../components/Header'

describe('Header', () => {
  it('renders logo image', () => {
    render(<Header />)

    expect(screen.getByAltText(/pokédex logo/i)).toBeInTheDocument()
  })

  it('applies the header class to the banner element', () => {
    render(<Header />)
    const headerEl = screen.getByRole('banner')
    expect(headerEl).toHaveClass('header')
  })

  it('has exactly one images in the header', () => {
    render(<Header />)
    const imgs = screen.getAllByRole('img')
    expect(imgs.length).toBe(1)
  })
})
