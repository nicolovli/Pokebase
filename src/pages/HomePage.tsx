import { useState } from 'react'
import './homepage.css'
import { TypesButtonsContainer } from '../components/TypesButtonsContainer'
const PLACEHOLDER_KEYS = ['card-1', 'card-2', 'card-3', 'card-4', 'card-5', 'card-6']

export const HomePage = () => {
  const [, setSelectedTypes] = useState<string[]>([])

  return (
    <main className="home">
      <section className="home__search" aria-label="Search">
        <div className="shell">Search input</div>{' '}
        {/* Delete this line and div named "shell" and add search input component */}
      </section>

      <section className="home__toolbar" aria-label="Filters and sorting">
        <div className="home__filterbar">
          <TypesButtonsContainer onTypesChange={setSelectedTypes} />
          {/* Delete this line and div named "shell" and add filter component */}
        </div>
        <div className="home__sort">
          <div className="shell shell--pill">Sort by type</div>
          {/* Delete this line and div named "shell" and add sort by type component */}
        </div>
      </section>

      <section className="home__grid" aria-label="Card list">
        {PLACEHOLDER_KEYS.map((k, i) => (
          <article key={k} className="card shell shell--card">
            {/* Delete this (article) section and add card component */}
            Card {i + 1}
          </article>
        ))}
      </section>
    </main>
  )
}
