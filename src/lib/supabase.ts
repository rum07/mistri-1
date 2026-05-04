import { createClient } from '@supabase/supabase-js';

// Priority: Environment variables > Hardcoded fallback (the ones you provided)
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://ghnivwqxooiamkzbflug.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_UhBJqtmt9wySQOH6jEZ8hw_4V7o6Axd';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
