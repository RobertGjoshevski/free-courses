import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://noliigwuhbdgrrbmekil.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_st1-LNUK_mUVTcv477YILQ_YvVwMh4o';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
