/* Video-led hotel discovery: interactive demo. Concept & design: Anand.
   Screens restyled for the portfolio; photos stand in for hotel videos. */
(() => {
'use strict';
const ic = {
 back:'<path d="M15 18l-6-6 6-6"/>', pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
 bed:'<path d="M3 18v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 14h18M3 18v2M21 18v2"/>', video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>', map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>', home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
 play:'<path d="M8 5l11 7-11 7z"/>', ticket:'<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>', chat:'<path d="M5 18l-1 3 4-2h9a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>', down:'<path d="M6 9l6 6 6-6"/>', share:'<path d="M12 15V4M7 9l5-5 5 5M5 14v5h14v-5"/>', chevR:'<path d="M9 6l6 6-6 6"/>',
 fwd:'<path d="M9 18l6-6-6-6"/>', tabsI:'<rect x="5" y="5" width="14" height="14" rx="3"/>', more:'<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
 reload:'<path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/>', deal:'<path d="M20 12l-8 8-8-8V4h8z"/><circle cx="8.5" cy="8.5" r="1.3"/>', cur:'<path d="M12 4v16M16 7H10a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 1 0 5H8"/>',
 help:'<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 16.5v.1"/>', like:'<path d="M7 21H4V10h3M7 10l4-7a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 16.6 21H7z"/>',
 globe:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 3 2.5 13 0 16M12 4c-2.5 3-2.5 13 0 16"/>', coffee:'<path d="M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>'
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const I = (n, s = 18, extra = '') => `<svg class="i" viewBox="0 0 24 24" style="width:${s}px;height:${s}px;${extra}" aria-hidden="true">${ic[n]}</svg>`;
const dots = (n = 5, lt = false) => `<span class="dots ${lt ? 'lt' : ''}" role="img" aria-label="${n} out of 5">${Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? '' : 'off'}"></i>`).join('')}</span>`;
/* ---------- content (all from the case study screens) ---------- */
const HOTELS = [
  { id: 'harbour', name: 'Harbour Light Resort', loc: 'Jumeirah · 2.1 km', img: 'resort', perk: 'Breakfast included', x: 64, y: 34 },
  { id: 'linden', name: 'The Linden House', loc: 'Old Town · 0.8 km', img: 'street', perk: 'Free cancellation', x: 36, y: 18 },
  { id: 'skyline', name: 'Skyline Waters Hotel', loc: 'Marina · 3.0 km', img: 'pool', perk: 'Breakfast included', x: 26, y: 46 },
  { id: 'palm', name: 'Palm Row Suites', loc: 'Downtown · 1.4 km', img: 'room', perk: 'Breakfast included', x: 74, y: 54 },
];
const FEED = [
  { name: 'Coral Lagoon Villas', img: 'walkway', offer: '20% off + free travel cover', head: 'Walk the jetty as the sun goes down', place: 'Maldives', ask: 'What can I do around here?' },
  { name: 'Harbour Light Resort', img: 'resort', offer: '20% off', head: 'Sunset from a pool above the bay', place: 'Dubai', ask: 'Is it good for families?' },
  { name: 'Skyline Waters Hotel', img: 'pool', offer: '15% off', head: 'Swim with the skyline at your feet', place: 'Dubai', ask: 'How far is it from the airport?' },
];
const GALLERY = ['street', 'pool', 'bath', 'room', 'sail', 'tower'];
const FLOWS = [
  ['search', 'Search to Top picks', 'Landing page, search, loading, results'],
  ['top', 'Browse Top picks', 'Video cards, reviews, gallery, the end of the list'],
  ['views', 'Switch views', 'Top picks, List and Map side by side'],
  ['feed', 'Inspiration first', 'The Variant: open on a full-screen video feed'],
];
const NOTES = {
  explore: ['The existing landing page', 'This is the Control in the Inspiration-first experiment. Tap the search field to look for a stay, or Discover to see the video feed.'],
  search: ['Search stays as it was', 'The booking platform already existed. The project started at the results, so search is kept as it is.'],
  loading: ['A short, considered wait', 'A light loader, then a skeleton in the card’s shape, so the move into results feels calm.'],
  top: ['Top picks: a third view', 'Next to List and Map, not instead of them. Each card leads with video; name, rating, offer and price stay on the card. Scroll the list.'],
  list: ['The familiar List view', 'Still one tap away. Coupon, price and perks are where people expect them.'],
  map: ['Map, unchanged in spirit', 'Prices sit on the map. Tap a pin to see the stay.'],
  feed: ['Inspiration first (Variant)', 'The site opens on a full-screen vertical video feed. Swipe or scroll for the next stay. Hotel details and a booking action sit right on the video.'],
  reviews: ['Reviews in an overlay', 'Ratings by category and review filters, without leaving the results.'],
  gallery: ['More photos and videos', 'The Gallery button opens the rest of the media in place.'],
  end: ['The end of the curated set', 'Top picks is short on purpose. At the end, one clear way back to every hotel.'],
};

/* ---------- state ---------- */
const S = { scr: 'explore', ovl: null, mapSel: 0, brand: 'A', flow: 'search', timer: null };
const app = $('#app'), ovl = $('#ovl'), phone = $('#phone');
const status = (dark) => `<div class="status"${dark ? ' style="background:transparent;color:#fff"' : ''}><span>9:41</span><span class="bars"><i style="height:5px"></i><i style="height:8px"></i><i style="height:11px"></i><span class="bat" style="margin-left:6px"><b></b></span></span></div>`;
const tabs = (on) => `<div class="tabs" role="tablist" aria-label="Results view">
  <button type="button" role="tab" class="tab ${on === 'top' ? 'on' : ''}" aria-selected="${on === 'top'}" data-go="top">${I('video', 17)}Top picks <span class="new">New</span></button>
  <button type="button" role="tab" class="tab ${on === 'list' ? 'on' : ''}" aria-selected="${on === 'list'}" data-go="list">${I('list', 17)}List</button>
  <button type="button" role="tab" class="tab ${on === 'map' ? 'on' : ''}" aria-selected="${on === 'map'}" data-go="map">${I('map', 17)}Map</button>
  <button type="button" class="sf" data-toast="Filters work as they already did on the platform.">${I('sliders', 17)}Filters</button></div>`;
const header = (on) => `<div class="hdr"><div class="hdr-row"><button type="button" class="back" aria-label="Back to search" data-go="search">${I('back', 18)}</button>
  <button type="button" class="qpill" data-go="search">${I('pin', 16)}<b>Dubai</b><span class="sep"></span>Dec 15–17<span class="sep"></span>${I('user', 15)}2</button><span class="cur" aria-label="Currency">$</span></div>${tabs(on)}</div>`;
const browser = () => `<div class="browser" aria-hidden="true">${I('back', 22)}${I('fwd', 22)}<span class="url">partner-hotels</span>${I('share', 20)}${I('more', 22)}</div>`;
const price = () => `<div class="price"><s>$1,636</s><b>$1,391</b><span class="per">per night · incl. taxes</span></div>`;
const vcard = (h, i) => `<article class="vcard" data-i="${i}" aria-label="${h.name}"><div class="media" style="background-image:url(img/${h.img}.webp)"></div>
  <div class="vtop"><div class="vname">${h.name}</div><div class="vmeta">${dots(5, true)}<span>${I('pin', 13)} ${h.loc}</span></div>
  <button type="button" class="vmeta scoreBtn" data-ovl="reviews" style="margin-top:10px"><span class="score" style="background:#fff;color:var(--p)">8.3<small>/10</small></span><span>Very good · 256 reviews ›</span></button></div>
  <div class="vbot"><div class="vrow"><span class="offer">20% off</span>${price()}</div>
  <div class="vact"><button type="button" class="ghost" data-ovl="gallery">${I('img', 16)} Gallery</button><button type="button" class="btn" data-toast="See availability continues into the existing hotel page and booking flow, which wasn’t part of this project.">See availability ${I('arrow', 16)}</button></div>
  <div class="pager" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div></div></article>`;
const lcard = (h) => `<article class="lcard"><div class="ph" style="background-image:url(img/${h.img}.webp)"></div><div class="bd"><div class="lname">${h.name}</div>${dots(5)}
  <div class="lmeta">${I('pin', 13)} ${h.loc}</div><button type="button" class="lmeta" data-ovl="reviews"><span class="score">8.3<small>/10</small></span> Very good · 256</button><div class="perk">${I('coffee', 13)} ${h.perk}</div>
  <div class="lprice"><div class="chips"><span class="chip">Coupon applied</span><span class="chip solid">20% off</span></div><s>$1,636</s><b>$1,391</b><span class="per">per night · incl. taxes</span><span class="deal">Limited-time deal</span></div></div></article>`;
const endcard = () => `<section class="endcard" id="endcard" style="margin-top:16px"><div class="views" aria-hidden="true"><div><i></i><i style="width:60%"></i></div><div class="on"><i></i><i></i><i></i></div><div style="align-items:center;justify-content:center">${I('pin', 26, 'color:var(--p)')}</div></div>
  <h3>You've seen all our Top picks</h3><p>Switch to the list to browse every available hotel.</p><button type="button" class="btn" data-go="list">Show all hotels</button></section>`;
const bnav = (items, on) => `<nav class="bnav" aria-label="Main">${items.map(([n, l, go, t]) => l === 'fab'
  ? `<button type="button" aria-label="Search" data-go="${go}"><span class="fab">${I(n, 22)}</span></button>`
  : `<button type="button" class="${l === on ? 'on' : ''}" ${go ? `data-go="${go}"` : `data-toast="${t}"`}>${I(n, 22, l === on && n === 'play' ? 'fill:currentColor' : '')}${l}</button>`).join('')}<span class="homebar"></span></nav>`;
const OUT = 'This part of the site wasn’t part of the project, so it isn’t in the demo.';

const SCREENS = {
  explore: () => `<div class="scr" style="background:#fff"><div class="scroll" style="padding-bottom:96px">${status()}
    <div class="hero" style="background-image:url(img/hills.webp)"><div class="lhdr"><span>Partner</span><span style="display:flex;gap:16px">${I('search', 20)}${I('cur', 20)}</span></div>
    <div class="htitle">Flat deal: extra 10% off top hotels<div class="hcoupon"><span>Use partner coupon</span><span style="text-decoration:underline;font-weight:500">T&amp;Cs apply</span></div></div></div>
    <button type="button" class="search" data-go="search" style="width:calc(100% - 32px)">${I('search', 18)} Find your next hotel</button>
    <div class="sect"><div class="tag">Island escapes</div><h3>Turquoise water, quiet luxury</h3><div class="hrow" style="overflow-x:auto;scrollbar-width:none"><div style="background-image:url(img/sail.webp)"><span class="offer">20% off</span></div><div style="background-image:url(img/pool.webp)"><span class="offer">15% off</span></div><div style="background-image:url(img/tower.webp)"><span class="offer">10% off</span></div></div></div></div>
    ${bnav([['home', 'Explore', 'explore'], ['play', 'Discover', 'feed'], ['ticket', 'Trips', '', OUT], ['spark', 'Assistant', '', OUT], ['chat', 'Help', '', OUT]], 'Explore')}</div>`,
  search: () => `<div class="scr" style="background:#fff">${status()}<div class="hdr"><div class="hdr-row"><button type="button" class="back" aria-label="Back" data-go="explore">${I('back', 18)}</button><b style="font-size:17px">Search stays</b></div></div>
    <div class="scroll" style="padding:18px 16px"><button type="button" class="field">${I('pin', 18)}<span><small>Destination</small>Dubai, United Arab Emirates</span></button>
    <button type="button" class="field">${I('cal', 18)}<span><small>Dates</small>Sun, Dec 15 – Tue, Dec 17</span></button>
    <button type="button" class="field">${I('user', 18)}<span><small>Guests</small>2 adults, 1 room</span></button>
    <button type="button" class="btn" data-go="loading" style="width:100%;margin-top:6px">${I('search', 18)} Search</button>
    <p style="margin:26px 0 6px;font-weight:650">Recently viewed</p>${HOTELS.slice(0, 2).map(h => `<div class="recent"><img src="img/${h.img}.webp" alt=""><span><b>${h.name}</b><br><span class="muted" style="font-size:12.5px">${h.loc}</span></span></div>`).join('')}</div></div>`,
  loading: () => `<div class="scr">${status()}${header('top')}<div class="scroll"><div class="loader" style="position:relative;top:auto;left:auto;right:auto;margin:90px 40px 0"><span class="ring" style="animation:spin 1s linear infinite"></span><div style="font-size:15px;color:#4a4f4c">Finding your perfect stay…</div></div></div>${browser()}</div>`,
  skeleton: () => `<div class="scr">${status()}${header('top')}<div class="scroll content"><div class="sk" style="height:18px;width:60%;margin-bottom:14px"></div>
    <div style="background:#fff;border-radius:22px;height:600px;padding:18px;position:relative"><div class="sk" style="height:20px;width:80%"></div><div class="sk" style="height:14px;width:55%;margin-top:10px"></div><div class="sk" style="height:22px;width:35%;margin-top:14px;border-radius:999px"></div>
    <div style="position:absolute;left:18px;right:18px;bottom:18px;display:flex;gap:10px"><div class="sk" style="height:44px;width:100px;border-radius:999px"></div><div class="sk" style="height:44px;flex:1;border-radius:999px"></div></div></div></div>${browser()}</div>`,
  top: () => `<div class="scr">${status()}${header('top')}<div class="scroll content" id="sc"><div class="h-sm">Top picks in Dubai <span class="muted" style="font-weight:500">· ${HOTELS.length} stays</span></div>
    ${HOTELS.map(vcard).join('')}${endcard()}</div>${browser()}</div>`,
  list: () => `<div class="scr">${status()}${header('list')}<div class="scroll content"><div class="h-sm">214 stays in Dubai</div>${[HOTELS[3], HOTELS[2], HOTELS[0], HOTELS[1]].map(lcard).join('')}</div>${browser()}</div>`,
  map: () => `<div class="scr">${status()}${header('map')}<div class="scroll" style="position:relative;overflow:hidden"><div class="mapbg"><span class="water"></span></div>
    ${HOTELS.map((h, i) => `<button type="button" class="pin ${i === S.mapSel ? 'on' : ''}" style="left:${h.x}%;top:${h.y}%" data-pin="${i}" aria-label="${h.name}, $1,391">$1,391</button>`).join('')}
    <div class="mapcardb">${lcard(HOTELS[S.mapSel])}</div></div>${browser()}</div>`,
  feed: () => `<div class="scr dark" style="background:#000"><div class="feedwrap" id="fw">${FEED.map((f, i) => `<section class="slide" data-i="${i}" aria-label="${f.name}"><div class="media" style="background-image:url(img/${f.img}.webp)"></div>
    <div class="frail"><button type="button" data-toast="${OUT}"><span>${I('spark', 22)}</span>Ask</button><button type="button" data-toast="Sharing wasn’t part of this project." style="margin-top:18px"><span>${I('share', 20)}</span>Share</button></div>
    <div class="fbody"><div class="fhotel">${f.name} ${dots(5, true)}</div><span class="offer">${f.offer}</span><div class="fhead">${f.head}</div><div style="font-size:13px;opacity:.85;display:flex;gap:6px;align-items:center">${I('pin', 13)} ${f.place}</div>
    <button type="button" class="ask" data-toast="${OUT}">${I('spark', 15)} ${f.ask} <span style="margin-left:auto">${I('chevR', 14)}</span></button></div>
    <div class="fcta"><button type="button" class="btn light" style="height:48px;width:100%" data-go="loading">Book this stay ${I('arrow', 16)}</button></div></section>`).join('')}</div>
    <div class="feedtop">${status(true)}</div><p class="swipehint" id="hint">Swipe up for the next stay</p>
    ${bnav([['play', 'Discover', 'feed'], ['ticket', 'Trips', '', OUT], ['search', 'fab', 'search'], ['spark', 'Assistant', '', OUT], ['chat', 'Help', '', OUT]], 'Discover')}</div>`,
};

const OVERLAYS = {
  reviews: () => `<div class="dim" data-close></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Reviews"><div class="sh"><h2>Reviews</h2><button type="button" class="x" data-close aria-label="Close">${I('x', 16)}</button></div>
    <div style="display:flex;align-items:center;gap:10px"><span class="score" style="font-size:16px;padding:5px 12px">8.3<small>/10</small></span><b>Very good</b><span class="muted">· 256 reviews</span></div>
    ${['Cleanliness', 'Room quality', 'Food and drink', 'Location'].map(t => `<div class="bar"><div class="t"><span>${t}</span><span>7.3</span></div><div class="tr"><b></b></div></div>`).join('')}
    <div class="ai">${I('spark', 14)} Summarised from 41 guest reviews with AI.</div>
    <h4 style="margin-bottom:12px">Filter reviews</h4><div class="flt"><div><label>Traveller type</label><div class="sel">All ${I('down', 16)}</div></div><div><label>Language</label><div class="sel">All ${I('down', 16)}</div></div></div>
    <div class="fchips">${['Local travellers', 'Service', 'Location', 'Comfort', 'Cleanliness'].map((c, i) => `<button type="button" class="${i ? '' : 'on'}" aria-pressed="${!i}" data-chip>${c}</button>`).join('')}</div></div>`,
  gallery: () => `<div class="dim" data-close></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Gallery" style="padding-bottom:0"><div class="sh"><h2>Gallery</h2><button type="button" class="x" data-close aria-label="Close">${I('x', 16)}</button></div>
    <div class="gal">${GALLERY.map((g, i) => `<div class="${i === 0 ? 'tall' : i === 5 ? 'wide' : ''}" style="background-image:url(img/${g}.webp)"></div>`).join('')}</div></div>`,
};

/* ---------- render ---------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function note(k) { const n = NOTES[k] || NOTES.top; $('#nt').textContent = n[0]; $('#nb').textContent = n[1]; }
function go(scr) {
  clearTimeout(S.timer); closeOvl(true);
  S.scr = scr; app.innerHTML = SCREENS[scr]();
  note(scr === 'skeleton' ? 'loading' : scr);
  if (scr === 'loading') S.timer = setTimeout(() => go('skeleton'), 1100);
  if (scr === 'skeleton') S.timer = setTimeout(() => go('top'), 900);
  if (scr === 'top') watchCards();
  if (scr === 'feed') watchFeed();
  app.focus({ preventScroll: true });
}
function openOvl(k) { S.ovl = k; ovl.innerHTML = OVERLAYS[k](); note(k); setTimeout(() => ovl.querySelector('.x')?.focus(), 50); }
function closeOvl(silent) { if (!S.ovl) return; S.ovl = null; ovl.innerHTML = ''; if (!silent) note(S.scr); }
function watchCards() {
  const sc = $('#sc'); if (!sc) return;
  const cards = $$('.vcard', sc), end = $('#endcard', sc);
  const upd = () => {
    const mid = sc.getBoundingClientRect().top + sc.clientHeight * .45;
    let best = null, d = 1e9;
    cards.forEach(c => { const r = c.getBoundingClientRect(); const dd = Math.abs((r.top + r.bottom) / 2 - mid); if (dd < d) { d = dd; best = c; } });
    cards.forEach(c => c.classList.toggle('playing', c === best));
    const er = end.getBoundingClientRect(); const sr = sc.getBoundingClientRect();
    if (!S.ovl) note(er.top < sr.bottom - 120 ? 'end' : 'top');
  };
  sc.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();
}
function watchFeed() {
  const fw = $('#fw'); const slides = $$('.slide', fw);
  const upd = () => { const i = Math.round(fw.scrollTop / 896); slides.forEach((s, j) => s.classList.toggle('playing', j === i)); if (fw.scrollTop > 40) $('#hint')?.remove(); };
  fw.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();
}
const FLOWSTART = { search: 'explore', top: 'top', views: 'list', feed: 'feed' };
function flow(k) { S.flow = k; $$('#flows button').forEach(b => b.setAttribute('aria-current', String(b.dataset.flow === k))); $('#flowsel').value = k; go(FLOWSTART[k]); }
function brand(b) { S.brand = b; phone.classList.remove('A', 'B'); phone.classList.add(b); $$('.seg button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.brand === b))); }

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-close]'); if (!t) return;
  if (t.dataset.flow) return flow(t.dataset.flow);
  if (t.dataset.brand) return brand(t.dataset.brand);
  if (t.hasAttribute('data-close')) return closeOvl();
  if (t.dataset.ovl) return openOvl(t.dataset.ovl);
  if (t.hasAttribute('data-chip')) { t.classList.toggle('on'); t.setAttribute('aria-pressed', String(t.classList.contains('on'))); return; }
  if (t.dataset.pin) { S.mapSel = +t.dataset.pin; return go('map'); }
  if (t.dataset.go) return go(t.dataset.go);
  if (t.dataset.toast) return toast(t.dataset.toast);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.ovl) closeOvl(); });

/* ---------- setup ---------- */
$('#flows').innerHTML = FLOWS.map(([k, t, s], i) => `<li><button type="button" data-flow="${k}"><i>0${i + 1}</i><b>${t}</b><span>${s}</span></button></li>`).join('');
$('#flowsel').innerHTML = FLOWS.map(([k, t]) => `<option value="${k}">${t}</option>`).join('');
$('#flowsel').addEventListener('change', e => flow(e.target.value));
function fit() {
  const narrow = innerWidth <= 980; const pad = 32;
  const k = Math.min(1, (innerHeight - (narrow ? 76 + 90 : 72 + 24) - pad) / 896, (innerWidth - (narrow ? 24 : 680)) / 414 || 1);
  const kk = Math.max(.45, k);
  phone.style.setProperty('--k', kk); $('#fit').style.setProperty('--fw', 414 * kk + 'px'); $('#fit').style.setProperty('--fh', 896 * kk + 'px');
}
addEventListener('resize', fit); fit();
flow('search');

})();
