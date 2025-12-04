import { useNavigate, useParams } from 'react-router-dom'
import { useActivationKey } from '../../lib/hooks'

// Code for arrow right button to navigate to next pokemon in informationpage
export const ArrowRight = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const handleClick = () => {
    const nextId = Number(id) + 1
    if (nextId > 0) {
      navigate(`/pokemon/${nextId}`)
    }
  }

  const handleKeyDown = useActivationKey<SVGSVGElement>(handleClick)

  return (
    <svg
      data-testid="arrow_right"
      className="clickable"
      aria-label="right arrow"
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
          d="M105 52.5C105 23.505 81.4949 0 52.5 0C23.505 0 0 23.505 0 52.5C0 81.4949 23.505 105 52.5 105C81.4949 105 105 81.4949 105 52.5Z"
          fill="white"
        />
        <path
          d="M32.3076 52.5H72.6922M72.6922 52.5L55.024 34.8317M72.6922 52.5L55.024 70.1683"
          stroke="black"
          strokeWidth="3.88702"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_2042_25">
          <rect width="105" height="105" fill="white" transform="matrix(-1 0 0 1 105 0)" />
        </clipPath>
      </defs>
    </svg>
  )
}
