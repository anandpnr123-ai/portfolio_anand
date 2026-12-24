/* SoundGuide: interactive demo of a context-aware museum audio guide.
   Concept & design: Anand. Narration uses the browser's own voice; nothing is sent anywhere. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const svg = (w, h, b, vb) => `<svg width="${w}" height="${h}" viewBox="${vb || `0 0 ${w} ${h}`}" fill="none" aria-hidden="true">${b}</svg>`;
const st = (d, w = 2, c = 'currentColor') => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const NAVP = 'M3.74 11.78C3.09 11.52 2.76 11.4 2.67 11.21 2.58 11.06 2.58 10.87 2.67 10.71 2.76 10.53 3.09 10.4 3.74 10.14L22.25 2.92C22.84 2.69 23.14 2.57 23.32 2.64 23.49 2.69 23.62 2.82 23.67 2.98 23.73 3.17 23.62 3.47 23.39 4.06L16.16 22.57C15.91 23.22 15.78 23.55 15.6 23.64 15.44 23.72 15.25 23.72 15.09 23.64 14.91 23.54 14.78 23.22 14.53 22.57L11.65 15.16C11.6 15.03 11.57 14.96 11.53 14.9 11.5 14.85 11.45 14.81 11.4 14.78 11.35 14.74 11.28 14.71 11.15 14.66Z';
const I = {
  back: svg(20, 20, st('M13 3 6 10l7 7')), x: svg(20, 20, st('M4 4l12 12M16 4 4 16')),
  right: svg(20, 20, st('m8 5 5 5-5 5', 1.7)), r16: svg(16, 16, st('m6 4 4 4-4 4', 1.8, '#a89e88')), d16: svg(16, 16, st('m4 6 4 4 4-4', 1.8, '#a89e88')),
  down: svg(20, 20, st('m5.500 8 4.500 4.500L14.500 8', 1.6)), down16: svg(16, 16, st('m4 6 4 4 4-4', 2)),
  search: svg(20, 20, st('M16.8 16.8 12 12M13.600 8A5.600 5.600 0 1 1 2.400 8a5.600 5.600 0 0 1 11.200 0Z', 1.6)),
  hp: svg(24, 24, st('M21 18V12A9 9 0 0 0 3 12V18M5.500 21A2.500 2.500 0 0 1 3 18.500V16.500a2.500 2.500 0 0 1 5 0V18.500A2.500 2.500 0 0 1 5.500 21ZM18.500 21A2.500 2.500 0 0 1 16 18.500V16.500a2.500 2.500 0 0 1 5 0V18.500A2.500 2.500 0 0 1 18.500 21Z')),
  ai: svg(22, 22, '<path fill="#fff" d="M10.030 6.173a10 10 0 0 0 4.463 4.463l2.637 1.314-2.637 1.312a10 10 0 0 0-4.463 4.463l-1.312 2.637-1.313-2.637a10 10 0 0 0-4.464-4.463L.305 11.950l2.636-1.314a10 10 0 0 0 4.464-4.463l1.313-2.636ZM18.932 2.665a3.900 3.900 0 0 0 1.737 1.737l1.027.512-1.027.510a3.900 3.900 0 0 0-1.737 1.739l-.512 1.026-.511-1.026a3.900 3.900 0 0 0-1.738-1.739l-1.028-.510 1.028-.512a3.900 3.900 0 0 0 1.738-1.737l.511-1.028Z"/>'),
  rew: svg(25, 17, '<path fill="#fff" d="M8.450 8.150 20.680 1.090v14.120ZM0 8.150l12.230-7.060v14.120Z"/>'), fwd: svg(25, 17, '<path fill="#fff" d="M16.550 8.150 4.320 1.090v14.120ZM25 8.150 12.770 1.090v14.120Z"/>'),
  home: svg(24, 24, st('M12 2 3.300 9.200c-.5.400-.8 1-.8 1.700V21c0 1 .7 1.700 1.700 1.700h3.700c1 0 1.700-.7 1.700-1.700v-6.100h4.800V21c0 1 .7 1.700 1.700 1.700h3.700c1 0 1.700-.7 1.700-1.700V10.900c0-.7-.3-1.300-.8-1.700Z', 1.9)),
  homeOn: svg(24, 24, '<path fill="#fff" d="M4.200 23.500a2.400 2.400 0 0 1-2.400-2.400V10.400c0-.7.300-1.400.8-1.900l8.600-7.300a1.200 1.200 0 0 1 1.600 0l8.600 7.300c.5.500.8 1.200.8 1.900v10.700a2.400 2.400 0 0 1-2.400 2.400h-3.400a2.400 2.400 0 0 1-2.400-2.400v-5.300c0-.7-.5-1.200-1.200-1.200h-1.500c-.7 0-1.200.5-1.200 1.200v5.300a2.400 2.400 0 0 1-2.400 2.400Z"/>'),
  walk: svg(24, 24, st('M13.300 3.500h.4M9.300 22l2-11 .8-3.800L7 9.500V12M12 7.200c1.400 0 2 .8 2.600 1.900.8 1.500 1.900 2.500 3.900 2.900M11.200 13.700l2.800 2.800V22', 2)),
  prof: svg(24, 24, st('M16 6.500a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 20c0-2.600 3.400-6 9-6s9 3.400 9 6c0 1-.7 1.500-2.500 1.500h-13C3.700 21.500 3 21 3 20Z', 1.9)),
  ok: svg(48, 48, '<circle cx="24" cy="24" r="24" fill="#28AB83" fill-opacity=".3"/><circle cx="24" cy="24" r="15" fill="#28AB83"/>' + st('M17 23.900 21.060 28 30 19', 3.4, '#fff')),
  tick: svg(14, 14, st('m2.500 7.500 3 3 6-7', 2.2)),
  ptr: svg(26, 26, `<path d="${NAVP}" fill="#fff"/>`, '0 0 26.300 26.300'), me: svg(38, 38, `<path d="${NAVP}" fill="#796c50" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/>`, '0 0 26.300 26.300'),
  go: svg(22, 22, `<path d="${NAVP}" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/>`, '0 0 26.300 26.300'),
  vol: svg(20, 20, st('M3 8v4h3l4 3.500v-11L6 8ZM13.500 7.500a3.500 3.500 0 0 1 0 5M15.800 5a7 7 0 0 1 0 10', 1.6)), mute: svg(20, 20, st('M3 8v4h3l4 3.500v-11L6 8ZM14 8l4 4M18 8l-4 4', 1.6)),
  play: (s = 28) => svg(s, s, '<path fill="#fff" d="M7 4.500v19a1.300 1.300 0 0 0 2 1.100l15-9.500a1.300 1.300 0 0 0 0-2.200L9 3.400a1.300 1.300 0 0 0-2 1.100Z"/>', '0 0 28 28'),
  pause: (s = 28) => svg(s, s, '<rect x="4" y="2.300" width="7.800" height="23.400" rx="2.200" fill="#fff"/><rect x="16.200" y="2.300" width="7.800" height="23.400" rx="2.200" fill="#fff"/>', '0 0 28 28'),
};

/* ---------- content ---------- */
const EX = [
  { t: 'The Milkmaid', img: 'milkmaid', by: 'Johannes Vermeer', room: 'Room 6', at: [1219, 365], pos: '50% 48%',
    s: ['You are standing in front of The Milkmaid, painted by Johannes Vermeer around 1660.', 'She is not really a milkmaid, but a domestic kitchen maid, quietly pouring milk into an earthenware bowl.', 'Look at the bread on the table. Vermeer built it from tiny dots of light paint, so the crust seems to sparkle.', 'Now follow the light from the window on the left, across the bare wall. You can even spot a nail, and the shadow it casts.', 'Nothing dramatic happens here. Vermeer simply makes an everyday moment feel monumental.'],
    q: [['Who was she?', /who (was|is) (she|the)|identity|name of/, 'Nobody knows. She is shown as a domestic kitchen maid, and her identity was never recorded.'], ['Why is the blue so vivid?', /blue|colou?r|pigment/, 'Vermeer used natural ultramarine, a pigment ground from lapis lazuli. It was one of the most expensive colours an artist could buy.'], ['What is the box on the floor?', /box|floor|foot/, 'It is a foot warmer. It held a small pot of hot coals to keep your feet warm on a cold floor.'], [, /when|year|old/, 'Vermeer painted it around 1660.'], [, /big|size|large|small/, 'It is surprisingly small: about 45 by 41 centimetres.'], [, /who|artist|paint/, 'It was painted by Johannes Vermeer, who lived and worked in Delft.']] },
  { t: 'The Night Watch', img: 'nightwatch', by: 'Rembrandt van Rijn', room: 'Room 7', at: [1180, 548], pos: '50% 62%',
    s: ['This is The Night Watch, finished by Rembrandt van Rijn in 1642.', 'It shows a company of Amsterdam’s civic guard, led by Captain Frans Banninck Cocq, dressed in black with a red sash.', 'Most group portraits of the time lined people up in neat rows. Rembrandt showed them in action, just as they start to move.', 'Find the girl in the glowing dress. She works as a kind of mascot for the company.', 'And despite its name, this is not a night scene. The varnish darkened over the years, and the nickname stayed.'],
    q: [['Is it really night?', /night|dark|day/, 'No. It is a daytime scene. Layers of varnish darkened over time, which led to the nickname.'], ['Who is the girl?', /girl|dress|woman/, 'She is a symbolic figure, a kind of mascot. The chicken claws hanging from her belt refer to the emblem of the civic guard.'], ['Why was it cut down?', /cut|trim|miss/, 'In 1715 it moved to Amsterdam’s town hall and was trimmed on all sides to fit its new wall.'], [, /big|size|large/, 'It is huge: roughly 3.8 metres high and 4.5 metres wide.'], [, /when|year|old/, 'Rembrandt finished it in 1642.'], [, /who|artist|paint|captain/, 'Rembrandt van Rijn painted it. The man in black at the centre is Captain Frans Banninck Cocq.']] },
  { t: 'Threatened Swan', img: 'swan', by: 'Jan Asselijn', room: 'Room 8', at: [1180, 706], pos: '50% 40%',
    s: ['Here is The Threatened Swan, painted by Jan Asselijn around 1650.', 'A swan rears up to defend its nest from a dog, which is swimming in from the left.', 'The bird is almost life-size, and seen from low down, so you feel the full force of its wings.', 'Later, words were added to the picture. They turned the swan into a symbol of Johan de Witt, a Dutch statesman protecting his country.', 'It was also the very first painting bought for the collection that became the Rijksmuseum.'],
    q: [['What is it defending?', /defend|nest|egg|protect|dog/, 'Its nest. If you look at the lower left, you can find the dog swimming towards it.'], ['What does the swan stand for?', /stand|symbol|mean|witt|word/, 'Inscriptions were added after Asselijn’s time. They present the swan as statesman Johan de Witt, defending Holland from its enemies.'], ['Why is it important here?', /important|first|museum|special/, 'It was the first purchase for the national collection, in 1800. That collection later became the Rijksmuseum.'], [, /big|size|large/, 'It is about 1.4 metres high and 1.7 metres wide, so the swan is close to life-size.'], [, /when|year|old/, 'Asselijn painted it around 1650.'], [, /who|artist|paint/, 'It was painted by Jan Asselijn, a Dutch artist.']] },
];
EX.forEach(e => { e.d = e.s.map(x => x.split(' ').length / 2.5 + .5); e.T = e.d.reduce((a, b) => a + b); });
const LIST = [...EX.map((e, i) => ({ t: e.t, sub: e.by + ' · ' + e.room, img: e.img, i })),
  { t: 'Rembrandt', sub: 'Artist', img: 'rembrandt', i: 1 }, { t: 'Still life with Cheese', sub: 'Dutch Masters of 17th century', img: 'cheese' }, { t: 'Merry Family', sub: 'Dutch Masters of 17th century', img: 'merry' },
  { t: 'Flower study', sub: 'Highlights', img: 'hi1' }, { t: 'City view', sub: 'Highlights', img: 'hi2' }];
