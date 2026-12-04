const SUPABASE_URL = 'const SUPABASE_URL = 'https://ychknuyluzjmsnlldbsk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ExoqHOQvKR_hohfpggegzg_lPeGpQRP';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const adminMessage = document.getElementById('adminMessage');
const adminPanel = document.getElementById('adminPanel');
const adminEmail = document.getElementById('adminEmail');

async function checkAdminAccess() {
  adminMessage.textContent = 'Checking your account...';

  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError || !sessionData.session) {
    adminMessage.textContent = 'Please log in first.';
    return;
  }

  const user = sessionData.session.user;

  const { data, error } = await supabaseClient
    .from('admin_roles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
  adminMessage.textContent = 'Database error: ' + error.message;
  return;
}

if (!data || data.role !== 'admin') {
  adminMessage.textContent = 'No admin role found for this account.';
  return;
}

  adminMessage.textContent = 'Admin access verified.';
  adminEmail.textContent = user.email;
  adminPanel.hidden = false;
}

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  window.location.href = 'index.html';
});

checkAdminAccess();