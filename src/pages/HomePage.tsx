import { useState } from 'react'
import { useSessionStorage } from '../lib/useSessionStorage'
import './homepage.css'
import { SearchBar } from '../components/SearchBar'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
import { FilterButton } from '../components/FilterButton'
import { PokemonListContainer } from '../components/PokemonListContainer'
import pokeBaseLogo from '/src/assets/images/pokéBase_logo.png'

export const HomePage = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useSessionStorage<boolean>(
    'filters:showFavoritesOnly',
    false,
  )

  return (
    <main className="home">
      <header className="home__brand">
        <img src={pokeBaseLogo} alt="PokéBase logo" />
      </header>
      <section className="home__search" aria-label="Search">
        <SearchBar />
      </section>

      <section className="home__toolbar" aria-label="Filters and sorting">
        <nav className="home__filterbar">
          <TypesButtonsContainer onTypesChange={setSelectedTypes} />
        </nav>
        <section className="home__sort">
          <FilterButton
            showFavoritesOnly={showFavoritesOnly}
            onToggle={() => setShowFavoritesOnly((prev) => !prev)}
          />
        </section>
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