const PREFS = [[['Baroque', 'milkmaid', 220], ['Cubism', 'cubism', 146], ['History', 'history', 220]], [['Impressionism', 'impress', 175], ['Sculpture', 'sculpture', 214], ['Contemporary Art', 'contemporary', 220]]];
const ROUTE = [[764, 632], [848, 642], [893, 401], [946, 409], [962, 316], [1219, 365]];
const HALL = [990, 322], HALL2 = [948, 512];
const between = (a, b) => { if (a === b) return [EX[a].at]; const via = i => i === 0 ? [HALL] : [HALL2]; const p = [EX[a].at, ...via(a), ...via(b), EX[b].at]; return p.filter((q, i) => !i || q !== p[i - 1]); };
const FLOWS = [['onboarding', 'Onboarding', 'Welcome, interests, curated visit'], ['core', 'First visit', 'Connect once, then audio plays itself'], ['navigate', 'Finding the start', 'Guided from the entrance hall to room 6'], ['return', 'Returning visitor', 'Straight to the art, no setup']];
const NOTES = {
  splash: ['The museum comes first', 'SoundGuide is white-label. The museum’s brand leads and SoundGuide stays in the footer.'],
  welcome: ['One promise, one screen', 'Added after feedback: visitors needed to hear the main idea first. Just walk and listen.'],
  prefs: ['Quick to answer, easy to skip', 'Pick a few interests. Skip is always there, so nobody gets stuck at the door.'],
  curating: ['A short wait that means something', 'The loading line says what is happening: the visit is being shaped around the visitor.'],
  home: ['The map moved to home', 'In the first version it sat in the second tab. Now visitors see where they are from the start. Scroll the home screen to browse.'],
  explore: ['Where am I, what is nearby?', 'Drag the map to look around. Navigation was a real struggle for the visitors I interviewed.'],
  connect: ['Ask once, explain why', 'Bluetooth is requested only when it is needed, with the reason in plain words. Saying no still leads to a tour.'],
  connecting: ['The phone listens for beacons', 'Small Bluetooth beacons mark each exhibit. No typing exhibit numbers.'],
  ready: ['One last tap', 'After Start audio, the phone can go back in the pocket.'],
  navready: ['Not at the start? Get guided', 'This popup came out of testing: visitors who are not near the first exhibit are led there.'],
  navigating: ['Only what you need to walk', 'Route, distance and a clear way out. Nothing else competes for attention.'],
  arrived: ['Arrival changes the action', 'Once you reach the room, the next step switches from walking to listening.'],
  tour: ['Audio follows the visitor', 'Walk to another exhibit and the story changes by itself. Try Autoplay, or ask a question about the painting.'],
};

