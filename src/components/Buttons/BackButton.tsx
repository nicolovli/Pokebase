import { useNavigate } from 'react-router-dom'
import './backButton.css'

// Button to navigate back to home page from infomation page
export const BackButton = () => {
  const navigate = useNavigate()
  return (
    <button
      className="backbutton clickable"
      aria-label="home button"
      type="button"
      onClick={() => navigate('/')}
    >
      Home
    </button>
  )
}
