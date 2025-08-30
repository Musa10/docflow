import { createSupabaseClient } from '@docflow/supabase-client'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createSupabaseClient({
  url: supabaseUrl,
  key: supabaseAnonKey
})