/* ---------- state ---------- */
const S = { scr: '', stack: [], prefs: new Set(), connected: false, away: false, tour: false, auto: true, i: 0, k: 0, t: 0, playing: false, walking: null, min: false, sound: true, flow: 'onboarding', me: [783, 496] };
const app = $('#app'), ovl = $('#ovl');
let timers = [], K = 1;
const later = (f, ms) => timers.push(setTimeout(f, ms));
const img = (n, a = '', x = '') => `<img src="img/${n}.webp" alt="${a}" ${x}>`;
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');

/* ---------- audio: browser voice, with a silent timer as fallback ---------- */
const synth = window.speechSynthesis; let tok = 0, voiced = false, voice = null, over = 0;
const pick = () => { const v = synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)) : []; voice = v.find(v => /natural|premium|enhanced|google uk english female|samantha|serena|daniel/i.test(v.name)) || v.find(v => /en[-_]GB/i.test(v.lang)) || v[0] || null; };
if (synth) { pick(); synth.addEventListener?.('voiceschanged', pick); }
const hush = () => { tok++; voiced = false; if (synth) synth.cancel(); };
function say() {
  hush(); over = 0; const id = tok;
  if (!S.sound || !synth || !voice) return;
  const u = new SpeechSynthesisUtterance(EX[S.i].s[S.k]); u.voice = voice; u.lang = voice.lang; u.rate = .95;
  u.onstart = () => { if (id === tok) voiced = true; };
  u.onend = () => { if (id === tok && S.playing) nextLine(); };
  u.onerror = () => { if (id === tok) voiced = false; };
  say.u = u; synth.speak(u);
}
function nextLine() { if (S.k < EX[S.i].s.length - 1) { S.k++; S.t = 0; say(); sync(); } else finished(); }
function play() { if (S.walking !== null) return; const e = EX[S.i]; if (S.k === e.s.length - 1 && S.t >= e.d[S.k]) S.k = 0; S.t = 0; S.playing = true; S.tour = true; say(); sync(); }
function pause() { S.playing = false; hush(); sync(); }
function finished() {
  S.playing = false; hush(); S.t = EX[S.i].d[S.k];
  if (S.auto && S.i < EX.length - 1) walkTo(S.i + 1); else { if (S.i === EX.length - 1) toast('That’s the end of the tour'); sync(); }
}
function seek(f) { const e = EX[S.i]; let s = f * e.T, k = 0; while (k < e.d.length - 1 && s > e.d[k]) s -= e.d[k++]; S.k = k; S.t = 0; if (S.playing) say(); sync(); }
const frac = () => { const e = EX[S.i]; return Math.min(1, (e.d.slice(0, S.k).reduce((a, b) => a + b, 0) + Math.min(S.t, e.d[S.k])) / e.T); };
setInterval(() => {
  if (!S.playing) return;
  S.t += .1; const d = EX[S.i].d[S.k];
  if (S.t >= d) { S.t = d; over += .1; if (!voiced || over > 6) return nextLine(); }
  bar();
}, 100);

