import Hero from '@/components/Hero'
import PosterCard from '@/components/PosterCard'
import RecentlyUpdated from '@/components/RecentlyUpdated'
import Recommended from '@/components/Recommended'
import SectionHeader from '@/components/SectionHeader'
import TrendingCard from '@/components/TrendingCard'
import { formatRuntime } from '@/lib/format'
import {
  getMovieDetails,
  getNowPlayingMovies,
  getOnTheAirShows,
  getRecommended,
  getShowDetails,
  getTrendingMovies,
} from '@/lib/tmdb'

export default async function Home() {
  const [trending, onTheAir, nowPlaying, recommended] = await Promise.all([
    getTrendingMovies(),
    getOnTheAirShows(),
    getNowPlayingMovies(),
    getRecommended(),
  ])

  const withBackdrop = trending.filter((m) => m.backdrop_path)

  // If TMDB fails for one movie, skip that movie instead of crashing the whole page.
  async function safeAll<T>(promises: Promise<T>[]) {
    const results = await Promise.allSettled(promises)
    return results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
  }

  const [heroMovies, trendingMovies, recentShows, newMovies, newShows] = await Promise.all([
    safeAll(withBackdrop.slice(0, 5).map((m) => getMovieDetails(m.id))),
    safeAll(withBackdrop.slice(5, 8).map((m) => getMovieDetails(m.id))),
    safeAll(onTheAir.slice(0, 5).map((s) => getShowDetails(s.id))),
    safeAll(nowPlaying.slice(0, 4).map((m) => getMovieDetails(m.id))),
    safeAll(onTheAir.slice(10, 14).map((s) => getShowDetails(s.id))),
  ])

  return (
    <main className="pb-16">
      {heroMovies.length > 0 && <Hero movies={heroMovies} />}
      <RecentlyUpdated shows={recentShows} />

      <section className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
                <SectionHeader title="Trending" href="/browse/trending" />
        <div className="grid gap-6 md:grid-cols-3">
          {trendingMovies.map((movie) => (
            <TrendingCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
        <SectionHeader title="New Release - Movies" href="/browse/new-movies" />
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

      <section className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
        <SectionHeader title="New Release - Series" href="/browse/new-series" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {newShows.map((show) => {
            const ep = show.last_episode_to_air
            return (
              <PosterCard
                key={show.id}
                href={`/tv/${show.id}`}
                title={show.name}
                posterPath={show.poster_path}
                badge="HD"
                meta={`Season ${ep?.season_number ?? 1}`}
                corner={ep ? `EP ${ep.episode_number}` : undefined}
              />
            )
          })}
        </div>
      </section>

      <Recommended data={recommended} />
    </main>
  )
}