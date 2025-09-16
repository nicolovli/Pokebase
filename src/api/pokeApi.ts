import { Pokemon } from '../lib/types'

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
export const fetchPokemon = async (id: number): Promise<Pokemon> => {
  const response = await fetch(`${API_URL}/pokemon/${id}`)

  if (!response.ok) {
    throw new Error('Failed to fetch pokemon')
  }
  return await response.json()
}

//Fetch the whole pokemon list, with limit 20.
export const fetchPokemonList = async (limit = 20, offset = 0, signal?: AbortSignal) => {
  const url = `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
  const response = signal ? await fetch(url, { signal }) : await fetch(url)

  if (!response.ok) {
    throw new Error('Failed to fetch pokemon list')
  }
  return await response.json()
}
//Fetch pokemon types
export const fetchPokemonTypes = async () => {
  const response = await fetch(`${API_URL}/type`)

  if (!response.ok) {
    throw new Error('Failed to fetch pokemon types')
  }
  return await response.json()
}

//Fetch all pokemon of a specific type
export const fetchPokemonByTypeName = async (
  typeName: string,
): Promise<PokemonFromTypeResponse> => {
  const response = await fetch(`${API_URL}/type/${typeName}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon for type: ${typeName}`)
  }
  return await response.json()
}
