import { useState } from 'react'
import './homepage.css'
import { SearchBar } from '../components/SearchBar'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'

const PLACEHOLDER_KEYS = ['card-1', 'card-2', 'card-3', 'card-4', 'card-5', 'card-6']

export const HomePage = () => {
  const [, setSelectedTypes] = useState<string[]>([])

  return (
    <main className="home">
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
        {PLACEHOLDER_KEYS.map((k, i) => (
          <article key={k} className="card shell shell--card">
            Card {i + 1}
          </article>
        ))}
      </section>
    </main>
  )
}
