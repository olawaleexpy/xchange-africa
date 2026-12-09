const SUPABASE_URL = 'https://ychknuyluzjmsnlldbsk.supabase.co';

const SUPABASE_KEY = 'sb_publishable_ExoqHOQvKR_hohfpggegzg_lPeGpQRP';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
const dashboard = document.getElementById('customerDashboard');
const accountForm = document.getElementById('accountForm');
const loginForm = document.getElementById('loginForm');
const customerEmail = document.getElementById('customerEmail');

function updateDashboard(session) {
  const loggedIn = Boolean(session);

  dashboard.hidden = !loggedIn;
  accountForm.hidden = loggedIn;
  loginForm.parentElement.hidden = loggedIn;

  if (loggedIn) {
    const user = session.user;

    customerEmail.textContent = user.email || 'Not available';
document.getElementById('accountStatus').textContent = 'Registered';
    document.getElementById('customerName').textContent =
      user.user_metadata.full_name || 'Name not provided';
    document.getElementById('customerCreated').textContent =
      user.created_at
        ? new Date(user.created_at).toLocaleDateString()
        : 'Not available';
  }
}

supabaseClient.auth.onAuthStateChange((event, session) => {
  updateDashboard(session);
});

supabaseClient.auth.getSession().then(({ data, error }) => {
  if (!error) {
    updateDashboard(data.session);
  }
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
  }
});
const pages=[...document.querySelectorAll('.page')], nav=document.getElementById('nav');
function navigate(){const id=(location.hash||'#home').slice(1);pages.forEach(p=>p.classList.toggle('active-page',p.id===id));document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));nav.classList.remove('open');window.scrollTo(0,0)}
window.addEventListener('hashchange',navigate);navigate();
document.getElementById('menuBtn').addEventListener('click',()=>nav.classList.toggle('open'));
const listings=[
 {id:1,name:'Sample provider — Ghana to Nigeria',dir:'GHS → NGN',detail:'Illustrative listing · Provider identity not verified',fee:'Fee: to be confirmed'},
 {id:2,name:'Sample provider — Nigeria to Ghana',dir:'NGN → GHS',detail:'Illustrative listing · Provider identity not verified',fee:'Fee: to be confirmed'},
 {id:3,name:'Sample provider — US Dollar to Cedi',dir:'USD → GHS',detail:'Illustrative listing · Provider identity not verified',fee:'Fee: to be confirmed'}
];
function renderListings(){const q=document.getElementById('searchInput').value.toLowerCase(),d=document.getElementById('directionFilter').value;const items=listings.filter(x=>(d==='all'||x.dir===d)&&(x.name.toLowerCase().includes(q)||x.dir.toLowerCase().includes(q)));document.getElementById('listingList').innerHTML=items.length?items.map(x=>`<article class="listing"><div><span class="direction">${x.dir}</span><h3>${x.name}</h3><p>${x.detail}<br>${x.fee}</p></div><div><span class="sample">SAMPLE ONLY</span><br><button class="request-btn" data-id="${x.id}" style="margin-top:10px">Preview request</button></div></article>`).join(''):'<div class="empty">No sample listings match your search.</div>'}
document.getElementById('searchInput').addEventListener('input',renderListings);document.getElementById('directionFilter').addEventListener('change',renderListings);renderListings();
function getRequests(){try{return JSON.parse(localStorage.getItem('xchange_demo_requests')||'[]')}catch{return []}}
function showRequests(){const rs=getRequests();document.getElementById('requestList').innerHTML=rs.length?rs.map(r=>`<article class="listing"><div><span class="direction">${r.dir}</span><h3>${r.name}</h3><p>Demo request · ${r.date}<br>Status: Preview only — not submitted to a provider</p></div><span class="sample">NOT A REAL TRANSFER</span></article>`).join(''):'<div class="empty">No exchange requests yet. Explore the marketplace to create a demo request.</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;const item=listings.find(x=>x.id===Number(b.dataset.id));const rs=getRequests();rs.unshift({name:item.name,dir:item.dir,date:new Date().toLocaleString()});localStorage.setItem('xchange_demo_requests',JSON.stringify(rs));showRequests();location.hash='#requests'});
showRequests();
document.getElementById('accountForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const message = document.getElementById('accountMessage');
  const button = form.querySelector('button[type="submit"]');

  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  button.disabled = true;
  message.textContent = 'Creating your account...';

  try {
    const { error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });

    if (error) throw error;

    message.textContent = 'Registration received! Please check your email.';
    form.reset();

  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});


