export class LeaderboardService {
  // High-performance leaderboard query (using view + covering index)
  async getLeaderboard(limit = 50, offset = 0, supabase: any) {
    const { data, error } = await supabase
      .from('leaderboard_view')
      .select('*')
      .limit(limit)
      .range(offset, offset + limit - 1)

    if (error) throw error

    // Add rank calculation
    return {
      leaderboard: data?.map((item, index) => ({
        ...item,
        rank: offset + index + 1
      })) || []
    }
  }

  // Fast user rank query (avoid full table scan)
  async getUserRank(userId: string, supabase: any) {
    const { data, error } = await supabase.rpc('get_user_rank_fast', {
      target_user_id: userId
    })

    if (error || !data || data.length === 0) return null
    return data[0]
  }

  // Batch query: leaderboard + user rank (reduce API calls)
  async getLeaderboardWithUserRank(userId: string, limit = 50, offset = 0, supabase: any) {
    const [leaderboard, userRank] = await Promise.all([
      this.getLeaderboard(limit, offset, supabase),
      this.getUserRank(userId, supabase)
    ])

    return {
      ...leaderboard,
      userRank: userRank?.rank_position || null,
      userPoints: userRank?.points || 0
    }
  }
}