/* ---------- moving through the museum ---------- */
let mv = 0;
function move(pts, ms, done) {
  const id = ++mv, seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  if (calm) ms = 50; const t0 = performance.now();
  const step = () => {
    if (id !== mv) return;
    const p = Math.min(1, (performance.now() - t0) / ms); let s = (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2) * L, i = 0;
    while (i < seg.length - 1 && s > seg[i]) s -= seg[i++];
    const f = seg[i] ? s / seg[i] : 1; S.me = [0, 1].map(a => pts[i][a] + (pts[i + 1][a] - pts[i][a]) * f);
    M.me(); M.look(S.me); if (p < 1) setTimeout(step, 16); else done();
  }; step();
}
function walkTo(j) {
  if (S.walking !== null || !S.tour) return;
  if (j === S.i) { if (S.scr !== 'tour') go('tour'); return S.playing || play(); }
  const open = !S.min; S.playing = false; hush(); S.walking = j; S.min = true;
  const pts = between(S.i, j); M.route(pts); sync();
  move(pts, 3200, () => {
    S.walking = null; S.i = j; S.k = 0; S.t = 0; M.route(null);
    if (S.auto) { toast('Beacon found · ' + EX[j].t); play(); if (open) setTimeout(() => { if (S.scr === 'tour' && S.walking === null) { S.min = false; sync(); } }, 1100); }
    else toast('You’re at ' + EX[j].t + '. Tap play to listen'); sync();
  });
}

/* ---------- map ---------- */
const M = {
  html: pins => `<div class="map" id="map" role="img" aria-label="Museum map with your position"><div class="world"><svg class="rt" width="1627" height="1085" aria-hidden="true"><path fill="none" stroke="#a89e88" stroke-width="4" stroke-dasharray="4 9" stroke-linecap="round"/></svg>${pins ? EX.map((e, i) => `<button class="pin" style="left:${e.at[0]}px;top:${e.at[1]}px" data-act="walk" data-i="${i}" aria-label="Walk to ${e.t}">${img(e.img)}</button>`).join('') : ''}<div class="me"><i></i>${I.me}</div></div></div>`,
  mount(o) {
    this.el = $('#map'); if (!this.el) return; this.w = $('.world', this.el); this.o = { k: 1, top: 108, bot: 0, ...o }; this.free = false; this.me(); this.look(o.at || S.me, true);
    let d = null; const el = this.el;
    el.onpointerdown = e => { d = [e.clientX, e.clientY, this.x, this.y, false]; };
    el.onpointermove = e => { if (!d) return; const a = (e.clientX - d[0]) / K, b = (e.clientY - d[1]) / K; if (!d[4] && Math.hypot(a, b) < 5) return; if (!d[4]) { d[4] = true; try { el.setPointerCapture(e.pointerId); } catch {} } this.free = true; this.put(d[2] + a, d[3] + b); };
    el.onpointerup = el.onpointercancel = () => { d = null; setTimeout(() => this.free = false, 2500); };
  },
  put(x, y) { const k = this.o.k, W = 402, H = $('#phone').offsetHeight; this.x = Math.min(0, Math.max(W - 1627 * k, x)); this.y = Math.min(this.o.top, Math.max(H - this.o.bot - 1085 * k, y)); this.w.style.transform = `translate(${this.x}px,${this.y}px) scale(${k})`; },
  look(p, now) { if (!this.el?.isConnected || (this.free && !now)) return; const H = $('#phone').offsetHeight, k = this.o.k; const x = 201 - p[0] * k, y = (this.o.top + H - this.o.bot) / 2 - p[1] * k; if (now) this.put(x, y); else this.put(this.x + (x - this.x) * .12, this.y + (y - this.y) * .12); },
  me() { const m = this.el?.isConnected && $('.me', this.el); if (m) m.style.transform = `translate(${S.me[0]}px,${S.me[1]}px)`; },
  route(p) { const r = this.el?.isConnected && $('.rt path', this.el); if (r) r.setAttribute('d', p ? 'M' + p.map(q => q.join(' ')).join('L') : ''); },
};

