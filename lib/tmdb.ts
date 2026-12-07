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

type RawFull = {
  id: number
  title?: string
  name?: string
  overview: string
  poster_path: string | null
  release_date?: string
  first_air_date?: string
  runtime?: number
  episode_run_time?: number[]
  vote_average: number
  genres: { id: number; name: string }[]
  production_countries: { name: string }[]
  production_companies: { name: string }[]
  seasons?: { season_number: number; name: string; episode_count: number }[]
  videos: { results: { key: string; site: string; type: string }[] }
  credits: { cast: { name: string }[] }
  recommendations: {
    results: {
      id: number
      title?: string
      name?: string
      poster_path: string | null
      release_date?: string
      first_air_date?: string
    }[]
  }
}

export type FullDetails = {
  type: 'movie' | 'tv'
  id: number
  title: string
  overview: string
  posterPath: string | null
  date: string
  runtime: number | null
  rating: number
  genres: { id: number; name: string }[]
  countries: string[]
  production: string[]
  cast: string[]
  trailerKey: string | null
  seasons: { number: number; name: string; episodes: number }[]
  similar: CardItem[]
}

async function getFull(type: 'movie' | 'tv', id: number): Promise<FullDetails> {
  const raw = await tmdb<RawFull>(
    `/${type}/${id}?append_to_response=videos,credits,recommendations`,
  )
  const youtube = raw.videos.results.filter((v) => v.site === 'YouTube')
  const trailer = youtube.find((v) => v.type === 'Trailer') ?? youtube[0]

  return {
    type,
    id: raw.id,
    title: raw.title ?? raw.name ?? '',
    overview: raw.overview,
    posterPath: raw.poster_path,
    date: raw.release_date ?? raw.first_air_date ?? '',
    runtime: raw.runtime ?? raw.episode_run_time?.[0] ?? null,
    rating: raw.vote_average,
    genres: raw.genres,
    countries: raw.production_countries.map((c) => c.name),
    production: raw.production_companies.slice(0, 2).map((c) => c.name),
    cast: raw.credits.cast.slice(0, 5).map((c) => c.name),
    trailerKey: trailer?.key ?? null,
    seasons: (raw.seasons ?? [])
      .filter((s) => s.season_number > 0)
      .map((s) => ({ number: s.season_number, name: s.name, episodes: s.episode_count })),
    similar: raw.recommendations.results.slice(0, 8).map((r) => ({
      id: r.id,
      href: `/${type}/${r.id}`,
      title: r.title ?? r.name ?? '',
      posterPath: r.poster_path,
      badge: 'HD',
      meta: (r.release_date ?? r.first_air_date ?? '').slice(0, 4),
      showClock: false,
    })),
  }
}

export async function getMovieFull(id: number) {
  'use cache'
  return getFull('movie', id)
}

export async function getShowFull(id: number) {
  'use cache'
  return getFull('tv', id)
}

export type Episode = { id: number; episode_number: number; name: string }

export async function getSeasonEpisodes(id: number, season: number) {
  'use cache'
  const data = await tmdb<{ episodes: Episode[] }>(`/tv/${id}/season/${season}`)
  return data.episodes.map(({ id, episode_number, name }) => ({ id, episode_number, name }))

}

export const CATEGORIES = {
  trending: { title: 'Trending', type: 'movie', path: '/trending/movie/week' },
  'new-movies': { title: 'New Release - Movies', type: 'movie', path: '/movie/now_playing' },
  'new-series': { title: 'New Release - Series', type: 'tv', path: '/tv/on_the_air' },
  movies: { title: 'Movies', type: 'movie', path: '/movie/popular' },
  series: { title: 'Series', type: 'tv', path: '/tv/popular' },
  animation: {
    title: 'Animation',
    type: 'movie',
    path: '/discover/movie?with_genres=16&sort_by=popularity.desc',
  },
} as const

export type CategorySlug = keyof typeof CATEGORIES

type ListResult = {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  release_date?: string
  first_air_date?: string
}

export async function getCategoryPage(slug: CategorySlug, page: number) {
  'use cache'
  const { type, path } = CATEGORIES[slug]
  const separator = path.includes('?') ? '&' : '?'
  const data = await tmdb<{ results: ListResult[]; page: number; total_pages: number }>(
    `${path}${separator}page=${page}`,
  )

  const items: CardItem[] = data.results.map((r) => ({
    id: r.id,
    href: `/${type}/${r.id}`,
    title: r.title ?? r.name ?? '',
    posterPath: r.poster_path,
    badge: 'HD',
    meta: (r.release_date ?? r.first_air_date ?? '').slice(0, 4),
    showClock: false,
  }))

  return { items, totalPages: Math.min(data.total_pages, 500) }
}

export async function searchAll(query: string, page: number) {
  'use cache'
  const data = await tmdb<{
    results: (ListResult & { media_type: string })[]
    total_pages: number
  }>(`/search/multi?query=${encodeURIComponent(query)}&page=${page}`)

  const items: CardItem[] = data.results
    .filter((r) => r.media_type === 'movie' || r.media_type === 'tv')
    .map((r) => ({
      id: r.id,
      href: `/${r.media_type}/${r.id}`,
      title: r.title ?? r.name ?? '',
      posterPath: r.poster_path,
      badge: r.media_type === 'tv' ? 'TV' : 'HD',
      meta: (r.release_date ?? r.first_air_date ?? '').slice(0, 4),
      showClock: false,
    }))

  return { items, totalPages: Math.min(data.total_pages, 500) }
}

export async function getDiscoverPage(filter: string, page: number) {
  'use cache'
  const data = await tmdb<{ results: ListResult[]; total_pages: number }>(
    `/discover/movie?${filter}&sort_by=popularity.desc&page=${page}`,
  )

  const items: CardItem[] = data.results.map((r) => ({
    id: r.id,
    href: `/movie/${r.id}`,
    title: r.title ?? '',
    posterPath: r.poster_path,
    badge: 'HD',
    meta: (r.release_date ?? '').slice(0, 4),
    showClock: false,
  }))

  return { items, totalPages: Math.min(data.total_pages, 500) }
}

