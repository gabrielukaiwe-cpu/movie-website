'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Select, Skeleton } from 'antd'
import { CaretRightFilled } from '@ant-design/icons'
import type { Episode } from '@/lib/tmdb'

type Season = { number: number; name: string; episodes: number }

export default function SeasonEpisodes({
  showId,
  seasons,
}: {
  showId: number
  seasons: Season[]
}) {
  const [season, setSeason] = useState(seasons[0]?.number ?? 1)
  const [activeEpisode, setActiveEpisode] = useState(1)

  const { data: episodes, isLoading, isError } = useQuery({
    queryKey: ['season', showId, season],
    queryFn: async (): Promise<Episode[]> => {
      const res = await fetch(`/api/tv/${showId}/season/${season}`)
      if (!res.ok) throw new Error('Failed to load episodes')
      return res.json()
    },
    enabled: seasons.length > 0,
  })

  if (seasons.length === 0) return null

  const playEpisode = (number: number) => {
    setActiveEpisode(number)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="mt-12">
      <Select
        value={season}
        onChange={(value) => {
          setSeason(value)
          setActiveEpisode(1)
        }}
        options={seasons.map((s) => ({ value: s.number, label: `Season ${s.number}` }))}
        variant="borderless"
        size="large"
        popupMatchSelectWidth={false}
        className="mb-4"
      />

      {isLoading && <Skeleton active paragraph={{ rows: 3 }} />}

      {isError && (
        <p className="text-sm text-white/60">Couldn&apos;t load episodes. Please try again.</p>
      )}

      {episodes && (
        <div className="grid max-h-80 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
          {episodes.map((ep) => (
            <button
              key={ep.id}
              onClick={() => playEpisode(ep.episode_number)}
              className={`flex items-center gap-3 rounded-md px-4 py-3 text-left text-sm transition ${
                activeEpisode === ep.episode_number
                  ? 'bg-brand text-white'
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              <CaretRightFilled className="text-xs" />
              <span className="truncate">
                Episode {ep.episode_number}: {ep.name}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}