/* ---------- screens ---------- */
const top = (r = '', b = true) => `<div class="top">${b ? `<button class="ic" data-act="back" aria-label="Back">${I.back}</button>` : '<span></span>'}${r}</div>`;
const skip = `<button class="txt" style="margin:0;display:flex;align-items:center;gap:4px" data-act="skip">Skip ${I.right}</button>`;
const stack = s => `<div class="stack ${s || ''}">${img('swan') + img('nightwatch') + img('milkmaid')}</div>`;
const tourline = s => `<div class="tourline">${stack(s)}<div><h3>Best of Rijksmuseum</h3><span>Room 6 - 8</span></div></div>`;
const art = (n, t, c = '', a = '') => `<button class="art ${c}" ${a || 'data-act="other"'}>${img(n, '', 'loading="lazy"')}<b>${t}</b></button>`;
const nav = on => `<nav class="nav" aria-label="App">${S.tour ? `<div class="mini"><div class="pr"><i data-bar></i></div><button class="o" data-act="opentour" aria-label="Open player">${img(EX[S.i].img, '', 'data-mimg')}<span style="color:#fff"><b data-mt></b><span data-ms></span></span></button><button class="ic" data-act="toggle" data-pp="22"></button></div>` : ''}<div class="t">${[['home', 'Home', on === 'home' ? I.homeOn : I.home], ['explore', 'Explore', I.walk], ['prefs', 'Preference', I.prof]].map(([k, l, i]) => `<button class="n" data-act="tab" data-to="${k}" ${on === k ? 'aria-current="page"' : ''}>${i}${l}</button>`).join('')}</div></nav>`;
const prefHTML = () => `<h1>Select your preference</h1><p>Help us tailor your museum journey to your preferences.</p><div class="cols">${PREFS.map(c => `<div>${c.map(([t, n, h]) => `<button class="pc" style="height:${h}px" data-act="pref" data-p="${t}" aria-pressed="${S.prefs.has(t)}">${img(n)}<span class="ck">${I.tick}</span><b>${t}</b></button>`).join('')}</div>`).join('')}</div>`;
const V = {
  splash: () => `<button class="splash" data-act="enter" aria-label="Open the app">${img('R', '', 'class="r"') + img('logo', 'Rijks Museum', 'class="l"')}<span class="p">Powered by ${img('soundguide', 'SoundGuide')}</span></button>`,
  welcome: () => `<div class="wel">${img('welcome', 'Visitor looking at paintings on a gallery wall')}<div class="c"><div class="em" aria-hidden="true">🎧</div><h1>Just Walk. Listen. Explore.</h1><p>Simply walk through the museum and we'll automatically play relevant audio as you approach each exhibit.</p></div></div>${top(skip, false)}<div class="steps" style="z-index:11"><i style="width:50%"></i></div><div class="foot"><button class="btn" data-act="to" data-to="onprefs">Next ${I.right}</button></div>`,
  onprefs: () => `<div class="scroll pref">${prefHTML()}</div>${top(skip)}<div class="steps" style="z-index:11"><i style="width:100%"></i></div><div class="foot" id="pn" ${S.prefs.size ? '' : 'hidden'}><button class="btn" data-act="to" data-to="curating">Next ${I.right}</button></div>`,
  curating: () => `<div class="load"><h1>Curating your museum visit..</h1><div><i></i></div></div>`,
  home: () => `<div class="hmap"></div><div class="disc" style="left:133px;top:calc(var(--st) + 279px)"><span>${I.ptr}</span></div><div class="scroll"><button class="gap" data-act="tab" data-to="explore" aria-label="Open the map"></button><div class="body ${S.tour ? 'has' : ''}">
    <section class="sec"><h2 class="t">Best of Rijksmuseum</h2><div class="row">${EX.map((e, i) => art(e.img, e.t, 'l', `data-act="art" data-i="${i}"`)).join('')}</div><button class="btn m" data-act="start">${I.hp} ${S.tour ? 'Open tour' : 'Start tour'}</button></section>
    <section class="sec"><h2 class="t">All categories</h2><div class="row">${art('rembrandt', 'Rembrandt', 'c', 'data-act="find" data-q="Rembrandt"') + art('impress', 'Impressionism', 'c') + art('renaiss', 'Renaissance', 'c') + art('colonial', 'Colonial past', 'c') + art('music', 'Music', 'c')}</div></section>
    <section class="sec"><h2 class="t">Dutch Masters of<br>17th century</h2><div class="row">${art('cheese', 'Still life with Cheese') + art('merry', 'Merry Family') + art('milkmaid', 'The Milkmaid', '', 'data-act="art" data-i="0"')}</div><button class="btn m" data-act="start">${I.hp} ${S.tour ? 'Open tour' : 'Start tour'}</button></section>
    <section class="sec"><h2 class="t">Highlights 1100-1600</h2><div class="row">${art('hi1', 'Flower study') + art('hi2', 'City view') + art('milkmaid', 'The Milkmaid', '', 'data-act="art" data-i="0"')}</div></section></div></div>
    <div class="hhead"><div class="a">${img('logo', 'Rijks Museum')}<button class="lang" data-act="lang">EN ${I.down}</button></div><button class="search" data-act="find">${I.search} Search artworks, artists &amp; more</button></div>${nav('home')}`,
  explore: () => `${M.html()}<div class="hhead" style="padding-top:calc(var(--st) + 16px)"><button class="search" data-act="find">${I.search} Search artworks, artists &amp; more</button></div><div class="foot" style="bottom:${S.tour ? 149 : 85}px;padding-bottom:20px"><button class="btn" data-act="exploring">${S.tour ? 'Open tour' : 'Start exploring'}</button></div>${nav('explore')}`,
  prefs: () => `<div class="scroll pref" style="padding-top:calc(var(--st) + 40px);padding-bottom:${S.tour ? 180 : 120}px">${prefHTML()}</div>${nav('prefs')}`,
  connect: () => `<div class="bt"><div class="g">${img('bt', 'Bluetooth', 'class="b"')}<span class="arr">${svg(18, 24, st('m5 4 8 8-8 8', 2.6)).repeat(4)}</span>${img('statue', 'Exhibit', 'class="s"')}</div><h1>Connect<br>to exhibits for hands-free tour</h1><p>Please enable Bluetooth so the app can detect nearby exhibits and deliver a seamless, hands-free experience.</p></div>${top()}<div class="foot" style="padding-bottom:48px"><button class="btn" data-act="bt">Turn on</button><button class="txt" style="margin-top:28px" data-act="nobt">I prefer not</button></div>`,
  connecting: () => `<div class="rings"><div><span>${img('bt')}</span></div></div><div class="conn"><h1>Connecting..</h1><p>We are connecting you to the exhibits. Make sure you are inside the museum building.</p></div>${top()}`,
  ready: () => `${M.html()}${top()}<div class="sheet black"><div>${I.ok}<h2 class="t" style="margin-top:15px">Hands-free audio experience is ready for you!</h2></div>${tourline()}<button class="btn" data-act="audio">${I.hp} Start audio</button></div>`,
  navready: () => `${M.html()}${top()}<div class="sheet"><div>${I.ok}<h2 class="t" style="margin:15px 0">Hands-free audio experience is ready for you!</h2><p>Follow the path to reach your starting point</p></div>${tourline()}<button class="btn" data-act="walkstart">${I.go} Go to starting point</button></div>`,
  navigating: () => `${M.html()}${top()}<div class="dest">${tourline('s')}</div><div class="foot" style="display:flex;justify-content:space-between;align-items:center"><div><h3 id="mtr">350 mtr</h3><span class="mut" style="font-size:16px" id="stp">470 steps</span></div><button class="btn o" style="width:110px" data-act="stopnav">${I.x} Exit</button></div>`,
  arrived: () => `${M.html()}${top()}<div class="dest">${tourline('s')}</div><div class="foot"><button class="btn" data-act="stopnav">${I.x} Stop navigation</button></div>`,
  tour: () => `${M.html(true)}${top()}<section class="pl ${S.min ? 'min' : ''}" id="pl" aria-label="Audio player"><header><div><h3>Special collections</h3><p data-room></p></div><button class="tg" data-act="min" aria-label="Collapse or expand player"><span>${I.down16}</span></button></header><button class="grab" data-act="min" tabindex="-1" aria-hidden="true"></button>
    <div class="cards">${EX.map((e, i) => `<article class="ex" data-ex="${i}"><div class="im"><img src="img/${e.img}.webp" alt="${e.t} by ${e.by}" style="object-position:${e.pos}"><button class="pp" data-act="card" data-i="${i}"></button></div><div class="tx"><h3>${e.t}</h3><p data-tx></p><button class="rm" data-act="more" data-i="${i}" aria-expanded="false"><span>Read more</span> ${I.d16}</button></div><span class="dot"></span></article>`).join('')}</div>
    <div class="ctl"><input type="range" min="0" max="1000" value="0" id="seek" aria-label="Audio position"><div class="tr"><button data-act="rew" aria-label="Back one part">${I.rew}</button><button data-act="toggle" data-pp="28" id="pp"></button><button data-act="fwd" aria-label="Forward one part">${I.fwd}</button></div><div class="lo"><button class="ask" data-act="ask">${I.ai} Ask questions</button><button class="ap" role="switch" data-act="auto"><i></i>Autoplay</button></div></div></section>`,
};
const MAPS = { explore: () => ({ k: .742, top: 116, bot: 150, at: [783, 496] }), ready: () => ({ bot: 470 }), navready: () => ({ bot: 300 }), navigating: () => ({ bot: 122 }), arrived: () => ({ bot: 122 }), tour: () => ({ bot: 289 }) };
const AFTER = {
  splash: () => later(() => act.enter(), 2600),
  curating: () => later(() => go('home', true), 2500),
  connecting: () => later(() => { S.connected = true; if (S.away) { S.me = ROUTE[0]; go('navready', true); } else { S.me = EX[0].at; go('ready', true); } }, 2400),
  ready: () => M.route(ROUTE.slice(-3)), navready: () => M.route(ROUTE), arrived: () => { M.route(ROUTE); later(() => sheet(`<button class="ic x" data-act="close" aria-label="Close">${I.x}</button><div><h2 class="t">Start audio now.</h2><p style="margin-top:16px">Walk at your own pace. The audio automatically plays, pauses, and continues as you move through the museum.</p></div><button class="btn" data-act="audio">${I.hp} Start audio</button>`), 700); },
  navigating: () => { M.route(ROUTE); S.me = ROUTE[0]; const iv = setInterval(() => { const m = $('#mtr'); if (!m) return clearInterval(iv); const left = Math.max(0, Math.round((EX[0].at[0] - S.me[0]) / 455 * 35) * 10); m.textContent = left + ' mtr'; $('#stp').textContent = Math.round(left * 1.34 / 10) * 10 + ' steps'; }, 150); move(ROUTE, 6500, () => { if (S.scr === 'navigating') { S.away = false; go('arrived', true); } }); },
  tour: () => { M.route(S.walking !== null ? between(S.i, S.walking) : null); $('#seek').oninput = e => seek(e.target.value / 1000); center(true); },
};
function go(n, swap) {
  timers.forEach(clearTimeout); timers = []; $('#toast').classList.remove('on'); closeO(); if (S.walking === null) mv++;
  if (S.scr && !swap && S.scr !== n) S.stack.push(S.scr);
  S.scr = n; app.innerHTML = `<div class="scr">${V[n]()}</div>`;
  if (MAPS[n]) M.mount(MAPS[n]()); AFTER[n]?.(); sync(); note(); app.focus({ preventScroll: true });
}

