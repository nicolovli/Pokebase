import './header.css'

export const Header = () => {
  return (
    <header className="header">
      <span className="header_logo">
        <img src="/src/assets/pokéBase_logo.png" alt="Pokédex logo" />
      </span>
      <span className="header_content">
        <img src="/src/assets/heart.png" alt="heart" />
      </span>
    </header>
  )
}
