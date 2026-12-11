'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CaretRightFilled, FieldTimeOutlined, StarFilled } from '@ant-design/icons'
import { IMAGE_URL } from '@/lib/constants'
import { formatRuntime } from '@/lib/format'
import type { MovieDetails } from '@/lib/tmdb'

export default function TrendingCard({ movie }: { movie: MovieDetails }) {
  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <div className="relative aspect-[6/5] overflow-hidden rounded-lg">
        {movie.backdrop_path && (
          <Image
            src={`${IMAGE_URL}/w780${movie.backdrop_path}`}
            alt={movie.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-black/60 to-transparent" />

        <span className="absolute left-4 top-3 flex items-center gap-1.5 text-sm font-medium">
          <FieldTimeOutlined /> {formatRuntime(movie.runtime)}
        </span>
        <span className="absolute right-4 top-3 flex items-center gap-1 text-sm font-medium">
          <StarFilled /> {movie.vote_average.toFixed(1)}
        </span>

        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-black transition-transform duration-300 group-hover:scale-110">
          <CaretRightFilled className="ml-0.5" />
        </span>
      </div>

      <div className="mt-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <h3 className="w-full truncate text-base font-semibold sm:w-auto sm:text-lg">{movie.title}</h3>
        <div className="flex shrink-0 gap-2">
          {movie.genres.slice(0, 2).map((g) => (
            <span key={g.id} className="rounded-md bg-brand px-2 py-1 text-xs">
              {g.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}