/* ---------- keep everything in step ---------- */
const bar = () => { const f = frac() * 100; $$('[data-bar]').forEach(e => e.style.width = f + '%'); const s = $('#seek'); if (s && document.activeElement !== s) s.value = f * 10; if (s) s.style.setProperty('--p', f + '%'); };
let lastI = -1;
function center(now) { const c = $('.cards'), x = $(`[data-ex="${S.i}"]`); if (c && x) c.scrollTo({ left: x.offsetLeft - 30, behavior: now || calm ? 'auto' : 'smooth' }); lastI = S.i; }
function sync() {
  bar(); const w = S.walking !== null, e = EX[S.i];
  $$('[data-pp]').forEach(b => { b.innerHTML = (S.playing ? I.pause : I.play)(+b.dataset.pp); b.setAttribute('aria-label', S.playing ? 'Pause' : 'Play'); b.disabled = w; });
  const mt = $('[data-mt]'); if (mt) { mt.textContent = w ? 'Walking…' : e.t; $('[data-ms]').textContent = w ? 'Next: ' + EX[S.walking].t : 'Best of Rijksmuseum'; $('[data-mimg]').src = `img/${e.img}.webp`; }
  const pl = $('#pl');
  if (pl) {
    pl.classList.toggle('min', S.min); $('.tg', pl).setAttribute('aria-expanded', !S.min);
    $('[data-room]').innerHTML = w ? `<span>Walking to ${EX[S.walking].t}…</span>` : S.min ? `<span>${e.t} · ${e.room}</span>` : `Room 6-8 ${I.r16}`;
    $('.ap').setAttribute('aria-checked', S.auto);
    $$('.ex').forEach((x, i) => {
      const on = i === S.i, p = on && S.playing; x.classList.toggle('on', on); x.classList.toggle('play', p);
      const b = $('.pp', x); b.innerHTML = (p ? I.pause : I.play)(26); b.setAttribute('aria-label', (p ? 'Pause ' : 'Play ') + EX[i].t);
      const open = x.classList.contains('open'), s = EX[i].s;
      $('[data-tx]', x).innerHTML = open ? s.map((l, k) => on && k === S.k ? `<mark>${l}</mark>` : l).join(' ') : (on && (S.playing || S.k) ? `<mark>${s[S.k]}</mark>` : s[0] + ' ' + s[1].slice(0, 74).replace(/[\s,.]+\S*$/, '') + '..');
    });
    $$('.pin').forEach((p, i) => p.classList.toggle('on', i === (w ? S.walking : S.i)));
    if (lastI !== S.i) center();
  }
  $('#simp').textContent = S.tour ? 'You can’t be in the gallery, so walk from here. The audio follows.' : 'Start the audio on the phone first. Then you can walk between exhibits from here.';
  $('#stops').innerHTML = EX.map((x, i) => `<button data-act="walk" data-i="${i}" class="${S.tour && i === (w ? S.walking : S.i) ? 'on' : ''}" ${S.tour && !w ? '' : 'disabled'}>${img(x.img)}<span><b>${x.t}</b><span>${!S.tour ? x.room : w && i === S.walking ? 'Walking…' : i === S.i && !w ? (S.playing ? 'Playing now' : 'You are here') : 'Walk to ' + x.room.toLowerCase()}</span></span></button>`).join('');
  $$('.snd').forEach(b => { b.innerHTML = (S.sound ? I.vol : I.mute) + `<em style="font-style:normal">${S.sound ? 'Voice on' : 'Voice off, captions only'}</em>`; b.setAttribute('aria-pressed', S.sound); b.setAttribute('aria-label', S.sound ? 'Voice on' : 'Voice off, captions only'); });
}
function note() { const n = NOTES[S.scr === 'onprefs' ? 'prefs' : S.scr]; if (n) { $('#nt').textContent = n[0]; $('#nb').textContent = n[1]; } $$('#flows button').forEach(b => b.setAttribute('aria-current', b.dataset.f === S.flow)); $('#flowsel').value = S.flow; }

