import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BrowsePagination from '@/components/BrowsePagination'
import PosterCard from '@/components/PosterCard'
import { CATEGORIES, getCategoryPage, type CategorySlug } from '@/lib/tmdb'

type Props = {
  params: Promise<{ category: string }>
  searchParams: Promise<{ page?: string }>
}

function isCategory(slug: string): slug is CategorySlug {
  return slug in CATEGORIES
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  return {
    title: isCategory(category) ? `${CATEGORIES[category].title} | ReelHub` : 'ReelHub',
  }
}

export default async function BrowsePage({ params, searchParams }: Props) {
  const { category } = await params
  if (!isCategory(category)) notFound()

  const { page: pageParam } = await searchParams
  const page = Math.min(Math.max(Number(pageParam) || 1, 1), 500)

  const { items, totalPages } = await getCategoryPage(category, page)

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{CATEGORIES[category].title}</h1>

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

      <BrowsePagination current={page} totalPages={totalPages} />
    </main>
  )
}