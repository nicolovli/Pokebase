import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react'
import { getFavorites, addFavorite, removeFavorite } from '../lib/favorites'

type FavoritesContextType = {
  favorites: number[]
  toggleFavorite: (id: number) => void
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<number[]>(() => getFavorites())

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        removeFavorite(id)
        return prev.filter((fav) => fav !== id)
      } else {
        addFavorite(id)
        return [...prev, id]
      }
    })
  }, [])

  const value = useMemo(() => ({ favorites, toggleFavorite }), [favorites, toggleFavorite])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider')
  return ctx
}
