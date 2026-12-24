/* Questline — interactive demo of an AI-assisted self-serve DSP concept.
   Concept & design: Anand. All data is fictional and generated in the browser. */
(() => {
'use strict';

/* ---------- icons & small helpers ---------- */
const I = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  camp:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  report:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  back:'<path d="M19 12H5M11 18l-6-6 6-6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  pause:'<path d="M9 5v14M15 5v14"/>',
  play:'<path d="M7 5v14l12-7z"/>',
  edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="16.5" cy="13.5" r="1.2"/>',
  swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  heart:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
  repeat:'<path d="M17 2l3 3-3 3M3 11V9a4 4 0 0 1 4-4h13M7 22l-3-3 3-3M21 13v2a4 4 0 0 1-4 4H4"/>',
  coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  alert:'<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',
  dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  android:'<path d="M5 16V11a7 7 0 0 1 14 0v5zM8 5 6.5 3M16 5l1.5-2"/><circle cx="9.5" cy="10.5" r=".6"/><circle cx="14.5" cy="10.5" r=".6"/>',
  apple:'<path d="M16.5 13c0-2.4 2-3.4 2-3.4-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.8-3.1-.8C6.9 8 5 9.4 5 12.4 5 16 7.6 20 9.2 20c.9 0 1.5-.6 2.6-.6s1.6.6 2.6.6c1.6 0 3.1-3 3.4-4.1-1.3-.6-1.3-2.2-1.3-2.9zM14.2 6.2c.6-.8 1.1-1.8 1-2.7-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.7-1 2.6 1 .1 2-.5 2.6-1.2z"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  rocket:'<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.8-.9.8-2.3-.1-3.1a2.2 2.2 0 0 0-2.9.1zM12 15l-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/>',
  reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
};
const ic = (n, s=18, w=1.8) => n==='apple'
  ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${I[n]}</svg>`
  : `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const SPARK = `<svg class="spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9zM5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7z"/></svg>`;
const MARK = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 5.5v13l11-6.5z" fill="#fff"/><circle cx="18.5" cy="5.5" r="2.2" fill="#FFD36B"/></svg>`;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum = a => a.reduce((x,y)=>x+y,0);
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const fmtInt = n => Math.round(n).toLocaleString('en-US');
const fmtMoney = (n, d) => '$' + (d===undefined ? (n>=100 ? fmtInt(n) : n.toFixed(2)) : n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}));
const fmtX = n => n.toFixed(1)+'x';
const fmtPct = (n,d=0) => n.toFixed(d)+'%';
const pctChange = (a,b) => b ? (a-b)/b*100 : 0;
function deltaPill(p, {invert=false, unit='%', d=1, suffix=''}={}){
  const good = invert ? p<0 : p>0;
  if (Math.abs(p) < (unit==='%'?0.5:0.05)) return `<span class="delta flat">Flat${suffix}</span>`;
  return `<span class="delta ${good?'up':'down'}">${p>0?'↑':'↓'} ${Math.abs(p).toFixed(d)}${unit}${suffix}</span>`;
}

/* ---------- dates ---------- */
const TODAY = new Date(); TODAY.setHours(12,0,0,0);
const dayDate = off => { const d = new Date(TODAY); d.setDate(d.getDate()+off); return d; };
const fmtDay = (off, o={day:'numeric',month:'short'}) => dayDate(off).toLocaleDateString('en-GB', o);
const wk = off => dayDate(off).toLocaleDateString('en-GB',{weekday:'short'});
const H = 60; // days of history

/* ---------- seeded random ---------- */
function rng(seed){ let s = seed>>>0; return () => { s = (s*1664525 + 1013904223)>>>0; return s/4294967296; }; }
const hash = str => [...str].reduce((h,c)=>(h*31 + c.charCodeAt(0))>>>0, 7);

/* ---------- static data ---------- */
const APPS = {
  fruit:{name:'Fruit Smash 2025', genre:'Match-3 puzzle', cls:'fruit'},
  space:{name:'Star Drifter', genre:'Sci-fi shooter', cls:'space'},
  tile:{name:'Tile Tales', genre:'Tile puzzle', cls:'puzzle'},
};
const CREATIVES = {
  fh:{name:'Video_FantasyHero_15s', type:'Video', art:'t1', app:'fruit', ctr:3.8, cvr:26},
  fr:{name:'Playable_FruitRush', type:'Playable', art:'t5', app:'fruit', ctr:4.2, cvr:31},
  gold:{name:'Video_GoldenCombo_30s', type:'Video', art:'t6', app:'fruit', ctr:3.1, cvr:22},
  hp:{name:'Holiday_Promo_V1', type:'Banner', art:'t4', app:'fruit', ctr:1.9, cvr:14, fatigue:18},
  ss:{name:'Banner_SciFiSpaceship', type:'Banner', art:'t2', app:'space', ctr:2.9, cvr:21},
  nebula:{name:'Video_NebulaChase_15s', type:'Video', art:'t7', app:'space', ctr:3.4, cvr:24},
  m3:{name:'Interstitial_Match3', type:'Interstitial', art:'t3', app:'tile', ctr:2.6, cvr:18},
  cozy:{name:'Banner_CozyTiles', type:'Banner', art:'t8', app:'tile', ctr:2.2, cvr:17},
};
// What a player from each market is typically worth to these games (7-day ROAS, D7 retention) and what an install costs.
const GEO = {
  'USA':{flag:'us', roas:2.6, d7:15, cpi:1.45}, 'Canada':{flag:'ca', roas:3.1, d7:17, cpi:1.25},
  'UK':{flag:'uk', roas:2.2, d7:14, cpi:1.10}, 'Germany':{flag:'de', roas:2.0, d7:16, cpi:0.95},
  'France':{flag:'fr', roas:1.8, d7:14, cpi:0.85}, 'Spain':{flag:'es', roas:1.6, d7:13, cpi:0.70},
  'Japan':{flag:'jp', roas:2.9, d7:18, cpi:1.80}, 'South Korea':{flag:'kr', roas:2.5, d7:15, cpi:1.60},
  'Brazil':{flag:'br', roas:1.2, d7:8, cpi:0.17}, 'Mexico':{flag:'mx', roas:1.3, d7:9, cpi:0.22},
  'India':{flag:'in', roas:1.1, d7:7, cpi:0.09}, 'Philippines':{flag:'ph', roas:1.5, d7:10, cpi:0.20},
  'Thailand':{flag:'th', roas:1.4, d7:10, cpi:0.24}, 'Indonesia':{flag:'id', roas:1.3, d7:9, cpi:0.18},
  'Vietnam':{flag:'vn', roas:1.3, d7:9, cpi:0.20},
};
// How a "Global" campaign's installs spread across markets.
const GLOBAL_MIX = {'India':.24,'Brazil':.18,'USA':.14,'Philippines':.1,'Indonesia':.08,'Mexico':.06,'Germany':.05,'Canada':.04,'UK':.04,'Thailand':.04,'France':.03};
const AGES = [
  {k:'18–24', a:[18,24], roas:2.0, d7:14, share:38},
  {k:'25–34', a:[25,34], roas:2.4, d7:13, share:34},
  {k:'35–44', a:[35,44], roas:1.7, d7:10, share:19},
  {k:'45+',   a:[45,65], roas:1.3, d7:8,  share:9},
];
const MONTHLY_BUDGET = 4000;
const TEMPLATES = [
  {id:'global', name:'Global Launch', icon:'globe', tone:['#E7F7FA','var(--cyan)'], desc:'Best for a brand-new game going live worldwide', cat:'Launch', rec:true,
   d:{obj:'Installs', loc:'Global', countries:[], excl:['Japan','South Korea'], age:[18,44], plat:{Android:true,iOS:true}, budget:20, days:14}, cr:'1 vid · 1 img'},
  {id:'regional', name:'Regional Boost', icon:'target', tone:['#F0EEFF','var(--brand)'], desc:'Push installs in markets that already convert', cat:'Growth',
   d:{obj:'Installs', loc:'Countries', countries:['USA','Canada'], excl:[], age:[25,44], plat:{Android:true,iOS:true}, budget:40, days:14}, cr:'2 vid · 2 img'},
  {id:'retention', name:'Retention Rescue', icon:'repeat', tone:['#FDEEF4','var(--pink)'], desc:'Win back players who stopped opening the game', cat:'Retention',
   d:{obj:'Retention', loc:'Global', countries:[], excl:[], age:[18,54], plat:{Android:true,iOS:true}, budget:15, days:21}, cr:'2 images'},
  {id:'roas', name:'ROAS Maximiser', icon:'coin', tone:['#FEF2E8','var(--orange)'], desc:'Find players who spend in-app, at a steady cost', cat:'Growth',
   d:{obj:'ROAS', loc:'Countries', countries:['USA','Canada','UK','Germany','Japan'], excl:[], age:[25,44], plat:{Android:true,iOS:true}, budget:50, days:30}, cr:'3 videos'},
  {id:'soft', name:'Soft Launch Test', icon:'rocket', tone:['#E6F6EF','var(--green)'], desc:'Test creatives cheaply before a wider release', cat:'Launch',
   d:{obj:'Installs', loc:'Countries', countries:['Philippines'], excl:[], age:[18,44], plat:{Android:true,iOS:false}, budget:10, days:7}, cr:'4 variants'},
];

/* ---------- campaigns (mutable state) ---------- */
function seedCampaigns(){ return [
  {id:'glb', name:'Global Launch Blitz', app:'fruit', obj:'Installs', status:'active', daily:20, cpi:.26, roas:2.3, target:2.5, d7:12, geo:['Global'], excl:['Japan','South Korea'], age:[18,44], plat:['Android','iOS'], start:-16, end:14, cr:['fh','fr'], trend:.004},
  {id:'nam', name:'North America Scale', app:'fruit', obj:'ROAS', status:'active', daily:25, cpi:1.35, roas:2.8, target:2.5, d7:16, geo:['USA','Canada'], excl:[], age:[25,54], plat:['iOS','Android'], start:-20, end:10, cr:['fh','gold'], trend:.002},
  {id:'bra', name:'Brazil Core UA', app:'space', obj:'Installs', status:'active', daily:15, cpi:.17, roas:1.2, target:1.5, d7:8, geo:['Brazil'], excl:[], age:[18,34], plat:['Android'], start:-30, end:30, cr:['ss','nebula'], trend:-.007},
  {id:'eu', name:'EU 18–24 Retention', app:'tile', obj:'Retention', status:'active', daily:18, cpi:.62, roas:1.7, target:1.6, d7:19, geo:['Germany','France','UK','Spain'], excl:[], age:[18,24], plat:['Android','iOS'], start:-25, end:5, cr:['m3','cozy'], trend:.001},
  {id:'ind', name:'India Install Push', app:'tile', obj:'Installs', status:'active', daily:12, cpi:.09, roas:1.1, target:1.2, d7:7, geo:['India'], excl:[], age:[18,34], plat:['Android'], start:-18, end:12, cr:['m3'], trend:0},
  {id:'sea', name:'SEA Soft Launch', app:'space', obj:'Installs', status:'active', daily:22, cpi:.24, roas:1.5, target:1.4, d7:10, geo:['Philippines','Thailand','Indonesia','Vietnam'], excl:[], age:[18,44], plat:['Android'], start:-24, end:20, cr:['ss','nebula'], trend:.006},
  {id:'ab1', name:'Creative A/B Test #1', app:'fruit', obj:'Installs', status:'active', daily:18, cpi:.31, roas:1.9, target:1.8, d7:11, geo:['Global'], excl:[], age:[18,44], plat:['Android','iOS'], start:-16, end:2, cr:['gold','hp'], trend:0, fatigue:'hp'},
  {id:'hol', name:'US Holiday Burst', app:'fruit', obj:'Installs', status:'paused', daily:30, cpi:1.45, roas:1.4, target:2.0, d7:13, geo:['USA'], excl:[], age:[18,44], plat:['iOS','Android'], start:-9, end:8, pausedAt:-3, cr:['hp']},
  {id:'sdl', name:'Star Drifter Launch', app:'space', obj:'Installs', status:'completed', daily:15, cpi:.29, roas:1.6, target:1.5, d7:9, geo:['Global'], excl:[], age:[18,44], plat:['Android','iOS'], start:-58, end:-31, cr:['ss']},
  {id:'fpl', name:'Fruit Smash Pre-launch', app:'fruit', obj:'Installs', status:'completed', daily:35, cpi:.33, roas:1.7, target:1.6, d7:11, geo:['Global'], excl:[], age:[18,44], plat:['Android','iOS'], start:-59, end:-17, cr:['fh','gold']},
  {id:'tev', name:'Tile Tales Evergreen', app:'tile', obj:'Installs', status:'completed', daily:30, cpi:.28, roas:1.4, target:1.3, d7:12, geo:['Global'], excl:[], age:[18,54], plat:['Android'], start:-59, end:-26, cr:['m3','cozy']},
  {id:'sdb', name:'Star Drifter Beta Test', app:'space', obj:'Engagement', status:'completed', daily:25, cpi:.22, roas:1.1, target:1.0, d7:9, geo:['Philippines','Brazil'], excl:[], age:[18,34], plat:['Android'], start:-59, end:-25, cr:['ss']},
  {id:'win', name:'Tile Tales Win-back', app:'tile', obj:'Retention', status:'draft', daily:10, cpi:.7, roas:1.4, target:1.5, d7:15, geo:['Global'], excl:[], age:[18,54], plat:['Android','iOS'], start:1, end:22, cr:[]},
];}

let S; // app state
function freshState(){
  S = { camps: seedCampaigns(), range:7, budgetBy:'app', audBy:'country', applied:{}, fixedFatigue:false, draft:null, step:1, answer:null, sort:{k:'status',dir:1}, filter:'all', q:'', crFilter:'all', tourClosed:false };
  S.camps.forEach(genSeries);
}

/* Daily series for each campaign, day offsets -H+1..0 (0 = today). */
function genSeries(c){
  const r = rng(hash(c.id));
  c.series = [];
  for (let d = -H+1; d <= 0; d++){
    const live = d >= c.start && d <= c.end && !(c.pausedAt!==undefined && d >= c.pausedAt) && c.status!=='draft' && c.status!=='learning';
    if (!live){ c.series.push({d, spend:0, inst:0, rev:0, ret:null}); continue; }
    const wkend = [0,6].includes(dayDate(d).getDay()) ? 1.06 : 1; // players install more at weekends
    const spend = c.daily * (0.9 + 0.1*r());
    let inst = spend / c.cpi * (1 + (c.trend||0)*(d - c.start)) * (0.96 + 0.08*r()) * wkend;
    if (c.fatigue && d > -3 && !S.fixedFatigue) inst *= 0.74;        // creative fatigue over the last 3 days
    if (c.id==='hol' && d < c.pausedAt) inst *= 1 - 0.03*(d - c.start); // holiday creative wore out before pause
    const rev = spend * c.roas * (0.95 + 0.1*r());
    const ret = c.d7 + (r()-0.5)*1.2;
    c.series.push({d, spend, inst, rev, ret});
  }
}
const camp = id => S.camps.find(c => c.id === id);
const liveCamps = () => S.camps.filter(c => c.status === 'active');

