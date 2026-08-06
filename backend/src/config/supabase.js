import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Initialize Supabase Client strictly using the Service Role Key (server-side only)
export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
