import { useEffect } from 'react'

// Hook to preload images for a list of suggestions
export const useImagePreload = (suggestions: { id: number }[]) => {
  useEffect(() => {
    if (!suggestions.length) return

    // Preload images
    const imgs = suggestions.map((s) => {
      const img = new Image()
      img.decoding = 'async'
      img.setAttribute('fetchpriority', 'high')
      img.loading = 'eager'
      img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${s.id}.png`
      return img
    })

    return () => {
      imgs.forEach((i) => {
        // release references; avoid unnecessary network if suggestions change quickly
        i.src = ''
      })
    }
  }, [suggestions])
}
