import { Pokemon } from '../lib/types'
import './pokeInfo.css'
import { useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchPokemon } from '../api/pokeApi'
import { HeartIcon } from './HeartIcon'
import sound from '../assets/images/sound.png'
import { useEffect } from 'react'
import { useFavorites } from '../context/FavoritesContext'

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

export const PokeInfo = () => {
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient()
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = id ? favorites.includes(Number(id)) : false

  const {
    data: pokemon,
    isLoading,
    isError,
  } = useQuery<Pokemon>({
    queryKey: ['pokemon', id], // unique cache key
    queryFn: () => fetchPokemon(Number(id)), // fetcher function
    enabled: !!id, // only run if id is defined
  })

  useEffect(() => {
    if (id) {
      const currentId = Number(id)

      if (currentId < 10200) {
        queryClient.prefetchQuery({
          queryKey: ['pokemon', String(currentId + 1)],
          queryFn: () => fetchPokemon(currentId + 1),
          staleTime: 5 * 60 * 1000,
        })
      }

      // Preload previous Pokemon
      if (currentId > 1) {
        queryClient.prefetchQuery({
          queryKey: ['pokemon', String(currentId - 1)],
          queryFn: () => fetchPokemon(currentId - 1),
          staleTime: 5 * 60 * 1000,
        })
      }
    }
  }, [id, queryClient])

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Not found</p>

  return (
    <div id="pokeInfoBox">
      <div id="image-wrapper">
        <img className="pokemonimg" src={pokemon.sprites.front_default} />
      </div>

      <div id="info-wrapper">
        <div id="header">
          <p id="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</p>
          <div id="titleSound">
            <h2 id="pokemon-name">{pokemon.name}</h2>
            <img
              src={sound}
              alt="Play Sound"
              onClick={() => playSound(pokemon.cries.latest)}
              id="sound"
            />
          </div>
        </div>
        {/* TODO Has to change after type implement issue */}
        <div id="cardType">
          {pokemon.types.map((t) => (
            <span key={t.type.name} className={'typeforpokeinfo'}>
              {t.type.name}
            </span>
          ))}
          <HeartIcon
            className="heart-icon"
            size={35}
            liked={isFavorite}
            onClick={() => toggleFavorite(pokemon.id)}
          />
        </div>
        <div id="cardMeasure">
          <p>
            <strong>Height</strong> {(pokemon.height / 10).toFixed(1)} m
          </p>
          <p>
            <strong>Weight</strong> {(pokemon.weight / 10).toFixed(1)} kg
          </p>
        </div>
        <span className="title">Stats</span>
        <div id="cardStat">
          {pokemon.stats.map((s) => (
            <div key={s.stat.name} className={`stat ${s.stat.name}`}>
              <span>{formatStateName(s.stat.name)}</span>
              <span>{s.base_stat}</span>
            </div>
          ))}
        </div>
        <span className="title">Abilities</span>
        <div id="cardAbilities">
          {pokemon.abilities.map((a) => (
            <span key={a.ability.name} className="ability">
              {a.ability.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
