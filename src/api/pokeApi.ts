import { Pokemon } from '../lib'
import { safeFetchJson } from './apifetch'

const API_URL = 'https://pokeapi.co/api/v2'

// The shape of the response from the /type/{name} endpoint
export type PokemonFromTypeResponse = {
  pokemon: {
    pokemon: {
      name: string
      url: string
    }
  }[]
}

//Fetch one specific pokemon through ID
export const fetchPokemon = async (id: number, signal?: AbortSignal): Promise<Pokemon> => {
  const url = `${API_URL}/pokemon/${id}`
  return await safeFetchJson<Pokemon>(
    url,
    'Failed to fetch pokemon',
    signal ? { signal } : undefined,
  )
}

//Fetch the whole pokemon list, with limit 20.
export const fetchPokemonList = async (limit = 20, offset = 0, signal?: AbortSignal) => {
  const url = `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
  return await safeFetchJson(url, 'Failed to fetch pokemon list', signal ? { signal } : undefined)
}

//Fetch pokemon types (excluding "stellar" and "unknown")
export const fetchPokemonTypes = async (signal?: AbortSignal) => {
  const url = `${API_URL}/type`
  const data = await safeFetchJson<{ results: { name: string; url: string }[] }>(
    url,
    'Failed to fetch pokemon types',
    signal ? { signal } : undefined,
  )

  const filteredTypes = data.results.filter(
    (type) => type.name.toLowerCase() !== 'stellar' && type.name.toLowerCase() !== 'unknown',
  )

  return { ...data, results: filteredTypes }
}

//Fetch all pokemon of a specific type
export const fetchPokemonByTypeName = async (
  typeName: string,
  signal?: AbortSignal,
): Promise<PokemonFromTypeResponse> => {
  const url = `${API_URL}/type/${typeName}`
  return await safeFetchJson<PokemonFromTypeResponse>(
    url,
    `Failed to fetch pokemon for type: ${typeName}`,
    signal ? { signal } : undefined,
  )
}