/* Aggregate a window of days [from, to] (offsets, inclusive) over campaigns. */
function agg(camps, from, to){
  let spend=0, inst=0, rev=0, retW=0;
  camps.forEach(c => c.series.forEach(p => { if (p.d>=from && p.d<=to){ spend+=p.spend; inst+=p.inst; rev+=p.rev; if (p.ret!=null) retW += p.ret*p.inst; } }));
  return {spend, inst, rev, roas: spend ? rev/spend : 0, ret: inst ? retW/inst : 0, cpi: inst ? spend/inst : 0};
}
function daily(camps, from, to, key){
  const out = [];
  for (let d=from; d<=to; d++){
    let s=0,i=0,rv=0,rw=0;
    camps.forEach(c => { const p = c.series[d+H-1]; if (!p) return; s+=p.spend; i+=p.inst; rv+=p.rev; if (p.ret!=null) rw+=p.ret*p.inst; });
    out.push({d, spend:s, inst:i, roas: s? rv/s : null, ret: i? rw/i : null});
  }
  return out.map(o => o[key]);
}
function periodWord(r){ return r===1 ? 'yesterday' : r===7 ? 'previous week' : 'previous 30 days'; }
function windowFor(r){ return r===1 ? [[0,0],[-1,-1]] : [[-(r-1),0],[-(2*r-1),-r]]; }

/* creatives stats derived from the campaigns that run them */
function creativeStats(){
  const out = {};
  Object.entries(CREATIVES).forEach(([k,v]) => out[k] = {...v, id:k, inst:0, spend:0, camps:[]});
  S.camps.forEach(c => {
    if (!c.cr.length) return;
    const a = agg([c], -6, 0);
    const wsum = sum(c.cr.map(k => CREATIVES[k].ctr*CREATIVES[k].cvr));
    c.cr.forEach(k => { const w = CREATIVES[k].ctr*CREATIVES[k].cvr/wsum; out[k].inst += a.inst*w; out[k].spend += a.spend*w; if (!out[k].camps.includes(c.name)) out[k].camps.push(c.name); });
  });
  Object.values(out).forEach(o => {
    const fat = o.fatigue && !S.fixedFatigue && S.camps.some(c => c.status==='active' && c.cr.includes(o.id));
    o.fat = fat;
    o.grade = fat ? 'Fatigue' : o.ctr >= 3.2 ? 'Top' : o.ctr >= 2.4 ? 'Okay' : 'Weak';
    o.cpi = o.inst ? o.spend/o.inst : null;
  });
  return out;
}
const gradePill = g => `<span class="pill ${g==='Top'?'green':g==='Okay'?'amber':'red'}">${g}</span>`;

/* country performance from live campaigns over the selected range */
function countryStats(camps, from, to){
  const m = {};
  camps.forEach(c => {
    const a = agg([c], from, to); if (!a.inst) return;
    let mix;
    if (c.geo[0]==='Global'){ mix = {...GLOBAL_MIX}; (c.excl||[]).forEach(x => delete mix[x]); }
    else { mix = {}; c.geo.forEach(g => mix[g] = 1/(GEO[g]?.cpi||1)); }
    const t = sum(Object.values(mix));
    Object.entries(mix).forEach(([g,w]) => { m[g] = m[g] || {g, inst:0}; m[g].inst += a.inst*w/t; });
  });
  const total = sum(Object.values(m).map(x=>x.inst));
  return Object.values(m).map(x => ({...x, ...GEO[x.g], share: x.inst/total*100})).sort((a,b)=>b.inst-a.inst);
}
const verdict = x => x.roas>=2.5 ? ['green','High-value players'] : x.roas>=1.8 ? ['brand','Solid base'] : x.roas>=1.4 ? ['gray','Cost-efficient'] : ['red','Lower returns'];
const flag = g => `<span class="flag f-${GEO[g]?.flag||'xx'}" title="${esc(g)}"></span>`;

/* ---------- charts with hover ---------- */
const CH = {}; let chartN = 0;
function smooth(pts){
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    d+=` C${p1[0]+(p2[0]-p0[0])/6},${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6},${p2[1]-(p3[1]-p1[1])/6} ${p2[0]},${p2[1]}`;
  }
  return d;
}
function chart(data, {w=260, h=72, color='#5B4BFF', fmt=v=>v, labels=null, name=''}={}){
  data = data.map(v => v==null ? null : v);
  const vals = data.filter(v => v!=null);
  if (vals.length < 2) return `<div class="chart" style="width:${w}px;height:${h}px;display:grid;place-items:center;font-size:12px;color:var(--ink-3)">Not enough data yet</div>`;
  const filled = data.map((v,i) => v ?? vals[0]);
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = (hi-lo)||hi||1; lo -= span*.15; hi += span*.15;
  const pad = 6;
  const pts = filled.map((v,i)=>[pad+i*(w-2*pad)/(filled.length-1), pad+(h-2*pad)*(1-(v-lo)/(hi-lo))]);
  const id = 'ch'+(chartN++); const line = smooth(pts);
  CH[id] = {pts, data, fmt, labels, name, color};
  let g=''; for(let k=0;k<4;k++){const y=pad+k*(h-2*pad)/3; g+=`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="#EEF0F4" stroke-dasharray="3 4"/>`;}
  return `<div class="chart" data-ch="${id}" style="width:${w}px"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(name)} trend"><defs><linearGradient id="${id}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${g}<path d="${line} L${pts.at(-1)[0]},${h} L${pts[0][0]},${h} Z" fill="url(#${id}g)"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><line class="hl" x1="0" x2="0" y1="${pad}" y2="${h}" stroke="${color}" stroke-opacity=".35" stroke-dasharray="3 3" style="display:none"/><circle class="hd" r="5" fill="#fff" stroke="${color}" stroke-width="2.5" style="display:none"/></svg><div class="ctip"></div></div>`;
}
function bindCharts(root){
  $$('.chart[data-ch]', root).forEach(el => {
    const c = CH[el.dataset.ch]; if (!c) return;
    const svg = $('svg', el), tip = $('.ctip', el), hl = $('.hl', el), hd = $('.hd', el);
    const move = e => {
      const r = svg.getBoundingClientRect(); const x = e.clientX - r.left;
      let i = 0, best = 1e9; c.pts.forEach((p,k) => { const dd = Math.abs(p[0]-x); if (dd<best){best=dd;i=k;} });
      const p = c.pts[i]; const v = c.data[i];
      hl.setAttribute('x1',p[0]); hl.setAttribute('x2',p[0]); hl.style.display=''; hd.setAttribute('cx',p[0]); hd.setAttribute('cy',p[1]); hd.style.display='';
      tip.style.display='block'; tip.style.left = p[0]+'px'; tip.style.top = p[1]+'px';
      tip.innerHTML = `${esc(c.labels ? c.labels[i] : '')}<br><b>${v==null ? '—' : c.fmt(v)}</b>`;
    };
    const out = () => { tip.style.display='none'; hl.style.display='none'; hd.style.display='none'; };
    svg.addEventListener('mousemove', move); svg.addEventListener('mouseleave', out);
  });
}
function donut(parts,{size=132,th=16,gap=2}={}){
  const r=(size-th)/2, c=2*Math.PI*r; let off=0; let s='';
  const tot=sum(parts.map(p=>p.v))||1;
  parts.forEach(p=>{const len=c*p.v/tot; if(len<=0) return; s+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${th}" stroke-dasharray="${Math.max(len-gap,0)} ${c}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})"><title>${esc(p.t||'')}</title></circle>`; off+=len;});
  return `<svg width="${size}" height="${size}" aria-hidden="true">${s}</svg>`;
}
const gi = (app, size) => `<span class="gi ${APPS[app].cls}" ${size?`style="width:${size}px;height:${size}px;border-radius:${Math.round(size/3.6)}px"`:''}></span>`;
const statusPill = s => ({active:'<span class="pill green"><span class="d"></span>Active</span>', paused:'<span class="pill amber"><span class="d"></span>Paused</span>', completed:'<span class="pill gray">Completed</span>', draft:'<span class="pill gray">Draft</span>', learning:'<span class="pill brand"><span class="d"></span>Learning</span>'}[s]);
const thumb = k => `<div class="thumb ${CREATIVES[k].art}">${CREATIVES[k].type==='Video'?'<span class="play"><svg width="8" height="8" viewBox="0 0 10 10"><path d="M2 1v8l7-4z" fill="#141625"/></svg></span>':''}</div>`;

/* ---------- AI: insights derived from the data ---------- */
function overviewInsights(){
  const r = S.range, [[a0,a1],[b0,b1]] = windowFor(r);
  const live = S.camps.filter(c => c.status!=='draft');
  const now = agg(live, a0, a1), prev = agg(live, b0, b1);
  const dInst = pctChange(now.inst, prev.inst), dRet = now.ret - prev.ret, dRoas = now.roas - prev.roas;
  const activeDaily = sum(liveCamps().map(c=>c.daily));
  const spendPerDay = now.spend / r;
  let limit = 0; live.forEach(c => c.series.forEach(p => { if (p.d>=a0 && p.d<=a1 && p.spend>0) limit += c.daily; }));
  const pace = now.spend / (limit||1) * 100;
  const fat = !S.fixedFatigue && camp('ab1').status==='active';
  const geo = countryStats(live, a0, a1);
  const weak = geo.filter(g => g.roas < 1.3).slice(0,2).map(g => g.g);
  const strong = geo.filter(g => g.roas >= 2.5).slice(0,2).map(g => g.g);
  const P = periodWord(r);
  const ins = [
    {k:'inst', label:'Installs', color:'#14B8D4', value:fmtInt(now.inst), delta:deltaPill(dInst),
     title: dInst < -1 ? `Slightly lower than the ${P}` : dInst > 1 ? `Up ${dInst.toFixed(1)}% on the ${P}` : `Holding steady`,
     sug: S.applied.swap ? {done:true, t:'Creative swapped. Installs in Creative A/B Test #1 should recover over the next 2–3 days.'}
        : fat ? {t:'“Holiday_Promo_V1” is wearing out (CTR down 18% in 3 days). Swapping it should win back installs.', a:'Swap creative', act:'swap:ab1'}
        : {t:'Installs are tracking well. Testing one new creative per campaign keeps them from fading.', a:'See creatives', act:'go:#/creatives'},
     series: daily(live, a0 - (r===1?6:0), a1, 'inst'), fmt:v=>fmtInt(v)+' installs'},
    {k:'ret', label:'7-day retention', color:'#9B6BFF', value:fmtPct(now.ret,1), delta:deltaPill(dRet,{unit:' pts'}),
     title: strong.length ? `Strongest in ${strong.join(' and ')}` : 'Looks stable across campaigns',
     sug: S.applied.shift ? {done:true, t:'Moved $5/day from India Install Push to North America Scale. Expect more long-term players within a week.'}
        : {t:'India Install Push keeps 7% of players; North America Scale keeps 16%. Moving $5/day would bring more players who stay.', a:'Move $5/day', act:'shift'},
     series: daily(live, a0 - (r===1?6:0), a1, 'ret'), fmt:v=>fmtPct(v,1)+' D7'},
    {k:'roas', label:'ROAS', color:'#F0508C', value:fmtX(now.roas), delta:deltaPill(dRoas,{unit:'x', d:1}),
     title: weak.length ? `Steady overall, weaker in ${weak.join(' and ')}` : 'Steady across regions',
     sug: {t: weak.length ? `${weak.join(' and ')} return under 1.3x. They bring cheap installs, so keep them for scale, not revenue.` : 'Returns look healthy across your markets.', a:'See regions', act:'scroll:aud'},
     series: daily(live, a0 - (r===1?6:0), a1, 'roas'), fmt:v=>fmtX(v)+' ROAS'},
    {k:'spend', label:'Avg. daily spend', color:'#F08A3C', value:fmtMoney(spendPerDay), delta:`<span class="delta ${pace>=88?'up':'flat'}">${pace>=88?'On pace':'Under-spending'}</span>`,
     title: pace >= 88 ? 'On track across campaigns' : 'Some campaigns are under-spending',
     sug: {t:`Campaigns used ${Math.round(pace)}% of their daily limits. ${budgetInfo().proj > MONTHLY_BUDGET ? 'At this rate you will go over this month’s budget.' : `There is room for about $${Math.max(0,Math.floor(budgetInfo().room))}/day more this month.`}`, a:'Review campaigns', act:'go:#/campaigns'},
     series: daily(live, a0 - (r===1?6:0), a1, 'spend'), fmt:v=>fmtMoney(v)+' spent'},
  ];
  const headline = dInst < -1
    ? `Everything’s steady overall. <em>Just a small dip in installs</em> to keep an eye on.`
    : dInst > 1 ? `A good stretch: <em>installs are up ${dInst.toFixed(0)}%</em> and ROAS is holding at ${fmtX(now.roas)}.`
    : `All quiet: <em>performance is steady</em> across your games.`;
  return {ins, headline, now, prev, dInst};
}
function budgetInfo(){
  const dom = TODAY.getDate(); const dim = new Date(TODAY.getFullYear(), TODAY.getMonth()+1, 0).getDate();
  const mtd = agg(S.camps, -(dom-1), 0).spend;
  const activeDaily = sum(liveCamps().map(c=>c.daily));
  const left = dim - dom;
  const proj = mtd + activeDaily*left*0.96;
  const room = left ? (MONTHLY_BUDGET - proj)/left : 0;
  return {mtd, proj, left, room, activeDaily, pct: mtd/MONTHLY_BUDGET*100};
}
function alerts(){
  const out = [];
  if (!S.fixedFatigue && camp('ab1').status==='active') out.push({icon:'alert', tone:'amber', t:'Creative fatigue', p:'Holiday_Promo_V1 CTR fell 18% in 3 days (Creative A/B Test #1).', a:'Swap creative', act:'swap:ab1'});
  const best = liveCamps().filter(c => c.roas > c.target).sort((a,b) => b.roas/b.target - a.roas/a.target)[0];
  if (best && !S.applied['boost_'+best.id]) out.push({icon:'coin', tone:'green', t:'Budget opportunity', p:`${best.name} is beating its ROAS target (${fmtX(best.roas)} vs ${fmtX(best.target)}) and hits its cap daily.`, a:'Add $10/day', act:'boost:'+best.id});
  const hol = camp('hol');
  if (hol.status==='paused') out.push({icon:'pause', tone:'gray', t:'Paused campaign', p:`US Holiday Burst has been paused for 3 days and ends on ${fmtDay(hol.end)}.`, a:'Open', act:'go:#/campaign/hol'});
  const ending = liveCamps().filter(c => c.end - 0 <= 5).sort((a,b)=>a.end-b.end)[0];
  if (ending) out.push({icon:'cal', tone:'brand', t:'Ending soon', p:`${ending.name} ends in ${ending.end} day${ending.end===1?'':'s'}. Extend it if it is still worth it.`, a:'Open', act:'go:#/campaign/'+ending.id});
  return out;
}
function askAI(q){
  const t = q.toLowerCase();
  const live = S.camps.filter(c=>c.status!=='draft');
  if (/dip|drop|down|fewer|install/.test(t)){
    const n = agg(live,-6,0), p = agg(live,-13,-7);
    const per = S.camps.filter(c=>c.status!=='draft').map(c => ({c, d: agg([c],-6,0).inst - agg([c],-13,-7).inst})).sort((a,b)=>a.d-b.d);
    const worst = per.filter(x=>x.d<0).slice(0,2);
    const pc = pctChange(n.inst,p.inst);
    return `Installs are <b>${pc<0?'down':'up'} ${Math.abs(pc).toFixed(1)}%</b> on the previous week. ${worst.length?`The biggest drops are in ${worst.map(w=>`<b>${esc(w.c.name)}</b> (${fmtInt(Math.abs(w.d))} fewer installs)`).join(' and ')}.`:'No single campaign is dragging installs down.'} ${!S.fixedFatigue ? 'In Creative A/B Test #1, “Holiday_Promo_V1” has lost 18% of its CTR in 3 days; swapping it is the quickest fix.' : 'The fatigued creative has already been swapped, so expect a recovery.'}${camp('hol').status==='paused' ? ` Pausing US Holiday Burst also removed about ${fmtInt(30/1.45)} installs a day.` : ''}`;
  }
  if (/budget|more money|scale|where|add/.test(t) && !/month/.test(t)){
    const best = liveCamps().sort((a,b)=>b.roas/b.target - a.roas/a.target)[0];
    return `<b>${esc(best.name)}</b> is your best place for extra budget: ROAS ${fmtX(best.roas)} against a ${fmtX(best.target)} target, and it spends its full $${best.daily}/day. Each extra $10/day should bring about ${Math.round(10/best.cpi*0.85)} installs at a similar return.`;
  }
  if (/creative|ad|banner|video/.test(t)){
    const cs = Object.values(creativeStats()).filter(c=>c.camps.length).sort((a,b)=>a.ctr-b.ctr);
    const w = cs[0], b = cs.at(-1);
    return `Weakest: <b>${esc(w.name)}</b> (CTR ${w.ctr}%${w.fat?', down 18% in 3 days':''}). Strongest: <b>${esc(b.name)}</b> (CTR ${b.ctr}%, ${b.cvr}% of clicks install). Replacing the weakest with a variation of the strongest is the usual next step.`;
  }
  if (/month|spend|cost|forecast|budget/.test(t)){
    const b = budgetInfo();
    return `You have spent <b>${fmtMoney(b.mtd)}</b> of your ${fmtMoney(MONTHLY_BUDGET)} monthly budget. At today’s settings ($${b.activeDaily}/day across ${liveCamps().length} live campaigns) you will end the month near <b>${fmtMoney(b.proj)}</b>, ${b.proj<=MONTHLY_BUDGET ? `leaving about ${fmtMoney(MONTHLY_BUDGET-b.proj)} unused.` : `about ${fmtMoney(b.proj-MONTHLY_BUDGET)} over budget.`}`;
  }
  return `In this demo I can answer questions about installs, budget, creatives and this month’s spend. Try one of the suggestions below.`;
}
const QUESTIONS = ['Why did installs dip this week?','Where should I add budget?','Which creative is underperforming?','How much will I spend this month?'];

