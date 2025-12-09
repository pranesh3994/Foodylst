import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    // We'll log a warning but not throw immediately so the app can start without keys for UI testing
    console.warn('Missing Supabase environment variables. Authentication features will not work.')
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')
