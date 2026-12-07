const BASE_URL = 'https://api.themoviedb.org/3'
export type Movie = {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export type MovieDetails = Omit<Movie, 'genre_ids'> & {
  runtime: number
  genres: { id: number; name: string }[]
}

async function tmdb<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}` },
  })
  if (!res.ok) throw new Error(`TMDB request failed: ${path}`)
  return res.json()
}

export async function getTrendingMovies() {
  'use cache'
  const data = await tmdb<{ results: Movie[] }>('/trending/movie/week')
  return data.results
}

export async function getMovieDetails(id: number) {
  'use cache'
  return tmdb<MovieDetails>(`/movie/${id}`)
}
export type Show = {
  id: number
  name: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  first_air_date: string
  vote_average: number
}

export type ShowDetails = Show & {
  genres: { id: number; name: string }[]
  last_episode_to_air: {
    season_number: number
    episode_number: number
    air_date: string
  } | null
}

export async function getOnTheAirShows() {
  'use cache'
  const data = await tmdb<{ results: Show[] }>('/tv/on_the_air')
  return data.results
}

export async function getShowDetails(id: number) {
  'use cache'
  return tmdb<ShowDetails>(`/tv/${id}`)
}

export async function getNowPlayingMovies() {
  'use cache'
  const data = await tmdb<{ results: Movie[] }>('/movie/now_playing')
  return data.results
}