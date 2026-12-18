// Sends the day's post to the LinkedIn company page through Buffer.
// Follows Instagram: same post, same day. If Instagram failed, it sends the next one in the queue.
import fs from 'node:fs';
import path from 'node:path';

const API = process.env.BUFFER_API || 'https://api.buffer.com';
const UPLOADS = process.env.BUFFER_UPLOADS || 'https://uploads.buffer.com/uploads';
const KEY = process.env.BUFFER_API_KEY?.trim();
const PAGE = /pc\s*builders\s*canada/i; // refuses to post anywhere else
const WAIT = Number(process.env.POLL_MS || 5000);
const LOG = 'linkedin.json';
const SLOT = process.env.SLOT || 'main'; // see publish.mjs
const inSlot = (x) => (x.slot || 'main') === SLOT;

process.on('uncaughtException', (e) => { console.log(`::error::LinkedIn: ${e.message}`); process.exit(1); });

const read = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : []);
const toronto = (d, o) => new Intl.DateTimeFormat(o ? 'en-GB' : 'en-CA', { timeZone: 'America/Toronto', ...o }).format(new Date(d));
const today = toronto(Date.now());
const log = read(LOG);
const sent = (id) => log.some((l) => l.id === id);

if (log.some((l) => inSlot(l) && toronto(l.at) === today)) { console.log('LinkedIn: already posted today.'); process.exit(0); }
if (process.env.WAIT_UNTIL && toronto(Date.now(), { timeStyle: 'short' }) < process.env.WAIT_UNTIL) { console.log('LinkedIn: too early.'); process.exit(0); }

const load = (id) => ({ id, ...JSON.parse(fs.readFileSync(path.join('posts', id, 'post.json'), 'utf8')) });
const insta = read('posted.json').find((l) => inSlot(l) && toronto(l.at) === today && !sent(l.id));
const post = insta ? load(insta.id) : fs.readdirSync('posts').sort().map(load)
  .filter((p) => p.approved === true && inSlot(p) && !sent(p.id) && (!p.only_on || [].concat(p.only_on).includes(today)) && (!p.not_before || p.not_before <= today))
  .sort((a, b) => Boolean(b.only_on) - Boolean(a.only_on))[0];
if (!post) { console.log('LinkedIn: nothing left to post.'); process.exit(0); }
if (!KEY) throw new Error('BUFFER_API_KEY is not saved yet');
// Use the LinkedIn design once it is approved. Until then, send the approved Instagram images.
const own = post.linkedin?.approved === true ? post.linkedin : null;
const dir = path.join('posts', post.id, own ? 'linkedin' : '');
const text = (own?.caption || post.linkedin_caption || post.caption).trim();
const alts = own ? own.alt : post.alt;
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort((a, b) => parseInt(a) - parseInt(b));

async function gql(query, variables = {}) {
  const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` }, body: JSON.stringify({ query, variables }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.errors?.length) throw new Error(`Buffer: ${json.errors?.[0]?.message || json.error || res.status}`);
  return json.data;
}

const { account } = await gql('query { account { organizations { id } } }');
const found = [];
for (const org of account.organizations) {
  const { channels } = await gql('query($o: OrganizationId!) { channels(input: { organizationId: $o }) { id name displayName service type isDisconnected isLocked } }', { o: org.id });
  found.push(...channels.filter((c) => c.service === 'linkedin').map((c) => ({ ...c, org: org.id })));
}
const pages = found.filter((c) => c.type === 'page' && PAGE.test(`${c.displayName} ${c.name}`.replace(/[-_]/g, ' ')));
if (pages.length !== 1) throw new Error(`expected one PC Builders Canada page in Buffer, found ${pages.length}. LinkedIn pages there: ${found.filter((c) => c.type === 'page').map((c) => c.displayName || c.name).join(', ') || 'none'}. Personal profiles: ${found.filter((c) => c.type !== 'page').length}`);
const page = pages[0];
if (page.isDisconnected || page.isLocked) throw new Error('the page is disconnected or locked in Buffer. Reconnect it there.');

const recent = async () => (await gql(`query($o: OrganizationId!, $c: ChannelId!) { posts(input: { organizationId: $o, sort: [{ field: createdAt, direction: desc }], filter: { channelIds: [$c] } }) { edges { node { id text status externalLink error { message } } } } }`, { o: page.org, c: page.id })).posts.edges.map((e) => e.node);
const save = (bufferId) => { log.push({ id: post.id, bufferId, at: new Date().toISOString(), slot: SLOT }); fs.writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n'); };

// If an earlier run posted but could not save the log, record it instead of posting twice.
const twin = (await recent()).find((p) => p.text?.trim() === text && !['error', 'draft'].includes(p.status));
if (twin) { save(twin.id); console.log('LinkedIn: already there. Log repaired.'); process.exit(0); }

const b64 = (s) => Buffer.from(s).toString('base64');
if (!files.length) throw new Error(`no images in ${dir}`);
const assets = [];
for (const [i, f] of files.entries()) {
  const body = fs.readFileSync(path.join(dir, f));
  const res = await fetch(UPLOADS, { method: 'POST', body, headers: {
    Authorization: `Bearer ${KEY}`, 'Tus-Resumable': '1.0.0', 'Content-Type': 'application/offset+octet-stream',
    'Upload-Length': String(body.length), 'Upload-Metadata': `filename ${b64(`${post.id}-${f}`)},organizationId ${b64(page.org)}` } });
  const a = await res.json().catch(() => ({}));
  if (!res.ok || a.status !== 'ready') throw new Error(`image ${f} upload failed: ${a.error || a.message || res.status}`);
  assets.push({ image: { id: a.id, ...(alts?.[i] ? { metadata: { altText: alts[i] } } : {}) } });
}

const { createPost: r } = await gql(`mutation($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }`,
  { input: { channelId: page.id, text, assets, schedulingType: 'automatic', mode: 'shareNow' } });
if (!r.post) throw new Error(`Buffer refused the post: ${r.message || r.__typename}`);

for (let i = 0; i < 36; i++) {
  await new Promise((ok) => setTimeout(ok, WAIT));
  const p = (await recent()).find((x) => x.id === r.post.id);
  if (p?.status === 'error') throw new Error(`LinkedIn rejected it: ${p.error?.message || 'no reason given'}`);
  if (p?.status === 'sent') { save(p.id); console.log(`::notice::LinkedIn: published ${post.id} to ${page.displayName || page.name} ${p.externalLink || ''}`); process.exit(0); }
}
save(r.post.id);
console.log(`::warning::LinkedIn: ${post.id} was accepted by Buffer but is not confirmed yet. Check the page.`);
