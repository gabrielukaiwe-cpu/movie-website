const BASE_URL = 'https://api.themoviedb.org/3'
import { formatRuntime } from './format'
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

export async function getPopularMovies() {
  'use cache'
  const data = await tmdb<{ results: Movie[] }>('/movie/popular')
  return data.results
}

export async function getPopularShows() {
  'use cache'
  const data = await tmdb<{ results: Show[] }>('/tv/popular')
  return data.results
}

export async function getAnimationMovies() {
  'use cache'
  const data = await tmdb<{ results: Movie[] }>(
    '/discover/movie?with_genres=16&sort_by=popularity.desc',
  )
  return data.results
}

export type CardItem = {
  id: number
  href: string
  title: string
  posterPath: string | null
  badge: string
  meta: string
  showClock: boolean
}

export async function getRecommended() {
  'use cache'
  const [popular, shows, animation] = await Promise.all([
    getPopularMovies(),
    getPopularShows(),
    getAnimationMovies(),
  ])

  const now = Date.now()
  const badgeFor = (date: string) =>
    (now - new Date(date).getTime()) / 86_400_000 < 45 ? 'CAM' : 'HD'

  const toMovieCards = async (list: Movie[]): Promise<CardItem[]> => {
    const details = await Promise.all(list.slice(0, 8).map((m) => getMovieDetails(m.id)))
    return details.map((m) => ({
      id: m.id,
      href: `/movie/${m.id}`,
      title: m.title,
      posterPath: m.poster_path,
      badge: badgeFor(m.release_date),
      meta: formatRuntime(m.runtime),
      showClock: true,
    }))
  }

  const showDetails = await Promise.all(shows.slice(0, 8).map((s) => getShowDetails(s.id)))
  const showCards: CardItem[] = showDetails.map((s) => ({
    id: s.id,
    href: `/tv/${s.id}`,
    title: s.name,
    posterPath: s.poster_path,
    badge: 'HD',
    meta: `Season ${s.last_episode_to_air?.season_number ?? 1}`,
    showClock: false,
  }))

  const [movieCards, animationCards] = await Promise.all([
    toMovieCards(popular),
    toMovieCards(animation),
  ])

  return { Movies: movieCards, Series: showCards, Animation: animationCards }
}