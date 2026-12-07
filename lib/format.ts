export function formatRuntime(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = String(minutes % 60).padStart(2, '0')
  return `${h}:${m}:00`
}

export function formatDate(date: string) {
  const [y, m, d] = date.split('-')
  return `${d}/${m}/${y.slice(2)}`
}