// Renews the 60-day Instagram token and writes the new one to the file given. Never prints it.
import fs from 'node:fs';
const base = process.env.IG_REFRESH_BASE || 'https://graph.instagram.com';
const q = new URLSearchParams({ grant_type: 'ig_refresh_token', access_token: process.env.IG_ACCESS_TOKEN || '' });
const res = await fetch(`${base}/refresh_access_token?${q}`);
const j = await res.json().catch(() => ({}));
if (!res.ok || !j.access_token) throw new Error(`Token renewal failed: ${j.error?.message || res.status}`);
console.log(`::add-mask::${j.access_token}`);
fs.writeFileSync(process.argv[2], j.access_token, { mode: 0o600 });
console.log(`Renewed for ${Math.round(j.expires_in / 86400)} days`);
