import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ArrowLeft } from '../components/Buttons/ArrowLeft'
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

describe('ArrowLeft component', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('renders correctly', () => {
    const { asFragment } = render(
      <MemoryRouter initialEntries={['/pokemon/5']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowLeft />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByTestId('arrow_left')).toBeInTheDocument()
    expect(asFragment()).toMatchSnapshot()
  })

  it('navigates to previous id when clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/pokemon/5']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowLeft />} />
        </Routes>
      </MemoryRouter>,
    )

    await userEvent.click(screen.getByTestId('arrow_left'))
    expect(mockNavigate).toHaveBeenCalledWith('/pokemon/4')
  })

  it('does not navigate if previous id <= 0', async () => {
    render(
      <MemoryRouter initialEntries={['/pokemon/1']}>
        <Routes>
          <Route path="/pokemon/:id" element={<ArrowLeft />} />
        </Routes>
      </MemoryRouter>,
    )

    await userEvent.click(screen.getByTestId('arrow_left'))
    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