/* ---------- layout ---------- */
function shell(active, top, body){
  const items = [['home','Overview','#/overview'],['camp','Campaigns','#/campaigns'],['img','Creatives','#/creatives'],['report','Reports','#/soon/reports'],['card','Billing','#/soon/billing']];
  const nAct = S.camps.filter(c=>['active','learning'].includes(c.status)).length;
  return `<div class="app">
  <aside class="side" aria-label="Main navigation"><a class="brand" href="#/overview"><span class="mark">${MARK}</span>Questline<span class="pill gray" style="margin-left:auto;height:20px;font-size:10.5px">Beta</span></a>
  <div class="navsec">Workspace</div>
  ${items.map(([i,l,h])=>`<a class="nav ${l===active?'on':''} ${h.includes('soon')?'soon':''}" href="${h}" ${l===active?'aria-current="page"':''}>${ic(i)}${l}${l==='Campaigns'?`<span class="count">${nAct}</span>`:''}</a>`).join('')}
  <div class="navsec">Account</div><a class="nav soon ${active==='Settings'?'on':''}" href="#/soon/settings">${ic('gear')}Settings</a>
  <div class="aicard"><b><span style="color:var(--brand)">${SPARK}</span>Quest AI</b><p>${alerts().length} suggestion${alerts().length===1?'':'s'} waiting. Ask anything about your campaigns.</p><a class="btn primary sm" href="#/overview?ask=1">Ask Quest AI</a></div>
  </aside>
  <main class="main" id="main">${topbar(top)}<div class="content page">${body}</div></main></div>`;
}
function topbar(left){
  const n = alerts().length;
  return `<header class="top">${left}
   <div class="rel" style="margin-left:auto"><label class="search" style="margin-left:0">${ic('search',17)}<input id="gsearch" placeholder="Search campaigns, creatives…" autocomplete="off" aria-label="Search"><kbd>/</kbd></label><div id="sres"></div></div>
   <div class="rel"><button class="iconbtn" data-act="bell" aria-label="Notifications (${n})">${ic('bell',18)}${n?'<span class="dot"></span>':''}</button><div id="bellpop"></div></div>
   <div class="avatar" title="Allen · Indie developer">AL</div></header>`;
}

