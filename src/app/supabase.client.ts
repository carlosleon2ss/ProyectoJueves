// src/app/supabase.client.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  'https://jqazfuxqyzodeafmjhgx.supabase.co',  
  'anon-key'                        
);