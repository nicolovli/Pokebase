import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ArrowRight } from '../components/Buttons/ArrowRight'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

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

  it('navigates to next id when clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/pokemon/5']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowRight />} />
        </Routes>
      </MemoryRouter>,
    )

    await userEvent.click(screen.getByTestId('arrow_right'))
    expect(mockNavigate).toHaveBeenCalledWith('/pokemon/6')
  })
})
