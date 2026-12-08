import { getNowPlayingMovies } from '@/lib/tmdb'

export async function GET() {
  try {
    const movies = await getNowPlayingMovies()
    return Response.json(
      movies.slice(0, 6).map((m) => ({
        id: m.id,
        title: m.title,
        date: m.release_date,
        posterPath: m.poster_path,
      })),
    )
  } catch {
    return Response.json({ error: 'Could not load notifications' }, { status: 502 })
  }
}