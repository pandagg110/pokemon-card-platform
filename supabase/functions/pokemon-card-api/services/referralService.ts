export class ReferralService {
  async getOrCreateInviteCode(userId: string, supabase: any) {
    // RLS ensures only current user's invitation codes can be accessed
    const { data, error } = await supabase
      .from('invitation_codes')
      .select('*')
      .eq('inviter_user_id', userId)
      .single()

    if (error && error.code === 'PGRST116') {
      const inviteCode = `INV${Date.now()}${Math.random().toString(36).substr(2, 9)}`

      const { data: newCode, error: insertError } = await supabase
        .from('invitation_codes')
        .insert({ inviter_user_id: userId, code: inviteCode })
        .select()
        .single()

      if (insertError) throw insertError
      return newCode
    }

    if (error) throw error
    return data
  }

  async useInvitationCode(userId: string, body: any, supabase: any) {
    const { invite_code } = body

    if (!invite_code) {
      throw new Error('Invitation code cannot be empty')
    }

    // RLS automatically protects user data
    const { data, error } = await supabase.rpc('use_invitation_code', {
      p_user_id: userId,
      p_invite_code: invite_code
    })

    if (error) throw error
    return data
  }
}