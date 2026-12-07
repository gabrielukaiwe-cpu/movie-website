import BrowsePagination from '@/components/BrowsePagination'
import PosterCard from '@/components/PosterCard'
import type { CardItem } from '@/lib/tmdb'

export default function ListingPage({
  title,
  items,
  page,
  totalPages,
  emptyText = 'Nothing found here yet.',
}: {
  title: string
  items: CardItem[]
  page: number
  totalPages: number
  emptyText?: string
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{title}</h1>

      {items.length === 0 ? (
        <p className="text-white/60">{emptyText}</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {items.map((item, i) => (
              <PosterCard
                key={`${item.id}-${i}`}
                href={item.href}
                title={item.title}
                posterPath={item.posterPath}
                badge={item.badge}
                meta={item.meta}
              />
            ))}
          </div>
          {totalPages > 1 && <BrowsePagination current={page} totalPages={totalPages} />}
        </>
      )}
    </main>
  )
}