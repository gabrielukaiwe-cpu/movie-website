'use client'

import { useState } from 'react'
import PosterCard from '@/components/PosterCard'
import SectionHeader from '@/components/SectionHeader'
import type { CardItem } from '@/lib/tmdb'

type Tab = 'Movies' | 'Series' | 'Animation'
const tabs: Tab[] = ['Movies', 'Series', 'Animation']

export default function Recommended({ data }: { data: Record<Tab, CardItem[]> }) {
  const [active, setActive] = useState<Tab>('Movies')

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <SectionHeader title="Recommended" href={`/browse/${active.toLowerCase()}`}>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`rounded-md border px-2.5 py-1 text-xs transition ${
                active === tab
                  ? 'border-brand bg-brand text-white'
                  : 'border-brand/50 text-white/60 hover:border-brand hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </SectionHeader>

      <div
        key={active}
        className="grid grid-cols-2 gap-4 motion-safe:animate-fade-up sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
      >
        {data[active].map((item) => (
          <PosterCard
            key={item.id}
            href={item.href}
            title={item.title}
            posterPath={item.posterPath}
            badge={item.badge}
            meta={item.meta}
            showClock={item.showClock}
          />
        ))}
      </div>
    </section>
  )
}