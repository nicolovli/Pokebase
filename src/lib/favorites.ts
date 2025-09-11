const FAVORITES_KEY = 'favoritePokemons'

export const getFavorites = (): number[] => {
  const favorites = localStorage.getItem(FAVORITES_KEY)
  return favorites ? JSON.parse(favorites) : []
}

export const addFavorite = (pokemonId: number): void => {
  const favorites = getFavorites()
  if (favorites.includes(pokemonId)) return
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites, pokemonId]))
}

export const removeFavorite = (pokemonId: number): void => {
  const favorites = getFavorites()

  if (favorites.length === 0) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([]))
    return
  }

  if (!favorites.includes(pokemonId)) return

  const newFavorites = favorites.filter((id) => id !== pokemonId)
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites))
}
