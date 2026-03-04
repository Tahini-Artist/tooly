'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getFavorites, toggleFavorite as toggleFavoriteStorage } from '@/lib/favorites'

const FavoritesContext = createContext<{
  favoriteIds: string[]
  refreshFavorites: () => void
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
} | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  const refreshFavorites = useCallback(() => {
    setFavoriteIds(getFavorites())
  }, [])

  useEffect(() => {
    refreshFavorites()
  }, [refreshFavorites])

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = toggleFavoriteStorage(id)
      setFavoriteIds(next)
    },
    []
  )

  const isFavorite = useCallback((id: string) => favoriteIds.includes(id), [favoriteIds])

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, refreshFavorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
