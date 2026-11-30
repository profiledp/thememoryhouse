// Supabase Connection
const SUPABASE_URL = 'https://ewalocoaudcydhicewuj.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE'; // <--- PASTE YOUR LONG KEY HERE

window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);