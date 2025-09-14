import { LeaderboardService } from '../services/leaderboardService.ts'
import { withAuth } from '../middleware/auth.ts'

export class LeaderboardController {
  constructor(private leaderboardService: LeaderboardService) {}

  async getLeaderboard(req: Request) {
    return withAuth(req, async (userId, supabase) => {
      const url = new URL(req.url)
      const limit = Math.min(parseInt(url.searchParams.get('limit') || '50'), 100)
      const offset = Math.max(parseInt(url.searchParams.get('offset') || '0'), 0)
      const includeUserRank = url.searchParams.get('includeUserRank') === 'true'

      const data = includeUserRank
        ? await this.leaderboardService.getLeaderboardWithUserRank(userId, limit, offset, supabase)
        : await this.leaderboardService.getLeaderboard(limit, offset, supabase)

      return new Response(JSON.stringify(data))
    })
  }
}