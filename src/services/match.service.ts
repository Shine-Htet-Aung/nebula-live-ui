import { api } from './api'
import type { MatchApiResponse, MatchView } from '../types/match'

export async function getLiveMatches(): Promise<MatchView[]> {
  const response = await api.get<MatchApiResponse>('/matches/live')
  const records = response.data.data ?? []

  return records.map((match) => {
    const competition =
      typeof match.competition === 'string'
        ? match.competition
        : match.competition?.name

    const home =
      typeof match.home_club === 'string'
        ? match.home_club
        : match.home_club?.name

    const away =
      typeof match.away_club === 'string'
        ? match.away_club
        : match.away_club?.name

    return {
      id: match.id ?? `${home}-${away}`,
      competition: competition ?? 'Unknown competition',
      home: home ?? 'Home team',
      away: away ?? 'Away team',
      homeScore: match.score?.home ?? match.home_score ?? '-',
      awayScore: match.score?.away ?? match.away_score ?? '-',
      status: match.status ?? 'unknown',
      minute: match.elapsed_minute ?? null,
      kickoff: match.kickoff_at ?? null,
    }
  })
}
