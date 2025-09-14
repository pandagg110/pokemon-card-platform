import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { PointsController } from './controllers/pointsController.ts'
import { LeaderboardController } from './controllers/leaderboardController.ts'
import { ReferralController } from './controllers/referralController.ts'
import { PointsService } from './services/pointsService.ts'
import { LeaderboardService } from './services/leaderboardService.ts'
import { ReferralService } from './services/referralService.ts'
import { corsHeaders } from './middleware/cors.ts'

// Dependency injection
const pointsService = new PointsService()
const leaderboardService = new LeaderboardService()
const referralService = new ReferralService()

const pointsController = new PointsController(pointsService)
const leaderboardController = new LeaderboardController(leaderboardService)
const referralController = new ReferralController(referralService)

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const url = new URL(req.url)
  const [, resource, action] = url.pathname.split('/')

  try {
    switch (resource) {
      case 'points':
        return req.method === 'GET'
          ? await pointsController.getPoints(req)
          : await pointsController.addPoints(req)

      case 'leaderboard':
        return await leaderboardController.getLeaderboard(req)

      case 'invite':
        return req.method === 'GET'
          ? await referralController.getInviteCode(req)
          : await referralController.useInviteCode(req)

      default:
        return new Response('Not Found', { status: 404 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})