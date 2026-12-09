import type { Metadata } from 'next'
import { Suspense } from 'react'
import Loading from '@/app/loading'
import ListingPage from '@/components/ListingPage'
import { searchAll } from '@/lib/tmdb'

type SearchParams = Promise<{ q?: string; page?: string }>

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const { q } = await searchParams
  return { title: q ? `Search: ${q} | ReelHub` : 'Search | ReelHub' }
}

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const { q = '', page: pageParam } = await searchParams
  const query = q.trim()
  const page = Math.min(Math.max(Number(pageParam) || 1, 1), 500)

  if (!query) {
    return (
      <ListingPage
        title="Search"
        items={[]}
        page={1}
        totalPages={0}
        emptyText="Type a movie or series name in the search bar above."
      />
    )
  }

  const { items, totalPages } = await searchAll(query, page)

  return (
    <ListingPage
      title={`Results for "${query}"`}
      items={items}
      page={page}
      totalPages={totalPages}
      emptyText="No movies or series found. Try another name."
    />
  )
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<Loading />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  )
}