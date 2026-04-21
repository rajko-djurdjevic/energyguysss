// Replace with YOUR NEW regenerated keys
const SUPABASE_URL = 'https://svwpzorhbowubyilvxf.supabase.co';
const SUPABASE_ANON_KEY = 'your_new_anon_key_here';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function checkAdminSession() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) window.location.href = 'login.html';
  
  // Optional: Verify role in profiles table
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single();
    
  if (error || !['admin', 'super_admin'].includes(data?.role)) {
    alert('Access denied: Admins only');
    window.location.href = 'login.html';
  }
  return session;
}

window.checkAdminSession = checkAdminSession;
window.supabase = supabase;