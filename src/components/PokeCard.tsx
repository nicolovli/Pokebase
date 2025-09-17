import { Pokemon } from '../lib/types'
import './pokeCard.css'
import { useQuery } from '@tanstack/react-query'
import { fetchPokemon } from '../api/pokeApi'
import { HeartIcon } from './HeartIcon'
import { useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { TypeButton } from './TypeButton'

type PokeInfoProps = {
  id: number // uses id as prop to render multiple pokemon cards
}

export const PokeCard = ({ id }: PokeInfoProps) => {
  const navigate = useNavigate()
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = favorites.includes(id)
  const {
    data: pokemon,
    isLoading,
    isError,
  } = useQuery<Pokemon>({
    queryKey: ['pokemon', id],
    queryFn: () => fetchPokemon(id),
    enabled: !!id,
  })

  if (isLoading) return <p>Loading...</p>
  if (isError || !pokemon) return <p>Not found</p>

  return (
    <article className="poke-card">
      <header className="poke-card__header">
        <section className="poke-types">
          {pokemon.types.map((t) => (
            <TypeButton key={t.type.name} name={t.type.name} disabled />
          ))}
          <HeartIcon
            className="heart-icon"
            size={35}
            liked={isFavorite}
            onClick={() => toggleFavorite(id)}
          />
        </section>
        <span className="poke-id">#{pokemon.id.toString().padStart(3, '0')}</span>
      </header>

      <section className="poke-card__body">
        <h2 className="poke-name">{pokemon.name}</h2>
      </section>

      <section className="poke-card__bottom">
        <button
          type="button"
          className="learn-more-btn"
          onClick={() => navigate(`/pokemon/${pokemon.id}`)}
        >
          Learn More
        </button>
        <img className="poke-image" src={pokemon.sprites.front_default} alt={pokemon.name} />
      </section>
    </article>
  )
}
