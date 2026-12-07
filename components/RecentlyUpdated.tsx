import Image from 'next/image'
import { IMAGE_URL } from '@/lib/constants'
import type { ShowDetails } from '@/lib/tmdb'

import { formatDate } from '@/lib/format'
export default function RecentlyUpdated({ shows }: { shows: ShowDetails[] }) {
  const loop = [...shows, ...shows]

  return (
    <section className="py-8">
      <h2 className="mx-auto mb-4 max-w-6xl px-4 text-lg font-semibold md:px-8 md:text-xl">
        Recently Updated
      </h2>

      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:overflow-x-auto">
        <div className="flex w-max motion-safe:animate-marquee hover:[animation-play-state:paused]">
          {loop.map((show, i) => {
            const ep = show.last_episode_to_air
            return (
              <div
                key={`${show.id}-${i}`}
                aria-hidden={i >= shows.length}
                className="group flex shrink-0 items-center gap-3 pr-8"
              >
                <div className="relative h-20 w-14 overflow-hidden rounded-md">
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
                <div className="w-32 text-xs">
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
      </div>
    </section>
  )
}