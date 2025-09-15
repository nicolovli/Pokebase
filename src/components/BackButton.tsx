import '../components/backButton.css'

export const BackButton = () => {
  return (
    <button className="backbutton" type="button" onClick={() => window.location.assign('/')}>
      Home
    </button>
  )
}
