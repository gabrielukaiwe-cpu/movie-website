'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  CalendarOutlined,
  ClockCircleOutlined,
  PlayCircleFilled,
  StarFilled,
} from '@ant-design/icons'
import { IMAGE_URL } from '@/lib/constants'
import type { MovieDetails } from '@/lib/tmdb'
import { formatRuntime } from '@/lib/format'
import SaveButton from '@/components/SaveButton'
export default function Hero({ movies }: { movies: MovieDetails[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % movies.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [active, movies.length])

  const movie = movies[active]

  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col justify-end overflow-hidden xl:min-h-[calc(100svh-4rem)]">
      {/* Background images (fade between slides) */}
      {movies.map((m, i) => (
        <Image
          key={m.id}
          src={`${IMAGE_URL}/w1280${m.backdrop_path}`}
          alt={m.title}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Dark gradients so text is readable */}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-linear-to-r from-black/70 to-transparent" />

      {/* Content: normal flow, so nothing overlaps */}
      <div key={movie.id} className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-24 md:px-8 md:pb-20">
        <div className="mb-6 flex flex-wrap justify-start gap-3 motion-safe:animate-fade-up md:mb-10 md:justify-center">
          <Link
            href={`/movie/${movie.id}`}
            className="flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 sm:px-5 sm:text-sm"
          >
            Watch Now <PlayCircleFilled />
          </Link>
          <SaveButton
            list="watchLater"
            variant="outline"
            item={{ id: movie.id, type: 'movie', title: movie.title, posterPath: movie.poster_path }}
          />
        </div>

        <h1 className="text-3xl font-bold motion-safe:animate-fade-up [animation-delay:100ms] md:text-5xl">
          {movie.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm motion-safe:animate-fade-up [animation-delay:200ms]">
          {movie.genres.slice(0, 3).map((g) => (
            <span key={g.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
              {g.name}
            </span>
          ))}
          <span className="flex items-center gap-1 text-white/80">
            <CalendarOutlined /> {movie.release_date.slice(0, 4)}
          </span>
          <span className="flex items-center gap-1 text-white/80">
            <ClockCircleOutlined /> {formatRuntime(movie.runtime)}
          </span>
          <span className="flex items-center gap-1 text-white/80">
            <StarFilled className="text-yellow-400" /> {movie.vote_average.toFixed(1)}
          </span>
        </div>

        <p className="mt-4 line-clamp-3 max-w-xl text-sm text-white/80 motion-safe:animate-fade-up [animation-delay:300ms] md:text-base">
          {movie.overview}
        </p>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {movies.map((m, i) => (
          <button
            key={m.id}
            aria-label={`Show ${m.title}`}
            onClick={() => setActive(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === active ? 'w-8 bg-brand' : 'w-2.5 bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}