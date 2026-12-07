import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ListingPage from '@/components/ListingPage'
import { GENRES } from '@/lib/constants'
import { getDiscoverPage } from '@/lib/tmdb'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const genre = GENRES.find((g) => g.id === Number(id))
  return { title: genre ? `${genre.name} Movies | ReelHub` : 'ReelHub' }
}

export default async function GenrePage({ params, searchParams }: Props) {
  const { id } = await params
  const genre = GENRES.find((g) => g.id === Number(id))
  if (!genre) notFound()

  const { page: pageParam } = await searchParams
  const page = Math.min(Math.max(Number(pageParam) || 1, 1), 500)
  const { items, totalPages } = await getDiscoverPage(`with_genres=${genre.id}`, page)

  return (
    <ListingPage title={`${genre.name} Movies`} items={items} page={page} totalPages={totalPages} />
  )
}