/* ---------- overlays ---------- */
let back = null, tt;
function overlay(h) { back = document.activeElement; ovl.innerHTML = '<div class="scrim" data-act="close"></div>' + h; $('button:not(.x),input', ovl)?.focus({ preventScroll: true }); }
const sheet = h => overlay(`<div class="sheet" role="dialog" aria-modal="true">${h}</div>`);
function closeO() { if (!ovl.innerHTML) return; ovl.innerHTML = ''; if (back?.isConnected) back.focus({ preventScroll: true }); if (resume) { resume = false; play(); } }
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
let resume = false;
function ask() {
  if (S.walking !== null) return; resume = S.playing; if (S.playing) pause(); const e = EX[S.i];
  overlay(`<div class="sheet qa" role="dialog" aria-modal="true" aria-label="Ask about ${e.t}"><div><button class="ic x" data-act="close" aria-label="Close">${I.x}</button><h3>Ask about ${e.t}</h3></div><div class="log" aria-live="polite"><p class="r">What would you like to know about this painting?</p></div><div class="sug">${e.q.filter(q => q[0]).map(q => `<button data-act="sug">${q[0]}</button>`).join('')}</div><form><input class="in" aria-label="Your question" placeholder="Type a question" autocomplete="off"><button class="ic" aria-label="Send">${I.right}</button></form></div>`);
  $('form', ovl).onsubmit = ev => { ev.preventDefault(); const f = $('.in', ovl), v = f.value.trim(); if (v) { f.value = ''; reply(v); } };
}
function reply(q) {
  const l = $('.log', ovl), add = (c, t) => { const p = document.createElement('p'); p.className = c; p.textContent = t; l.append(p); l.scrollTop = 1e5; return p; };
  add('q', q); const p = add('r', '…'), hit = EX[S.i].q.find(x => x[0] === q) || EX[S.i].q.find(x => x[1].test(q.toLowerCase()));
  setTimeout(() => { p.textContent = hit ? hit[2] : 'This demo only knows a few answers. Try one of the suggestions below.'; l.scrollTop = 1e5; }, 700);
}
function find(q = '') {
  overlay(`<div class="find" role="dialog" aria-modal="true" aria-label="Search"><div class="hd"><button class="ic" data-act="close" aria-label="Back">${I.back}</button><div class="search" style="border:1px solid #888">${I.search}<input class="in" aria-label="Search" placeholder="Search artworks, artists &amp; more" value="${esc(q)}"></div></div><div class="res"></div></div>`);
  const f = $('.in', ovl), draw = () => { const v = f.value.trim().toLowerCase(), r = LIST.filter(a => (a.t + ' ' + a.sub).toLowerCase().includes(v)); $('.res', ovl).innerHTML = r.length ? r.map(a => `<button data-act="${a.i === undefined ? 'other' : 'art'}" data-i="${a.i}">${img(a.img)}<span><b>${a.t}</b><span>${a.sub}</span></span></button>`).join('') : '<p class="mut" style="padding:20px;text-align:center">Nothing found. Try “Rembrandt” or “Swan”.</p>'; };
  f.oninput = draw; draw(); f.focus({ preventScroll: true });
}

