'use client'

import Link from 'next/link'
import { Tabs } from 'antd'
import { CloseOutlined } from '@ant-design/icons'
import PosterCard from '@/components/PosterCard'
import { useMyLists, type ListName } from '@/lib/myList'

const TABS: { key: ListName; label: string; empty: string }[] = [
  { key: 'favourites', label: 'Favourites', empty: "You haven't added any favourites yet." },
  { key: 'watchLater', label: 'Watch Later', empty: 'Nothing in Watch Later yet.' },
]

export default function MyList() {
  const { lists, toggle } = useMyLists()

  return (
    <Tabs
      defaultActiveKey="favourites"
      items={TABS.map((tab) => ({
        key: tab.key,
        label: `${tab.label} (${lists[tab.key].length})`,
        children:
          lists[tab.key].length === 0 ? (
            <div className="py-10 text-center text-white/60">
              <p>{tab.empty}</p>
              <Link
                href="/browse/movies"
                className="mt-4 inline-block rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Browse movies
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {lists[tab.key].map((item) => (
                <div key={`${item.type}-${item.id}`} className="relative">
                  <PosterCard
                    href={`/${item.type}/${item.id}`}
                    title={item.title}
                    posterPath={item.posterPath}
                    badge={item.type === 'tv' ? 'TV' : 'HD'}
                    meta={item.type === 'tv' ? 'Series' : 'Movie'}
                  />
                  <button
                    type="button"
                    onClick={() => toggle(tab.key, item)}
                    aria-label={`Remove ${item.title}`}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-brand"
                  >
                    <CloseOutlined />
                  </button>
                </div>
              ))}
            </div>
          ),
      }))}
    />
  )
}