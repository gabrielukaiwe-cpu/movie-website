import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import DetailsView from '@/components/DetailsView'
import SeasonEpisodes from '@/components/SeasonEpisodes'
import { getShowFull } from '@/lib/tmdb'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const details = await getShowFull(Number(id)).catch(() => null)
  return { title: details ? `${details.title} | ReelHub` : 'ReelHub' }
}

export default async function ShowPage({ params }: Props) {
  const { id } = await params
  const details = await getShowFull(Number(id)).catch(() => null)
  if (!details) notFound()

  return (
    <DetailsView details={details}>
      <SeasonEpisodes showId={details.id} seasons={details.seasons} />
    </DetailsView>
  )
}