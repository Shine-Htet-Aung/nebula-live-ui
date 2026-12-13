export interface MatchView {
  id: number | string
  competition: string
  home: string
  away: string
  homeScore: number | string
  awayScore: number | string
  status: string
  minute: string | number | null
  kickoff: string | null
}

export interface MatchApiRecord {
  id?: number | string
  status?: string
  elapsed_minute?: number | string | null
  kickoff_at?: string | null
  home_score?: number | string | null
  away_score?: number | string | null
  competition?: { name?: string } | string | null
  home_club?: { name?: string } | string | null
  away_club?: { name?: string } | string | null
  score?: { home?: number | string; away?: number | string }
  period?: string | null
}

export interface MatchApiResponse {
  data?: MatchApiRecord[]
}
