const SUPABASE_URL = 'https://ychknuyluzjmsnlldbsk.supabase.co';

// Paste your existing Supabase publishable key privately here.
const SUPABASE_KEY = 'sb_publishable_ExoqHOQvKR_hohfpggegzg_lPeGpQRP';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const adminMessage = document.getElementById('adminMessage');
const adminPanel = document.getElementById('adminPanel');
const adminEmail = document.getElementById('adminEmail');

async function checkAdminAccess() {
  try {
    adminMessage.textContent = 'Checking your account...';

    const { data: sessionData, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError) throw sessionError;

    if (!sessionData.session) {
      adminMessage.textContent = 'Please log in first.';
      return;
    }

    const user = sessionData.session.user;

    const { data, error } = await supabaseClient
      .from('admin_roles')
      .select('role')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) throw error;

    if (!data || data.role !== 'admin') {
      adminMessage.textContent = 'No admin role found.';
      return;
    }

    adminMessage.textContent = 'Admin access verified.';
    adminEmail.textContent = user.email;
    adminPanel.hidden = false;
    loadCurrencyRates();
const { data: customerCount, error: countError } =
  await supabaseClient.rpc('get_admin_customer_count');

const totalCustomers = document.getElementById('totalCustomers');

if (countError) {
  totalCustomers.textContent = 'Unable to load';
} else {
  totalCustomers.textContent =
    Number(customerCount).toLocaleString();
}

  } catch (error) {
    adminMessage.textContent = 'Error: ' + error.message;
  }
}

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  window.location.href = 'index.html';
});
async function loadCurrencyRates() {
  const tbody = document.getElementById('currencyRatesBody');

  if (!tbody) return;

  try {
    const response = await fetch(
  'https://api.frankfurter.dev/v2/rates?base=USD',
  { signal: AbortSignal.timeout(10000) }
);

    if (!response.ok) {
      throw new Error('Could not retrieve reference rates.');
    }

    const data = await response.json();

    const rates = new Map(
      data.map(item => [item.quote, item])
    );
const africanCurrencies = {
  GHS: 'Ghana',
  NGN: 'Nigeria',
  ZAR: 'South Africa',
  KES: 'Kenya',
  UGX: 'Uganda',
  TZS: 'Tanzania',
  RWF: 'Rwanda',
  ETB: 'Ethiopia',
  EGP: 'Egypt',
  MAD: 'Morocco',
  TND: 'Tunisia',
  DZD: 'Algeria',
  XOF: 'West African CFA',
  XAF: 'Central African CFA',
  BWP: 'Botswana',
  ZMW: 'Zambia',
  MWK: 'Malawi',
  MZN: 'Mozambique',
  AOA: 'Angola',
  NAD: 'Namibia',
  GMD: 'Gambia',
  LRD: 'Liberia',
  SLE: 'Sierra Leone',
  MUR: 'Mauritius',
  SCR: 'Seychelles'
};

tbody.innerHTML = '';

Object.entries(africanCurrencies).forEach(([code, country]) => {
  const item = rates.get(code);
  const row = tbody.insertRow();

  row.insertCell().textContent = `USD / ${code} – ${country}`;

  row.insertCell().textContent = item
    ? Number(item.rate).toLocaleString()
    : 'Unavailable';

  row.insertCell().textContent = item
    ? 'Updated: ' + item.date
    : 'Not supported';
});
    Array.from(tbody.rows).forEach(row => {
      const match = row.cells[0].textContent.match(
        /USD\s*\/\s*([A-Z]{3})/
      );

      if (!match) return;

      const item = rates.get(match[1]);

      if (item) {
        row.cells[1].textContent =
          Number(item.rate).toLocaleString();

        row.cells[2].textContent =
  'Updated: ' + item.date;
      } else {
        row.cells[1].textContent = 'Unavailable';
        row.cells[2].textContent = 'Not supported';
      }
    });

  } catch (error) {
    console.error('Rate loading error:', error);
  }
}
const refreshRatesBtn = document.getElementById('refreshRatesBtn');

if (refreshRatesBtn) {
  refreshRatesBtn.addEventListener('click', async () => {
    refreshRatesBtn.disabled = true;
    refreshRatesBtn.textContent = 'Refreshing...';

    try {
      await Promise.race([
        loadCurrencyRates(),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error('Refresh timed out')),
            12000
          )
        )
      ]);
    } catch (error) {
      console.error(error);
      alert('Unable to refresh rates. Please try again.');
    } finally {
      refreshRatesBtn.disabled = false;
      refreshRatesBtn.textContent = 'Refresh Rates';
    }
  });
}

if (refreshRatesBtn) {
  refreshRatesBtn.addEventListener('click', async () => {
    refreshRatesBtn.disabled = true;
    refreshRatesBtn.textContent = 'Refreshing...';

    await loadCurrencyRates();

    refreshRatesBtn.disabled = false;
    refreshRatesBtn.textContent = 'Refresh Rates';
  });
}
checkAdminAccess();