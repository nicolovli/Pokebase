// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { Header } from '../components/Header'

describe('Header', () => {
  it('renders logo and heart images', () => {
    render(<Header />)

    expect(screen.getByAltText(/pokédex logo/i)).toBeInTheDocument()
    expect(screen.getByAltText(/heart/i)).toBeInTheDocument()
  })

  it('applies the header class to the banner element', () => {
    render(<Header />)
    const headerEl = screen.getByRole('banner')
    expect(headerEl).toHaveClass('header')
  })

  it('has exactly two images in the header', () => {
    render(<Header />)
    const imgs = screen.getAllByRole('img')
    expect(imgs.length).toBe(2)
  })
})
