const FAVORITES_KEY = 'tooly-favorites'

export function getFavorites(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function setFavorites(ids: string[]) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))
  } catch {
    // ignore
  }
}

export function toggleFavorite(id: string): string[] {
  const current = getFavorites()
  const has = current.includes(id)
  const next = has ? current.filter((x) => x !== id) : [...current, id]
  setFavorites(next)
  return next
}

export function isFavorite(id: string): boolean {
  return getFavorites().includes(id)
}
