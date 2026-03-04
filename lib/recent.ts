const RECENT_KEY = 'tooly-recent'
const MAX_RECENT = 5

export function getRecent(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string').slice(0, MAX_RECENT) : []
  } catch {
    return []
  }
}

export function addRecent(id: string): string[] {
  if (typeof window === 'undefined') return []
  const current = getRecent()
  const rest = current.filter((x) => x !== id)
  const next = [id, ...rest].slice(0, MAX_RECENT)
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  return next
}

export function clearRecent(): string[] {
  if (typeof window === 'undefined') return []
  try {
    localStorage.setItem(RECENT_KEY, '[]')
  } catch {
    // ignore
  }
  return []
}
