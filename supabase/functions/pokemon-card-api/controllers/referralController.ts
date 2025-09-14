import { ReferralService } from '../services/referralService.ts'
import { withAuth } from '../middleware/auth.ts'

export class ReferralController {
  constructor(private referralService: ReferralService) {}

  async getInviteCode(req: Request) {
    return withAuth(req, async (userId, supabase) => {
      const data = await this.referralService.getOrCreateInviteCode(userId, supabase)
      return new Response(JSON.stringify(data))
    })
  }

  async useInviteCode(req: Request) {
    return withAuth(req, async (userId, supabase) => {
      const body = await req.json()
      const result = await this.referralService.useInvitationCode(userId, body, supabase)
      return new Response(JSON.stringify(result))
    })
  }
}