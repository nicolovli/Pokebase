import { useNavigate, useParams } from 'react-router-dom'
import { useActivationKey } from '../../lib/hooks'

// Code for arrow left button to navigate to previous pokemon in informationpage
export const ArrowLeft = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const handleClick = () => {
    const prevId = Number(id) - 1
    if (prevId > 0) {
      navigate(`/pokemon/${prevId}`)
    }
  }

  const handleKeyDown = useActivationKey<SVGSVGElement>(handleClick)

  return (
    <svg
      data-testid="arrow_left"
      className="clickable"
      aria-label="left arrow"
      role="button"
      tabIndex={0}
      width="50"
      height="50"
      viewBox="0 0 105 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <g clipPath="url(#clip0_2042_31)">
        <path
          d="M7.62939e-06 52.5C7.62939e-06 23.505 23.5051 0 52.5 0C81.495 0 105 23.505 105 52.5C105 81.4949 81.495 105 52.5 105C23.5051 105 7.62939e-06 81.4949 7.62939e-06 52.5Z"
          fill="white"
        />
        <path
          d="M72.6924 52.5H32.3078M32.3078 52.5L49.976 34.8317M32.3078 52.5L49.976 70.1683"
          stroke="black"
          strokeWidth="3.88702"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_2042_31">
          <rect width="105" height="105" fill="white" transform="matrix(-1 0 0 1 105 0)" />
        </clipPath>
      </defs>
    </svg>
  )
}
