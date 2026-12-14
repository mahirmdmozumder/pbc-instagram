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
];
