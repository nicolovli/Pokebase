import './pokeInfo.css'
import { useParams } from 'react-router-dom'
import sound from '../../assets/images/sound.png'
import { TypeButton } from '../Buttons'
import { HeartIcon } from '../HeartIcon'
import { useFavorites } from '../../lib'
import { ImagePlaceHolder } from '../PlaceHolder'
import { usePokemonInfo } from '../../lib/hooks'

const formatStateName = (name) => {
  switch (name) {
    case 'hp':
      return 'HP'
    case 'attack':
      return 'ATK'
    case 'defense':
      return 'DEF'
    case 'special-attack':
      return 'SpA'
    case 'special-defense':
      return 'SpD'
    case 'speed':
      return 'SPD'
    default:
      return name
  }
}

const playSound = (url: string) => {
  const audio = new Audio(url)
  audio.play().catch((err) => {
    console.error('Audio play failed:', err)
    alert('Audio not supported on this browser.')
  })
}

// Component to display detailed info about a specific Pokemon
export const PokeInfo = () => {
  const { id } = useParams<{ id: string }>()
  const { data: pokemon, isLoading, isError } = usePokemonInfo(id)

  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = id ? favorites.includes(Number(id)) : false

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Not found</p>

  return (
    <article id="pokeInfoBox">
      <figure id="image-wrapper">
        <ImagePlaceHolder
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          className="pokemonimg"
          width="20rem"
          height="15rem"
        />
      </figure>

      <section id="info-wrapper">
        <header id="header">
          <p id="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</p>
          <span id="titleSound">
            <h2 id="pokemon-name" aria-label={pokemon.name}>
              {pokemon.name}
            </h2>
            <button
              type="button"
              id="sound"
              aria-label="Play Pokémon cry"
              onClick={() => playSound(pokemon.cries.latest)}
            >
              <img src={sound} alt="Play Sound" className="sound-btn" />
            </button>
          </span>
        </header>
        <section id="cardType">
          {pokemon.types.map((t) => (
            <TypeButton key={t.type.name} name={t.type.name} disabled />
          ))}
          <HeartIcon
            className="heart-icon"
            size={35}
            liked={isFavorite}
            onClick={() => toggleFavorite(pokemon.id)}
          />
        </section>
        <span id="cardMeasure">
          <p>
            <strong>Height</strong> {(pokemon.height / 10).toFixed(1)} m
          </p>
          <p>
            <strong>Weight</strong> {(pokemon.weight / 10).toFixed(1)} kg
          </p>
        </span>
        <span className="title">Stats</span>
        <section id="cardStat">
          {pokemon.stats.map((s) => (
            <span key={s.stat.name} className={`stat ${s.stat.name}`}>
              <span>{formatStateName(s.stat.name)}</span>
              <span>{s.base_stat}</span>
            </span>
          ))}
        </section>
        <span className="title">Abilities</span>
        <section id="cardAbilities">
          {pokemon.abilities.map((a) => (
            <span key={a.ability.name} aria-label={a.ability.name} className="ability">
              {a.ability.name}
            </span>
          ))}
        </section>
      </section>
    </article>
  )
}
