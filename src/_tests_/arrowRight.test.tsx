import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ArrowRight } from '../components/ArrowRight'
import { fireEvent, render, screen } from '@testing-library/react'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: vi.fn(() => mockNavigate),
  }
})

describe('ArrowRight component', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('renders correctly', () => {
    const { asFragment } = render(
      <MemoryRouter initialEntries={['/pokemon/5']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowRight />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByTestId('arrow_right')).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('navigates to next id when clicked', () => {
    render(
      <MemoryRouter initialEntries={['/pokemon/5']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowRight />} />
        </Routes>
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByTestId('arrow_right'))
    expect(mockNavigate).toHaveBeenCalledWith('/pokemon/6')
  })
})
