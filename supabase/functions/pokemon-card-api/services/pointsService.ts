export class PointsService {
  async getUserPoints(userId: string, supabase: any) {
    // RLS ensures users can only access their own data
    const { data, error } = await supabase
      .from('user_points')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data || { user_id: userId, points: 0 }
  }

  async addPoints(userId: string, body: any, supabase: any) {
    const { points, source, description } = body

    if (!points || points <= 0) {
      throw new Error('Points amount must be greater than 0')
    }

    if (!source) {
      throw new Error('Points source cannot be empty')
    }

    // RLS automatically ensures only current user's data can be modified
    const { data, error } = await supabase
      .from('user_points')
      .upsert({
        user_id: userId,
        points: points,
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error
    return data
  }
}