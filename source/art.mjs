// Hand-drawn SVG artwork. Flat and clearly illustrated, so it is never mistaken for a photo.
const fan = (x, y, r, ring, blade = '#4b3a78') => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#120b20" stroke="${ring}" stroke-width="${r * .1}"/>${[...Array(9)].map((_, i) => `<path d="M0 0C${r * .25} ${-r * .3} ${r * .2} ${-r * .72} ${-r * .12} ${-r * .82}C${-r * .02} ${-r * .5} ${-r * .12} ${-r * .25} 0 0Z" fill="${blade}" transform="rotate(${i * 40})"/>`).join('')}<circle r="${r * .24}" fill="#2a1e47" stroke="${ring}" stroke-width="3"/></g>`;

export const gpu = `<svg viewBox="0 0 900 400" width="900" height="400"><rect x="26" y="40" width="24" height="320" rx="4" fill="#bcb0d6"/><rect x="50" y="60" width="810" height="270" rx="26" fill="#2a1e47" stroke="#d4a03c" stroke-width="6"/><path d="M230 330h330v26H230z" fill="#d4a03c"/>${[...Array(20)].map((_, i) => `<path d="M${240 + i * 16} 334v22" stroke="#6d4f15" stroke-width="4"/>`).join('')}${fan(190, 195, 112, '#e8be6a')}${fan(455, 195, 112, '#e8be6a')}${fan(720, 195, 112, '#e8be6a')}</svg>`;

const sock = (id, tf) => `<g transform="${tf}"><clipPath id="${id}"><path d="M0 0H150V230Q150 350 40 350H-90Q-160 350 -160 290Q-160 232 -90 226H-30Q0 222 0 190Z"/></clipPath><g clip-path="url(#${id})"><rect x="-170" y="0" width="330" height="360" fill="#f2efe9"/>${['#e5484d', '#f0903c', '#f2c94c', '#3fa66a', '#3d7fe0', '#8a56d6'].map((c, i) => `<rect x="-170" y="${52 + i * 25}" width="330" height="25" fill="${c}"/>`).join('')}<circle cx="-150" cy="290" r="72" fill="#8a56d6"/><circle cx="150" cy="340" r="78" fill="#e5484d"/></g><rect x="-8" y="-14" width="166" height="52" rx="14" fill="#fff" stroke="#d8d2c6" stroke-width="4"/></g>`;
export const socks = `<svg viewBox="0 0 900 430" width="900" height="430">${sock('a', 'translate(262 40) rotate(-6)')}${sock('b', 'translate(672 46) rotate(5)')}</svg>`;

const bulbs = (pts, cols) => pts.map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect x="-6" y="-4" width="12" height="12" fill="#1a7a47"/><ellipse cy="22" rx="12" ry="17" fill="${cols[i % cols.length]}"/><ellipse cy="22" rx="30" ry="34" fill="${cols[i % cols.length]}" opacity=".18"/></g>`).join('');
const cols = ['#e5484d', '#f2c94c', '#3fa66a', '#5b9bf0'];
const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }; // same result every run
const snow = [...Array(90)].map((_, i) => `<circle cx="${rnd(i) * 1080}" cy="${rnd(i + 500) * 1060}" r="${2 + (i * 7) % 5}" fill="#fff" opacity="${.25 + ((i * 3) % 5) / 10}"/>`).join('');
const curve = (x0, x1, y, sag, n) => [...Array(n)].map((_, i) => { const t = (i + .5) / n; return [x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t)]; });
export const holiday = `<svg viewBox="0 0 1080 1350" width="1080" height="1350" style="position:absolute;inset:0"><rect width="1080" height="1350" fill="#150e24"/>${snow}
<ellipse cx="540" cy="1150" rx="820" ry="150" fill="#efe9f7"/><rect y="1150" width="1080" height="200" fill="#efe9f7"/>
<rect x="290" y="470" width="500" height="640" rx="24" fill="#2a1e47" stroke="#3b2b61" stroke-width="8"/><rect x="322" y="504" width="330" height="572" rx="12" fill="#0e0918" stroke="#5a4590" stroke-width="5"/>
<rect x="346" y="530" width="282" height="300" rx="8" fill="#1d3a2c"/><rect x="410" y="590" width="110" height="110" rx="10" fill="#d4a03c"/><rect x="434" y="614" width="62" height="62" rx="6" fill="#f2d89a"/><g fill="#e5484d"><rect x="548" y="570" width="14" height="170" rx="4"/><rect x="574" y="570" width="14" height="170" rx="4"/></g>
<rect x="338" y="770" width="298" height="120" rx="14" fill="#3b2b61" stroke="#d4a03c" stroke-width="4"/>${fan(415, 830, 46, '#5ed98f', '#5a4590')}${fan(556, 830, 46, '#f58095', '#5a4590')}<rect x="338" y="930" width="298" height="122" rx="8" fill="#1b1330" stroke="#3b2b61" stroke-width="4"/>
${fan(722, 590, 52, '#e5484d')}${fan(722, 760, 52, '#f2c94c')}${fan(722, 930, 52, '#3fa66a')}
<path d="M276 560Q540 720 804 560" fill="none" stroke="#1a7a47" stroke-width="6"/>${bulbs(curve(276, 804, 560, 80, 9), cols)}<path d="M276 900Q540 1060 804 900" fill="none" stroke="#1a7a47" stroke-width="6"/>${bulbs(curve(276, 804, 900, 80, 9), cols)}
<g transform="translate(330 478) rotate(-9)"><path d="M0 -14C20 -150 110 -190 250 -120C215 -120 205 -90 214 -14Z" fill="#d6455b"/><circle cx="256" cy="-112" r="30" fill="#fff"/><rect x="-22" y="-36" width="262" height="54" rx="27" fill="#fff"/></g></svg>`;

const ico = (b) => `<svg viewBox="0 0 100 100" width="104" height="104" fill="none" stroke="#e8be6a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
export const icons = {
  cpu: ico('<rect x="24" y="24" width="52" height="52" rx="6"/><rect x="38" y="38" width="24" height="24" rx="3"/><path d="M36 10v14M50 10v14M64 10v14M36 76v14M50 76v14M64 76v14M10 36h14M10 50h14M10 64h14M76 36h14M76 50h14M76 64h14"/>'),
  gpu: ico('<rect x="8" y="28" width="84" height="42" rx="7"/><circle cx="31" cy="49" r="13"/><circle cx="69" cy="49" r="13"/><path d="M26 70v10h34V70"/>'),
  ram: ico('<path d="M8 32h84v36H8z"/><path d="M22 42v14M40 42v14M60 42v14M78 42v14M14 68v10M28 68v10M42 68v10M58 68v10M72 68v10M86 68v10"/>'),
  ssd: ico('<rect x="8" y="34" width="84" height="32" rx="5"/><rect x="22" y="43" width="20" height="14"/><rect x="50" y="43" width="20" height="14"/><path d="M92 45h-8M92 55h-8"/>'),
  board: ico('<rect x="14" y="10" width="72" height="80" rx="6"/><rect x="28" y="24" width="24" height="24"/><path d="M64 22v30M74 22v30M26 64h48M26 76h34"/>'),
  psu: ico('<rect x="12" y="22" width="76" height="56" rx="6"/><circle cx="42" cy="50" r="18"/><path d="M42 38v24M30 50h24M72 38v8M72 56v8"/>'),
};
