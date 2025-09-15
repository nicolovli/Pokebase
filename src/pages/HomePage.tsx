import { useState } from 'react'
import './homepage.css'
import { SearchBar } from '../components/SearchBar'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
import { PokeCard } from '../components/PokeCard'

const POKEMON_IDS = Array.from({ length: 15 }, (_, i) => i + 1)

export const HomePage = () => {
  const [, setSelectedTypes] = useState<string[]>([])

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
          <div className="shell shell--pill">Sort by type</div>
        </div>
      </section>

      <section className="home__grid" aria-label="Card list">
        {POKEMON_IDS.map((id) => (
          <PokeCard key={id} id={id} />
        ))}
      </section>
    </main>
  )
}
