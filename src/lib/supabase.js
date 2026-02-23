import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

// Debug logging
console.log('=== Supabase Config Debug ===');
console.log('URL:', supabaseUrl || 'MISSING!');
console.log('Key exists:', supabaseAnonKey ? `Yes (${supabaseAnonKey.substring(0, 20)}...)` : 'MISSING!');
console.log('Key length:', supabaseAnonKey?.length || 0);

if (!supabaseUrl || supabaseUrl === 'your_supabase_url_here') {
  console.error('❌ REACT_APP_SUPABASE_URL is not set correctly in .env file');
}

if (!supabaseAnonKey || supabaseAnonKey.length < 100) {
  console.error('❌ REACT_APP_SUPABASE_ANON_KEY is not set correctly in .env file');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test connection
supabase.from('programs').select('count', { count: 'exact', head: true })
  .then(({ count, error }) => {
    if (error) {
      console.error('❌ Supabase connection failed:', error.message);
    } else {
      console.log('✅ Supabase connected successfully! Programs count:', count);
    }
  });