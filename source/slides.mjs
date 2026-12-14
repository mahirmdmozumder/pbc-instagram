import { gpu, socks, holiday, icons } from './art.mjs';

const wm = (c = '') => `<div class="wm ${c}"><img src="logo-mark.png">PBC <span>POS</span></div>`;
const img = (f, st = '') => `<img class="bg" src="photos/${f}.jpg" style="${st}">`;
const shade = (g) => `<div class="shade" style="background:${g}"></div>`;
const topPic = (f, h, pos) => `<img src="photos/${f}.jpg" style="position:absolute;top:0;left:0;width:1080px;height:${h}px;object-fit:cover;object-position:${pos}"><div class="shade" style="height:${h}px;background:linear-gradient(180deg,transparent 70%,#0e0918)"></div>`;

export const slides = [
  // 01: true story from our own build
  { out: '01-no-display-story/1.jpg', html: `${topPic('own-boot', 720, '78% 50%')}
    <div class="bottom"><h1>Brand new RTX 5080.<br><b>Black screen.</b></h1><p style="margin-top:30px">Fans spinning, lights on, nothing on the monitor. Here is what was wrong.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '01-no-display-story/2.jpg', html: `<img src="photos/own-gpu.jpg" style="position:absolute;top:0;left:0;width:1080px;height:560px;object-fit:cover">
    <div style="position:absolute;top:620px;left:76px;right:76px"><h1 style="font-size:78px">First, rule things out</h1>
    <p style="margin-top:34px">Same monitor and cable on another machine: worked.</p><p style="margin-top:22px">Card plugged straight into the motherboard, no riser cable: <b>picture came up.</b></p><p style="margin-top:22px">So the card was fine. The riser was the suspect.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '01-no-display-story/3.jpg', html: `<div class="in"><h1 style="font-size:88px">Three parts, two speeds</h1>
    <div style="margin-top:64px;display:grid;gap:24px;font-size:44px;font-weight:600">
      ${[['Graphics card', 'PCIe 5.0', 0], ['Riser cable', 'PCIe 4.0', 1], ['Motherboard', 'PCIe 5.0', 0]].map(([a, b, c]) => `<div class="panel" style="display:flex;justify-content:space-between;${c ? 'background:#d4a03c;border-color:#d4a03c;color:#1a1206' : ''}"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
    <p style="margin-top:60px">Left on Auto, the board tried to run at 5.0 through a cable built for 4.0. You would expect it to just slow down. Instead there was no signal at all.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '01-no-display-story/4.jpg', html: `${topPic('own-final', 760, '50% 92%')}
    <div class="bottom"><h1 style="font-size:92px">The fix was <b>one BIOS setting</b></h1><p style="margin-top:30px">Set the slot to Gen4 to match the riser. It has started properly ever since.</p><p style="margin-top:20px">Using a vertical GPU mount? Check your riser's rating.</p></div>{{brand}}` },

  // 02: meme
  { out: '02-meme-first-build/1.jpg', cls: 'meme', html: `<div class="cap" style="font-size:57px;padding:44px 50px">POV: you made eye contact with someone who just built their first PC</div>
    <div style="position:absolute;top:238px;left:0;right:0;bottom:0;overflow:hidden"><img src="photos/cat-pc.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 45%"></div><div class="tag">PC Builders Canada</div>` },

  // 03: tip
  { out: '03-tip-ram-speed/1.jpg', html: `${img('ram')}${shade('linear-gradient(180deg,rgba(14,9,24,.35),rgba(14,9,24,.9) 45%,#0e0918 70%)')}
    <div class="bottom"><h1>Your RAM might be running <b>slow</b></h1><p style="margin-top:30px">Many kits don't run at the speed on the box until you turn it on. Takes two minutes to check.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '03-tip-ram-speed/2.jpg', html: `<div class="in"><h1 style="font-size:88px">Check it now</h1>
    <p style="margin-top:44px">Press <b>Ctrl + Shift + Esc</b>, open Performance, then Memory. Look at Speed.</p>
    <div class="panel" style="margin-top:52px"><div style="font-size:34px;color:#bcb0d6">Example: a kit sold as DDR5-6000</div>
      <div style="display:flex;gap:70px;margin-top:26px"><div><div style="font-size:104px;font-weight:800;letter-spacing:-.03em">4800</div><div style="font-size:34px;color:#bcb0d6">profile off</div></div><div><div style="font-size:104px;font-weight:800;letter-spacing:-.03em;color:#e8be6a">6000</div><div style="font-size:34px;color:#bcb0d6">profile on</div></div></div></div>
    <p style="margin-top:52px">Lower than the box? Restart into BIOS and turn on <b>EXPO</b> (AMD) or <b>XMP</b> (Intel).</p>
    <p style="margin-top:26px">If the PC becomes unstable afterwards, turn it back off and ask us.</p></div>{{brand}}` },

  // 04: ad
  { out: '04-ad-cleaning/1.jpg', html: `${img('dusty-pc', 'object-position:50% 62%')}${shade('linear-gradient(180deg,rgba(14,9,24,.88) 0%,rgba(14,9,24,.6) 26%,rgba(14,9,24,.12) 46%,rgba(14,9,24,.9) 72%,#0e0918 88%)')}
    <div style="position:absolute;top:80px;left:76px;right:76px"><h1>When did you last open your PC?</h1></div>
    <div style="position:absolute;left:76px;right:76px;bottom:160px;display:flex;align-items:flex-end;gap:48px"><div><div style="font-size:210px;line-height:.82;font-weight:800;letter-spacing:-.05em;color:#e8be6a">$39</div><div style="font-size:30px;margin-top:30px;color:#d6cde8">plus tax</div></div><p style="font-size:40px;padding-bottom:2px">Full dust-out, every fan checked, and before and after temperatures so you can see what changed.</p></div>{{brand}}` },

  // 05: meme
  { out: '05-meme-cables/1.jpg', cls: 'meme', html: `<div class="cap" style="padding:30px 48px;height:120px">The side with the glass panel</div><img src="photos/red-tower.jpg" style="position:absolute;top:120px;left:0;width:1080px;height:555px;object-fit:cover;object-position:50% 36%">
    <div class="cap" style="position:absolute;top:675px;padding:30px 48px">The side nobody is allowed to see</div><div style="position:absolute;top:795px;left:0;width:1080px;height:555px;overflow:hidden"><img src="photos/cable-mess.jpg" style="position:absolute;width:1500px;left:0;bottom:-120px"></div><div class="tag">PC Builders Canada</div>` },

  // 06: info. One series, so one colour; linear scale from zero because the gap is the point.
  { out: '06-info-storage/1.jpg', html: `<div class="in"><h1 style="font-size:92px">Still on a hard drive? <b>This is why it feels slow.</b></h1>
    <p style="margin-top:34px;font-size:36px">Top read speed, MB per second</p>
    <div style="margin-top:34px;display:grid;gap:44px">${[['Hard drive', 250, 'about 250'], ['SATA SSD', 560, '560'], ['NVMe SSD, Gen4', 7000, 'about 7,000'], ['NVMe SSD, Gen5', 14900, '14,900']].map(([n, v, l]) => `<div><div style="display:flex;justify-content:space-between;font-size:38px;font-weight:600"><span>${n}</span><span>${l}</span></div><div style="margin-top:12px;height:34px;width:${(v / 14900 * 100).toFixed(2)}%;background:#d4a03c;border-radius:0 4px 4px 0"></div></div>`).join('')}</div>
    <p style="margin-top:46px;font-size:38px">The jump you will actually feel is hard drive to <b>any</b> SSD. Gen4 to Gen5 mostly matters for huge files.</p></div>{{brand}}` },

  // 07: ad
  { out: '07-ad-custom-build/1.jpg', html: `<img src="photos/purple-tower.jpg" style="position:absolute;top:-130px;left:130px;width:820px">${shade('linear-gradient(90deg,#0e0918 12%,transparent 30%,transparent 70%,#0e0918 88%),linear-gradient(180deg,transparent 34%,rgba(14,9,24,.9) 50%,#0e0918 58%)')}
    <div class="bottom"><h1 style="font-size:100px">Tell us your budget and <b>what you play.</b></h1><p style="margin-top:28px">We'll send back a parts list and explain why each part is on it.</p>
    <div style="margin-top:40px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">${[['$129', 'parts under $1,500'], ['$179', '$1,500 to $3,000'], ['$199', 'over $3,000']].map(([a, b]) => `<div class="panel" style="padding:24px 26px"><div style="font-size:60px;font-weight:800;color:#e8be6a;letter-spacing:-.03em">${a}</div><div style="font-size:27px;color:#d6cde8">${b}</div></div>`).join('')}</div>
    <p style="font-size:30px;margin-top:22px">Assembly and testing, plus tax. Parts are separate.</p></div>{{brand}}` },

  // 08: info
  { out: '08-info-gift-questions/1.jpg', html: `<img src="photos/purple-open-case.jpg" style="position:absolute;top:-20px;left:-230px;width:1320px">${shade('linear-gradient(180deg,transparent 32%,#0e0918 56%)')}
    <div class="bottom"><h1>Buying someone a gaming PC? <b>Ask these first.</b></h1><p style="margin-top:30px">Four questions that save you a return in January.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '08-info-gift-questions/2.jpg', html: `<div class="in" style="display:grid;gap:50px;align-content:center">${[['What do they play?', 'Fortnite and a brand new story game need very different graphics cards.'], ['What monitor do they have?', 'An expensive card on an old 60 Hz screen is mostly wasted.'], ['Where will it live?', 'Measure the desk. Some cases are huge.'], ['Can it be exchanged?', 'Keep the receipt and check the return date, not just the price.']].map(([a, b]) => `<div><h1 style="font-size:66px">${a}</h1><p style="margin-top:14px">${b}</p></div>`).join('')}</div>{{brand}}` },

  // 09: illustrated meme
  { out: '09-meme-santa-socks/1.jpg', cls: 'meme', html: `<div class="cap" style="padding:30px 48px;height:120px">What I asked Santa for</div><div style="position:absolute;top:120px;left:0;right:0;height:540px;background:#1b1330;display:grid;place-items:center">${gpu}</div>
    <div class="cap" style="position:absolute;top:660px;padding:30px 48px">What I got (at least it's RGB)</div><div style="position:absolute;top:780px;left:0;right:0;bottom:0;background:#cfe3d6;display:grid;place-items:center">${socks}</div><div class="tag" style="color:#1c3b2b;text-shadow:none">PC Builders Canada</div>` },

  // 10: info
  { out: '10-info-what-parts-do/1.jpg', html: `<img src="photos/ryzen-board.jpg" style="position:absolute;top:0;left:-70px;height:840px">${shade('linear-gradient(180deg,rgba(14,9,24,.1) 30%,#0e0918 61%)')}
    <div class="bottom"><h1>PC parts, in <b>plain English</b></h1><p style="margin-top:30px">What each one does, so a spec sheet finally makes sense.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  { out: '10-info-what-parts-do/2.jpg', html: `<div class="in" style="display:grid;align-content:space-between;bottom:190px">${[['cpu', 'Processor (CPU)', 'Does the thinking. Keeps busy scenes smooth.'], ['gpu', 'Graphics card (GPU)', 'Draws what you see. The big one for gaming.'], ['ram', 'Memory (RAM)', 'Holds what is open now. Aim for 32 GB.'], ['ssd', 'Storage (SSD)', 'Keeps your games and files, and loads them fast.'], ['board', 'Motherboard', 'Connects it all. Decides what you can upgrade.'], ['psu', 'Power supply', 'Feeds everything. Not the place to save $30.']].map(([i, a, b]) => `<div style="display:flex;gap:40px;align-items:center"><div style="flex:none;height:104px">${icons[i]}</div><div><div style="font-size:46px;font-weight:700;letter-spacing:-.02em">${a}</div><p style="font-size:35px;margin-top:4px">${b}</p></div></div>`).join('')}</div>{{brand}}` },

  // 11: illustrated greeting, only valid on Dec 24
  { out: '11-holiday-greeting/1.jpg', html: `${holiday}<div style="position:absolute;top:84px;left:0;right:0;text-align:center"><h1 style="font-size:132px">Happy holidays</h1></div><div class="brand" style="left:0;right:0;justify-content:center;color:#150e24;bottom:70px;font-size:34px"><img src="logo-mark.png"><span>PC Builders Canada</span></div>` },

  // 12: tip
  { out: '12-tip-new-pc-checklist/1.jpg', html: `<img src="photos/dark-setup.jpg" style="position:absolute;top:-470px;left:-190px;width:1900px">${shade('linear-gradient(180deg,transparent 35%,#0e0918 60%)')}
    <div class="bottom"><h1>New gaming PC? <b>Do these five things.</b></h1><p style="margin-top:30px">About half an hour, and the first one catches a lot of people.</p></div>{{brand}}<div class="swipe">Swipe →</div>` },
  ...[[[1, 'Plug into the graphics card', 'The monitor cable goes in the lower, sideways ports. Not the ones up by the USB sockets.'], [2, 'Run Windows Update', 'Restart and check again until it finds nothing.']], [[3, 'Get the graphics driver', 'Straight from NVIDIA, AMD or Intel. No "driver updater" apps.'], [4, 'Set your refresh rate', 'Settings, System, Display, Advanced display. A 144 Hz monitor is often left on 60.'], [5, 'Turn on a backup', 'Do it today, while there is nothing to lose.']]].map((rows, n) => ({ out: `12-tip-new-pc-checklist/${n + 2}.jpg`, html: `<div class="in" style="display:grid;gap:76px;align-content:center">${rows.map(([i, a, b]) => `<div style="display:flex;gap:44px"><div style="font-size:130px;line-height:.86;font-weight:800;color:#e8be6a;width:84px;flex:none">${i}</div><div><h1 style="font-size:62px">${a}</h1><p style="margin-top:18px">${b}</p></div></div>`).join('')}</div>{{brand}}${n ? '' : '<div class="swipe">Swipe →</div>'}` })),

  // 13: ad
  { out: '13-ad-pc-setup/1.jpg', html: `<img src="photos/desk-keyboard.jpg" style="position:absolute;top:0;left:-60px;height:800px">${shade('linear-gradient(180deg,transparent 28%,#0e0918 59%)')}
    <div class="bottom"><h1 style="font-size:104px">New computer. <b>Old files.</b> We'll move them.</h1><div style="display:flex;align-items:center;gap:44px;margin-top:44px"><div style="flex:none"><div style="font-size:32px;color:#d6cde8">from</div><div style="font-size:150px;line-height:.9;font-weight:800;letter-spacing:-.05em;color:#e8be6a">$69</div><div style="font-size:28px;margin-top:12px;color:#d6cde8">plus tax</div></div><p style="font-size:38px">Photos, documents, email and browser moved across. Windows updated, printer working, junk apps gone.</p></div></div>{{brand}}` },

  // 14: meme
  { out: '14-meme-60hz/1.jpg', cls: 'meme', html: `<div class="cap" style="font-size:55px;padding:44px 50px">Finding out your 144 Hz monitor has been set to 60 for two years</div>
    <div style="position:absolute;top:232px;left:0;right:0;bottom:0;overflow:hidden"><img src="photos/cat-orange.jpg" style="width:100%;height:100%;object-fit:cover;object-position:22% 50%"></div><div class="tag">PC Builders Canada</div>` },

  // PBC POS. In development: nothing here may read as available, priced or dated.
  { out: '15-pos-intro/1.jpg', html: `<img src="photos/cafe-counter.jpg" style="position:absolute;top:0;left:0;width:1080px;height:800px;object-fit:cover;object-position:22% 50%">${shade('linear-gradient(180deg,rgba(14,9,24,.1) 25%,#0e0918 58%)')}<div class="bottom">${wm()}<div class="tagl">SMARTER RESTAURANT OPERATIONS</div><h1 style="font-size:84px;margin-top:56px">We're building a POS for independent restaurants</h1><p style="margin-top:28px;font-size:38px">Orders, kitchen, stock and reports in one system. In development, not for sale yet.</p></div>{{brand}}` },
  { out: '17-pos-offline/1.jpg', html: `<img src="photos/restaurant-evening.jpg" style="position:absolute;top:0;left:0;width:1080px;height:820px;object-fit:cover;object-position:60% 50%">${shade('linear-gradient(180deg,rgba(14,9,24,0) 30%,#0e0918 60%)')}<div class="bottom"><h1 style="font-size:104px">Friday, 7 pm. Full room. <b>The internet dies.</b></h1><p style="margin-top:30px">We're designing our POS so the tills keep taking orders, then catch up when the connection comes back.</p></div><div style="position:absolute;right:76px;bottom:60px">${wm('s')}</div>{{brand}}` },
  { out: '19-pos-progress/1.jpg', html: `<div class="in">${wm('s')}<h1 style="font-size:96px;margin-top:44px">Where we <b>really</b> are</h1><div style="margin-top:50px;display:grid;gap:22px">${[['Order and money maths', 'Done', 1], ['The hub that saves every order', 'Built, in testing', 2], ['Staff sign-in', 'Next', 3], ['Menu and till screen', 'To do', 0], ['Tables and seats', 'To do', 0], ['Kitchen screens', 'To do', 0], ['Payments and receipts', 'To do', 0]].map(([a, b, c]) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:600;padding:22px 32px;border-radius:14px;${['background:#150e24;color:#9e8fc0', 'background:#d4a03c;color:#1a1206', 'background:#3b2b61', 'background:#1b1330;box-shadow:inset 0 0 0 3px #d4a03c'][c]}"><span>${a}</span><span style="font-weight:500;font-size:34px">${b}</span></div>`).join('')}</div></div>{{brand}}` },
  { out: '21-pos-possibilities/1.jpg', html: `<div class="in"><h1 style="font-size:88px">What if your restaurant's systems <b>talked to each other?</b></h1><div style="margin-top:54px;position:relative;display:grid;gap:40px;padding-left:74px"><div style="position:absolute;left:21px;top:24px;bottom:60px;width:6px;background:#3b2b61"></div>${[['40 people book for Saturday', 'so you know how busy it will be'], ['The prep list adjusts', 'so nobody guesses in the morning'], ['Every order uses up stock', 'so you see what is running low'], ['The day closes itself', 'so you know what you made, not just sold']].map(([a, b]) => `<div style="position:relative"><div style="position:absolute;left:-72px;top:6px;width:44px;height:44px;border-radius:50%;background:#d4a03c"></div><div style="font-size:46px;font-weight:700;letter-spacing:-.02em">${a}</div><p style="font-size:36px">${b}</p></div>`).join('')}</div><p style="margin-top:50px;font-size:32px;color:#bcb0d6">This is where we want to take it. The till comes first.</p></div><div style="position:absolute;right:76px;bottom:60px">${wm('s')}</div>{{brand}}` },
  { out: '23-pos-ask/1.jpg', cls: 'meme', html: `<div class="cap" style="font-size:60px;padding:48px 56px">Restaurant people: what does your POS get wrong?</div><div style="position:absolute;top:236px;left:0;right:0;bottom:0;background:#2a1e47"></div>
    <div style="position:absolute;top:296px;left:190px;width:700px;background:#fff;padding:52px 56px 70px;font:500 38px/1.5 Consolas,monospace;color:#1b1330;clip-path:polygon(0 0,100% 0,100% 97%,95% 100%,90% 97%,85% 100%,80% 97%,75% 100%,70% 97%,65% 100%,60% 97%,55% 100%,50% 97%,45% 100%,40% 97%,35% 100%,30% 97%,25% 100%,20% 97%,15% 100%,10% 97%,5% 100%,0 97%)"><div style="text-align:center;font-weight:700;font-size:44px">SATURDAY NIGHT</div><div style="border-top:4px dashed #b6a8d3;margin:24px 0"></div>${['1 x Frozen screen', '1 x Printer offline', '3 x "Split it evenly"', '1 x "Split it unevenly"', '2 x "It worked a', '     minute ago"', '1 x Call to support', '     (on hold)'].map((l) => `<div style="white-space:pre">${l}</div>`).join('')}<div style="border-top:4px dashed #b6a8d3;margin:24px 0"></div><div style="display:flex;justify-content:space-between;font-weight:700"><span>TOTAL</span><span>one long shift</span></div><div style="text-align:center;margin-top:26px;font-size:32px">Please come again</div></div><div class="tag">PC Builders Canada</div>` },
];