/* ---------- actions ---------- */
function begin(i = 0, auto = true) { S.tour = true; S.auto = auto; S.i = i; S.k = 0; S.t = 0; S.me = EX[i].at; }
const act = {
  enter: () => S.scr === 'splash' && go(S.flow === 'return' ? 'home' : 'welcome', true),
  to: d => go(d.to), back: () => { const p = S.stack.pop(); if (S.scr === 'tour') { S.stack = []; return go('home', true); } go(p && p !== 'connecting' ? p : 'home', true); },
  skip: () => { S.stack = []; go('home', true); },
  tab: d => { if (S.scr !== d.to) { S.stack = []; go(d.to, true); } },
  pref: (d, b) => { S.prefs.has(d.p) ? S.prefs.delete(d.p) : S.prefs.add(d.p); b.setAttribute('aria-pressed', S.prefs.has(d.p)); const n = $('#pn'); if (n) n.hidden = !S.prefs.size; else toast('Preferences saved'); },
  lang: () => toast('This demo is in English only'), other: () => toast('Not in this demo. Try The Milkmaid'),
  start: () => { if (S.tour) return go('tour'); S.away = false; if (S.flow !== 'return') setFlow('core'); if (S.connected) { begin(); S.min = true; go('tour'); later(() => { S.min = false; sync(); }, 1200); } else go('connect'); },
  exploring: () => { if (S.tour) return go('tour'); if (S.connected) return act.start(); S.away = true; setFlow('navigate'); go('connect'); },
  art: d => { const i = +d.i; if (S.tour) { if (S.scr !== 'tour') go('tour'); return walkTo(i); } if (S.connected) { begin(i); S.min = false; go('tour'); } else { closeO(); act.start(); } },
  bt: () => overlay(`<div class="alert" role="alertdialog" aria-modal="true" aria-label="Bluetooth permission"><div><h3>RijksApp would like to use your Bluetooth</h3><p>We need Bluetooth to discover, connect and share information with other nearby devices.</p></div><footer><button data-act="nobt">Don’t Allow</button><button data-act="allow">OK</button></footer></div>`),
  allow: () => go('connecting'),
  nobt: () => { closeO(); sheet(`<button class="ic x" data-act="close" aria-label="Close">${I.x}</button><h2 class="t">Start tour without autoplay</h2>${tourline()}<button class="btn" data-act="manual">${I.hp} Start audio</button>`); },
  manual: () => { begin(0, false); S.min = false; go('tour'); play(); },
  audio: () => { begin(); S.min = true; S.stack = []; go('tour'); play(); later(() => { S.min = false; sync(); }, 1500); },
  walkstart: () => go('navigating'), stopnav: () => { S.stack = []; S.away = false; go('home', true); },
  opentour: () => go('tour'), toggle: () => S.playing ? pause() : play(),
  min: () => { S.min = !S.min; sync(); if (S.min) toast('Tap a painting on the map to walk there'); },
  card: d => +d.i === S.i ? act.toggle() : walkTo(+d.i), walk: d => { if (S.tour) { if (S.scr !== 'tour') go('tour'); walkTo(+d.i); } },
  more: (d, b) => { const o = b.closest('.ex').classList.toggle('open'); b.setAttribute('aria-expanded', o); $('span', b).textContent = o ? 'Show less' : 'Read more'; sync(); },
  rew: () => { if (S.walking !== null) return; if (S.k) S.k--; S.t = 0; if (S.playing) say(); sync(); },
  fwd: () => { if (S.walking !== null) return; if (S.k < EX[S.i].s.length - 1) { S.k++; S.t = 0; if (S.playing) say(); sync(); } else finished(); },
  auto: () => { if (!S.auto) { S.auto = true; toast('Autoplay is on'); return sync(); } overlay(`<div class="dlg" role="dialog" aria-modal="true" aria-label="Turn off Autoplay?"><button class="ic x" data-act="close" aria-label="Close">${I.x}</button><h3>Turn off Autoplay?</h3><p>You can turn on the option anytime</p><div class="two"><button class="btn m" data-act="autooff">Turn off</button><button class="btn m o" data-act="close">Cancel</button></div></div>`); },
  autooff: () => { S.auto = false; closeO(); sync(); }, ask, sug: (d, b) => reply(b.textContent), find: d => find(d.q), close: closeO,
  sound: () => { S.sound = !S.sound; if (S.playing) S.sound ? say() : hush(); sync(); },
  flow: d => flow(d.f),
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) act[b.dataset.act](b.dataset, b); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeO(); });

const setFlow = f => { S.flow = f; history.replaceState(null, '', '#' + f); };
function flow(f) {
  mv++; resume = false; hush(); Object.assign(S, { flow: f, stack: [], tour: false, playing: false, walking: null, auto: true, i: 0, k: 0, t: 0, min: false, away: f === 'navigate', connected: f === 'return', me: [783, 496] });
  if (f === 'onboarding') S.prefs.clear();
  history.replaceState(null, '', '#' + f); S.scr = ''; go({ onboarding: 'splash', core: 'home', navigate: 'explore', return: 'splash' }[f]);
}
$('#flows').innerHTML = FLOWS.map(f => `<li><button data-act="flow" data-f="${f[0]}"><b>${f[1]}</b><span>${f[2]}</span></button></li>`).join('');
$('#flowsel').innerHTML = FLOWS.map(f => `<option value="${f[0]}">${f[1]}</option>`).join('');
$('#flowsel').onchange = e => flow(e.target.value);

function fit() {
  const small = innerWidth <= 760, h = small ? innerHeight - 48 : innerHeight - 56, r = document.documentElement.style;
  K = small ? innerWidth / 402 : Math.min(1.1, h / 874); const ph = small ? h / K : 874;
  r.setProperty('--k', K); r.setProperty('--ph', ph + 'px'); r.setProperty('--fw', 402 * K + 'px'); r.setProperty('--fh', ph * K + 'px');
}
addEventListener('resize', fit); fit();
addEventListener('pagehide', hush);
const h = location.hash.slice(1); flow(FLOWS.some(f => f[0] === h) ? h : 'onboarding');
})();
