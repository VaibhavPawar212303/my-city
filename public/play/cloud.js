// Saves the city to the signed-in user's account. The game keeps using localStorage; this copies it
// from the account before the game reads it, then back up while you play. Signed out: local only.
const API = '/api/play/save';
const CITY = 'codelab-city-v1', EXTRAS = 'codelab-city-extras', SYNC = 'codelab-city-sync', BACKUP = 'codelab-city-backup';
const EVERY = 15000, WAIT = 8000;

const read = s => ({ city: s.getItem(CITY), extras: s.getItem(EXTRAS) });
const synced = s => { try { return JSON.parse(s.getItem(SYNC)) || {} } catch { return {} } };
const put = (s, k, v) => v == null ? s.removeItem(k) : s.setItem(k, v);

// Decides which city this browser should start with for `user`, given what the account holds.
export function reconcile(store, user, save, rev) {
  const last = synced(store), local = read(store);
  if (save) {
    if (last.user === user && last.rev === rev) return; // local is this city, or newer
    if (local.city && local.city !== save.city) store.setItem(BACKUP, JSON.stringify(local));
    put(store, CITY, save.city); put(store, EXTRAS, save.extras);
  } else if (last.user && last.user !== user) { // someone else's city must not become yours
    put(store, CITY, null); put(store, EXTRAS, null);
  }
  store.setItem(SYNC, JSON.stringify({ user, rev }));
}

const get = async () => {
  const r = await fetch(API, { cache: 'no-store', signal: AbortSignal.timeout(WAIT) });
  if (!r.ok) throw new Error('save ' + r.status);
  return r.json();
};

// Clerk's script keeps the short-lived session cookie fresh; a static page has nothing else that does.
const clerk = key => new Promise((done, fail) => {
  const s = document.createElement('script');
  s.src = `https://${atob(key.split('_')[2]).slice(0, -1)}/npm/@clerk/clerk-js@5/dist/clerk.browser.js`;
  s.dataset.clerkPublishableKey = key; s.crossOrigin = 'anonymous';
  s.onload = () => window.Clerk.load().then(() => done(window.Clerk), fail);
  s.onerror = fail; setTimeout(fail, WAIT);
  document.head.append(s);
});

// Is someone signed in? The server says so while the short-lived cookie is fresh; otherwise ask Clerk.
export async function signedIn() {
  const data = await get();
  return !!data.user || !!(await clerk(data.key)).user;
}

export async function connect(status) {
  const signIn = () => { status.innerHTML = '<a href="/sign-in?redirect_url=%2Fplay%3Fcity%3D1" target="_top">Sign in to save your city</a>' };
  let user, data;
  try {
    data = await get();
    const c = await clerk(data.key);
    if (!c.user) return signIn();
    user = c.user.id;
    if (data.user !== user) data = await get(); // the cookie had expired
    if (data.user !== user) throw new Error('not signed in on the server');
    reconcile(localStorage, user, data.save, data.rev);
  } catch (e) {
    console.warn('[city save]', e);
    status.textContent = 'Not connected: saving in this browser only.';
    return;
  }
  status.textContent = 'Saving to your account';

  let sent = data.save ? JSON.stringify({ city: data.save.city, extras: data.save.extras }) : '', busy = false;
  const push = async () => {
    const now = read(localStorage), text = JSON.stringify(now), last = synced(localStorage);
    if (busy || text === sent || (!now.city && !now.extras) || last.user !== user) return;
    busy = true;
    try {
      const r = await fetch(API, { method: 'PUT', keepalive: true, headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ user, ...now, rev: last.rev }) });
      if (r.status === 409) return location.reload(); // saved somewhere else since: load that city
      if (!r.ok) throw new Error('save ' + r.status);
      localStorage.setItem(SYNC, JSON.stringify({ user, rev: (await r.json()).rev }));
      sent = text; status.textContent = 'Saved to your account';
    } catch (e) {
      console.warn('[city save]', e); status.textContent = 'Could not save to your account, retrying.';
    } finally { busy = false }
  };
  push();
  setInterval(push, EVERY);
  // the game writes its latest state every few seconds, so this is at most that far behind
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push() });
}

export function leaderboard(button, panel) {
  const line = (text, you) => { const d = document.createElement('div'); d.textContent = text; if (you) d.style.fontWeight = '700'; panel.append(d) };
  button.onclick = async () => {
    panel.hidden = !panel.hidden;
    if (panel.hidden) return;
    panel.textContent = 'Loading…';
    try {
      const r = await fetch('/api/play/leaderboard', { cache: 'no-store', signal: AbortSignal.timeout(WAIT) });
      if (!r.ok) throw new Error('leaderboard ' + r.status);
      const { rows } = await r.json();
      panel.textContent = '';
      line('Biggest cities by people', true);
      if (!rows.length) line('No saved cities yet.');
      for (const x of rows) line(`${x.rank}. ${x.name}${x.you ? ' (you)' : ''}: ${x.people} people`, x.you);
    } catch (e) {
      console.warn('[city leaderboard]', e); panel.textContent = 'Could not load the leaderboard.';
    }
  };
}