/* ---------- pages ---------- */
function pOverview(params){
  const {ins, headline, now, prev} = overviewInsights();
  const r = S.range;
  const labels = (() => { const [[a0,a1]] = windowFor(r); const from = a0 - (r===1?6:0); const L=[]; for(let d=from; d<=a1; d++) L.push(d===0?'Today':d===-1?'Yesterday':`${wk(d)} ${fmtDay(d)}`); return L; })();
  const axis = (() => { const n = labels.length; const idx = n<=7 ? [...Array(n).keys()] : [0, Math.round((n-1)*.25), Math.round((n-1)*.5), Math.round((n-1)*.75), n-1]; return idx.map(i=>`<span>${n<=7 ? (labels[i]==='Today'?'Today':labels[i].split(' ')[0]) : (labels[i]==='Today'?'Today':labels[i].replace(/^\w+ /,''))}</span>`).join(''); })();
  const camps = S.camps.filter(c=>c.status!=='draft');
  const nAct = liveCamps().length, impressions = now.inst / 0.021; // ~2.1% of impressions become installs
  const b = budgetInfo();
  const byApp = Object.keys(APPS).map(k => ({k, v: agg(S.camps.filter(c=>c.app===k), -(TODAY.getDate()-1), 0).spend}));
  const byCamp = S.camps.map(c => ({c, v: agg([c], -(TODAY.getDate()-1), 0).spend})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
  const colors = ['#5B4BFF','#14B8D4','#F08A3C','#F0508C','#9B6BFF','#14A06B'];
  const parts = S.budgetBy==='app' ? byApp.map((x,i)=>({v:x.v,c:colors[i],t:APPS[x.k].name})) : byCamp.slice(0,5).map((x,i)=>({v:x.v,c:colors[i],t:x.c.name})).concat([{v:sum(byCamp.slice(5).map(x=>x.v)),c:'#C9CBDA',t:'Other'}]);
  const legend = S.budgetBy==='app'
    ? byApp.map((x,i)=>`<div class="li">${gi(x.k,22)}${APPS[x.k].name}<span class="amt">${fmtMoney(x.v,0)}</span></div>`).join('')
    : byCamp.slice(0,5).map((x,i)=>`<div class="li"><i style="width:10px;height:10px;border-radius:3px;background:${colors[i]}"></i>${esc(x.c.name)}<span class="amt">${fmtMoney(x.v,0)}</span></div>`).join('');
  const top5 = S.camps.filter(c=>['active','paused'].includes(c.status)).sort((a,b)=>b.roas-a.roas).slice(0,5);
  const [[a0,a1]] = windowFor(r);
  const geo = countryStats(camps, a0, a1).slice(0,5);
  const cs = Object.values(creativeStats()).filter(c=>c.camps.length && c.inst>0).sort((a,b)=>b.inst-a.inst).slice(0,4);
  const al = alerts();
  const ans = S.answer;
  return shell('Overview', `<div><div style="font-weight:650;font-size:16px">Overview</div><div style="font-size:12px" class="muted">All apps · ${r===1?'Today':r===7?'Last 7 days':'Last 30 days'}</div></div>`, `
  <div class="hello"><div><small>${dayDate(0).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})} · Good ${new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'}, Allen</small>
    <h1>${headline}</h1></div>
    <div class="right"><div class="seg" role="group" aria-label="Date range">${[[1,'Today'],[7,'7 days'],[30,'30 days']].map(([v,l])=>`<button class="${r===v?'on':''}" data-act="range:${v}" aria-pressed="${r===v}">${l}</button>`).join('')}</div><a class="btn primary" href="#/create">${ic('plus',16,2.2)}New campaign</a></div>
  </div>
  <div class="stats">
    <div class="card stat"><div class="si" style="background:#F0EEFF;color:var(--brand)">${ic('layers')}</div><div><div class="v num">3</div><div class="l">Apps</div></div><div class="end stack">${gi('fruit')}${gi('space')}${gi('tile')}</div></div>
    <a class="card stat" href="#/campaigns"><div class="si" style="background:#E7F7FA;color:var(--cyan)">${ic('camp')}</div><div><div class="v num">${S.camps.length}</div><div class="l">Campaigns · ${nAct} active</div></div><div class="end muted">${ic('arrow',17)}</div></a>
    <div class="card stat"><div class="si" style="background:#FDEEF4;color:var(--pink)">${ic('users')}</div><div><div class="v num">${fmtInt(impressions)}</div><div class="l">Impressions</div></div><div class="end">${deltaPill(pctChange(now.inst,prev.inst))}</div></div>
    <div class="card stat"><div class="si" style="background:#FEF2E8;color:var(--orange)">${ic('coin')}</div><div><div class="v num">${fmtMoney(now.cpi)}</div><div class="l">Avg. cost per install</div></div><div class="end">${deltaPill(pctChange(now.cpi,prev.cpi),{invert:true})}</div></div>
  </div>
  <div class="row" style="grid-template-columns:1fr 330px">
    <section class="card pulse" aria-labelledby="pulse-h"><div class="card-h"><h3 id="pulse-h">Performance pulse</h3><span class="pill brand">${SPARK}Explained by Quest AI</span></div>
      <div style="padding:6px 20px 16px">
        ${ins.map(m=>`<div class="m"><div><div class="ml"><i style="background:${m.color}"></i>${m.label}</div><div class="mv num">${m.value}</div>${m.delta}</div>
          <div><div class="mt">${m.title}</div><div class="sug ${m.sug.done?'done':''}"><span class="s">${m.sug.done?ic('check',14,2.4):SPARK}</span>${m.sug.t}${m.sug.a?`<button class="linkbtn" data-act="${m.sug.act}">${m.sug.a} ${ic('arrow',14)}</button>`:''}</div></div>
          <div>${chart(m.series,{w:260,h:72,color:m.color,fmt:m.fmt,labels,name:m.label})}</div></div>`).join('')}
        <div style="display:grid;grid-template-columns:160px 1fr 260px;gap:20px"><div></div><div></div><div class="xaxis">${axis}</div></div>
        <div id="ask"><form class="askbar" data-form="ask"><span style="color:var(--brand)">${SPARK}</span><input name="q" placeholder="Ask Quest AI… “Why did installs dip this week?”" aria-label="Ask Quest AI" value="${ans?esc(ans.q):''}"><button class="btn primary sm" type="submit">Ask</button></form>
        ${ans ? `<div class="answer" role="status"><span class="s">${SPARK}</span><div>${ans.a}</div></div>` : ''}
        <div class="qchips">${QUESTIONS.map(q=>`<button class="qchip" data-act="ask" data-q="${esc(q)}">${q}</button>`).join('')}</div></div>
      </div>
    </section>
    <div style="display:flex;flex-direction:column;gap:20px">
      <section class="card"><div class="card-h"><h3>Budget this month</h3><span class="pill ${b.proj<=MONTHLY_BUDGET?'green':'red'}" style="margin-left:auto">${b.proj<=MONTHLY_BUDGET?'On track':'Over budget'}</span></div>
        <div style="padding:14px 20px 20px">
          <div class="seg" style="width:100%" role="group" aria-label="Split budget by">${[['app','By app'],['campaign','By campaign']].map(([v,l])=>`<button style="flex:1" class="${S.budgetBy===v?'on':''}" data-act="budgetBy:${v}">${l}</button>`).join('')}</div>
          <div style="display:flex;align-items:center;gap:18px;margin:18px 0 6px">
            <div style="position:relative">${donut(parts.concat([{v:Math.max(0,MONTHLY_BUDGET-b.mtd),c:'#EEF0F5',t:'Remaining'}]))}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="num" style="font-size:20px;font-weight:650">${fmtMoney(b.mtd,0)}</div><div style="font-size:11.5px" class="muted">of ${fmtMoney(MONTHLY_BUDGET,0)}</div></div></div></div>
            <div><div style="font-size:12px" class="muted">Spent so far</div><div class="num" style="font-size:20px;font-weight:650">${Math.round(b.pct)}%</div><div style="font-size:12px;margin-top:4px" class="muted">Month-end forecast</div><div style="font-weight:600">${fmtMoney(b.proj,0)}</div></div>
          </div>
          <div class="legend">${legend}</div>
        </div></section>
      <section class="card"><div class="card-h"><h3>Alerts</h3>${al.length?`<span class="pill red" style="margin-left:auto">${al.length} new</span>`:''}</div>
        <div style="padding:10px 20px 8px">${al.length ? al.map(x=>`<div class="alert"><div class="ai-i" style="background:var(--${x.tone==='gray'?'line-2':x.tone+(x.tone==='brand'?'-50':'-50')});color:var(--${x.tone==='gray'?'ink-2':x.tone})">${ic(x.icon,17)}</div><div><h4>${x.t}</h4><p>${esc(x.p)}</p><button class="btn ghost sm" data-act="${x.act}">${x.a}</button></div></div>`).join('') : '<p class="muted" style="padding:8px 0 14px;font-size:13px">No alerts. Nice work.</p>'}</div></section>
    </div>
  </div>
  <div class="row" style="grid-template-columns:318px 1.15fr 1fr">
    <section class="card"><div class="card-h"><h3>Top campaigns by ROAS</h3><a class="more" href="#/campaigns" aria-label="All campaigns">${ic('arrow',15)}</a></div>
      <div style="padding:8px 20px 14px">${top5.map(c=>`<a class="cr" href="#/campaign/${c.id}">${gi(c.app)}<div><div class="n">${esc(c.name)}</div><div class="s2">ROAS ${fmtX(c.roas)} · target ${fmtX(c.target)}</div></div><span style="margin-left:auto">${statusPill(c.status)}</span></a>`).join('')}</div></section>
    <section class="card" id="aud"><div class="card-h"><h3>Audience performance</h3><div class="seg" style="margin-left:auto">${[['country','Country'],['age','Age']].map(([v,l])=>`<button class="${S.audBy===v?'on':''}" data-act="audBy:${v}">${l}</button>`).join('')}</div></div>
      <div style="padding:16px 20px 12px">${S.audBy==='country' ? `<table><thead><tr><th style="width:32%">Country</th><th style="width:14%">ROAS</th><th style="width:24%">D7</th><th>Verdict</th></tr></thead><tbody>
        ${geo.map(g=>{const v=verdict(g);return `<tr><td><div class="cl">${flag(g.g)}${g.g}<span class="muted" style="font-size:12px">${Math.round(g.share)}%</span></div></td><td class="num" style="font-weight:600">${fmtX(g.roas)}</td><td><div class="mini"><div class="bar" style="width:44px"><span style="width:${g.d7/20*100}%;background:var(--violet)"></span></div>${g.d7}%</div></td><td><span class="pill ${v[0]}">${v[1]}</span></td></tr>`}).join('')}</tbody></table>`
       : `<table><thead><tr><th>Age group</th><th>ROAS</th><th>D7 retention</th><th style="width:34%">Share of installs</th></tr></thead><tbody>${AGES.map(a=>`<tr><td>${a.k}</td><td class="num" style="font-weight:600">${fmtX(a.roas)}</td><td>${a.d7}%</td><td><div class="mini"><div class="bar" style="width:80px"><span style="width:${a.share}%;background:var(--violet)"></span></div>${a.share}%</div></td></tr>`).join('')}</tbody></table><p class="muted" style="font-size:12px;margin-top:10px">Players aged 25–34 install a little less but return the most revenue.</p>`}
      </div></section>
    <section class="card"><div class="card-h"><h3>Creative performance</h3><a class="more" href="#/creatives">All creatives ${ic('arrow',15)}</a></div>
      <div style="padding:8px 20px 12px">${cs.map(c=>`<a class="cr" href="#/creatives">${thumb(c.id)}<div><div class="n">${c.name}</div><div class="s2">${fmtInt(c.inst)} installs · CTR ${c.ctr}%${c.fat?' · down 18%':''}</div></div><span style="margin-left:auto">${gradePill(c.grade)}</span></a>`).join('')}</div></section>
  </div>`);
}

function pCampaigns(){
  const f = S.filter, q = S.q.toLowerCase();
  const rows = S.camps.map(c => ({c, a: agg([c],-6,0)}));
  const count = k => k==='all' ? rows.length : rows.filter(x => k==='active' ? ['active','learning'].includes(x.c.status) : x.c.status===k).length;
  let list = rows.filter(x => (f==='all' || (f==='active' ? ['active','learning'].includes(x.c.status) : x.c.status===f)) && (!q || x.c.name.toLowerCase().includes(q) || APPS[x.c.app].name.toLowerCase().includes(q)));
  const order = {active:0,learning:1,paused:2,draft:3,completed:4};
  const key = {status:x=>order[x.c.status], name:x=>x.c.name, daily:x=>x.c.daily, spend:x=>x.a.spend, inst:x=>x.a.inst, cpi:x=>x.a.cpi||9e9, roas:x=>x.c.roas, d7:x=>x.c.d7}[S.sort.k];
  list.sort((a,b)=>{const A=key(a),B=key(b); return (A>B?1:A<B?-1:0)*S.sort.dir;});
  const th = (k,l,cls='') => `<th class="${cls}"><button data-act="sort:${k}" style="font:inherit;color:inherit;text-transform:inherit;letter-spacing:inherit">${l}${S.sort.k===k?(S.sort.dir>0?' ↑':' ↓'):''}</button></th>`;
  return shell('Campaigns', `<div><div style="font-weight:650;font-size:16px">Campaigns</div><div style="font-size:12px" class="muted">Performance over the last 7 days</div></div>`, `
  <div class="toolbar"><div class="seg">${[['all','All'],['active','Active'],['paused','Paused'],['draft','Drafts'],['completed','Completed']].map(([k,l])=>`<button class="${f===k?'on':''}" data-act="filter:${k}">${l} <span class="muted">${count(k)}</span></button>`).join('')}</div>
   <label class="tsearch">${ic('search',16)}<input id="csearch" value="${esc(S.q)}" placeholder="Filter by name or app" aria-label="Filter campaigns"></label>
   <a class="btn primary" style="margin-left:auto" href="#/create">${ic('plus',16,2.2)}New campaign</a></div>
  <div class="card" style="overflow:hidden">${list.length ? `<table class="ctable"><thead><tr>${th('name','Campaign')}${th('status','Status')}<th>Objective</th>${th('daily','Daily budget','r')}${th('spend','Spend','r')}${th('inst','Installs','r')}${th('cpi','CPI','r')}${th('roas','ROAS','r')}${th('d7','D7','r')}</tr></thead><tbody>
    ${list.map(({c,a})=>`<tr data-href="#/campaign/${c.id}" tabindex="0"><td><div class="cl">${gi(c.app)}<div><a href="#/campaign/${c.id}" style="font-weight:600">${esc(c.name)}</a><div class="muted" style="font-size:12px">${APPS[c.app].name} · ${c.geo.join(', ')}</div></div></div></td><td>${statusPill(c.status)}</td><td>${c.obj}</td><td class="r num">$${c.daily}</td><td class="r num">${a.spend?fmtMoney(a.spend,0):'—'}</td><td class="r num">${a.inst?fmtInt(a.inst):'—'}</td><td class="r num">${a.inst?fmtMoney(a.cpi):'—'}</td><td class="r num" style="font-weight:600;color:${c.status==='draft'||c.status==='learning'?'inherit':c.roas>=c.target?'var(--green)':'var(--red)'}">${c.status==='draft'||c.status==='learning'?'—':fmtX(c.roas)}</td><td class="r num">${c.status==='draft'||c.status==='learning'?'—':c.d7+'%'}</td></tr>`).join('')}</tbody></table>` : `<div class="empty">No campaigns match. <button class="linkbtn" data-act="clearq">Clear filters</button></div>`}</div>
  <p class="muted" style="font-size:12px">ROAS in green meets the campaign’s target; red is below it. CPI = cost per install.</p>`);
}

function campaignAI(c){
  const a = agg([c],-6,0);
  if (c.status==='learning') return {cls:'', h:'Learning phase: finding the right players for you.', p:'Questline needs about 24–48 hours and ~50 installs before results become reliable. We will let you know when it’s ready.', btn:null};
  if (c.status==='draft') return {cls:'muted', h:'This campaign is a draft.', p:'Finish the setup to launch it. Your settings are saved.', btn:['Continue setup','edit:'+c.id]};
  if (c.status==='completed') return {cls:'muted', h:`Finished on ${fmtDay(c.end,{day:'numeric',month:'long'})} with ${fmtX(c.roas)} ROAS (target ${fmtX(c.target)}).`, p:'Duplicate it to run the same setup again with fresh creatives.', btn:['Duplicate','dup:'+c.id]};
  if (c.status==='paused') return {cls:'muted', h:'This campaign is paused.', p:`Resuming now gives it ${c.end} more days before it ends on ${fmtDay(c.end)}. ${c.cr.includes('hp')?'Its only creative is fatiguing, so swap it first.':''}`, btn:['Resume','toggle:'+c.id]};
  if (S.applied['ai_'+c.id]) return {cls:'ok', h:'Suggestion applied.', p:'We will measure the impact over the next 2–3 days and report back here.', btn:null};
  if (c.roas >= c.target) return {cls:'ok', h:`Beating target: ROAS ${fmtX(c.roas)} against a ${fmtX(c.target)} goal.`, p:`Adding $10/day would likely bring ~${Math.round(10/c.cpi*.85)} more installs a day at a similar return.`, btn:['Add $10/day','boost:'+c.id]};
  const gap = c.target - c.roas, pctOf = Math.round(c.roas/c.target*100);
  if (c.fatigue && !S.fixedFatigue) return {cls:'', h:`ROAS is ${fmtX(c.roas)}, ${pctOf}% of your ${fmtX(c.target)} goal, and installs dropped in the last 3 days.`, p:`“${CREATIVES[c.fatigue].name}” is wearing out. Swapping it should close most of the ${gap.toFixed(1)}x gap.`, btn:['Swap creative','swap:'+c.id]};
  if (c.geo[0]==='Global') return {cls:'', h:`Early signs are positive: ROAS is ${fmtX(c.roas)}, ${pctOf}% of your ${fmtX(c.target)} goal.`, p:'Excluding Brazil and India, where returns are under 1.3x, would likely lift ROAS by ~0.2x for a slightly higher cost per install.', btn:['Exclude them','excl:'+c.id]};
  return {cls:'', h:`ROAS is ${fmtX(c.roas)}, ${pctOf}% of your ${fmtX(c.target)} goal.`, p:`Players aged 25–34 return the most in ${c.geo.join(', ')}. Shifting the age range up should help close the gap.`, btn:['Target 25–44','age:'+c.id]};
}
function pCampaign(id){
  const c = camp(id); if (!c) return pNotFound();
  const E0 = c.status==='completed' ? c.end : 0; // look at the last active fortnight for finished campaigns
  const now = agg([c],E0-6,E0), prev = agg([c],E0-13,E0-7), life = agg([c],-H+1,0);
  const ai = campaignAI(c);
  const labels = []; for(let d=E0-13; d<=E0; d++) labels.push(d===0?'Today':`${wk(d)} ${fmtDay(d)}`);
  const ser = k => daily([c],E0-13,E0,k).map(v => (k==='roas'||k==='ret') && v===0 ? null : v);
  const total = c.daily * (c.end - c.start + 1), spent = life.spend, daysLeft = Math.max(0, c.end);
  const proj = spent + (c.status==='active'?c.daily*daysLeft*.96:0);
  const cs = creativeStats();
  const days = c.status==='learning' ? 0 : clamp(0 - c.start + 1, 0, c.end - c.start + 1);
  const geoRows = (c.geo[0]==='Global' ? Object.keys(GLOBAL_MIX).filter(g=>!(c.excl||[]).includes(g)).slice(0,4) : c.geo).map(g=>({g,...GEO[g]}));
  const ages = AGES.filter(a => a.a[1] >= c.age[0] && a.a[0] <= c.age[1]);
  const ageTot = sum(ages.map(a=>a.share));
  const noData = !now.inst && !life.inst;
  const card = (k,label,color,val,sub,dl,rec,act,actL,fmt) => `<div class="card metric"><div class="mh"><i style="background:${color}"></i>${label}${dl}</div><div class="v num">${val}</div><div class="sub">${sub}</div><div style="margin-top:10px">${chart(ser(k),{w:326,h:84,color,fmt,labels,name:label})}</div><div class="rec"><span class="s">${SPARK}</span><span>${rec}</span>${act?`<button class="linkbtn" data-act="${act}">${actL} ${ic('arrow',14)}</button>`:''}</div></div>`;
  return shell('Campaigns', `<div class="crumb"><a href="#/campaigns" style="display:flex;align-items:center;gap:8px">${ic('back',17)}Campaigns</a><span style="transform:rotate(-90deg);display:flex">${ic('chev',14)}</span><span class="appsel" style="color:var(--ink)">${gi(c.app,24)}${APPS[c.app].name}</span></div>`, `
  <div class="card">
    <div class="head">${gi(c.app,52).replace('class="gi','class="gi lg')}
      <div><h1>${esc(c.name)}</h1>
        <div class="meta">${statusPill(c.status)}<span>${c.obj} objective</span><span class="sep"></span><span>${c.status==='draft'?'Not launched':c.status==='learning'?'Launched today':c.status==='completed'?`Ran ${fmtDay(c.start)} – ${fmtDay(c.end)}`:`Day ${days} of ${c.end-c.start+1}`}</span><span class="sep"></span><span>$${c.daily}/day</span><span class="sep"></span><span>${c.geo.join(', ')}</span></div></div>
      <div style="margin-left:auto;display:flex;gap:10px">${['active','learning'].includes(c.status)?`<button class="btn warn" data-act="toggle:${c.id}">${ic('pause',15,2.2)}Pause</button>`:c.status==='paused'?`<button class="btn primary" data-act="toggle:${c.id}">${ic('play',15,2.2)}Resume</button>`:''}<button class="btn ghost" data-act="edit:${c.id}">${ic('edit',15)}Edit campaign</button></div>
    </div>
    ${['active','paused','learning'].includes(c.status)?`<div class="qa"><button class="q" data-act="budget:${c.id}"><span>${ic('coin',16)}</span>Change budget</button><button class="q" data-act="target:${c.id}"><span>${ic('target',16)}</span>Edit targeting</button><button class="q" data-act="swap:${c.id}"><span>${ic('swap',16)}</span>Swap creative</button><button class="q" data-act="dup:${c.id}"><span>${ic('copy',16)}</span>Duplicate</button><span class="hint">Quick actions apply instantly to the live campaign</span></div>`:''}
  </div>
  <div class="summary ${ai.cls}"><div class="orb"></div><div class="ico">${SPARK}</div><div><h2>${ai.h}</h2><p>${ai.p}</p></div>${ai.btn?`<button class="btn" data-act="${ai.btn[1]}">${ai.btn[0]}</button>`:''}</div>
  ${noData ? `<div class="card learn">${ic('trend',28)}<h3>${c.status==='draft'?'No results yet':'Collecting the first results'}</h3><p>${c.status==='draft'?'Launch the campaign to start seeing installs, retention and ROAS here.':'Metrics appear once the campaign has served its first ads.'}</p>${c.status==='learning'?'<div class="prog"><span></span></div>':''}</div>` : `
  <div style="display:grid;grid-template-columns:1fr 380px;gap:20px">
    <div class="grid2">
      ${card('inst','Installs','#14B8D4',fmtInt(now.inst),`${E0?'final 7 days':'last 7 days'} · ${fmtInt(life.inst)} lifetime`,deltaPill(pctChange(now.inst,prev.inst)),
        pctChange(now.inst,prev.inst)<-2 ? (c.fatigue&&!S.fixedFatigue?'Dropped as a creative wore out. Swap it to recover.':'Dipped this week. Test a new creative or raise the budget.') : 'Growing steadily. Keep creatives fresh to sustain it.',
        pctChange(now.inst,prev.inst)<-2?'swap:'+c.id:null,'Fix',v=>fmtInt(v)+' installs')}
      ${card('ret','7-day retention','#9B6BFF',fmtPct(now.ret||c.d7,1),`Benchmark for ${APPS[c.app].genre.toLowerCase()} games: 10–14%`,deltaPill((now.ret-prev.ret)||0,{unit:' pts'}),
        (now.ret||c.d7) >= 12 ? 'Above benchmark. These players are worth more budget.' : 'Below benchmark. Older age groups and tier-1 markets tend to stay longer.',
        (now.ret||c.d7) >= 12 ? 'budget:'+c.id : 'target:'+c.id, (now.ret||c.d7) >= 12 ? 'Add budget' : 'Adjust', v=>fmtPct(v,1)+' D7')}
      ${card('roas','ROAS','#F0508C',fmtX(now.roas||c.roas),`Target ${fmtX(c.target)} · <b style="color:var(--ink-2)">${Math.round((now.roas||c.roas)/c.target*100)}% of goal</b>`,deltaPill(((now.roas-prev.roas)||0),{unit:'x'}),
        c.roas>=c.target ? 'On target. Returns cover ad spend comfortably.' : 'Below target. See the suggestion above for the quickest win.', null, '', v=>fmtX(v)+' ROAS')}
      ${card('spend','Daily spend','#F08A3C',fmtMoney(now.spend/7),`of $${c.daily} daily limit`,`<span class="delta ${now.spend/7/c.daily>.88?'up':'flat'}">${now.spend/7/c.daily>.88?'On pace':'Under limit'}</span>`,
        now.spend/7/c.daily>.88 ? 'Spending its full budget every day: demand is there.' : 'Not spending the full limit. Widen targeting to give it more reach.', null,'',v=>fmtMoney(v)+' spent')}
    </div>
    <div style="display:flex;flex-direction:column;gap:20px">
      <section class="card"><div class="card-h"><h3>Creatives</h3><button class="more" data-act="swap:${c.id}">Swap ${ic('swap',15)}</button></div>
        <div style="padding:6px 20px 10px">${c.cr.length ? c.cr.map(k=>{const s=cs[k];return `<div class="cr">${thumb(k)}<div><div class="n">${s.name}</div><div class="s2">CTR ${s.ctr}% · ${s.cvr}% of clicks install${s.fat?' · CTR down 18%':''}</div></div><span style="margin-left:auto">${gradePill(s.grade)}</span></div>`}).join('') : '<p class="muted" style="padding:12px 0">No creatives yet.</p>'}</div></section>
      <section class="card"><div class="card-h"><h3>Setup</h3><button class="more" data-act="edit:${c.id}" aria-label="Edit setup">${ic('edit',15)}</button></div>
        <dl class="kv" style="padding:16px 20px 20px"><dt>Locations</dt><dd>${c.geo.join(', ')}${c.excl?.length?` · excl. ${c.excl.length}`:''}</dd><dt>Audience</dt><dd>${c.age[0]}–${c.age[1]>=55?'55+':c.age[1]} · All genders</dd><dt>Platforms</dt><dd>${c.plat.join(', ')}</dd><dt>Schedule</dt><dd>${fmtDay(c.start)} – ${fmtDay(c.end)}</dd></dl></section>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:380px 1fr;gap:20px">
    <section class="card"><div class="card-h"><h3>Budget</h3></div>
      <div style="padding:16px 20px 20px">
        <div style="display:flex;align-items:center;gap:20px"><div style="position:relative">${donut([{v:spent,c:'#5B4BFF',t:'Spent'},{v:Math.max(0,total-spent),c:'#EEF0F5',t:'Remaining'}],{size:124,th:14})}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="num" style="font-size:20px;font-weight:650">${fmtMoney(spent,0)}</div><div style="font-size:11.5px" class="muted">of ${fmtMoney(total,0)}</div></div></div></div>
        <dl class="kv" style="flex:1"><dt>Total budget</dt><dd>${fmtMoney(total,0)}</dd><dt>Spent</dt><dd>${fmtMoney(spent,0)}</dd><dt>Daily limit</dt><dd>$${c.daily}</dd><dt>Days left</dt><dd>${c.status==='completed'?0:daysLeft}</dd></dl></div>
        <div style="margin-top:18px;font-size:12.5px;display:flex;justify-content:space-between" class="muted"><span>Forecast at end date</span><span style="color:${proj<=total*1.02?'var(--green)':'var(--red)'};font-weight:600">${fmtMoney(proj,0)} · ${proj<=total*1.02?'within budget':'over budget'}</span></div>
        <div class="bar" style="margin-top:8px;height:8px"><span style="width:${clamp(spent/total*100,0,100)}%;background:linear-gradient(90deg,#7B6DFF,#5B4BFF)"></span></div>
      </div></section>
    <section class="card"><div class="card-h"><h3>Audience performance</h3></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:16px 20px 12px">
        <table><thead><tr><th>Country</th><th>ROAS</th><th>D7</th></tr></thead><tbody>${geoRows.map(g=>`<tr><td><div class="cl">${flag(g.g)}${g.g}</div></td><td class="num" style="font-weight:600;color:${g.roas>=c.target?'var(--green)':g.roas<1.3?'var(--red)':'inherit'}">${fmtX(g.roas)}</td><td>${g.d7}%</td></tr>`).join('')}</tbody></table>
        <table><thead><tr><th>Age group</th><th>ROAS</th><th style="width:44%">Share of installs</th></tr></thead><tbody>${ages.map(a=>`<tr><td>${a.k}</td><td class="num" style="font-weight:600;color:${a.roas>=c.target?'var(--green)':'inherit'}">${fmtX(a.roas)}</td><td><div class="mini"><div class="bar" style="width:80px"><span style="width:${a.share/ageTot*100}%;background:var(--violet)"></span></div>${Math.round(a.share/ageTot*100)}%</div></td></tr>`).join('')}</tbody></table>
      </div></section>
  </div>`}`);
}

function pCreatives(){
  const cs = Object.values(creativeStats());
  const f = S.crFilter;
  const list = cs.filter(c => f==='all' || c.grade.toLowerCase()===f).sort((a,b)=>b.inst-a.inst);
  return shell('Creatives', `<div><div style="font-weight:650;font-size:16px">Creatives</div><div style="font-size:12px" class="muted">${cs.length} ads across 3 games · last 7 days</div></div>`, `
  <div class="toolbar"><div class="seg">${[['all','All'],['top','Top'],['okay','Okay'],['weak','Weak'],['fatigue','Fatigue']].map(([k,l])=>`<button class="${f===k?'on':''}" data-act="crf:${k}">${l}</button>`).join('')}</div>
  <button class="btn ghost" style="margin-left:auto" data-act="upload">${ic('upload',16)}Upload creative</button></div>
  <div class="hintai"><span class="s">${SPARK}</span><span>Playables and short videos win here: they get ~${Math.round((CREATIVES.fr.ctr+CREATIVES.fh.ctr)/2/((CREATIVES.ss.ctr+CREATIVES.cozy.ctr+CREATIVES.hp.ctr)/3)*100-100)}% more clicks than banners. Grades compare each ad’s click-through rate: Top ≥ 3.2%, Okay ≥ 2.4%.</span></div>
  <div class="cgrid">${list.map(c=>`<article class="card ccard"><div class="thumb ${c.art} art">${c.type==='Video'?'<span class="play" style="width:28px;height:28px;left:12px;bottom:12px"><svg width="11" height="11" viewBox="0 0 10 10"><path d="M2 1v8l7-4z" fill="#141625"/></svg></span>':''}</div>
    <div class="bd"><div style="display:flex;align-items:center;gap:8px"><b>${c.name}</b><span style="margin-left:auto">${gradePill(c.grade)}</span></div><div class="muted" style="font-size:12px;margin-top:2px">${c.type} · ${APPS[c.app].name}</div>
    <div class="st"><div><small>CTR</small><span>${c.ctr}%</span></div><div><small>Installs</small><span>${c.inst?fmtInt(c.inst):'—'}</span></div><div><small>CPI</small><span>${c.cpi?fmtMoney(c.cpi):'—'}</span></div></div>
    <div class="muted" style="font-size:12px;margin-top:10px">${c.camps.length?'In '+c.camps.map(esc).join(', '):'Not in any campaign'}</div>
    ${c.fat?`<button class="btn ghost sm" style="margin-top:10px;width:100%;justify-content:center" data-act="swap:ab1">${ic('swap',14)}Replace in campaign</button>`:''}</div></article>`).join('') || '<div class="empty card" style="grid-column:1/-1">No creatives in this group.</div>'}</div>`);
}

function pSoon(which){
  const t = {reports:['Reports','Scheduled and exportable reports'], billing:['Billing','Invoices, payment methods and spend limits'], settings:['Settings','Team, workspace and notification settings']}[which] || ['Page','This page'];
  return shell(t[0], `<div style="font-weight:650;font-size:16px">${t[0]}</div>`, `<div class="soonpage"><div><div class="mark" style="width:48px;height:48px;border-radius:14px;margin:0 auto">${MARK}</div><h2>${t[0]} isn’t part of this demo</h2><p>${t[1]} were out of scope for this concept. The demo covers the overview, campaigns, creatives and campaign creation.</p><a class="btn primary" href="#/overview">Back to overview</a></div></div>`);
}
function pNotFound(){ return shell('', '<div></div>', `<div class="soonpage"><div><h2>Not found</h2><p>That page doesn’t exist in this demo.</p><a class="btn primary" href="#/overview">Go to overview</a></div></div>`); }

/* ---------- create flow ---------- */
function newDraft(){ return {editing:null, name:'', app:'fruit', obj:'Installs', loc:'Global', countries:[], excl:[], age:[18,44], gender:{Female:true,Male:true,Others:true}, plat:{Android:true,iOS:true}, budgetType:'daily', budget:20, days:10, cr:[], tpl:null, err:{}}; }
function draftFromCampaign(c){ return {...newDraft(), editing:c.id, name:c.name, app:c.app, obj:c.obj, loc:c.geo[0]==='Global'?'Global':'Countries', countries:c.geo[0]==='Global'?[]:[...c.geo], excl:[...(c.excl||[])], age:[...c.age], plat:{Android:c.plat.includes('Android'), iOS:c.plat.includes('iOS')}, budget:c.daily, days:Math.max(7,c.end-Math.max(c.start,0)), cr:[...c.cr]}; }
function estimate(d){
  const geos = d.loc==='Global' ? null : d.countries;
  let cpi = geos && geos.length ? sum(geos.map(g=>GEO[g].cpi))/geos.length : 0.30 * (1 - 0.03*d.excl.filter(g=>GEO[g]?.cpi>0.9).length) * (1 + 0.02*d.excl.filter(g=>GEO[g]?.cpi<0.3).length*4);
  let roas = geos && geos.length ? sum(geos.map(g=>GEO[g].roas))/geos.length : 1.7 + 0.08*d.excl.filter(g=>GEO[g]?.roas<1.3).length;
  cpi *= {Installs:1, Engagement:1.2, Retention:1.35, ROAS:1.7}[d.obj]; roas *= {Installs:1, Engagement:1.05, Retention:1.1, ROAS:1.25}[d.obj];
  const span = d.age[1]-d.age[0]; cpi *= 1 + Math.max(0, 20-span)*0.015; if (d.age[0]>=35) cpi *= 1.1;
  const ng = Object.values(d.gender).filter(Boolean).length; cpi *= 1 + (3-ng)*0.08;
  if (d.plat.iOS && !d.plat.Android) { cpi *= 1.7; roas *= 1.25; } else if (d.plat.Android && !d.plat.iOS) { cpi *= 0.85; roas *= 0.9; }
  const daily = d.budgetType==='daily' ? d.budget : d.budget/d.days;
  const inst = daily/cpi;
  const crBoost = d.cr.length ? 1 + 0.04*(Math.min(d.cr.length,3)-1) + (d.cr.some(k=>CREATIVES[k].type!=='Banner')?0.05:0) : 1;
  let score = 0; const tips = [];
  if (d.name.trim()) score++; else tips.push('Give it a name');
  if (span >= 15 && ng===3) score++; else tips.push('Widen the audience');
  if (daily >= 10) score++; else tips.push('Use at least $10/day');
  if (d.cr.length >= 2) score++; else tips.push(d.cr.length ? 'Add one more creative' : 'Add 2+ creatives in step 2');
  return {cpi:cpi/crBoost, roas, lo:inst*crBoost*.82, hi:inst*crBoost*1.18, reach:inst*crBoost/0.006, daily, total: daily*d.days, score, tips};
}
const ALLC = Object.keys(GEO);
function pCreate(params){
  if (!S.draft) S.draft = newDraft();
  const d = S.draft, e = estimate(d), st = S.step, err = d.err||{};
  const steps = [['Campaign details',['Basic info','Audience','Budget & duration']],['Creatives',['Choose ads','Preview']],['Review & launch',['Summary','Launch']]];
  const endOff = d.days - 1;
  const meter = `<div class="meter ${e.score<=1?'low':e.score===2?'mid':''}">${[0,1,2,3].map(i=>`<i class="${i<e.score?'on':''}"></i>`).join('')}</div>`;
  const side = `<aside class="side" aria-label="Steps"><a class="brand" href="#/overview"><span class="mark">${MARK}</span>Questline</a>
    <button class="exit" data-act="exit">${ic('back',15)}Back to dashboard</button>
    <div class="appbox">${gi(d.app)}<div><small>Promoting</small><select data-field="app" aria-label="Game to promote">${Object.entries(APPS).map(([k,a])=>`<option value="${k}" ${d.app===k?'selected':''}>${a.name}</option>`).join('')}</select></div></div>
    ${steps.map((s,i)=>`<div class="step ${st===i+1?'on':st>i+1?'done':''}" data-act="step:${i+1}" role="button" tabindex="0"><span class="n">${st>i+1?ic('check',14,3):i+1}</span><h4>${s[0]}</h4>${s[1].map(x=>`<div class="sub">${x}</div>`).join('')}</div>`).join('')}
    <div class="tip2"><b>Not sure where to start?</b>Templates come pre-filled with settings that work for new game launches.<br><button class="linkbtn" style="margin-top:8px" data-act="templates">Browse templates ${ic('arrow',14)}</button></div></aside>`;
  const estPanel = `<aside class="card est" aria-live="polite"><h3><span style="color:var(--brand)">${SPARK}</span>Estimated results</h3>
      <div class="estbig"><small>Installs per day</small><div class="v num">${fmtInt(e.lo)} – ${fmtInt(e.hi)}</div><small>Based on similar ${APPS[d.app].genre.toLowerCase()} games</small></div>
      <dl class="kv"><dt>Cost per install</dt><dd>${fmtMoney(e.cpi*.85)} – ${fmtMoney(e.cpi*1.15)}</dd><dt>Daily reach</dt><dd>${fmtInt(e.reach*.85/1000)}K – ${fmtInt(e.reach*1.15/1000)}K people</dd><dt>Expected 7-day ROAS</dt><dd>${fmtX(e.roas*.9)} – ${fmtX(e.roas*1.1)}</dd><dt>Total budget</dt><dd>${fmtMoney(e.total,0)}</dd><dt>Duration</dt><dd>${d.days} days</dd></dl>
      <div style="border-top:1px solid var(--line-2);margin:16px 0"></div>
      <div style="font-size:13px;font-weight:600;display:flex;justify-content:space-between">Setup strength<span style="color:${e.score>=3?'var(--green)':e.score===2?'var(--amber)':'var(--red)'}">${['Weak','Weak','Fair','Good','Excellent'][e.score]}</span></div>${meter}
      <div style="font-size:12.5px;margin-top:10px" class="muted">${e.tips.length?'To improve: '+e.tips.join(' · '):'Great setup. Ready to launch.'}</div></aside>`;
  let body = '';
  if (st===1){
    const objs = [['Installs','upload','#E7F7FA','var(--cyan)','Get more new players to download your game.'],['Engagement','heart','#F3EDFF','var(--violet)','Encourage players to do more in the app.'],['Retention','repeat','#FDEEF4','var(--pink)','Bring back players who stopped playing.'],['ROAS','coin','#FEF2E8','var(--orange)','Attract players who spend the most in-app.']];
    const sel = d.loc==='Global' ? d.excl : d.countries;
    const budgetHint = e.daily < 8 ? {w:true, t:`Below $8/day the campaign may need more than a week to learn who to show ads to.`} : {t:`At $${Math.round(e.daily)}/day expect about ${fmtInt((e.lo+e.hi)/2)} installs a day. Total spend: ${fmtMoney(e.total,0)} over ${d.days} days.`};
    const spanW = d.age[1]-d.age[0] < 10;
    body = `
    <section class="card sec"><h3><span class="k">${ic('edit',15)}</span>Basic info</h3><div class="lead">Name your campaign and tell us what success looks like.</div>
      <div class="f" style="margin-top:0"><label for="f-name">Campaign name</label><div class="in ${err.name?'err':''}" style="max-width:420px"><input id="f-name" data-field="name" value="${esc(d.name)}" placeholder="e.g. US Holiday Burst" maxlength="60"></div>${err.name?`<div class="errtxt">Add a name so you can find this campaign later.</div>`:''}</div>
      <div class="f"><div class="lbl">Primary objective</div><div class="objs" role="radiogroup">${objs.map(([k,i,bg,c,p])=>`<button class="obj ${d.obj===k?'on':''}" role="radio" aria-checked="${d.obj===k}" data-act="obj:${k}"><span class="r radio ${d.obj===k?'on':''}"></span><div class="oi" style="background:${bg};color:${c}">${ic(i,17)}</div><b>${k}</b><p>${p}</p></button>`).join('')}</div>
      <div style="font-size:12.5px;margin-top:10px" class="muted">We’ll optimise for ${d.obj.toLowerCase()}, while still tracking every other metric.</div></div>
    </section>
    <section class="card sec"><h3><span class="k">${ic('users',15)}</span>Audience</h3><div class="lead">Choose who should see your ads.</div>
      <div class="f" style="margin-top:0"><div class="lbl">Location</div><div class="opts" role="radiogroup">${['Global','Countries'].map(k=>`<button class="opt ${d.loc===k?'on':''}" role="radio" aria-checked="${d.loc===k}" data-act="loc:${k}"><span class="radio"></span>${k==='Global'?'Worldwide':'Specific countries'}</button>`).join('')}</div></div>
      <div class="f"><label for="f-geo">${d.loc==='Global'?'Exclude countries <span class="o">(optional · e.g. expensive markets)</span>':'Countries'}</label>
        <div class="combo"><div class="in ${err.geo?'err':''}" style="flex-wrap:wrap;height:auto;min-height:42px;padding:7px 10px">${sel.map(g=>`<span class="chip">${flag(g)}${g}<button data-act="rmgeo:${g}" aria-label="Remove ${g}">${ic('x',12)}</button></span>`).join('')}<input id="f-geo" data-field="geoq" placeholder="Search countries…" autocomplete="off"></div><div id="geodd"></div></div>
        ${err.geo?`<div class="errtxt">Pick at least one country.</div>`:''}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
        <div class="f"><div class="lbl">Age <span style="float:right;color:var(--ink);font-weight:600" id="agev">${d.age[0]} – ${d.age[1]>=55?'55+':d.age[1]}</span></div>
          <div class="dual"><div class="trk"></div><div class="fl" style="left:${(d.age[0]-13)/42*100}%;right:${100-(d.age[1]-13)/42*100}%"></div><input type="range" min="13" max="55" value="${d.age[0]}" data-field="age0" aria-label="Minimum age"><input type="range" min="13" max="55" value="${d.age[1]}" data-field="age1" aria-label="Maximum age"></div>
          <div class="ticks"><span>13</span><span>25</span><span>35</span><span>45</span><span>55+</span></div></div>
        <div class="f"><div class="lbl">Gender</div><div class="opts" style="gap:18px;height:42px;align-items:center">${Object.keys(d.gender).map(k=>`<button class="opt plain ${d.gender[k]?'on':''}" role="checkbox" aria-checked="${d.gender[k]}" data-act="gender:${k}"><span class="chk">${ic('check',12,3)}</span>${k}</button>`).join('')}</div></div>
      </div>
      ${spanW?`<div class="hintai warn"><span class="s">${ic('alert',14)}</span>A narrow age range raises the cost per install. Most of your installs come from 18–34.</div>`:''}
      <div class="f"><div class="lbl">Platform</div><div class="opts">${['Android','iOS'].map(k=>`<button class="opt ${d.plat[k]?'on':''}" role="checkbox" aria-checked="${d.plat[k]}" data-act="plat:${k}"><span class="chk">${ic('check',12,3)}</span>${ic(k==='Android'?'android':'apple',18)}${k}</button>`).join('')}</div>
        ${err.plat?`<div class="errtxt">Choose at least one platform.</div>`:''}
        <div class="hintai"><span class="s">${SPARK}</span>${d.plat.iOS&&!d.plat.Android?'iOS-only installs cost ~70% more, but these players usually spend more too.':d.plat.Android&&!d.plat.iOS?'Android-only keeps installs cheap; players aged 18–34 on Android drove 70% of your installs last month.':'Running both platforms lets Questline put budget where installs are cheapest each day.'}</div></div>
    </section>
    <section class="card sec"><h3><span class="k">${ic('wallet',15)}</span>Budget & duration</h3><div class="lead">Set how much to spend and for how long. You can change this anytime.</div>
      <div class="f" style="margin-top:0"><div class="opts" role="radiogroup">${[['daily','Daily budget'],['total','Total budget']].map(([k,l])=>`<button class="opt ${d.budgetType===k?'on':''}" role="radio" aria-checked="${d.budgetType===k}" data-act="btype:${k}"><span class="radio"></span>${l}</button>`).join('')}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
        <div class="f"><label for="f-budget">${d.budgetType==='daily'?'Daily budget':'Total budget'}</label><div class="in ${err.budget?'err':''}"><span class="muted">$</span><input id="f-budget" type="number" min="5" step="1" data-field="budget" value="${d.budget}" style="font-weight:600"><span class="muted" style="font-size:12.5px">${d.budgetType==='daily'?'USD / day':'USD total'}</span></div>${err.budget?`<div class="errtxt">The minimum is $5${d.budgetType==='daily'?' a day':''}.</div>`:''}</div>
        <div class="f"><label for="f-days">Duration</label><div class="in"><span class="muted">${ic('cal',17)}</span><select id="f-days" data-field="days" style="border:0;outline:0;flex:1;background:none;font-size:14px">${[7,10,14,21,30].map(n=>`<option value="${n}" ${d.days===n?'selected':''}>${n} days · ${fmtDay(0)} – ${fmtDay(n-1)}</option>`).join('')}</select></div></div>
      </div>
      <div class="hintai ${budgetHint.w?'warn':''}"><span class="s">${budgetHint.w?ic('alert',14):SPARK}</span>${budgetHint.t}</div>
    </section>`;
  } else if (st===2){
    const lib = Object.entries(CREATIVES).filter(([k,v])=>v.app===d.app);
    body = `<section class="card sec"><h3><span class="k">${ic('img',15)}</span>Choose creatives</h3><div class="lead">Pick the ads to run. Questline shows the best performers more often.</div>
      <div class="lib">${lib.map(([k,v])=>{const on=d.cr.includes(k);return `<button class="libc ${on?'on':''}" data-act="cr:${k}" aria-pressed="${on}"><div class="thumb ${v.art} art"></div><span class="ck chk ${on?'on':''}" style="background:${on?'':'#fff'}">${ic('check',12,3)}</span><div class="bd"><b>${v.name}</b>${v.type} · CTR ${v.ctr}%${v.fatigue?' · <span style="color:var(--red)">fatiguing</span>':''}</div></button>`}).join('')}
      <button class="drop" data-act="upload">${ic('upload',22)}<div style="margin-top:6px"><b>Upload new</b><br>MP4, PNG or HTML5 playable</div></button></div>
      ${err.cr?`<div class="errtxt" style="margin-top:12px">Choose at least one creative.</div>`:''}
      <div class="hintai"><span class="s">${SPARK}</span>${d.cr.length<2?'Campaigns with 2–3 creatives learn faster: Questline can compare them and favour the winner.':d.cr.some(k=>CREATIVES[k].fatigue)?'“Holiday_Promo_V1” is fatiguing in another campaign. Consider leaving it out.':d.cr.every(k=>CREATIVES[k].type!=='Banner')?'Strong picks: videos and playables get the most clicks for games like yours.':'Nice mix. A video or playable alongside a banner usually performs best.'}</div></section>`;
  } else {
    const geoTxt = d.loc==='Global' ? `Worldwide${d.excl.length?` (excluding ${d.excl.join(', ')})`:''}` : d.countries.join(', ');
    body = `<section class="card sec review"><h3><span class="k">${ic('check',15)}</span>Review</h3><div class="lead">Check everything before launch. You can edit any step.</div>
      <dl><dt>Name</dt><dd>${esc(d.name)}</dd><dt>Game</dt><dd>${APPS[d.app].name}</dd><dt>Objective</dt><dd>${d.obj}</dd><dt>Locations</dt><dd>${esc(geoTxt)}</dd><dt>Audience</dt><dd>${d.age[0]}–${d.age[1]>=55?'55+':d.age[1]} · ${Object.keys(d.gender).filter(k=>d.gender[k]).join(', ')}</dd><dt>Platforms</dt><dd>${Object.keys(d.plat).filter(k=>d.plat[k]).join(', ')}</dd><dt>Budget</dt><dd>${fmtMoney(e.daily,e.daily%1?2:0)}/day · ${fmtMoney(e.total,0)} total</dd><dt>Schedule</dt><dd>${fmtDay(0)} – ${fmtDay(endOff)} (${d.days} days)</dd><dt>Creatives</dt><dd>${d.cr.map(k=>CREATIVES[k].name).join(', ')}</dd></dl>
      <div class="hintai"><span class="s">${SPARK}</span>The first 24–48 hours are a learning phase. Avoid big changes until it ends so results stay comparable.</div>
      <div class="hintai" style="background:var(--bg);border-color:var(--line)"><span class="s" style="color:var(--ink-3)">${ic('info',14)}</span>This is a demo: launching adds the campaign to your list. Nothing is billed.</div></section>`;
  }
  const foot = `<div class="foot"><button class="btn danger" data-act="discard">Discard</button><button class="btn ghost" style="border:0" data-act="savedraft">Save as draft</button>
    ${st>1?`<button class="btn ghost" style="margin-left:auto" data-act="step:${st-1}">${ic('back',16)}Back</button>`:'<span style="margin-left:auto"></span>'}
    ${st<3?`<span class="muted" style="font-size:13px">Next: ${steps[st][0]}</span><button class="btn primary" data-act="next">Continue${ic('arrow',16,2.2)}</button>`:`<button class="btn primary" data-act="launch">${ic('rocket',16)}${d.editing?'Save changes':'Launch campaign'}</button>`}</div>`;
  return `<div class="cflow">${side}<main class="main" id="main"><header class="top"><div><h2>${d.editing?'Edit campaign':'Create new campaign'}</h2><div style="font-size:12px" class="muted">Step ${st} of 3 · ${steps[st-1][0]}${d.tpl?` · from “${TEMPLATES.find(t=>t.id===d.tpl).name}” template`:''}</div></div>
    <div style="margin-left:auto;display:flex;gap:10px"><button class="btn ghost" data-act="templates">${ic('layers',16)}Use a template</button><button class="btn" style="background:var(--brand-50);color:var(--brand)" data-act="aisetup">${SPARK}Set up with AI</button></div></header>
    <div class="wrap page"><div style="display:flex;flex-direction:column;gap:20px">${body}</div>${estPanel}</div>${foot}</main></div>`;
}
function validate(step){
  const d = S.draft, err = {};
  if (step===1){ if (!d.name.trim()) err.name=1; if (d.loc==='Countries' && !d.countries.length) err.geo=1; if (!d.plat.Android && !d.plat.iOS) err.plat=1; if (!(d.budget>=5)) err.budget=1; }
  if (step===2 && !d.cr.length) err.cr=1;
  d.err = err; return !Object.keys(err).length;
}

/* ---------- overlays ---------- */
function closeOverlay(){ $('#ov').innerHTML=''; document.body.style.overflow=''; if (lastFocus) lastFocus.focus?.(); }
let lastFocus = null;
function openOverlay(html){
  lastFocus = document.activeElement;
  $('#ov').innerHTML = `<div class="scrim" data-act="close"></div>${html}`; document.body.style.overflow='hidden';
  const f = $('#ov [autofocus]') || $('#ov button, #ov input'); f && f.focus();
}
function modal(title, body, foot, icon){ openOverlay(`<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh2">${icon?`<div class="ai-i" style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--brand-50);color:var(--brand)">${icon}</div>`:''}<h3>${title}</h3><button class="xbtn" data-act="close" aria-label="Close">${ic('x',18)}</button></div><div class="mb">${body}</div><div class="mf">${foot}</div></div>`); }
function templatesDrawer(cat='All'){
  openOverlay(`<aside class="drawer" role="dialog" aria-modal="true" aria-label="Templates"><div class="dh"><h3>Start from a template<button class="xbtn" data-act="close" aria-label="Close">${ic('x',20)}</button></h3><p>Proven setups for first-time advertisers and new game releases. You can edit everything after.</p>
    <div class="seg" style="margin-top:16px">${['All','Launch','Growth','Retention'].map(k=>`<button class="${cat===k?'on':''}" data-act="tplcat:${k}">${k}</button>`).join('')}</div></div>
    <div style="padding:18px 24px;overflow:auto;flex:1">${TEMPLATES.filter(t=>cat==='All'||t.cat===cat).map(t=>`<div class="tpl ${t.rec?'rec':''}"><div class="th"><div class="ti" style="background:${t.tone[0]};color:${t.tone[1]}">${ic(t.icon,19)}</div><div><h4>${t.name}${t.rec?` <span class="pill brand" style="margin-left:6px;height:20px;font-size:11px">${SPARK}Recommended</span>`:''}</h4><div class="ts">${t.desc}</div></div><button class="btn ${t.rec?'primary':'ghost'} sm" style="margin-left:auto" data-act="usetpl:${t.id}">Use</button></div>
      <div class="tg"><div><small>Target</small><b>${t.d.loc==='Global'?'Global':t.d.countries.length>2?`${t.d.countries.length} markets`:t.d.countries.join(', ')}</b></div><div><small>Objective</small><b>${t.d.obj}</b></div><div><small>Budget</small><b>$${t.d.budget}/day</b></div><div><small>Creatives</small><b>${t.cr}</b></div></div></div>`).join('')}</div></aside>`);
}
function budgetModal(c){
  const draw = v => {
    const extra = v - c.daily, inst = c.daily/c.cpi + (extra>0 ? extra/c.cpi*0.85 : extra/c.cpi), roas = c.roas - Math.max(0,extra)/c.daily*0.1;
    return `<div style="display:flex;align-items:baseline;gap:8px"><span class="big num">$${v}</span><span class="muted">per day</span></div>
      <input type="range" class="single" min="5" max="100" value="${v}" data-field="mbudget" aria-label="Daily budget" style="margin-top:14px">
      <div class="ticks"><span>$5</span><span>$50</span><span>$100</span></div>
      <div class="cmpbox"><div><small>Installs per day</small><b>${fmtInt(c.daily/c.cpi)} → ${fmtInt(inst)}</b></div><div><small>Expected ROAS</small><b>${fmtX(c.roas)} → ${fmtX(roas)}</b></div></div>
      <div class="hintai"><span class="s">${SPARK}</span>${extra>0?'Extra budget reaches slightly less ideal players first, so cost per install rises a little.':extra<0?'A lower budget keeps only the best-performing placements.':'Move the slider to see the impact.'}</div>`;
  };
  modal(`Change daily budget`, `<p style="margin-bottom:14px">${esc(c.name)} · currently $${c.daily}/day</p><div id="bm">${draw(c.daily)}</div>`, `<button class="btn ghost" data-act="close">Cancel</button><button class="btn primary" data-act="savebudget:${c.id}">Save budget</button>`, ic('coin',18));
  $('#ov').dataset.bv = c.daily;
  $('#ov').oninput = e => { if (e.target.dataset.field==='mbudget'){ const v=+e.target.value; $('#ov').dataset.bv=v; $('#bm').innerHTML = draw(v); const r=$('#bm input'); r.focus(); } };
}
function swapModal(c){
  const cs = creativeStats();
  const cur = [...c.cr].sort((a,b)=>cs[a].ctr-cs[b].ctr);
  const opts = Object.keys(CREATIVES).filter(k=>CREATIVES[k].app===c.app && !c.cr.includes(k)).sort((a,b)=>CREATIVES[b].ctr-CREATIVES[a].ctr);
  if (!cur.length || !opts.length){ toast(opts.length?'This campaign has no creatives yet. Add some from Edit campaign.':'No other creatives for this game yet. Upload one first.'); return; }
  let out = cur[0], inn = opts[0];
  const draw = () => `<div class="lbl" style="font-weight:600;margin-bottom:4px">Replace</div>${cur.map(k=>`<button class="pick ${k===out?'on':''}" data-act="pickout:${k}">${thumb(k)}<div><b>${CREATIVES[k].name}</b><div class="muted" style="font-size:12px">CTR ${cs[k].ctr}%${cs[k].fat?' · down 18% in 3 days':''}</div></div><span style="margin-left:auto">${gradePill(cs[k].grade)}</span></button>`).join('')}
    <div class="lbl" style="font-weight:600;margin:16px 0 4px">With</div>${opts.map(k=>`<button class="pick ${k===inn?'on':''}" data-act="pickin:${k}">${thumb(k)}<div><b>${CREATIVES[k].name}</b><div class="muted" style="font-size:12px">${CREATIVES[k].type} · CTR ${CREATIVES[k].ctr}%</div></div>${k===opts[0]?'<span class="pill brand" style="margin-left:auto">Best match</span>':''}</button>`).join('')}
    <div class="hintai"><span class="s">${SPARK}</span>Expected click-through: ${cs[out].ctr}% → ${CREATIVES[inn].ctr}% (${CREATIVES[inn].ctr>cs[out].ctr?'+':''}${Math.round((CREATIVES[inn].ctr/cs[out].ctr-1)*100)}%).</div>`;
  modal('Swap creative', `<div id="sw">${draw()}</div>`, `<button class="btn ghost" data-act="close">Cancel</button><button class="btn primary" data-act="doswap:${c.id}">Swap creative</button>`, ic('swap',18));
  $('#ov').swapState = {get out(){return out}, get inn(){return inn}, set out(v){out=v; $('#sw').innerHTML=draw();}, set inn(v){inn=v; $('#sw').innerHTML=draw();}};
}
function targetModal(c){
  const st = {geo: c.geo[0]==='Global' ? [] : [...c.geo], excl:[...(c.excl||[])], global: c.geo[0]==='Global', age:[...c.age]};
  const draw = () => { const list = st.global ? st.excl : st.geo; return `<div class="lbl" style="font-weight:600">${st.global?'Worldwide, excluding':'Countries'}</div><div class="opts" style="margin:8px 0">${list.map(g=>`<span class="chip">${flag(g)}${g}<button data-act="tg-rm:${g}" aria-label="Remove ${g}">${ic('x',12)}</button></span>`).join('') || '<span class="muted">None</span>'}</div>
    <select data-field="tgadd" class="in" style="width:100%" aria-label="Add country"><option value="">+ Add a country…</option>${ALLC.filter(g=>!list.includes(g)).map(g=>`<option>${g}</option>`).join('')}</select>
    <div class="lbl" style="font-weight:600;margin-top:16px">Age: <span id="tga">${st.age[0]} – ${st.age[1]>=55?'55+':st.age[1]}</span></div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:6px"><input type="range" class="single" min="13" max="55" value="${st.age[0]}" data-field="tga0" aria-label="Minimum age"><input type="range" class="single" min="13" max="55" value="${st.age[1]}" data-field="tga1" aria-label="Maximum age"></div>`; };
  modal('Edit targeting', `<p style="margin-bottom:14px">${esc(c.name)}</p><div id="tg">${draw()}</div>`, `<button class="btn ghost" data-act="close">Cancel</button><button class="btn primary" data-act="savetarget:${c.id}">Save targeting</button>`, ic('target',18));
  const ov = $('#ov'); ov.tgState = st; ov.tgDraw = () => { $('#tg').innerHTML = draw(); };
  ov.onchange = e => { if (e.target.dataset.field==='tgadd' && e.target.value){ (st.global?st.excl:st.geo).push(e.target.value); ov.tgDraw(); } };
  ov.oninput = e => { const f=e.target.dataset.field; if (f==='tga0'||f==='tga1'){ const v=+e.target.value; if(f==='tga0') st.age[0]=Math.min(v,st.age[1]-1); else st.age[1]=Math.max(v,st.age[0]+1); $('#tga').textContent=`${st.age[0]} – ${st.age[1]>=55?'55+':st.age[1]}`; } };
}

/* ---------- toasts ---------- */
function toast(msg, undo){
  const t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status');
  t.innerHTML = `<span class="ti2">${ic('check',13,3)}</span><span>${msg}</span>${undo?'<button>Undo</button>':''}`;
  if (undo) t.querySelector('button').onclick = () => { undo(); t.remove(); render(); };
  $('#toasts').appendChild(t); setTimeout(()=>t.remove(), 4200);
}

/* ---------- actions ---------- */
const snapshot = () => JSON.stringify({camps:S.camps.map(({series,...c})=>c), applied:S.applied, fixedFatigue:S.fixedFatigue});
function restore(snap){ const o = JSON.parse(snap); S.camps.forEach(c => { const n = o.camps.find(x=>x.id===c.id); if (n) Object.assign(c, n); }); S.camps = S.camps.filter(c => o.camps.some(x=>x.id===c.id)); S.applied=o.applied; S.fixedFatigue=o.fixedFatigue; S.camps.forEach(genSeries); }
function act(a, el){
  const [k, v] = a.split(/:(.*)/s);
  const c = v && camp(v);
  const undoable = (fn, msg) => { const snap = snapshot(); fn(); S.camps.forEach(genSeries); toast(msg, () => restore(snap)); render(); };
  switch (k){
    case 'range': S.range=+v; S.answer=null; return render();
    case 'budgetBy': S.budgetBy=v; return render();
    case 'audBy': S.audBy=v; return render();
    case 'go': location.hash = v; return;
    case 'scroll': S.audBy='country'; render(); $('#'+v)?.scrollIntoView({behavior:'smooth',block:'center'}); return;
    case 'ask': S.answer={q:el.dataset.q, a:askAI(el.dataset.q)}; render(); $('#ask')?.scrollIntoView({block:'nearest'}); return;
    case 'shift': return undoable(() => { camp('ind').daily -= 5; camp('nam').daily += 5; S.applied.shift=1; }, 'Moved $5/day from India Install Push to North America Scale.');
    case 'swap': return swapModal(c);
    case 'pickout': $('#ov').swapState.out = v; return;
    case 'pickin': $('#ov').swapState.inn = v; return;
    case 'doswap': { const st = $('#ov').swapState; const o=st.out, n=st.inn; closeOverlay(); return undoable(() => { c.cr = c.cr.map(x => x===o ? n : x); if (o==='hp'){ S.fixedFatigue = !S.camps.some(x=>x.status==='active' && x.cr.includes('hp')); if (c.id==='ab1') { S.applied.swap=1; c.roas=Math.max(c.roas,1.95);} } S.applied['ai_'+c.id]=S.applied['ai_'+c.id]||(o===c.fatigue); }, `Swapped ${CREATIVES[o].name} for ${CREATIVES[n].name}.`); }
    case 'boost': return undoable(() => { c.daily += 10; S.applied['boost_'+c.id]=1; S.applied['ai_'+c.id]=1; }, `${c.name} is now $${c.daily+10}/day.`);
    case 'budget': return budgetModal(c);
    case 'savebudget': { const nv = +$('#ov').dataset.bv; closeOverlay(); if (nv===c.daily) return; return undoable(() => { c.daily = nv; }, `Daily budget set to $${nv}.`); }
    case 'target': return targetModal(c);
    case 'tg-rm': { const ov=$('#ov'), st=ov.tgState; const L = st.global?st.excl:st.geo; L.splice(L.indexOf(v),1); ov.tgDraw(); return; }
    case 'savetarget': { const st=$('#ov').tgState; if (!st.global && !st.geo.length){ toast('Add at least one country.'); return; } closeOverlay(); return undoable(() => { c.geo = st.global?['Global']:st.geo; c.excl = st.global?st.excl:[]; c.age = st.age; }, 'Targeting updated. Changes apply to new impressions right away.'); }
    case 'excl': return undoable(() => { c.excl = [...new Set([...(c.excl||[]),'Brazil','India'])]; c.roas = +(c.roas+0.2).toFixed(1); c.cpi *= 1.18; S.applied['ai_'+c.id]=1; }, 'Excluded Brazil and India.');
    case 'age': return undoable(() => { c.age=[25,44]; c.roas=+(c.roas+0.15).toFixed(1); S.applied['ai_'+c.id]=1; }, 'Age range set to 25–44.');
    case 'toggle': { const was = c.status; return undoable(() => { c.status = was==='paused' ? 'active' : 'paused'; if (c.status==='paused') c.pausedAt = 0; else delete c.pausedAt; }, was==='paused' ? `${c.name} resumed.` : `${c.name} paused. No more spend until you resume it.`); }
    case 'dup': { const n = {...JSON.parse(JSON.stringify((({series,...x})=>x)(c))), id:'c'+Date.now().toString(36), name:'Copy of '+c.name, status:'draft', start:1, end:1+(c.end-c.start)}; delete n.pausedAt; delete n.fatigue; S.camps.push(n); genSeries(n); toast(`Created “${n.name}” as a draft.`); location.hash = '#/campaign/'+n.id; return; }
    case 'edit': S.draft = draftFromCampaign(c); S.step = 1; location.hash = '#/create'; return;
    case 'bell': { const p = $('#bellpop'); if (p.innerHTML){ p.innerHTML=''; return; } const al = alerts(); p.innerHTML = `<div class="pop" role="menu">${al.length?al.map(x=>`<div class="pi" role="menuitem" tabindex="0" data-act="${x.act}"><div class="ai-i" style="width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--bg);flex:none">${ic(x.icon,16)}</div><div><h5>${x.t}</h5><p>${esc(x.p)}</p></div></div>`).join(''):'<p class="muted" style="padding:12px">You’re all caught up.</p>'}</div>`; return; }
    case 'sort': S.sort = {k:v, dir: S.sort.k===v ? -S.sort.dir : (['name','status'].includes(v)?1:-1)}; return render();
    case 'filter': S.filter=v; return render();
    case 'clearq': S.q=''; S.filter='all'; return render();
    case 'crf': S.crFilter=v; return render();
    case 'upload': return toast('Uploads are simulated in this demo. Pick an existing creative instead.');
    case 'close': return closeOverlay();
    // create flow
    case 'templates': return templatesDrawer();
    case 'tplcat': return templatesDrawer(v);
    case 'usetpl': { const t = TEMPLATES.find(x=>x.id===v); const keep = S.draft || newDraft(); S.draft = {...newDraft(), ...JSON.parse(JSON.stringify(t.d)), name: keep.name || `${APPS[keep.app].name.split(' ')[0]} ${t.name}`, app:keep.app, editing:keep.editing, cr:keep.cr, tpl:t.id}; S.step=1; closeOverlay(); toast(`“${t.name}” applied. Review and adjust anything.`); if (location.hash!=='#/create') location.hash='#/create'; else render(); return; }
    case 'aisetup': { const d=S.draft; const best = Object.entries(CREATIVES).filter(([k,x])=>x.app===d.app && !x.fatigue).sort((a,b)=>b[1].ctr-a[1].ctr).slice(0,2).map(([k])=>k); Object.assign(d, {name: d.name || `${APPS[d.app].name} – Q1 growth`, obj:'Installs', loc:'Global', countries:[], excl:['Japan','South Korea'], age:[18,44], gender:{Female:true,Male:true,Others:true}, plat:{Android:true,iOS:true}, budget:d.budgetType==='daily'?20:280, days:14, cr: d.cr.length?d.cr:best, err:{}}); toast('Quest AI filled in a recommended setup based on your past campaigns.'); return render(); }
    case 'obj': S.draft.obj=v; return render();
    case 'loc': S.draft.loc=v; S.draft.err.geo=0; return render();
    case 'rmgeo': { const L = S.draft.loc==='Global'?S.draft.excl:S.draft.countries; L.splice(L.indexOf(v),1); return render(); }
    case 'addgeo': { const L = S.draft.loc==='Global'?S.draft.excl:S.draft.countries; if (!L.includes(v)) L.push(v); S.draft.err.geo=0; render(); return; }
    case 'gender': { const g=S.draft.gender; if (g[v] && Object.values(g).filter(Boolean).length===1) return toast('Keep at least one gender selected.'); g[v]=!g[v]; return render(); }
    case 'plat': S.draft.plat[v]=!S.draft.plat[v]; S.draft.err.plat=0; return render();
    case 'btype': { const d=S.draft; if (d.budgetType===v) return; d.budget = v==='total' ? d.budget*d.days : Math.max(5, Math.round(d.budget/d.days)); d.budgetType=v; return render(); }
    case 'cr': { const L=S.draft.cr; L.includes(v)?L.splice(L.indexOf(v),1):L.push(v); S.draft.err.cr=0; return render(); }
    case 'step': { const n=+v; if (n>S.step){ for (let s=S.step; s<n; s++) if (!validate(s)){ S.step=s; render(); return; } } S.step=n; render(); window.scrollTo(0,0); return; }
    case 'next': if (validate(S.step)){ S.step++; window.scrollTo(0,0); } return render();
    case 'exit': case 'discard': return modal(k==='exit'?'Leave campaign setup?':'Discard this campaign?', k==='exit'?'Your progress isn’t saved yet. Save it as a draft to come back later.':'All the settings you entered will be lost.', `<button class="btn ghost" data-act="close">Keep editing</button>${k==='exit'?'<button class="btn ghost" data-act="savedraft">Save as draft</button>':''}<button class="btn danger" data-act="reallyexit">${k==='exit'?'Leave':'Discard'}</button>`);
    case 'reallyexit': closeOverlay(); S.draft=null; S.step=1; location.hash='#/overview'; return;
    case 'savedraft': { closeOverlay(); const d=S.draft; if (!d.name.trim()) d.name='Untitled campaign'; const c2 = upsertFromDraft('draft'); toast(`Saved “${c2.name}” as a draft.`); S.draft=null; S.step=1; location.hash='#/campaigns'; return; }
    case 'launch': { if (!validate(1)){ S.step=1; return render(); } if (!validate(2)){ S.step=2; return render(); } const wasEdit = S.draft.editing; const c2 = upsertFromDraft(wasEdit ? null : 'learning'); toast(wasEdit ? `Saved changes to “${c2.name}”.` : `“${c2.name}” launched. It’s now in its learning phase.`); S.draft=null; S.step=1; location.hash='#/campaign/'+c2.id; return; }
  }
}
function upsertFromDraft(status){
  const d = S.draft, e = estimate(d);
  const geo = d.loc==='Global' ? ['Global'] : [...d.countries];
  const base = {name:d.name.trim(), app:d.app, obj:d.obj, daily: Math.round(e.daily*100)/100, geo, excl: d.loc==='Global'?[...d.excl]:[], age:[...d.age], plat:Object.keys(d.plat).filter(k=>d.plat[k]), cr:[...d.cr]};
  let c = d.editing && camp(d.editing);
  if (c){ Object.assign(c, base); if (status) c.status = status; if (c.status==='draft' && status==='learning'){} }
  else { c = {id:'c'+Date.now().toString(36), ...base, status, cpi:e.cpi, roas:+e.roas.toFixed(1), target:+Math.max(1.2, e.roas*0.95).toFixed(1), d7:12, start: status==='draft'?1:0, end:(status==='draft'?1:0)+d.days-1, trend:0}; S.camps.push(c); }
  if (d.editing && c.status==='draft' && status==null){ c.status='learning'; c.start=0; c.end=d.days-1; }
  genSeries(c); return c;
}

/* ---------- router ---------- */
function parse(){ const h = location.hash.replace(/^#\/?/,'') || 'overview'; const [path, qs] = h.split('?'); return {parts: path.split('/'), params: new URLSearchParams(qs||'')}; }
let lastRoute = '';
function render(){
  const {parts, params} = parse();
  chartN = 0; for (const k in CH) delete CH[k];
  const [p0, p1] = parts;
  let html;
  if (p0==='overview') html = pOverview(params);
  else if (p0==='campaigns') html = pCampaigns();
  else if (p0==='campaign') html = pCampaign(p1);
  else if (p0==='creatives') html = pCreatives();
  else if (p0==='create' || p0==='templates') html = pCreate(params);
  else if (p0==='soon') html = pSoon(p1);
  else html = pNotFound();
  const route = parts.join('/');
  const y = route===lastRoute ? window.scrollY : 0;
  $('#root').innerHTML = html;
  $('#root').classList.toggle('noanim', route===lastRoute);
  document.title = ({overview:'Overview',campaigns:'Campaigns',campaign:(camp(p1)?.name||'Campaign'),creatives:'Creatives',create:'Create campaign',templates:'Templates'}[p0]||'Demo') + ' · Questline demo';
  bindCharts($('#root'));
  window.scrollTo(0, y);
  if (route!==lastRoute){ $('#main')?.focus?.({preventScroll:true}); }
  lastRoute = route;
  if (p0==='templates' && !$('#ov').innerHTML) { templatesDrawer(); history.replaceState(null,'','#/create'); lastRoute='create'; }
  if (params.get('ask')==='1'){ history.replaceState(null,'','#/overview'); const i=$('#ask input'); i && (i.scrollIntoView({block:'center'}), i.focus()); }
  renderTour();
}
function renderTour(){
  const el = $('#tour');
  if (S.tourClosed){ el.innerHTML=''; return; }
  el.innerHTML = `<div class="tour" role="complementary" aria-label="Demo guide"><h4><span style="color:var(--brand)">${SPARK}</span>Try these<button class="xbtn" data-act="closetour" aria-label="Close guide" style="width:28px;height:28px">${ic('x',15)}</button></h4>
    <ol><li>Switch the range to <b>30 days</b> and watch the AI summary rewrite itself.</li><li>Fix the <b>creative fatigue</b> alert in one click.</li><li>Open a campaign and try <b>Change budget</b>.</li><li>Create a campaign from a <b>template</b> and launch it.</li></ol>
    <a class="btn primary sm" href="#/overview" style="width:100%;justify-content:center" data-act="closetour">Start exploring</a></div>`;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (t){ const a = t.dataset.act;
    if (a==='closetour'){ S.tourClosed=true; renderTour(); if (t.tagName!=='A') e.preventDefault(); return; }
    if (a==='reset'){ e.preventDefault(); freshState(); S.tourClosed=true; toast('Demo reset to its starting data.'); location.hash='#/overview'; render(); return; }
    e.preventDefault(); if (!['bell'].includes(a)) $('#bellpop') && ($('#bellpop').innerHTML=''); act(a, t); return; }
  const row = e.target.closest('tr[data-href]'); if (row && !e.target.closest('a')) { location.hash = row.dataset.href; return; }
  if (!e.target.closest('.rel')){ $('#bellpop') && ($('#bellpop').innerHTML=''); $('#sres') && ($('#sres').innerHTML=''); }
  if (!e.target.closest('.combo')) $('#geodd') && ($('#geodd').innerHTML='');
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape'){ if ($('#ov').innerHTML) closeOverlay(); $('#bellpop') && ($('#bellpop').innerHTML=''); $('#sres') && ($('#sres').innerHTML=''); }
  if (e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ const s=$('#gsearch'); if (s){ e.preventDefault(); s.focus(); } }
  if (e.key==='Enter'){ const row = e.target.closest?.('tr[data-href]'); if (row){ location.hash=row.dataset.href; } const st=e.target.closest?.('[role=button][data-act],.pi[data-act]'); if (st){ act(st.dataset.act, st); } }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  if (f.dataset.form==='ask'){ const q = new FormData(f).get('q').toString().trim(); if (!q) return; S.answer={q, a:askAI(q)}; render(); $('#ask input')?.focus(); }
});
document.addEventListener('input', e => {
  const t = e.target, f = t.dataset?.field;
  if (t.id==='gsearch'){ const q=t.value.toLowerCase().trim(); const r=$('#sres'); if (!q){ r.innerHTML=''; return; }
    const cs = S.camps.filter(c=>c.name.toLowerCase().includes(q)).slice(0,5); const cr = Object.entries(CREATIVES).filter(([k,v])=>v.name.toLowerCase().includes(q)).slice(0,3);
    r.innerHTML = `<div class="sres">${cs.map(c=>`<a href="#/campaign/${c.id}">${gi(c.app,20)}${esc(c.name)}<span class="muted" style="margin-left:auto;font-size:12px">Campaign</span></a>`).join('')}${cr.map(([k,v])=>`<a href="#/creatives"><span class="thumb ${v.art}" style="width:28px;height:20px;border-radius:5px"></span>${v.name}<span class="muted" style="margin-left:auto;font-size:12px">Creative</span></a>`).join('')}${!cs.length&&!cr.length?'<p class="muted" style="padding:10px;font-size:13px">No matches</p>':''}</div>`; return; }
  if (t.id==='csearch'){ S.q=t.value; const pos=t.selectionStart; render(); const n=$('#csearch'); n.focus(); n.setSelectionRange(pos,pos); return; }
  if (!S.draft || !f) return;
  const d = S.draft;
  if (f==='name'){ d.name=t.value; if (d.err.name && d.name.trim()) { d.err.name=0; t.parentElement.classList.remove('err'); t.parentElement.nextElementSibling?.classList.contains('errtxt') && t.parentElement.nextElementSibling.remove(); } refreshEst(); return; }
  if (f==='budget'){ d.budget = Math.max(0, +t.value||0); d.err.budget = d.budget<5 ? 1 : 0; t.parentElement.classList.toggle('err', !!d.err.budget); refreshEst(); return; }
  if (f==='age0'||f==='age1'){ const v=+t.value; if (f==='age0') d.age[0]=Math.min(v, d.age[1]-3); else d.age[1]=Math.max(v, d.age[0]+3); t.value = f==='age0'?d.age[0]:d.age[1];
    $('#agev').textContent = `${d.age[0]} – ${d.age[1]>=55?'55+':d.age[1]}`; const fl=$('.dual .fl'); fl.style.left=(d.age[0]-13)/42*100+'%'; fl.style.right=(100-(d.age[1]-13)/42*100)+'%'; refreshEst(); return; }
  if (f==='geoq'){ const q=t.value.toLowerCase(); const L = d.loc==='Global'?d.excl:d.countries; const res = ALLC.filter(g=>!L.includes(g) && g.toLowerCase().includes(q));
    $('#geodd').innerHTML = res.length ? `<div class="dd" role="listbox">${res.map(g=>`<button role="option" data-act="addgeo:${g}">${flag(g)}${g}<small>${fmtMoney(GEO[g].cpi)} CPI · ${fmtX(GEO[g].roas)} ROAS</small></button>`).join('')}</div>` : ''; return; }
});
document.addEventListener('focusin', e => { if (e.target.id==='f-geo') e.target.dispatchEvent(new Event('input',{bubbles:true})); });
document.addEventListener('mousedown', e => { if (e.target.closest('.dd')) e.preventDefault(); });
document.addEventListener('focusout', e => { if (e.target.id==='f-geo') setTimeout(() => { if (document.activeElement?.id!=='f-geo' && !document.activeElement?.closest?.('#geodd')) { const dd=$('#geodd'); dd && (dd.innerHTML=''); } }, 180); });
document.addEventListener('change', e => {
  const t = e.target, f = t.dataset?.field; if (!S.draft || !f) return;
  if (f==='app'){ S.draft.app=t.value; S.draft.cr = S.draft.cr.filter(k=>CREATIVES[k].app===t.value); render(); }
  if (f==='days'){ const d=S.draft; const daily = d.budgetType==='daily'?d.budget:d.budget/d.days; d.days=+t.value; if (d.budgetType==='total') d.budget=Math.round(daily*d.days); render(); }
  if (f==='age0'||f==='age1'||f==='budget') render();
});
function refreshEst(){ // update the estimate panel without re-rendering the form (keeps focus while typing)
  if (!S.draft) return;
  const tmp = document.createElement('div'); tmp.innerHTML = pCreate();
  const nu = $('.est', tmp), old = $('.est'); if (nu && old) old.replaceWith(nu);
  const nh = $$('.hintai', tmp), oh = $$('.wrap .hintai'); if (nh.length===oh.length) oh.forEach((h,i)=>h.replaceWith(nh[i]));
}
window.addEventListener('hashchange', () => { if ($('#ov').innerHTML) closeOverlay(); render(); });

/* ---------- boot ---------- */
freshState();
document.body.insertAdjacentHTML('afterbegin', `<div class="demobar" role="banner"><span class="tag">Interactive demo</span><span><b>Questline</b> · an AI-assisted ad platform concept by Anand. All data is fictional.</span><div class="r"><button data-act="reset">${ic('reset',14)}Reset demo</button><a href="/work/dsp">${ic('back',14)}Back to case study</a></div></div>`);
$('#cont').onclick = () => { document.body.classList.add('force'); };
render();
})();
