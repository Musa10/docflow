// Correct import - you need to import from the package
import { createClient, type SupabaseClient, type PostgrestResponse, type PostgrestError } from '@supabase/supabase-js'

// Re-export the imported functions and types
export { createClient }
export type { SupabaseClient, PostgrestResponse, PostgrestError }

// Shared configuration interface
export interface SupabaseConfig {
  url: string
  key: string
}

// Factory function to create pre-configured clients
export function createSupabaseClient(config: SupabaseConfig): SupabaseClient {
  return createClient(config.url, config.key)
}

// Common error handling utility
export function handleSupabaseError(error: any): never {
  if (error instanceof Error) {
    throw new Error(`Supabase error: ${error.message}`)
  }
  throw new Error('Unknown Supabase error occurred')
}