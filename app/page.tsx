async function getTrending() {
  'use cache'
  const res = await fetch('https://api.themoviedb.org/3/trending/movie/week', {
    headers: { Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}` },
  })
  if (!res.ok) throw new Error('Failed to fetch trending movies')
  const data = await res.json()
  return data.results
}

export default async function Home() {
  const movies = await getTrending()

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Trending this week</h1>
      <ul className="space-y-1">
        {movies.map((movie: { id: number; title: string }) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </main>
  )
}