document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const message = document.getElementById('loginMessage');
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  message.textContent = 'Signing in...';

  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: document.getElementById('loginEmail').value.trim(),
      password: document.getElementById('loginPassword').value
    });

    if (error) throw error;

    message.textContent = 'Login successful! Welcome to XCHANGE AFRICA.';
    form.reset();

  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});


document.getElementById('supportForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('supportResult').textContent =
    'Support form preview complete. No message was sent.';
  e.target.reset();
});
// XCHANGE AFRICA Reference Currency Converter
const convertBtn = document.getElementById('convertBtn');

if (convertBtn) {
  convertBtn.addEventListener('click', async () => {
    const amount = Number(
      document.getElementById('convertAmount').value
    );

    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    const result = document.getElementById('convertResult');

    if (!Number.isFinite(amount) || amount <= 0) {
      result.textContent = 'Enter a valid amount.';
      return;
    }

    convertBtn.disabled = true;
    result.textContent = 'Calculating...';

    try {
      const response = await fetch(
        'https://api.frankfurter.dev/v2/rates?base=USD'
      );

      if (!response.ok) {
        throw new Error('Rates are temporarily unavailable.');
      }

      const data = await response.json();
      const rateUpdated = document.getElementById('rateUpdated');

if (rateUpdated && data.length > 0) {
  rateUpdated.textContent =
    'Reference rates published: ' + data[0].date;
}
      const rates = { USD: 1 };

      data.forEach(item => {
        rates[item.quote] = Number(item.rate);
      });

      if (!rates[from] || !rates[to]) {
        throw new Error('One of these currencies is unavailable.');
      }

      const converted = amount * rates[to] / rates[from];

      result.textContent =
        `${amount.toLocaleString()} ${from} = ` +
        `${converted.toLocaleString(undefined, {
          maximumFractionDigits: 4
        })} ${to}`;

    } catch (error) {
      result.textContent = error.message;
    } finally {
      convertBtn.disabled = false;
    }
  });
}
// Swap converter currencies
const swapCurrenciesBtn =
  document.getElementById('swapCurrenciesBtn');

if (swapCurrenciesBtn) {
  swapCurrenciesBtn.addEventListener('click', () => {
    const from = document.getElementById('fromCurrency');
    const to = document.getElementById('toCurrency');

    const previousFrom = from.value;
    from.value = to.value;
    to.value = previousFrom;

    document.getElementById('convertResult').textContent =
      'Currencies swapped. Tap Convert to calculate.';
  });
}
// Automatic reference conversion
const autoConvertAmount =
  document.getElementById('convertAmount');

const autoConvertFrom =
  document.getElementById('fromCurrency');

const autoConvertTo =
  document.getElementById('toCurrency');

const autoSwapButton =
  document.getElementById('swapCurrenciesBtn');

if (autoConvertAmount) {
  autoConvertAmount.addEventListener('imput', () => {
    convertBtn.click();
  });
}

if (autoConvertFrom) {
  autoConvertFrom.addEventListener('change', () => {
    convertBtn.click();
  });
}

if (autoConvertTo) {
  autoConvertTo.addEventListener('change', () => {
    convertBtn.click();
  });
}

if (autoSwapButton) {
  autoSwapButton.addEventListener('click', () => {
    convertBtn.click();
  });
}
