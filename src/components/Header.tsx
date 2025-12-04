import './header.css'
import pokeBaseLogo from '../assets/images/pokéBase_logo.png'

// Header component with logo
export const Header = () => {
  return (
    <header className="header">
      <span className="header_logo">
        <img src={pokeBaseLogo} aria-label="logo" alt="Pokédex logo" />
      </span>
    </header>
  )
}
