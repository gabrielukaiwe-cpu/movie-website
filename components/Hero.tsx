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

export default function Hero({ movies }: { movies: MovieDetails[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % movies.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [active, movies.length])

  const movie = movies[active]

  const buttons = (
    <div className="flex gap-3">
      <Link
        href={`/movie/${movie.id}`}
        className="flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
      >
        Watch Now <PlayCircleFilled />
      </Link>
      <button className="flex items-center gap-2 rounded-md border border-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand/20">
        Watch Later <ClockCircleOutlined />
      </button>
    </div>
  )

  return (
    <section className="relative h-[75vh] max-h-[720px] min-h-[520px] w-full overflow-hidden">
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

    

      {/* Movie info */}
      <div key={movie.id} className="absolute inset-x-0 bottom-16 mx-auto max-w-6xl px-4 md:px-8">
        <h1 className="text-3xl font-bold motion-safe:animate-fade-up md:text-5xl">
          {movie.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm motion-safe:animate-fade-up [animation-delay:100ms]">
          {movie.genres.slice(0, 3).map((g) => (
            <span key={g.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
              {g.name}
            </span>
          ))}
          <span className="ml-2 flex items-center gap-1 text-white/80">
            <CalendarOutlined /> {movie.release_date.slice(0, 4)}
          </span>
          <span className="flex items-center gap-1 text-white/80">
            <ClockCircleOutlined /> {formatRuntime(movie.runtime)}
          </span>
          <span className="flex items-center gap-1 text-white/80">
            <StarFilled className="text-yellow-400" /> {movie.vote_average.toFixed(1)}
          </span>
        </div>

        <p className="mt-4 line-clamp-3 max-w-xl text-sm text-white/80 motion-safe:animate-fade-up [animation-delay:200ms] md:text-base">
          {movie.overview}
        </p>

        {/* Buttons under the text (mobile only) */}
              <div className="mt-6 motion-safe:animate-fade-up [animation-delay:300ms]">
          {buttons}
        </div>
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