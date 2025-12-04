import './pokeCard.css'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { fetchPokemon, queryKeys } from '../../api'
import { TypeButton } from '../Buttons'
import { HeartIcon } from '../HeartIcon'
import { Pokemon, useFavorites } from '../../lib'
import { CardPlaceholder, ImagePlaceHolder } from '../PlaceHolder'

type PokeInfoProps = {
  id: number // uses id as prop to render multiple pokemon cards
}

// Card component to display brief info about a Pokemon
export const PokeCard = ({ id }: PokeInfoProps) => {
  const navigate = useNavigate()
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = favorites.includes(id)
  const {
    data: pokemon,
    isLoading,
    isError,
  } = useQuery<Pokemon>({
    queryKey: queryKeys.pokemon.detail(id),
    queryFn: ({ signal }) => fetchPokemon(id, signal),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })

  if (isLoading) return <CardPlaceholder />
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

      <section className="poke-card__bottom" onClick={() => navigate(`/pokemon/${pokemon.id}`)}>
        <button
          type="button"
          className="learn-more-btn clickable"
          aria-label="button Learn More"
          onClick={() => navigate(`/pokemon/${pokemon.id}`)}
        >
          Learn More
        </button>
        <ImagePlaceHolder
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          width="8.75rem"
          height="8.75rem"
        />
      </section>
    </article>
  )
}
