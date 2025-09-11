import { getFavorites, addFavorite, removeFavorite } from '../lib/favorites'
import { vi } from 'vitest'

describe('Favorite Pokemon Local Storage Helper', () => {
  const FAVORITES_KEY = 'favoritePokemons'
  let localStorageMock: {
    [key: string]: string
  }

  beforeEach(() => {
    localStorageMock = {}
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: vi.fn((key: string) => localStorageMock[key] || null),
        setItem: vi.fn((key: string, value: string) => {
          localStorageMock[key] = value
        }),
        removeItem: vi.fn((key: string) => {
          delete localStorageMock[key]
        }),
        clear: vi.fn(() => {
          localStorageMock = {}
        }),
      },
      writable: true,
    })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('getFavorites', () => {
    it('should return an empty array if no favorites are stored', () => {
      expect(getFavorites()).toEqual([])
    })

    it('should return parsed favorites if stored', () => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([1, 2, 3]))
      expect(getFavorites()).toEqual([1, 2, 3])
    })
  })

  describe('addFavorite', () => {
    it('should add a pokemon ID to an empty list', () => {
      addFavorite(10)
      expect(localStorage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, JSON.stringify([10]))
      expect(getFavorites()).toEqual([10])
    })

    it('should add a pokemon ID to an existing list', () => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([1, 2]))
      addFavorite(3)
      expect(localStorage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, JSON.stringify([1, 2, 3]))
      expect(getFavorites()).toEqual([1, 2, 3])
    })

    it('should not add duplicate pokemon IDs', () => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([1, 2]))
      addFavorite(2)
      expect(localStorage.setItem).toHaveBeenCalledTimes(1) // Only called once in beforeEach
      expect(getFavorites()).toEqual([1, 2])
    })
  })

  describe('removeFavorite', () => {
    it('should remove a pokemon ID from the list', () => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([1, 2, 3]))
      removeFavorite(2)
      expect(localStorage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, JSON.stringify([1, 3]))
      expect(getFavorites()).toEqual([1, 3])
    })

    it('should do nothing if the pokemon ID is not found', () => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([1, 3]))
      removeFavorite(2)
      expect(localStorage.setItem).toHaveBeenCalledTimes(1) // Only called once in beforeEach
      expect(getFavorites()).toEqual([1, 3])
    })

    it('should handle removing from an empty list gracefully', () => {
      removeFavorite(1)
      expect(localStorage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, JSON.stringify([]))
      expect(getFavorites()).toEqual([])
    })
  })
})
