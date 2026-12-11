'use client'

import Image from 'next/image'
import { CalendarOutlined, FieldTimeOutlined, StarFilled } from '@ant-design/icons'
import PosterCard from '@/components/PosterCard'
import SaveButton from '@/components/SaveButton'
import Comments from '@/components/Comments'
import { IMAGE_URL } from '@/lib/constants'
import { formatLongDate, formatRuntime } from '@/lib/format'
import type { FullDetails } from '@/lib/tmdb'

export default function DetailsView({
  details,
  children,
}: {
  details: FullDetails
  children?: React.ReactNode
}) {
  const info = [
    { label: 'Country', value: details.countries.join(', ') },
    { label: 'Genre', value: details.genres.map((g) => g.name).join(', ') },
    { label: 'Date Release', value: details.date ? formatLongDate(details.date) : '' },
    { label: 'Production', value: details.production.join(', ') },
    { label: 'Cast', value: details.cast.join(', ') },
  ].filter((row) => row.value)
  const savedItem = {
    id: details.id,
    type: details.type,
    title: details.title,
    posterPath: details.posterPath,
  }
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-8">
      {/* Trailer player */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-white/5">
        {details.trailerKey ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${details.trailerKey}?rel=0`}
            title={`${details.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-white/50">
            Trailer not available
          </div>
        )}
      </div>

      {/* Info */}
      <section className="mt-8 grid gap-8 lg:grid-cols-[22%_1fr]">
        {/* Poster: only on big screens. On phone/tablet the trailer is enough. */}
        <div className="relative hidden aspect-[2/3] w-full overflow-hidden rounded-lg lg:block">
          {details.posterPath && (
            <Image
              src={`${IMAGE_URL}/w500${details.posterPath}`}
              alt={details.title}
              fill
              sizes="22vw"
              className="object-cover"
            />
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-2xl font-bold md:text-3xl">{details.title}</h1>
            <div className="flex flex-wrap gap-3">
              <SaveButton list="favourites" item={savedItem} />
              <SaveButton list="watchLater" variant="outline" item={savedItem} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            {details.genres.slice(0, 3).map((g) => (
              <span key={g.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
                {g.name}
              </span>
            ))}
            {details.date && (
              <span className="flex items-center gap-1 text-white/80">
                <CalendarOutlined /> {details.date.slice(0, 4)}
              </span>
            )}
            {details.runtime && (
              <span className="flex items-center gap-1 text-white/80">
                <FieldTimeOutlined /> {formatRuntime(details.runtime)}
              </span>
            )}
            <span className="flex items-center gap-1 text-white/80">
              <StarFilled className="text-yellow-400" /> {details.rating.toFixed(1)}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{details.overview}</p>

          <dl className="mt-6 grid grid-cols-[35%_1fr] gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
            {info.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-white/50">{row.label}</dt>
                <dd>: {row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Series only: seasons and episodes go here */}
      {children}

      {/* You may also like */}
      {details.similar.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-lg font-semibold md:text-xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {details.similar.map((item) => (
              <PosterCard
                key={item.id}
                href={item.href}
                title={item.title}
                posterPath={item.posterPath}
                badge={item.badge}
                meta={item.meta}
              />
            ))}
          </div>
        </section>
      )}
      <Comments storageKey={`reelhub-comments-${details.type}-${details.id}`} />
    </main>
  )
}