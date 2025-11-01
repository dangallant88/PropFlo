import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database helper functions
export const leadService = {
  // Create a new lead
  async create(leadData) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('leads')
      .insert([{ ...leadData, user_id: user.id }])
      .select()
    
    if (error) throw error
    return data[0]
  },

  // Get all leads for current user
  async getAll() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Update lead
  async update(id, updates) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
    
    if (error) throw error
    return data[0]
  }
}

export const messageService = {
  // Create a new message
  async create(messageData) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('messages')
      .insert([{ ...messageData, user_id: user.id }])
      .select()
    
    if (error) throw error
    return data[0]
  },

  // Get messages for a lead
  async getByLead(leadId) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('lead_id', leadId)
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
    
    if (error) throw error
    return data
  }
}

export const voiceCallService = {
  // Create a new voice call
  async create(callData) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('voice_calls')
      .insert([{ ...callData, user_id: user.id }])
      .select()
    
    if (error) throw error
    return data[0]
  },

  // Get all voice calls
  async getAll() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('voice_calls')
      .select(`
        *,
        leads (
          name,
          phone,
          email
        )
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Update voice call
  async update(id, updates) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('voice_calls')
      .update(updates)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
    
    if (error) throw error
    return data[0]
  }
}