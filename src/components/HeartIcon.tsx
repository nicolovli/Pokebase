import { useActivationKey } from '../lib/hooks'
import './heartIcon.css'

type HeartIconProps = {
  size?: number
  className?: string
  liked: boolean
  onClick: () => void
}

// Heart icon component to represent favorite status
export const HeartIcon = ({ className, size = 30, liked, onClick }: HeartIconProps) => {
  const handleKeyDown = useActivationKey(onClick)

  return (
    <svg
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`${className ?? ''} hearticon`}
      width={size}
      height={size}
      role="button"
      tabIndex={0}
      aria-pressed={liked}
      aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
      viewBox="0 0 38 38"
      fill={liked ? 'pink' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30.4591 9.87575C32.9078 12.3246 33.0017 16.2651 30.672 18.8276L18.9992 31.6668L7.32786 18.8276C4.99825 16.2651 5.09208 12.3245 7.54093 9.87567C10.2752 7.14138 14.7784 7.39123 17.1941 10.4107L19 12.6674L20.8044 10.4105C23.2201 7.39098 27.7248 7.14146 30.4591 9.87575Z"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
