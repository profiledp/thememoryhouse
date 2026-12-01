// Supabase public client configuration for The Memory House Studio.
// The anon key is intended for browser use; database and storage policies provide security.
const SUPABASE_URL = 'https://ewalocoaudcydhicewuj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3YWxvY29hdWRjeWRoaWNld3VqIiwiaWF0IjoxNzk2MDAyNjMxLCJleHAiOjIxMTU3ODYzMX0.xwhK3S_y7Tr8DzLK8r1duKk_a2T8Wa7-cPo3gj1NGcI';
window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
