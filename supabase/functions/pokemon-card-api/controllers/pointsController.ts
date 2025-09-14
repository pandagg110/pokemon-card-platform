import { PointsService } from '../services/pointsService.ts'
import { withAuth } from '../middleware/auth.ts'

export class PointsController {
  constructor(private pointsService: PointsService) {}

  async getPoints(req: Request) {
    return withAuth(req, async (userId, supabase) => {
      const points = await this.pointsService.getUserPoints(userId, supabase)
      return new Response(JSON.stringify(points))
    })
  }

  async addPoints(req: Request) {
    return withAuth(req, async (userId, supabase) => {
      const body = await req.json()
      const result = await this.pointsService.addPoints(userId, body, supabase)
      return new Response(JSON.stringify(result))
    })
  }
}