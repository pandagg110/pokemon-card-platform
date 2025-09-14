export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface UserPointsResponse {
  user_id: string
  wallet_address: string
  points: number
  created_at: string
  updated_at: string
}

export interface LeaderboardItem {
  user_id: string
  wallet_address: string
  points: number
  rank_position: number
  nft_counts: Record<string, number>
}

export interface InvitationCode {
  id: string
  inviter_user_id: string
  code: string
  is_active: boolean
  created_at: string
}