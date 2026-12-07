import { getSeasonEpisodes } from '@/lib/tmdb'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; season: string }> },
) {
  const { id, season } = await params

  try {
    const episodes = await getSeasonEpisodes(Number(id), Number(season))
    return Response.json(episodes)
  } catch {
    return Response.json({ error: 'Could not load episodes' }, { status: 502 })
  }
}