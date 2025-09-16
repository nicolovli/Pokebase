import { useState } from 'react'
import './homepage.css'
import { SearchBar } from '../components/SearchBar'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
import { FilterButton } from '../components/FilterButton'
import { PokemonListContainer } from '../components/PokemonListContainer'

export const HomePage = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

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
        <PokemonListContainer
          key={selectedTypes.join('-') + (showFavoritesOnly ? '-fav' : '')}
          selectedTypes={selectedTypes}
          showFavoritesOnly={showFavoritesOnly}
        />
      </section>
    </main>
  )
}
