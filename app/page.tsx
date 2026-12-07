import Hero from '@/components/Hero'
import PosterCard from '@/components/PosterCard'
import RecentlyUpdated from '@/components/RecentlyUpdated'
import SectionHeader from '@/components/SectionHeader'
import TrendingCard from '@/components/TrendingCard'
import { formatRuntime } from '@/lib/format'
import {
  getMovieDetails,
  getNowPlayingMovies,
  getOnTheAirShows,
  getShowDetails,
  getTrendingMovies,
} from '@/lib/tmdb'

export default async function Home() {
  const [trending, onTheAir, nowPlaying] = await Promise.all([
    getTrendingMovies(),
    getOnTheAirShows(),
    getNowPlayingMovies(),
  ])

  const withBackdrop = trending.filter((m) => m.backdrop_path)

  const [heroMovies, trendingMovies, recentShows, newMovies] = await Promise.all([
    Promise.all(withBackdrop.slice(0, 5).map((m) => getMovieDetails(m.id))),
    Promise.all(withBackdrop.slice(5, 8).map((m) => getMovieDetails(m.id))),
    Promise.all(onTheAir.slice(0, 10).map((s) => getShowDetails(s.id))),
    Promise.all(nowPlaying.slice(0, 4).map((m) => getMovieDetails(m.id))),
  ])

  return (
    <main>
      <Hero movies={heroMovies} />
      <RecentlyUpdated shows={recentShows} />

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <SectionHeader title="Trending" />
        <div className="grid gap-6 md:grid-cols-3">
          {trendingMovies.map((movie) => (
            <TrendingCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <SectionHeader title="New Release - Movies" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {newMovies.map((movie) => (
            <PosterCard
              key={movie.id}
              href={`/movie/${movie.id}`}
              title={movie.title}
              posterPath={movie.poster_path}
              badge="HD"
              meta={formatRuntime(movie.runtime)}
              showClock
            />
          ))}
        </div>
      </section>
    </main>
  )
}