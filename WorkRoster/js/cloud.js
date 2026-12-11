/* WorkRoster cloud – tiny client for the team backend (Supabase RPC over HTTPS).
   Every call is a token-checked database function; tables are not reachable directly.
   Account (optional): Google / Apple sign-in through Supabase Auth (PKCE), used to back up the calendar. */
window.CLOUD = (() => {
  const URL = 'https://lheqwofrahodlulaaavc.supabase.co';
  const KEY = 'sb_publishable_2XGZeQiuISXkF1toRBDJAg_SAfSvyYZ'; // publishable (public) key
  async function req(path, body, jwt) {
    let res;
    const headers = { apikey: KEY, 'Content-Type': 'application/json' };
    if (jwt) headers.Authorization = 'Bearer ' + jwt;
    try { res = await fetch(URL + path, { method: 'POST', headers, body: JSON.stringify(body || {}) }); }
    catch (e) { const err = new Error('offline'); err.code = 'offline'; throw err; }
    const txt = await res.text(); let data = null;
    try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
    if (!res.ok) {
      const m = (data && (data.message || data.error_description || data.msg || data.error)) || 'error';
      const err = new Error(m); err.code = m; err.status = res.status; throw err;
    }
    return data;
  }
  const rpc = (fn, args, jwt) => req(`/rest/v1/rpc/${fn}`, args, jwt);

  /* ---- OAuth (PKCE) ---- */
  const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const VK = 'workroster.app.pkce';
  async function authUrl(provider, redirect) {
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
    const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    try { localStorage.setItem(VK, verifier); } catch (e) { }
    const q = new URLSearchParams({ provider, redirect_to: redirect, code_challenge: challenge, code_challenge_method: 's256' });
    return `${URL}/auth/v1/authorize?${q}`;
  }
  const session = d => {
    const u = d.user || {}; const md = u.user_metadata || {};
    return {
      jwt: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in || 3600) * 1000 - 60000,
      email: u.email || md.email || '', name: md.full_name || md.name || '',
      provider: (u.app_metadata && u.app_metadata.provider) || '',
    };
  };
  async function exchange(code) {
    let verifier = ''; try { verifier = localStorage.getItem(VK) || ''; localStorage.removeItem(VK); } catch (e) { }
    if (!verifier) { const err = new Error('auth_expired'); err.code = 'auth_expired'; throw err; }
    return session(await req('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: verifier }));
  }
  // new access token from the long-lived refresh token (the refresh token rotates, so keep the returned one)
  async function refresh(token) { return session(await req('/auth/v1/token?grant_type=refresh_token', { refresh_token: token })); }
  async function signOutAuth(jwt) { try { await req('/auth/v1/logout', {}, jwt); } catch (e) { } }
  // which sign-in providers are switched on in the Supabase dashboard ({google:true, apple:false, ...})
  async function providers() {
    try { const r = await fetch(`${URL}/auth/v1/settings`, { headers: { apikey: KEY } }); return (await r.json()).external || {}; }
    catch (e) { const err = new Error('offline'); err.code = 'offline'; throw err; }
  }
  return { rpc, authUrl, exchange, refresh, signOutAuth, providers };
})();
