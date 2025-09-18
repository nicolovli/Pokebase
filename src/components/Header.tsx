import './header.css'
import pokeBaseLogo from '../assets/images/pokéBase_logo.png'

export const Header = () => {
  return (
    <header className="header">
      <span className="header_logo">
        <img src={pokeBaseLogo} alt="Pokédex logo" />
      </span>
    </header>
  )
}
