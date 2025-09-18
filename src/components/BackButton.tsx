import { useNavigate } from 'react-router-dom'
import './backButton.css'

export const BackButton = () => {
  const navigate = useNavigate()
  return (
    <button className="backbutton" type="button" onClick={() => navigate('/')}>
      Home
    </button>
  )
}
