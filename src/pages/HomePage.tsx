import { useState } from 'react'
import './homepage.css'
import { SearchBar } from '../components/SearchBar'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
import { PokeCard } from '../components/PokeCard'
import { FilterButton } from '../components/FilterButton'
import { useFavorites } from '../context/FavoritesContext'

const POKEMON_IDS = Array.from({ length: 15 }, (_, i) => i + 1)

export const HomePage = () => {
  const [, setSelectedTypes] = useState<string[]>([])
  const { favorites } = useFavorites()
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const visiblePokemon = showFavoritesOnly
    ? POKEMON_IDS.filter((id) => favorites.includes(id))
    : POKEMON_IDS

  return (
    <main className="home">
      <div className="home__brand" aria-hidden={false}>
        <img src="/src/assets/images/pokéBase_logo.png" alt="PokéBase logo" />
      </div>
      <section className="home__search" aria-label="Search">
        <SearchBar />
      </section>

      <section className="home__toolbar" aria-label="Filters and sorting">
        <div className="home__filterbar">
          <TypesButtonsContainer onTypesChange={setSelectedTypes} />
        </div>
        <div className="home__sort">
          <FilterButton
            showFavoritesOnly={showFavoritesOnly}
            onToggle={() => setShowFavoritesOnly((prev) => !prev)}
          />
        </div>
      </section>

      <section className="home__grid" aria-label="Card list">
        {visiblePokemon.map((id) => (
          <PokeCard key={id} id={id} />
        ))}
      </section>
    </main>
  )
}
