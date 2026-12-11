import Image from 'next/image'
import { IMAGE_URL } from '@/lib/constants'
import type { ShowDetails } from '@/lib/tmdb'
import { formatDate } from '@/lib/format'

export default function RecentlyUpdated({ shows }: { shows: ShowDetails[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
      <h2 className="mb-4 text-lg font-semibold md:text-xl">Recently Updated</h2>

      {/* Phones: swipe sideways. Large screens: 5 in a row. Nothing moves by itself. */}
      <div className="no-scrollbar flex gap-6 overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
        {shows.map((show) => {
          const ep = show.last_episode_to_air
          return (
            <div key={show.id} className="group flex shrink-0 items-center gap-3">
              <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-md">
                {show.poster_path && (
                  <Image
                    src={`${IMAGE_URL}/w185${show.poster_path}`}
                    alt={show.name}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                )}
              </div>
              <div className="w-32 min-w-0 text-xs lg:w-auto">
                <p className="truncate text-sm font-medium">{show.name}</p>
                {ep && (
                  <>
                    <p className="mt-1 text-white/60">
                      Series/S {ep.season_number}/EP {ep.episode_number}
                    </p>
                    <p className="text-white/60">{formatDate(ep.air_date)}</p>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
