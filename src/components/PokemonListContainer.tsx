import { useEffect, useRef } from 'react'
import { PokeCard } from './InfoCard'
import { Pagination } from './Pagination'
import { useFavorites } from '../lib'
import './pokemonListContainer.css'
import { useFilteredPokemon, usePaginatedPokemon } from '../lib/hooks'

type Props = {
  selectedTypes: string[]
  showFavoritesOnly: boolean
}

const arraysEqual = (a: string[], b: string[]) =>
  a.length === b.length && a.every((v, i) => v === b[i])

export const PokemonListContainer = ({ selectedTypes, showFavoritesOnly }: Props) => {
  const { favorites } = useFavorites()
  const paginatedData = usePaginatedPokemon()
  const { currentPage, setCurrentPage } = paginatedData

  const previousTypes = useRef<string[]>(selectedTypes)

  useEffect(() => {
    if (!arraysEqual(previousTypes.current, selectedTypes)) {
      setCurrentPage(1)
      previousTypes.current = selectedTypes
    }
  }, [selectedTypes, setCurrentPage])

  const isFiltering = selectedTypes.length > 0
  const filteredData = useFilteredPokemon(selectedTypes, currentPage)

  const pokemonIds = isFiltering ? filteredData.pokemonIds : paginatedData.pokemonIds
  const totalPages = isFiltering ? filteredData.totalPages : paginatedData.totalPages
  const isLoading = isFiltering ? filteredData.isLoading : paginatedData.isLoading

  if (showFavoritesOnly) {
    if (favorites.length === 0) {
      return (
        <div className="no-favorites">
          <p>
            You have no favorited Pokémon yet... Click on the heart icon on a Pokémon card to add it
            to your favorites!
          </p>
        </div>
      )
    }
    return (
      <>
        {favorites.map((id) => (
          <PokeCard key={id} id={id} />
        ))}
      </>
    )
  }

  if (isLoading) {
    return (
      <div className="no-favorites">
        <p>Filtering Pokémon...</p>
      </div>
    )
  }

  if (pokemonIds.length === 0) {
    return (
      <div className="no-favorites">
        <p>No Pokémon found.</p>
      </div>
    )
  }

  return (
    <>
      {pokemonIds.map((id) => (
        <PokeCard key={id} id={id} />
      ))}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </>
  )
}
