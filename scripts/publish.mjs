// Publishes the next approved post to Instagram. At most one per slot per Toronto day.
// Slots: "main" (9 am, the default) and "pos" (5 pm, posts with "slot": "pos").
// DRY_RUN=1 shows what would go out without posting.
import fs from 'node:fs';
import path from 'node:path';

// Apps on Meta's "Unified login" use graph.facebook.com. graph.instagram.com rejects their tokens.
const API = process.env.IG_API_BASE || 'https://graph.facebook.com/v27.0';
const TOKEN = process.env.IG_ACCESS_TOKEN?.trim();
const IG_ID = process.env.IG_USER_ID;
const IMAGE_BASE = process.env.IMAGE_BASE_URL; // public address of the posts/ folder
const DRY = process.env.DRY_RUN === '1';
const WAIT = Number(process.env.POLL_MS || 5000);
const LOG = 'posted.json';
const SLOT = process.env.SLOT || 'main';
const inSlot = (x) => (x.slot || 'main') === SLOT;

// Shown as an annotation on the run page.
process.on('uncaughtException', (e) => { console.log(`::error::${e.message}`); process.exit(1); });

const day = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto' }).format(new Date(d));
const log = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : [];
const save = (entry) => { log.push({ ...entry, slot: SLOT }); fs.writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n'); };

const queue = fs.readdirSync('posts').sort()
  .filter((id) => fs.existsSync(path.join('posts', id, 'post.json')))
  .map((id) => ({ id, ...JSON.parse(fs.readFileSync(path.join('posts', id, 'post.json'), 'utf8')) }))
  .filter((p) => p.approved === true && inSlot(p) && !log.some((l) => l.id === p.id))
  // "not_before": "YYYY-MM-DD" holds a post until that day. If the day is missed it goes out the next one.
  .filter((p) => !p.not_before || p.not_before <= day(Date.now()))
  // "only_on": "YYYY-MM-DD", or a list of days, pins a post to those days. It goes first and is skipped on any other day.
  .filter((p) => !p.only_on || [].concat(p.only_on).includes(day(Date.now())))
  .sort((a, b) => Boolean(b.only_on) - Boolean(a.only_on));

if (!queue.length) { console.log(SLOT === 'main' ? '::warning::No approved posts left. Nothing published.' : `Nothing due in the ${SLOT} slot today.`); process.exit(0); }
const post = queue[0];
const files = fs.readdirSync(path.join('posts', post.id)).filter((f) => f.endsWith('.jpg'))
  .sort((a, b) => parseInt(a) - parseInt(b));
if (!files.length || files.length > 10) throw new Error(`${post.id}: needs 1 to 10 images, has ${files.length}`);
if (post.caption.length > 2200) throw new Error(`${post.id}: caption is over 2,200 characters`);
console.log(`Next: ${post.id}, ${files.length} image(s), ${queue.length - 1} approved after this`);
if (DRY) {
  console.log(post.caption);
  if (!TOKEN) throw new Error('IG_ACCESS_TOKEN is not saved yet');
  const who = await api('GET', IG_ID, { fields: 'id,username' });
  console.log(`::notice::Token works for @${who.username}`);
  process.exit(0);
}
if (log.some((l) => inSlot(l) && day(l.at) === day(Date.now()))) { console.log('Already posted today.'); process.exit(0); }
if (!TOKEN) throw new Error('IG_ACCESS_TOKEN is not saved yet');
if (!IMAGE_BASE || !IG_ID) throw new Error('IMAGE_BASE_URL or IG_USER_ID is missing');

// Scheduled runs start early, because GitHub's timer is often late, then wait for the posting time.
if (process.env.WAIT_UNTIL) {
  const secs = (t) => t.split(':').reduce((a, n, i) => a + Number(n) * [3600, 60, 1][i], 0);
  const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Toronto', timeStyle: 'medium' }).format(new Date());
  const left = secs(process.env.WAIT_UNTIL) - secs(now);
  if (left > 50 * 60) { console.log(`Toronto time is ${now}, too early. A later run will post.`); process.exit(0); }
  if (left > 0) { console.log(`Toronto time is ${now}. Waiting until ${process.env.WAIT_UNTIL}.`); await new Promise((r) => setTimeout(r, left * 1000)); }
}

async function api(method, route, params = {}) {
  const url = new URL(`${API}/${route}`);
  const body = new URLSearchParams(params);
  if (method === 'GET') url.search = body;
  const res = await fetch(url, { method, headers: { Authorization: `Bearer ${TOKEN}` }, body: method === 'POST' ? body : undefined });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(`${method} ${route.replace(/^\d+/, '<id>')}: ${json.error?.message || res.status}`);
  return json;
}
async function ready(id) {
  for (let i = 0; i < 40; i++) {
    const { status_code: s } = await api('GET', id, { fields: 'status_code' });
    if (s === 'FINISHED') return;
    if (s === 'ERROR' || s === 'EXPIRED') throw new Error(`Instagram could not process an image (${s})`);
    await new Promise((r) => setTimeout(r, WAIT));
  }
  throw new Error('Instagram took too long to process the images');
}

const me = await api('GET', IG_ID, { fields: 'id,username' });

// If an earlier run published but failed to save the log, record it instead of posting twice.
const recent = await api('GET', `${IG_ID}/media`, { fields: 'id,caption,timestamp', limit: '25' });
const twin = recent.data?.find((m) => m.caption?.trim() === post.caption.trim());
if (twin) { save({ id: post.id, mediaId: twin.id, at: twin.timestamp }); console.log('Already on Instagram. Log repaired.'); process.exit(0); }

const image = (f, i) => ({ image_url: `${IMAGE_BASE}/${post.id}/${f}`, ...(post.alt?.[i] ? { alt_text: post.alt[i] } : {}) });
let container;
if (files.length === 1) {
  container = (await api('POST', `${IG_ID}/media`, { ...image(files[0], 0), caption: post.caption })).id;
} else {
  const children = [];
  for (const [i, f] of files.entries()) children.push((await api('POST', `${IG_ID}/media`, { ...image(f, i), is_carousel_item: 'true' })).id);
  for (const id of children) await ready(id);
  container = (await api('POST', `${IG_ID}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption: post.caption })).id;
}
await ready(container);
const done = await api('POST', `${IG_ID}/media_publish`, { creation_id: container });
save({ id: post.id, mediaId: done.id, at: new Date().toISOString() });
const { permalink } = await api('GET', done.id, { fields: 'permalink' }).catch(() => ({}));
console.log(`::notice::Published ${post.id} to @${me.username} ${permalink || ''}`);
if (SLOT === 'main' && queue.length <= 3) console.log(`::warning::Only ${queue.length - 1} approved posts left.`);
