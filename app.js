'use strict';
{
/* ---------- Hilfen ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wait = ms => new Promise(r => setTimeout(r, ms));
const I = (p, c = 'g') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICO = {
  back: I('<path d="M15 5l-7 7 7 7"/>'), next: I('<path d="M9 5l7 7-7 7"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), ok: I('<path d="M5 13l5 5L19 7"/>'),
  up: I('<path d="M6 14l6-6 6 6"/>'), note: I('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
  help: I('<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400"/><path d="M12 18h.01"/>'), trash: I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),
  skip: I('<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>'), stop: I('<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>'), undo: I('<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 8"/>'),
  swap: I('<path d="M4 8h14l-3-3M20 16H6l3 3"/>'), pause: I('<path d="M9 6v12M15 6v12"/>'), key: I('<circle cx="8" cy="8" r="4"/><path d="M11 11l8 8M16 16l2-2"/>'), people: I('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>')
};
const COL = ['#a32b33', '#b0822f', '#2f7463', '#8a3f66', '#3b5c8f', '#6f7436', '#7d553c', '#a9552c', '#64529a', '#2d7482', '#83303f', '#5f6d77'];
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Gespeicherter Stand ---------- */
const KEY = 'buehnefrei1';
const S = { players: [], vol: 80, ton: 2, sfx: true, hap: true, used: {},
  imp: { count: 1, cats: Object.keys(WORDS), hint: true, time: 3, score: {}, mode: 'wort', v: 0 },
  tab: { teams: 2, names: ['Haus Rabe', 'Haus Wolf', 'Haus Natter', 'Haus Eule'], sec: 60, goal: 25, kinds: ['say', 'mime', 'draw', 'one', 'laut', 'quiz'], adult: false, run: null, v: 0 },
  run: { mode: 'trink', lv: [1, 2], len: 45, run: null }, own: { imp: '', run: '' },
  kri: { run: null },
  mis: { open: 2, lv: ['locker', 'frech'], run: null } };
try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o.players && !o.ton) { o.ton = 2; o.vol = 80; } for (const k in o) if (k in S) S[k] = (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) ? { ...S[k], ...o[k] } : o[k]; } catch (e) {}
/* Stand aus der ersten Fassung übernehmen, aber in den neuen Farben und Teamnamen */
S.players.forEach((p, i) => { if (!COL.includes(p.col)) p.col = COL[i % COL.length]; });
if (['Team Tomate', 'Team Rouge'].includes(S.tab.names[0]) && ['Team Zitrone', 'Team Noir'].includes(S.tab.names[1])) S.tab.names = ['Haus Rabe', 'Haus Wolf', 'Haus Natter', 'Haus Eule'];
if (S.ton !== 2) { S.ton = 2; S.vol = 80; } /* die Musik war anfangs viel zu leise */
/* neue Themen und Disziplinen bei alten Ständen einmal dazunehmen */
if (S.imp.v < 2) { S.imp.v = 2; S.imp.cats = Object.keys(WORDS); } if (S.tab.v < 2) { S.tab.v = 2; S.tab.kinds = [...new Set([...S.tab.kinds, 'laut', 'quiz'])]; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
/* zieht Karten ohne Wiederholung, bis der Stapel leer ist */
function draw(key, list) {
  let u = new Set(S.used[key] || []), left = list.filter(x => !u.has(x));
  if (!left.length) { left = list; const k = new Set(list); u = new Set([...u].filter(x => !k.has(x))); }
  const c = pick(left); u.add(c); S.used[key] = [...u]; save(); return c;
}
const P = id => S.players.find(p => p.id === id) || { id, name: 'Weg', col: '#888' };
const av = (p, z) => `<span class="av" style="--a:${esc(p.col)}${z ? `;--z:${z}px` : ''}">${esc([...p.name][0] || '?').toUpperCase()}</span>`;

/* ---------- Federn wie bei iOS ---------- */
function spring(resp = .42, damp = .82) {
  const w = 2 * Math.PI / resp, d = Math.min(damp, .999), wd = w * Math.sqrt(1 - d * d), T = Math.min(1.5, 6.5 / (d * w)), pts = [];
  for (let i = 0; i <= 40; i++) { const t = T * i / 40; pts.push(i === 40 ? 1 : +(1 - Math.exp(-d * w * t) * (Math.cos(wd * t) + d * w / wd * Math.sin(wd * t))).toFixed(4)); }
  return { duration: T * 1000, easing: `linear(${pts.join(',')})` };
}
const SP = { push: spring(.46, .96), soft: spring(.5, .8), pop: spring(.38, .74), sheet: spring(.46, .88) };
if (!(window.CSS && CSS.supports('animation-timing-function', 'linear(0,1)'))) for (const k in SP) SP[k].easing = k === 'pop' ? 'cubic-bezier(.2,1.5,.4,1)' : 'cubic-bezier(.2,.9,.25,1)';
function anim(el, kf, o = SP.soft, delay = 0) {
  if (!el) return Promise.resolve();
  if (reduced) return Promise.resolve();
  return el.animate(kf, { ...o, delay, fill: 'backwards' }).finished.catch(() => {});
}
const popIn = (els, step = 45, from = 'translateY(26px) scale(.94)') => els.forEach((e, i) => anim(e, [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], SP.soft, i * step));

/* ---------- Ton & Haptik ---------- */
/* Läuft die App auf einer eigenen Seite (z. B. GitHub Pages)? Dann klappt sie auch ohne Internet. */
const FREI = document.documentElement.dataset.frei === '1';
if (FREI && 'serviceWorker' in navigator && location.protocol === 'https:' || FREI && location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
let ac = null, musicBus, sfxBus, curM = null, wantM = 'menu', tag = null, still = null, tonT = 0; const buf = {}, iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const LOOP = { menu: 46.45161, imposter: 39.18367, tabu: 29.09091, mission: 38.4, krimi: 46.82927, runde: 33.10345 }, FX = ['tap', 'pop', 'swoosh', 'curtain', 'paper', 'ok', 'skip', 'bad', 'tick', 'tock', 'gong', 'roll', 'reveal', 'win', 'deal', 'go', 'beep', 'dice', 'step', 'step2', 'door', 'thunder'];
const roh = {}; /* Dateien schon vor dem ersten Tippen holen */
const hol = n => roh[n] = roh[n] || fetch(`a/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete roh[n]; throw e; });
function load(n) { if (!buf[n]) buf[n] = hol(n).then(b => new Promise((ok, no) => { const p = ac.decodeAudioData(b.slice(0), ok, no); if (p && p.catch) p.catch(no); })).catch(() => { delete buf[n]; return null; }); return buf[n]; }
const mVol = () => (S.vol / 100) ** 1.5 * 2.6;
const vol = () => { if (ac) { musicBus.gain.setTargetAtTime(mVol(), ac.currentTime, .05); sfxBus.gain.value = S.sfx ? 1 : 0; } if (tag) { tag.volume = Math.min(1, S.vol / 100); S.vol ? tag.play().catch(() => {}) : tag.pause(); } };
function baue() { /* Musik und Geräusche laufen durch einen Begrenzer: laut genug fürs Handy, ohne zu verzerren */
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ac = new A(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 5; lim.ratio.value = 14; lim.attack.value = .004; lim.release.value = .18; lim.connect(ac.destination);
  musicBus = ac.createGain(); sfxBus = ac.createGain(); musicBus.connect(lim); sfxBus.connect(lim); musicBus.gain.value = 0; vol(); curM = null; FX.forEach(n => load('s_' + n)); music(wantM, true);
}
/* Ein stiller Ton im Hintergrund, damit das iPhone auch bei stummgeschalteter Klingel spielt */
function stille() { if (!iOS || still) return; const n = 4000, d = new Uint8Array(44 + n), v = new DataView(d.buffer), w = (o, t) => [...t].forEach((c, i) => d[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); d.fill(128, 44); let b = ''; d.forEach(x => b += String.fromCharCode(x)); still = new Audio('data:audio/wav;base64,' + btoa(b)); still.loop = true; still.setAttribute('playsinline', ''); still.play().catch(() => { still = null; }); }
function unlock() {
  if (!ac) baue(); stille(); if (!ac) return ersatz(wantM);
  if (ac.state !== 'running') ac.resume().catch(() => {});
  const now = Date.now(); if (now - tonT < 4000) return; tonT = now; const t0 = ac.currentTime, alt = ac; /* Läuft die Uhr nicht, hängt der Ton: neu aufbauen */
  setTimeout(() => { if (ac === alt && !document.hidden && ac.currentTime === t0) { try { alt.close(); } catch (e) {} ac = null; for (const k in buf) delete buf[k]; curM = null; } }, 1500);
}
/* Notfalls spielt ein ganz normales Audio-Element die Musik */
function ersatz(n) { if (tag && tag.n === n) return tag.play().catch(() => {}); if (tag) tag.pause(); tag = new Audio(`a/${n}.mp3`); tag.n = n; tag.loop = true; tag.setAttribute('playsinline', ''); tag.volume = Math.min(1, S.vol / 100); if (S.vol) tag.play().catch(() => {}); }
['touchend', 'pointerup', 'click', 'keydown'].forEach(t => addEventListener(t, unlock, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (document.hidden) { ac && ac.suspend().catch(() => {}); still && still.pause(); tag && tag.pause(); } else { ac && ac.resume().catch(() => {}); still && still.play().catch(() => { still = null; }); tag && S.vol && tag.play().catch(() => {}); } });
async function music(n, force) {
  if (n === wantM && !force) return; wantM = n; if (!ac) { if (tag) ersatz(n); return; }
  const A = ac, b = await load(n); if (A !== ac || wantM !== n || (curM && curM.n === n)) return; if (!b) return ersatz(n); if (tag) { tag.pause(); tag = null; }
  const old = curM, g = ac.createGain(), s = ac.createBufferSource(), t = ac.currentTime;
  s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = Math.min(b.duration, .12 + LOOP[n]); s.connect(g); g.connect(musicBus);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .5); s.start(0, .12); curM = { n, s, g };
  if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, .2); old.s.stop(t + 1.2); }
}
function duck(sec) { if (!curM || !ac) return; const g = curM.g.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.22, t, .08); g.setTargetAtTime(1, t + sec, .4); }
async function sfx(n, gain = 1) { if (!ac || !S.sfx) return; const b = await load('s_' + n); if (!b || !ac) return; const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = gain; s.buffer = b; s.connect(g); g.connect(sfxBus); s.start(); }
const tonStand = () => !S.vol ? 'Musik steht auf null. Schieb den Regler nach rechts.' : tag ? 'Musik läuft im einfachen Modus.' : !ac ? 'Tippe auf „Ton neu starten“.' : ac.state !== 'running' ? 'Der Browser hält den Ton an. Tippe auf „Ton neu starten“.' : curM ? 'Musik läuft. Nichts zu hören? Dann ist die Medienlautstärke zu leise: Drück jetzt die Lauter-Taste.' : 'Musik wird geladen.';
function tonNeu() { try { ac && ac.close(); } catch (e) {} ac = null; curM = null; if (still) still.pause(); still = null; if (tag) tag.pause(); tag = null; for (const k in buf) delete buf[k]; tonT = 0; if (S.vol < 40) S.vol = 80; save(); unlock(); }
let hapBusy = false;
function hap(ms = 8) { if (!S.hap) return; if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } else { hapBusy = true; $('#hap').click(); hapBusy = false; } }
let wl = null; async function awake(on) { try { if (on && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => wl = null); } else if (!on && wl) { wl.release(); wl = null; } } catch (e) {} }

/* ---------- Konfetti ---------- */
const fx = $('#fx'), fc = fx.getContext('2d'); let bits = [], fxOn = false;
function confetti(n = 130, cols = ['#e2a85a', '#b3202c', '#f2dcd2', '#7a0f1d', '#c8763e']) {
  if (reduced) return; const W = fx.width = fx.clientWidth * 2, H = fx.height = fx.clientHeight * 2;
  for (let i = 0; i < n; i++) { const l = i % 2; bits.push({ x: l ? -20 : W + 20, y: H * (.35 + Math.random() * .3), vx: (l ? 1 : -1) * (8 + Math.random() * 24), vy: -14 - Math.random() * 30, r: Math.random() * 6, vr: (Math.random() - .5) * .4, w: 5 + Math.random() * 6, h: 14 + Math.random() * 14, c: pick(cols), t: Math.random() * 6 }); }
  if (fxOn) return; fxOn = true; let last = performance.now();
  requestAnimationFrame(function f(now) {
    const k = Math.min(2.5, (now - last) / 16.7); last = now; fc.clearRect(0, 0, W, H);
    for (const b of bits) { b.vy += .85 * k; b.vx *= .985 ** k; b.vy = Math.min(b.vy, 13); b.x += (b.vx + Math.sin(b.t += .08 * k) * 2) * k; b.y += b.vy * k; b.r += b.vr * k; fc.save(); fc.translate(b.x, b.y); fc.rotate(b.r); fc.scale(1, Math.cos(b.t * 1.7)); fc.fillStyle = b.c; fc.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); fc.restore(); }
    bits = bits.filter(b => b.y < H + 40); if (bits.length) requestAnimationFrame(f); else { fxOn = false; fc.clearRect(0, 0, W, H); }
  });
}

/* ---------- Navigation ---------- */
const nav = $('#nav'), over = $('#over'), stack = []; let busy = false;
function on(el, map) { el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || !el.contains(b) || busy || hapBusy) return; const f = map[b.dataset.a]; if (f) { if (!b.dataset.q) { sfx('tap'); hap(); } f(b, b.dataset.v); } }); }
const scr = {}; /* Name -> {cls, back, music, make(el, p)} */
function build(name, p = {}) {
  const d = scr[name], el = document.createElement('section'); el.className = 'scr ' + d.cls; el.id = d.id || '';
  const o = { name, p, el, d }; o.off = d.make(el, p, o) || null; return o;
}
const enter = o => { if (o.d.music) music(o.d.music); const s = $('.scroll', o.el), b = $('.bar', o.el); if (s && b) s.onscroll = () => b.classList.toggle('on', s.scrollTop > 150); o.d.shown && o.d.shown(o.el, o.p); };
const kill = o => { o.off && o.off(); o.el.remove(); };
function refresh(o) { const keep = $('.scroll', o.el)?.scrollTop, n = build(o.name, o.p); o.off && o.off(); o.el.replaceWith(n.el); o.el = n.el; o.off = n.off; if (keep) $('.scroll', o.el).scrollTop = keep; enter(o); }
const top = () => stack[stack.length - 1];
let torNr = 0;
async function curtain(mid) { /* der Wald schließt sich und gibt den Weg wieder frei */
  const c = $('#curtain'), [l, r] = $$('img', c); if (reduced) { mid(); return; }
  const nr = ++torNr; $$('img', c).forEach(i => i.getAnimations().forEach(q => { q.finished.catch(() => {}); q.cancel(); })); c.style.visibility = 'visible'; sfx('curtain');
  const X = [['translateX(-101%)', 'translateX(0)'], ['translateX(101%) scaleX(-1)', 'translateX(0) scaleX(-1)']], z = { duration: 520, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' };
  const a = l.animate(X[0].map(transform => ({ transform })), z); r.animate(X[1].map(transform => ({ transform })), z); await a.finished; hap(10); mid(); await wait(160);
  const y = { duration: 820, easing: 'cubic-bezier(.5,0,.1,1)', fill: 'forwards' }, e = l.animate(X[0].map(transform => ({ transform })).reverse(), y); r.animate(X[1].map(transform => ({ transform })).reverse(), y);
  await wait(360); e.finished.then(() => { if (nr !== torNr) return; /* ein neuer Übergang läuft schon */ c.style.visibility = 'hidden'; $$('img', c).forEach(i => i.getAnimations().forEach(q => q.cancel())); }, () => {});
}
async function go(name, p, how = 'push') {
  if (busy) return; busy = true; const old = top(), n = build(name, p), auf = how === 'auf'; if (auf) how = 'fade'; /* auf: überblenden, die alte Seite bleibt darunter */
  try {
    if (how === 'curtain') { await curtain(() => { nav.append(n.el); if (old) old.el.style.display = 'none'; stack.push(n); enter(n); }); }
    else if (how === 'fade' || how === 'swap') {
      nav.append(n.el); if (!auf) stack.pop(); stack.push(n); enter(n);
      await anim(n.el, how === 'fade' ? [{ opacity: 0, transform: 'scale(1.05)' }, { opacity: 1, transform: 'none' }] : [{ transform: 'translateX(100%)' }, { transform: 'none' }], how === 'fade' ? { duration: 300, easing: 'ease-out' } : SP.push);
      if (auf) old.el.style.display = 'none'; else kill(old);
    } else {
      nav.append(n.el); stack.push(n); enter(n); sfx('swoosh', .5);
      if (old) anim(old.el, [{ transform: 'none' }, { transform: 'translateX(-30%)' }], SP.push);
      await anim(n.el, [{ transform: 'translateX(100%)' }, { transform: 'none' }], SP.push); if (old) old.el.style.display = 'none';
    }
  } finally { busy = false; }
}
async function pop(how, from = 0) {
  if (busy || stack.length < 2) return; busy = true; const o = stack.pop(), u = top();
  const show = () => { u.el.style.display = ''; refresh(u); };
  if (how === 'curtain') await curtain(() => { show(); kill(o); });
  else { show(); nav.append(o.el); sfx('swoosh', .4); const W = nav.clientWidth; u.el.style.transform = ''; anim(u.el, [{ transform: `translateX(${-30 + 30 * from / W}%)` }, { transform: 'none' }], SP.push); if (!reduced) { await o.el.animate([{ transform: `translateX(${from}px)` }, { transform: 'translateX(102%)' }], { ...SP.push, fill: 'forwards' }).finished; } kill(o); }
  busy = false;
}
async function home() { /* zurück bis zum Hauptmenü */
  if (busy) return; busy = true; await curtain(() => { while (stack.length > 1) kill(stack.pop()); stack[0].el.style.display = ''; refresh(stack[0]); }); busy = false;
}
/* Wischen vom linken Rand = zurück */
{ let g = null;
  nav.addEventListener('pointerdown', e => { const r = nav.getBoundingClientRect(); if (e.clientX - r.left < 26 && stack.length > 1 && top().d.back && !busy) g = { x: e.clientX, y: e.clientY, t: e.timeStamp, on: false, id: e.pointerId }; }, true);
  addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; const dx = Math.max(0, e.clientX - g.x); if (!g.on && dx > 8 && dx > Math.abs(e.clientY - g.y)) { g.on = true; stack[stack.length - 2].el.style.display = ''; } if (g.on) { top().el.style.transform = `translateX(${dx}px)`; stack[stack.length - 2].el.style.transform = `translateX(${-30 + 30 * dx / nav.clientWidth}%)`; } });
  const end = e => { if (!g || e.pointerId !== g.id) return; const q = g; g = null; if (!q.on) return; const dx = Math.max(0, e.clientX - q.x), v = dx / Math.max(1, e.timeStamp - q.t), T = top(), U = stack[stack.length - 2]; T.el.style.transform = ''; U.el.style.transform = '';
    if (dx > nav.clientWidth * .4 || v > .5) { hap(); pop('', dx); } else { anim(T.el, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], SP.push).then(() => { if (top() === T && !busy) U.el.style.display = 'none'; }); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end); }

/* ---------- Blätter, Hinweise, Toast ---------- */
let sheetUp = null;
function sheet(title, html, bind, o = {}) {
  if (sheetUp) return; const d = document.createElement('div'); d.className = 'dim'; const s = document.createElement('div'); s.className = 'sheet' + (o.tall ? ' tall' : ''); s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', title);
  s.innerHTML = `<div class="grab"><div><h2>${title}</h2><button class="x" data-a="x" aria-label="Schließen">${ICO.x}</button></div></div><div class="scroll">${html}</div>${o.foot || ''}`;
  over.append(d, s); sfx('swoosh', .45);
  const H = () => s.offsetHeight, setNav = k => { nav.style.transform = k > .001 ? `translateY(${k * 14}px) scale(${1 - k * .07})` : ''; nav.style.borderRadius = k > .001 ? `${k * 34}px` : ''; };
  anim(d, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); anim(s, [{ transform: 'translateY(100%)' }, { transform: 'none' }], SP.sheet); setNav(1); anim(nav, [{ transform: 'none', borderRadius: '0px' }, { transform: 'translateY(14px) scale(.93)', borderRadius: '34px' }], SP.sheet);
  let closing = false;
  const close = async (from = 0) => { if (closing) return; closing = true; sheetUp = null; document.activeElement?.blur?.(); const k = 1 - clamp(from / H(), 0, 1), f = [{ transform: `translateY(${14 * k}px) scale(${1 - k * .07})`, borderRadius: `${34 * k}px` }, { transform: 'none', borderRadius: '0px' }]; setNav(0); anim(nav, f, SP.sheet); d.style.pointerEvents = s.style.pointerEvents = 'none';
    o.done && o.done(); if (!reduced) { d.animate([{ opacity: k }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); await s.animate([{ transform: `translateY(${from}px)` }, { transform: 'translateY(104%)' }], { ...spring(.4, .98), fill: 'forwards' }).finished; } d.remove(); s.remove(); };
  sheetUp = { el: s, close }; d.onclick = () => close();
  let g = null; const h = $('.grab', s);
  h.onpointerdown = e => { if (e.target.closest('.x')) return; g = { y: e.clientY, t: e.timeStamp, d: 0 }; h.setPointerCapture(e.pointerId); };
  h.onpointermove = e => { if (!g) return; let y = e.clientY - g.y; if (y < 0) y = -Math.sqrt(-y) * 1.6; g.d = y; s.style.transform = `translateY(${y}px)`; const k = 1 - clamp(y / H(), 0, 1); setNav(k); d.style.opacity = k; };
  h.onpointerup = h.onpointercancel = e => { if (!g) return; const q = g; g = null; s.style.transform = ''; d.style.opacity = ''; const v = q.d / Math.max(1, e.timeStamp - q.t); if (q.d > H() * .33 || v > .55) close(q.d); else { setNav(1); anim(s, [{ transform: `translateY(${q.d}px)` }, { transform: 'none' }], SP.soft); } };
  on(s, { x: () => close() }); bind && bind(s, close); return sheetUp;
}
function ask(title, text, buttons) {
  const d = document.createElement('div'); d.className = 'dim'; const a = document.createElement('div'); a.className = 'alert'; a.setAttribute('role', 'alertdialog');
  a.innerHTML = `<div><h3>${title}</h3><p>${text}</p></div>` + buttons.map((b, i) => `<button data-i="${i}" ${b[2] ? 'style="font-weight:500;color:inherit"' : ''}>${b[0]}</button>`).join('');
  over.append(d, a); anim(d, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); anim(a, [{ opacity: 0, transform: 'scale(1.18)' }, { opacity: 1, transform: 'none' }], SP.soft);
  a.onclick = async e => { const b = e.target.closest('button'); if (!b) return; a.onclick = null; sfx('tap'); hap(); d.style.opacity = a.style.opacity = 0; anim(a, [{ opacity: 1 }, { opacity: 0, transform: 'scale(.95)' }], { duration: 160 }); await anim(d, [{ opacity: 1 }, { opacity: 0 }], { duration: 180 }); d.remove(); a.remove(); const f = buttons[+b.dataset.i][1]; f && f(); };
}
let isT; function toast(t) { const i = $('#island'); clearTimeout(isT); i.textContent = t; i.style.visibility = 'visible'; i.style.transform = 'translate(-50%,0)'; i.getAnimations().forEach(a => a.cancel()); anim(i, [{ transform: 'translate(-50%,-160%) scale(.4)' }, { transform: 'translate(-50%,0)' }], spring(.5, .7)); isT = setTimeout(() => { i.style.transform = ''; anim(i, [{ transform: 'translate(-50%,0)' }, { transform: 'translate(-50%,-160%) scale(.5)' }], SP.push).then(() => i.style.visibility = 'hidden'); if (reduced) i.style.visibility = 'hidden'; }, 2100); }

/* ---------- Bausteine ---------- */
const bar = (mid, right = '', back = 'Zurück') => `<div class="bar"><button class="back" data-a="back">${ICO.back}${back}</button><span class="mid">${mid}</span>${right}</div>`;
const xbar = (right = '<span style="width:44px"></span>') => `<div class="bar"><button class="ic" data-a="quit" aria-label="Runde beenden">${ICO.x}</button>${right}</div>`;
const helpB = `<button class="ic" data-a="help" aria-label="Spielregeln">${ICO.help}</button>`;
const seg = (a, opts, cur) => `<div class="seg" data-seg="${a}"><i style="width:calc((100% - 6px)/${opts.length});transform:translateX(${100 * opts.findIndex(o => o[0] === cur)}%)"></i>${opts.map(o => `<button data-v="${o[0]}" aria-pressed="${o[0] === cur}">${o[1]}</button>`).join('')}</div>`;
function bindSeg(el, a, opts, set) { const s = $(`[data-seg=${a}]`, el); s.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = $$('button', s).indexOf(b); $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); $('i', s).style.transform = `translateX(${100 * i}%)`; sfx('tap'); hap(); set(opts[i][0]); }; }
const sw = (a, t, sub, onn) => `<button class="li" role="switch" data-a="${a}" aria-checked="${!!onn}"><span>${t}${sub ? `<small>${sub}</small>` : ''}</span><span class="sw"><i></i></span></button>`;
const flip = b => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', v); return v; };
const plRow = () => `<button class="li" data-a="players"><span>Mitspieler<small>${S.players.length ? esc(S.players.map(p => p.name).join(', ')) : 'Noch niemand eingetragen'}</small></span><b>${S.players.length}</b>${ICO.next}</button>`;
const fit = (w, max = 46, box = 290) => Math.round(clamp(box / (Math.max(...w.split(/[\s-]/).map(x => x.length)) * .74), 17, max * .86));
const RULES = {
  imp: ['So geht Imposter', ['<b>Alle bekommen dasselbe Wort</b>, nur der Imposter nicht. Das Handy geht reihum, jeder deckt heimlich seine Karte auf.', '<b>Reihum sagt jeder einen Begriff</b> zum Wort. Zu genau verrät es dem Imposter, zu vage macht dich verdächtig.', '<b>Diskutiert und stimmt ab.</b> Zählt gemeinsam auf drei und zeigt auf die Person, die ihr verdächtigt.', '<b>Erwischt?</b> Dann darf der Imposter noch das Wort raten. Liegt er richtig, gewinnt er trotzdem.', '<b>Variante Fragen:</b> Alle beantworten heimlich gelesene Fragen, nur der Imposter hat eine andere. Er weiß es selbst nicht, bis die echte Frage aufgedeckt wird.']],
  tab: ['So geht der Tabu-Mix', ['<b>Vor jeder Runde wird ausgelost</b>, was dran ist: erklären, Pantomime, zeichnen, nur ein Wort, Geräusche oder Quiz.', '<b>Wer dran ist, hält das Handy.</b> Das eigene Team rät, das andere passt auf, dass nicht geschummelt wird.', '<b>Karte nach rechts wischen</b> heißt erraten, nach links heißt weiter. Pro Runde dürft ihr dreimal überspringen.', '<b>Verbotenes Wort gesagt?</b> Auf „Tabu“ tippen, das kostet einen Punkt. Pantomime, Zeichnen und Geräusche zählen doppelt.']],
  mis: ['So gehen geheime Missionen', ['<b>Jeder bekommt geheime Aufträge</b>, die nebenbei den ganzen Abend laufen, auch während ihr etwas anderes spielt.', '<b>Zum Nachsehen</b> tippst du auf deinen Namen und schiebst den Riegel auf. Niemand schaut mit.', '<b>Geschafft?</b> Punkte einsacken, sofort kommt ein neuer Auftrag. Zeugen helfen, falls jemand zweifelt.', '<b>Blitzaufträge</b> sind für alle gleichzeitig. Wer zuerst fertig ist, bekommt zwei Punkte.', '<b>Erwischt?</b> Dann bekommt die Person, die dich durchschaut hat, einen Punkt.']]
};
RULES.run = ['So geht die Letzte Runde', ['<b>Das Handy liegt in der Mitte.</b> Lest die Karte laut vor, erledigt sie und wischt weiter.', '<b>Regeln gelten mehrere Karten lang.</b> Oben seht ihr, welche gerade läuft und wie lange noch.', '<b>Bei der Zündschnur</b> sagt ihr reihum Begriffe, bis es knallt. Niemand weiß, wann.', '<b>Die Kerze zeigt, wie weit ihr seid.</b> Je kürzer sie ist, desto wilder werden die Karten.', '<b>Ablehnen ist immer erlaubt.</b> Mit Strafpunkten klappt alles auch ohne Alkohol.']];
RULES.kri = ['So geht die Mordnacht', ['<b>Drei Karten liegen verdeckt im Umschlag:</b> wer, womit und wo. Alle anderen Karten werden an euch verteilt. Das Handy liegt in der Mitte.', '<b>Bist du dran, würfelst du</b> und ziehst deine Figur über das Brett. Räume betrittst du durch die goldenen Türen. In vier Räumen gibt es Geheimgänge.', '<b>Funkelnde Felder</b> sind Fundstücke. Bleibst du darauf stehen, bekommst du einen Vorteil, zum Beispiel einen zweiten Wurf oder einen Hinweis.', '<b>In einem Raum äußerst du einen Verdacht.</b> Die Figur und die Waffe wandern zu dir. Reihum wird geprüft, wer widerlegen kann. Die Karte siehst nur du.', '<b>Dein Notizbuch</b> öffnest du über deine Figur ganz oben. Vieles trägt es selbst ein, den Rest markierst du.', '<b>Sicher?</b> Dann erheb Anklage. Stimmt alles, gewinnst du. Liegst du falsch, ermittelst du nicht weiter.']];
const help = k => sheet(RULES[k][0], `<ol class="rules">${RULES[k][1].map(t => `<li><span>${t}</span></li>`).join('')}</ol>`);

function playersSheet(done) {
  const list = s => { $('#pls', s).innerHTML = S.players.length ? S.players.map(p => `<div class="pl" data-id="${p.id}">${av(p, 38)}<input id="pn${p.id}" value="${esc(p.name)}" maxlength="14" aria-label="Name" autocomplete="off"><button class="del" data-a="del" data-v="${p.id}" aria-label="${esc(p.name)} entfernen">${ICO.trash}</button></div>`).join('') : ''; $('#pls', s).style.display = S.players.length ? '' : 'none'; $('#plh', s).textContent = S.players.length < 3 ? `Tragt mindestens drei Leute ein. ${S.players.length ? `Noch ${3 - S.players.length}.` : ''}` : `${S.players.length} Leute sind dabei.`; };
  sheet('Mitspieler', `<form class="add"><input id="newp" placeholder="Name" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button aria-label="Hinzufügen">+</button></form><p id="plh" class="cap" style="margin-left:4px"></p><div class="grp" id="pls"></div>`, s => {
    list(s); const f = $('form', s), i = $('input', f);
    f.onsubmit = e => { e.preventDefault(); const v = i.value.trim(); if (!v) return i.focus(); if (S.players.length >= 14) return toast('Mehr als 14 passen nicht in die Runde'); if (S.players.some(p => p.name.toLowerCase() === v.toLowerCase())) return toast(`${v} ist schon dabei`); const c = COL.find(c => !S.players.some(p => p.col === c)) || pick(COL); S.players.push({ id: Date.now().toString(36) + rnd(99), name: v, col: c }); save(); i.value = ''; list(s); sfx('pop'); hap(); const r = $('#pls', s).lastElementChild; anim(r, [{ opacity: 0, transform: 'translateX(-30px)' }, { opacity: 1, transform: 'none' }], SP.pop); anim($('.av', r), [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop, 60); i.focus(); r.scrollIntoView({ block: 'nearest' }); };
    $('#pls', s).onchange = e => { const id = e.target.closest('.pl').dataset.id, v = e.target.value.trim(); if (v) P(id).name = v; save(); list(s); };
    on(s, { del: async (b, v) => { if (S.mis.run && S.mis.run.who[v]) { ask('Trotzdem entfernen?', 'Die laufenden Missionen dieser Person gehen dabei verloren.', [['Entfernen', rm], ['Abbrechen', null, 1]]); } else rm(); async function rm() { const r = b.closest('.pl'); await anim(r, [{ opacity: 1 }, { opacity: 0, transform: 'translateX(-60%)' }], { duration: 200 }); S.players = S.players.filter(p => p.id !== v); if (S.mis.run) delete S.mis.run.who[v]; save(); list(s); } } });
  }, { tall: true, done: () => { done ? done() : refresh(top()); } });
}
function soundSheet() {
  sheet('Ton', `<p class="cap">Musik</p><div class="grp"><div class="li"><input type="range" id="vol" min="0" max="100" value="${S.vol}" style="--v:${S.vol}%" aria-label="Musiklautstärke"></div></div><div class="grp">${sw('sfx', 'Soundeffekte', '', S.sfx)}${sw('hap', 'Vibration', 'Nur wenn dein iPhone das im Browser erlaubt', S.hap)}</div><p class="cap" id="tst" role="status" style="line-height:1.4"></p><button class="btn2" data-a="neu">Ton neu starten</button>${FREI ? '<button class="btn2" data-a="teil" style="margin-top:10px">App mit Freunden teilen</button>' : '<div style="display:grid;place-items:center;margin-top:12px"><claude-share></claude-share></div>'}`, s => { const t = $("#tst", s), iv = setInterval(() => { if (!s.isConnected) return clearInterval(iv); t.textContent = tonStand(); }, 400); t.textContent = tonStand();
    $('#vol', s).oninput = e => { S.vol = +e.target.value; e.target.style.setProperty('--v', S.vol + '%'); vol(); save(); }; on(s, { teil: async () => { const u = location.href.split(/[?#]/)[0]; try { if (navigator.share) await navigator.share({ title: 'Bühne frei', url: u }); else { await navigator.clipboard.writeText(u); toast('Link kopiert'); } } catch (e) {} }, neu: () => { tonNeu(); const v = $('#vol', s); v.value = S.vol; v.style.setProperty('--v', S.vol + '%'); setTimeout(() => sfx('ok'), 700); }, sfx: b => { S.sfx = flip(b); vol(); save(); }, hap: b => { S.hap = flip(b); save(); } }); });
}
const quitAsk = (t = 'Runde beenden?') => ask(t, 'Diese Runde wird nicht gewertet.', [['Beenden', () => pop('curtain')], ['Weiterspielen', null, 1]]);
const need = (n, f) => { if (S.players.length >= n) return true; playersSheet(() => { refresh(top()); if (S.players.length >= n) setTimeout(f, 420); }); return false; };

/* Riegel: schieben zum Öffnen */
function slider(el, open) {
  const s = $('.slide', el), b = $('button', s); let g = null, x = 0; const M = () => s.clientWidth - 68;
  b.onpointerdown = e => { g = { x: e.clientX }; b.setPointerCapture(e.pointerId); }; b.onpointermove = e => { if (!g) return; x = clamp(e.clientX - g.x, 0, M()); b.style.transform = `translateX(${x}px)`; $('span', s).style.opacity = 1 - x / M() * 1.6; };
  b.onpointerup = b.onpointercancel = () => { if (!g) return; g = null; if (x > M() * .82) return open(); const f = x; x = 0; b.style.transform = ''; $('span', s).style.opacity = 1; anim(b, [{ transform: `translateX(${f}px)` }, { transform: 'none' }], spring(.4, .65)); };
  b.onkeydown = e => { if (e.key === 'Enter') open(); };
}
/* Vorhangkarte: hochziehen zeigt, loslassen verdeckt */
function secret(el, onSeen) {
  const c = $('.cover', el); let g = null, seen = false, y = 0; const set = v => { y = v; c.style.transform = v ? `translateY(${v}px)` : ''; };
  const back = () => { const f = y; set(0); anim(c, [{ transform: `translateY(${f}px)` }, { transform: 'none' }], spring(.4, .74)); if (f < -60) sfx('swoosh', .5); };
  c.onpointerdown = e => { g = { y: e.clientY }; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!g) return; const H = el.clientHeight; let d = e.clientY - g.y; d = d > 0 ? Math.sqrt(d) : Math.max(d * 1.25, -H * .97); set(d); if (d < -H * .5 && !seen) { seen = true; hap(14); sfx('deal', .7); onSeen(); } };
  c.onpointerup = c.onpointercancel = () => { if (!g) return; g = null; if (y > -12) { set(0); anim(c, [{ transform: 'none' }, { transform: 'translateY(-46px)' }, { transform: 'none' }], { duration: 520, easing: 'ease-in-out' }); } else back(); };
  c.onkeydown = e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (y) back(); else { set(-el.clientHeight * .97); if (!seen) { seen = true; onSeen(); } } };
}
const COVER = `<div class="cover" tabindex="0" role="button" aria-label="Karte aufdecken">${ICO.up}Hochziehen und halten</div>`;
/* Countdown */
function clock(sec, tick, end) { let left = sec * 1000, t0 = performance.now(), run = true, last = Math.ceil(sec); const iv = setInterval(() => { if (!run) return; const l = left - (performance.now() - t0), s = Math.max(0, Math.ceil(l / 1000)); tick(s, Math.max(0, l) / (sec * 1000), s !== last); last = s; if (l <= 0) { stop(); end(); } }, 60); const stop = () => clearInterval(iv); return { stop, pause() { if (run) { run = false; left -= performance.now() - t0; } }, resume() { if (!run) { run = true; t0 = performance.now(); } }, get on() { return run; } }; }
const ringH = (r, t) => `<div class="ring" ${r ? `style="--r:${r}px"` : ''}><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r && r < 100 ? 42 : 45}"/><circle cx="50" cy="50" r="${r && r < 100 ? 42 : 45}" pathLength="100" stroke-dasharray="100"/></svg><b>${t}</b></div>`;
const mmss = s => s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s);
function setRing(el, s, f, ch) { const r = $('.ring', el); $('b', r).textContent = mmss(s); $$('circle', r)[1].style.strokeDashoffset = 100 * (1 - f); if (ch && s <= 10 && s > 0) { r.classList.add('low'); sfx(s % 2 ? 'tick' : 'tock', .9); hap(5); } }
function podium(rows) { /* Gleichstand steht gleich hoch */ const m = rows.length > 2 ? [rows[1], rows[0], rows[2]] : [rows[1], rows[0]], H = [124, 84, 58], h = m.map(r => r ? H[rows.findIndex(q => q.pts === r.pts)] : 0); return `<div class="pod" style="grid-template-columns:repeat(${m.length},1fr)${m.length < 3 ? ';max-width:230px' : ''}">${m.map((r, i) => r ? `<div>${r.av}<span class="t">${esc(r.name)}</span><i style="--h:${h[i]}px">${r.pts}</i></div>` : '<div></div>').join('')}</div>`; }
const podAnim = el => { const d = $$('.pod>div', el); [2, 0, 1].forEach((k, i) => { if (!d[k] || !d[k].children.length) return; anim($('i', d[k]), [{ transform: 'scaleY(0)' }, { transform: 'none' }], SP.soft, 250 + i * 380); anim($('.av', d[k]), [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop, 420 + i * 380); }); };

/* ---------- Hauptmenü ---------- */
const SPIEL = (v, em, t, u) => `<button class="game" data-a="play" data-v="${v}">${EM(em)}<span><b>${t}</b><small>${u}</small></span>${ICO.next}</button>`;
scr.menu = { cls: '', id: 'menu', music: 'menu', make(el) {
  const run = S.mis.run, lead = run && ranking()[0], n = S.players.length, krn = S.kri.run, rr = S.run.run, tr = S.tab.run;
  el.innerHTML = `<div id="set">${MENU_SVG}</div><div id="shade"></div><div id="logo"><h1>Bühne frei</h1><p>Eine Nacht, fünf Spiele</p></div>
    <div id="mtop"><button class="plp glass" data-a="players">${n ? `<span class="stack">${S.players.slice(0, 4).map(p => av(p, 30)).join('')}</span>${n > 4 ? '+' + (n - 4) : ''}` : `${ICO.people.replace('<svg', '<svg width="24" height="24" style="margin-left:6px"')} Wer spielt mit?`}</button><button class="ic glass" data-a="sound" aria-label="Ton">${ICO.note}</button></div>
    <div id="games">${SPIEL('impSet', 'mask', 'Imposter', 'Einer kennt das Wort nicht')}${SPIEL(rr ? 'runPlay' : 'runSet', 'krug', 'Letzte Runde', rr ? `<i class="live"></i>Karte ${rr.i + 1} von ${rr.deck.length}` : 'Das Trinkspiel, auch ohne Alkohol')}${SPIEL(tr ? 'tabBoard' : 'tabSet', 'book', 'Tabu-Mix', tr ? `<i class="live"></i>${tr.teams.map(t => t.pts).join(' zu ')}` : 'Erklären, spielen, zeichnen')}${SPIEL(run ? 'misBoard' : 'misSet', 'letter', 'Geheime Missionen', run ? `<i class="live"></i>${lead && lead.pts ? `${esc(lead.name)} führt mit ${lead.pts}` : 'Läuft gerade'}` : 'Aufträge für den ganzen Abend')}${SPIEL(krn ? 'kriBoard' : 'kriSet', 'dagger', 'Mordnacht', krn ? `<i class="live"></i>${esc(P(krn.order[krn.turn]).name)} ist dran` : 'Wer war es, womit und wo?')}</div>`;
  /* Klippe und Figur immer zwischen Titel und Knöpfen halten */
  const fitS = () => { const W = el.clientWidth || 390, H = el.clientHeight || 844, g = $('#games', el).offsetHeight, tb = $('#mtop', el).offsetHeight, lo = $('#logo', el), lh = lo.offsetHeight, ly = tb + 2, a = ly + lh, b = H - g - 14, k = Math.max(W / 393, 1e-3), s = clamp((b - a) / 330, k, k * 1.14), base = clamp(216 + (b - a) / s, 480, 552), v = $('#set svg', el), full = 852 * s, y = b - base * s; lo.style.top = ly + clamp((b - a - 330 * s) * .4, 0, 40) + 'px'; v.style.width = Math.max(W, 393 * s) + 'px'; v.style.left = Math.min(0, (W - 393 * s) * .45) + 'px'; v.setAttribute('preserveAspectRatio', 'xMidYMin slice'); v.style.height = Math.max(full, H - y) + 'px'; v.style.top = Math.min(0, y) + 'px'; };
  const ro = new ResizeObserver(fitS); ro.observe(el);
  on(el, { players: () => playersSheet(), sound: soundSheet, play: (b, v) => { hap(14); go(v, v === 'tabBoard' ? S.tab.run : {}, 'curtain'); } });
  return () => ro.disconnect();
}, shown(el) { if (scr.menu.done) return; scr.menu.done = 1; anim($('#set', el), [{ opacity: 0 }, { opacity: 1 }], { duration: 1400, easing: 'ease-out' }); anim($('#logo', el), [{ opacity: 0, transform: 'translateY(16px) scale(.96)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 1100, easing: 'cubic-bezier(.2,.8,.2,1)' }, 400); popIn($$('.game', el), 90, 'translateY(60px)'); } };

/* ---------- Imposter ---------- */
const maxImp = () => Math.max(1, Math.floor((S.players.length - 1) / 2));
scr.impSet = { cls: 'imp', back: 1, music: 'imposter', make(el) {
  const o = S.imp, IM = [['wort', 'Wort'], ['frage', 'Fragen']], T = [[0, 'Ohne'], [2, '2 min'], [3, '3 min'], [5, '5 min']]; o.count = clamp(o.count, 1, Math.min(3, maxImp()));
  el.innerHTML = `${bar('Imposter', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/s0.svg" alt=""></div><h1 class="big">Imposter</h1><p class="lead">Alle kennen das geheime Wort. Fast alle.</p>
    <div class="grp">${plRow()}<div class="li"><span>Imposter<small>${S.players.length < 5 ? 'Ab 5 Leuten gehen auch zwei' : 'Wie viele bluffen?'}</small></span><div class="step"><button data-a="minus" aria-label="Weniger">−</button><b>${o.count}</b><button data-a="plus" aria-label="Mehr">+</button></div></div>${sw('hint', 'Hinweis für den Imposter', 'Ein vages Stichwort hilft beim Bluffen', o.hint)}</div>
    <p class="cap">Spielart</p><div class="grp"><div>${seg('mode', IM, o.mode)}<p id="imt" style="font-size:15px;line-height:1.35;color:var(--mut);padding:10px 4px 2px"></p></div></div>
    <p class="cap">Zeit zum Diskutieren</p><div class="grp"><div>${seg('time', T, o.time)}</div></div>
    <div id="thm"><p class="cap">Themen</p><div class="grp"><button class="li" data-a="own"><span>Eigene Wörter<small>${eigene('imp').length ? `${eigene('imp').length} dabei` : 'Insider, Freunde, Orte'}</small></span>${ICO.next}</button><div class="chips" style="padding:14px">${Object.keys(WORDS).map(c => `<button class="chip" data-a="cat" data-v="${esc(c)}" aria-pressed="${o.cats.includes(c)}">${esc(c)}</button>`).join('')}</div></div></div></div>
    <div class="foot"><button class="btn" data-a="start">Karten austeilen</button></div>`;
  bindSeg(el, 'time', T, v => { o.time = v; save(); });
  const im = () => { const q = o.mode === 'frage'; $('#imt', el).textContent = q ? 'Alle beantworten eine Frage. Der Imposter hat eine andere und weiß es nicht.' : 'Alle kennen dasselbe Wort, nur der Imposter nicht.'; $('#thm', el).style.display = $('[data-a=hint]', el).style.display = q ? 'none' : ''; }; im(); bindSeg(el, 'mode', IM, v => { o.mode = v; save(); im(); });
  const cnt = d => { const n = clamp(o.count + d, 1, Math.min(3, maxImp())); if (n === o.count) { anim($('.step', el), [{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 180 }); return; } o.count = n; save(); const b = $('.step b', el); b.textContent = n; anim(b, [{ transform: `translateY(${d * 14}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); };
  const start = () => { if (need(3, start)) go('impDeal', newImp(), 'curtain'); };
  on(el, { back: () => pop('curtain'), help: () => help('imp'), players: () => playersSheet(), own: () => ownSheet('imp', 'Eigene Wörter', 'Ein Wort pro Zeile. Einen Hinweis für den Imposter kannst du nach einem senkrechten Strich ergänzen: <b>Kevins Keller | feucht</b>', 'Kevins Keller | feucht'), minus: () => cnt(-1), plus: () => cnt(1), hint: b => { o.hint = flip(b); save(); }, start,
    cat: (b, v) => { const h = o.cats.includes(v); if (h && o.cats.length === 1) return toast('Ein Thema muss bleiben'); o.cats = h ? o.cats.filter(x => x !== v) : [...o.cats, v]; b.setAttribute('aria-pressed', !h); save(); } });
} };
function newImp() {
  const o = S.imp; o.count = clamp(o.count, 1, Math.min(3, maxImp())); const pool = o.cats.filter(c => WORDS[c]).flatMap(c => WORDS[c].map(w => c + '|' + w)).concat(eigene('imp').map(w => 'Eigene Wörter|' + w.split('|').map(x => x.trim()).slice(0, 2).join('|'))), fr = o.mode === 'frage', [cat, word, hint] = fr ? ['Frage', ...draw('paar', PAARE).split('|')] : draw('imp', pool.length ? pool : WORDS.Orte.map(w => 'Orte|' + w)).split('|');
  const order = S.players.map(p => p.id), k = rnd(order.length), ord = [...order.slice(k), ...order.slice(0, k)];
  return { fr, cat, word, hint, order, imps: shuffle(order).slice(0, o.count), ord, i: 0 };
}
const impFace = (g, id) => g.fr ? `${EM('mask')}<p>Deine Frage</p><h2 style="font:700 22px/1.3 var(--txt);hyphens:none">${esc(g.imps.includes(id) ? g.hint : g.word)}</h2><p>Antwort merken, nichts sagen</p>` : g.imps.includes(id) ? `<img src="i/s1.svg" alt=""><h2 style="font-size:36px;color:#ff6257">Du bist Imposter</h2><p>${g.imps.length > 1 ? `Mit dir: ${esc(g.imps.filter(x => x !== id).map(x => P(x).name).join(', '))}. ` : ''}${S.imp.hint && g.hint ? `Hinweis: <b>${esc(g.hint)}</b>` : `Thema: <b>${esc(g.cat)}</b>`}</p>` : `${EM('mask')}<p>${esc(g.cat)}</p><h2 style="font-size:${fit(g.word, 44)}px">${esc(g.word)}</h2><p>Nichts anmerken lassen</p>`;
scr.impDeal = { cls: 'imp', music: 'imposter', make(el, g) {
  const id = g.only || g.order[g.i], p = P(id), last = g.only || g.i === g.order.length - 1;
  el.innerHTML = `${xbar(g.only ? '' : `<span style="padding-right:10px;opacity:.8">${g.i + 1} von ${g.order.length}</span>`)}<div class="mid" style="gap:22px"><div class="pass">${av(p, 84)}<h1>${esc(p.name)}</h1><p>Nur du schaust jetzt hin</p></div><div class="secret"><div class="face">${impFace(g, id)}</div>${COVER}</div></div><div class="foot"><button class="btn" data-a="next" disabled>${last ? (g.only ? 'Fertig' : 'Los geht’s') : 'Weiter an ' + esc(P(g.order[g.i + 1]).name)}</button></div>`;
  secret($('.secret', el), () => { const b = $('.btn', el); b.disabled = false; anim(b, [{ transform: 'scale(.92)' }, { transform: 'none' }], SP.pop); });
  on(el, { quit: () => g.only ? pop() : quitAsk(), next: () => { if (g.only) return pop(); if (last) go('impTalk', g, 'swap'); else { g.i++; go('impDeal', g, 'swap'); } } });
}, shown(el) { anim($('.av', el), [{ transform: 'scale(0) rotate(-40deg)' }, { transform: 'none' }], SP.pop, 160); } };
scr.impTalk = { cls: 'imp', music: 'imposter', make(el, g) {
  const t = S.imp.time * 60; g.end = g.end || 0; let ck = null;
  el.innerHTML = `${xbar(`<button class="ic" data-a="again" aria-label="Wort nochmal ansehen">${ICO.key}</button>`)}<div class="mid" style="gap:18px"><h1 class="big">Wer blufft?</h1><p class="lead" style="margin:0"><b style="color:#fff">${esc(P(g.ord[0]).name)}</b> ${g.fr ? 'fängt an. Sagt reihum nur eure Antwort, nicht die Frage.' : 'fängt an. Reihum sagt jeder genau einen Begriff.'}</p>${g.fr ? `<div class="frg"><button class="btn2" data-a="frage">Alle haben geantwortet: Frage aufdecken</button></div>` : ''}${t ? ringH(0, mmss(t)) : `<img src="i/s0.svg" alt="" style="height:230px">`}<div class="chips" style="justify-content:center">${g.ord.map(id => av(P(id), 40)).join('')}</div></div><div class="foot">${t ? '<button class="btn2" data-a="pause">Zeit starten</button>' : ''}<button class="btn" data-a="vote">Abstimmen</button></div>`;
  const pb = $('[data-a=pause]', el); awake(true);
  on(el, { quit: () => quitAsk(), frage: b => { sfx('reveal', .7); hap(20); const d = b.parentNode; d.innerHTML = `<small>Die Frage war</small>${esc(g.word)}`; d.classList.add('auf'); anim(d, [{ transform: 'scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); }, vote: () => go('impVote', g, 'swap'),
    pause: () => { if (!ck) { ck = clock(t, (s, f, c) => setRing(el, s, f, c), () => { sfx('gong'); duck(1.6); hap(30); pb.disabled = true; pb.textContent = 'Zeit ist um'; }); pb.textContent = 'Pause'; } else if (ck.on) { ck.pause(); pb.textContent = 'Weiter'; } else { ck.resume(); pb.textContent = 'Pause'; } },
    again: () => sheet(g.fr ? 'Frage vergessen?' : 'Wort vergessen?', `<p style="font-weight:500;margin-bottom:14px">Wer möchte noch mal nachsehen?</p><div class="grp">${g.order.map(id => `<button class="li" data-a="who" data-v="${id}"><span style="flex:none">${av(P(id))}</span><span style="flex:1">${esc(P(id).name)}</span>${ICO.next}</button>`).join('')}</div>`, (s, close) => on(s, { who: (b, v) => { ck && ck.pause(); if (pb && ck) pb.textContent = 'Weiter'; close(); setTimeout(() => peekWord(g, v), 300); } })) });
  return () => { ck && ck.stop(); awake(false); };
} };
/* Nachsehen ohne die Uhr zu verlieren: als Blatt über der Runde */
const peekWord = (g, id) => sheet(esc(P(id).name), `<div style="display:grid;place-items:center;padding:4px 0 12px"><div class="secret">${`<div class="face">${impFace(g, id)}</div>${COVER}`}</div></div>`, s => secret($('.secret', s), () => {}));
scr.impVote = { cls: 'imp', music: 'imposter', make(el, g) {
  let sel = []; const k = g.imps.length;
  el.innerHTML = `${xbar()}<div class="mid" style="gap:20px"><h1 class="big">Auf drei zeigen!</h1><p class="lead" style="margin:0">${k > 1 ? `Wählt die ${k} Leute mit den meisten Fingern` : 'Tippt an, auf wen die meisten Finger zeigen'}</p><div class="vote">${g.order.map(id => `<button data-a="v" data-v="${id}" aria-pressed="false">${av(P(id))}<span>${esc(P(id).name)}</span></button>`).join('')}</div></div><div class="foot"><button class="btn" data-a="go" disabled>Enttarnen</button></div>`;
  on(el, { quit: () => quitAsk(), v: (b, v) => { sel = sel.includes(v) ? sel.filter(x => x !== v) : [...sel, v].slice(-k); $$('.vote button', el).forEach(x => x.setAttribute('aria-pressed', sel.includes(x.dataset.v))); $('.vote', el).classList.toggle('has', sel.length > 0); $('.btn', el).disabled = sel.length !== k; }, go: () => { g.sel = sel; go('impShow', g, 'fade'); } });
}, shown(el) { popIn($$('.vote button', el), 50, 'scale(.3)'); } };
scr.impShow = { cls: 'imp', make(el, g) {
  const hit = g.sel.every(x => g.imps.includes(x)); let dead = false;
  el.innerHTML = `<div class="mid" style="gap:14px;padding-top:var(--st)"><div id="sus" style="display:flex;gap:14px">${g.sel.map(id => av(P(id), g.sel.length > 1 ? 96 : 150)).join('')}</div><h1 class="big">${esc(g.sel.map(x => P(x).name).join(' & '))}</h1><p class="lead" style="margin:0">${g.sel.length > 1 ? 'Sind das wirklich die Imposter?' : 'Steckt hier der Imposter?'}</p></div>`;
  (async () => {
    await wait(450); if (dead) return; duck(3.4); sfx('roll'); hap(20); const s = $('#sus', el);
    if (!reduced) await s.animate(Array.from({ length: 15 }, (_, i) => ({ transform: `translateX(${(i % 2 ? 1 : -1) * (2 + i * .7)}px) scale(${1 + i * .013})` })), { duration: 1350 }).finished;
    if (dead) return; sfx('reveal'); hap(40); if (hit) confetti(110);
    const who = g.imps.map(x => P(x).name).join(' & '), M = $('.mid', el);
    M.innerHTML = `<img src="i/s${hit ? 1 : 0}.svg" alt="" style="height:min(32vh,270px)"><h1 class="big">${hit ? 'Erwischt!' : 'Falsch getippt!'}</h1><p class="lead" style="margin:0;font-size:19px">${hit ? `${esc(who)} ${g.imps.length > 1 ? 'haben' : 'hat'} geblufft.` : `Imposter ${g.imps.length > 1 ? 'waren' : 'war'} <b style="color:#fff">${esc(who)}</b>.`}</p>`;
    anim(M.firstChild, [{ transform: 'scale(1.25)', opacity: 0, filter: 'brightness(3) blur(6px)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }); popIn([...M.children].slice(1), 90);
    const f = document.createElement('div'); f.className = 'foot'; f.innerHTML = g.fr ? '<button class="btn" data-a="q">Zu den Fragen</button>' : hit ? `<p style="text-align:center;color:var(--mut)">Letzte Chance: ${esc(who)} ${g.imps.length > 1 ? 'raten' : 'rät'} jetzt laut das Wort.</p><div class="row2"><button class="btn" data-a="r" style="--cta:#2f7a58;--ctaf:#fff">Erraten</button><button class="btn" data-a="f" style="--cta:#8f1d24;--ctaf:#fff">Falsch</button></div>` : '<button class="btn" data-a="r">Zum Wort</button>'; await wait(500); if (dead) return; el.append(f); popIn([f]);
  })();
  const fin = win => { g.win = win; const sc = S.imp.score, add = {}; g.order.forEach(id => { const im = g.imps.includes(id), p = win ? (im ? 2 : 0) : (im ? 0 : 1); add[id] = p; sc[id] = (sc[id] || 0) + p; }); g.add = add; save(); go('impEnd', g, 'fade'); };
  on(el, { r: () => fin(true), f: () => fin(false), q: () => fin(!hit) }); return () => { dead = true; };
} };
scr.impEnd = { cls: 'imp', music: 'imposter', make(el, g) {
  const rows = g.order.map(id => ({ p: P(id), t: S.imp.score[id] || 0, a: g.add[id] })).sort((a, b) => b.t - a.t);
  el.innerHTML = `<div class="scroll" style="padding-top:calc(var(--st) + 26px)"><div class="pass" style="margin-bottom:18px">${g.fr ? `<p>Die Frage der Gruppe</p><h1 class="fq">${esc(g.word)}</h1><p>Die Frage des Imposters</p><h1 class="fq" style="color:#ff8a70">${esc(g.hint)}</h1>` : `<p>Das Wort war</p><h1 style="font-size:${fit(g.word, 50, 330)}px">${esc(g.word)}</h1>`}<p style="color:var(--fg)">${g.win ? (g.imps.length > 1 ? 'Die Imposter gewinnen' : 'Der Imposter gewinnt') : 'Die Gruppe gewinnt'}</p></div><div class="hero"><img src="i/${g.win ? 's1' : 'trophy'}.svg" alt="" style="height:200px"></div><p class="cap">Punktestand</p><div class="grp">${rows.map(r => `<div class="score">${av(r.p, 38)}<span class="t">${esc(r.p.name)}</span>${r.a ? `<em>+${r.a}</em>` : ''}<b>${r.t}</b></div>`).join('')}</div></div><div class="foot"><button class="btn" data-a="again">Nächste Runde</button><button class="btn2" data-a="end">Zur Auswahl</button></div>`;
  on(el, { again: () => { if (S.players.length < 3) return pop(); go('impDeal', newImp(), 'swap'); }, end: () => ask('Punktestand behalten?', 'Du kannst später mit diesem Stand weiterspielen.', [['Behalten', () => pop('curtain')], ['Auf null setzen', () => { S.imp.score = {}; save(); pop('curtain'); }, 1]]) });
}, shown(el, g) { sfx('win'); duck(2.4); confetti(g.win ? 60 : 130); popIn($$('.score', el), 60); } };

/* ---------- Tabu-Mix ---------- */
const KIND = {
  say: { n: 'Erklären', i: 'book', d: 'ohne die Tabu-Wörter', r: 'Erkläre den Begriff. Die fünf Wörter darunter sind verboten.', pt: 1 },
  mime: { n: 'Pantomime', i: 'mime', d: 'kein Ton, 2 Punkte', r: 'Spiel es vor. Kein Ton, keine Lippenbewegungen, nichts antippen.', pt: 2 },
  draw: { n: 'Zeichnen', i: 'quill', d: 'auf dem Handy, 2 Punkte', r: 'Zeichne direkt aufs Handy. Keine Buchstaben, keine Zahlen.', pt: 2 },
  laut: { n: 'Geräusche', i: 'horn', d: 'nur Laute, 2 Punkte', r: 'Mach es nur mit Geräuschen vor. Keine Wörter, keine Gesten.', pt: 2 },
  quiz: { n: 'Quiz', i: 'orb', d: 'Fragen und Antworten', r: 'Lies die Frage laut vor. Die Antwort unten siehst nur du.', pt: 1 },
  one: { n: 'Nur ein Wort', i: 'one', d: 'genau ein Hinweis', r: 'Du darfst pro Karte genau ein einziges Wort sagen.', pt: 1 }
}, TC = ['#a32b33', '#4d4751', '#a08650', '#b9656d'];
const tcard = k => k === 'say' ? draw('say', TABU.split('\n').concat(S.tab.adult ? TABU18.split('\n') : [])) : draw(k, { mime: MIME, draw: DRAW, one: EINS, laut: LAUT, quiz: QUIZ }[k]);
scr.tabSet = { cls: 'tab', back: 1, music: 'tabu', make(el) {
  const o = S.tab, A = [[2, '2'], [3, '3'], [4, '4']], B = [[45, '45 s'], [60, '60 s'], [90, '90 s']], C = [[15, 'Kurz'], [25, 'Mittel'], [40, 'Lang']];
  el.innerHTML = `${bar('Tabu-Mix', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/q0.svg" alt=""></div><h1 class="big">Tabu-Mix</h1><p class="lead">Sechs Disziplinen, viel zu wenig Zeit.</p>
    <p class="cap">Was darf drankommen?</p><div class="tiles">${Object.entries(KIND).map(([k, v]) => `<button class="tile" data-a="kind" data-v="${k}" aria-pressed="${o.kinds.includes(k)}"><u>${ICO.ok}</u>${EM(v.i)}${v.n}<small>${v.d}</small></button>`).join('')}</div>
    <p class="cap">Teams</p><div class="grp"><div>${seg('teams', A, o.teams)}</div></div><div class="grp" id="tn"></div>
    <p class="cap">Zeit pro Runde</p><div class="grp"><div>${seg('sec', B, o.sec)}</div></div><p class="cap">Spiellänge</p><div class="grp"><div>${seg('goal', C, o.goal)}</div>${plRow()}${sw('adult', 'Karten ab 18', 'Mischt anzügliche Begriffe dazu', o.adult)}</div></div><div class="foot"><button class="btn" data-a="start">Los geht’s</button></div>`;
  const names = () => { $('#tn', el).innerHTML = o.names.slice(0, o.teams).map((n, i) => `<div class="pl"><span class="av" style="--a:${TC[i]}">${i + 1}</span><input id="tn${i}" value="${esc(n)}" maxlength="18" aria-label="Name Team ${i + 1}" autocomplete="off"></div>`).join(''); }; names();
  $('#tn', el).onchange = e => { const i = +e.target.id.slice(2), v = e.target.value.trim(); if (v) o.names[i] = v; else e.target.value = o.names[i]; save(); };
  bindSeg(el, 'teams', A, v => { o.teams = v; save(); names(); popIn($$('#tn .pl', el), 40); }); bindSeg(el, 'sec', B, v => { o.sec = v; save(); }); bindSeg(el, 'goal', C, v => { o.goal = v; save(); });
  on(el, { back: () => pop('curtain'), help: () => help('tab'), players: () => playersSheet(), adult: b => { o.adult = flip(b); save(); }, kind: (b, v) => { const h = o.kinds.includes(v); if (h && o.kinds.length === 1) return toast('Eine Disziplin muss bleiben'); o.kinds = h ? o.kinds.filter(x => x !== v) : [...o.kinds, v]; b.setAttribute('aria-pressed', !h); save(); },
    start: () => { document.activeElement?.blur?.(); const ps = shuffle(S.players.map(p => p.id)), big = ps.length >= o.teams * 2; go('tabBoard', { teams: Array.from({ length: o.teams }, (_, i) => ({ name: o.names[i], col: TC[i], pts: 0, who: big ? ps.filter((_, j) => j % o.teams === i) : [], t: 0 })), turn: 0, bag: [] }, 'curtain'); } });
} };
scr.tabBoard = { cls: 'tab', music: 'tabu', make(el, g) {
  S.tab.run = g; save(); const n = g.teams.length, t = g.teams[g.turn % n], goal = S.tab.goal, who = t.who.length ? P(t.who[t.t % t.who.length]) : null, mx = Math.max(goal, ...g.teams.map(x => x.pts));
  el.innerHTML = `${xbar(helpB)}<div class="scroll"><div class="grp" style="margin-top:8px">${g.teams.map(x => `<div><div class="score"><span class="av" style="--a:${x.col}">${g.teams.indexOf(x) + 1}</span><span class="t">${esc(x.name)}</span><b>${x.pts}</b></div><div class="meter" style="--a:${x.col}"><i style="width:${100 * Math.max(0, x.pts) / mx}%"></i></div></div>`).join('')}</div><p class="cap" style="text-align:center">Ziel: ${goal} Punkte</p>
    <div class="pass" style="margin:14px 0 18px"><p>Als Nächstes</p><h1>${esc(t.name)}</h1></div><div style="display:grid;place-items:center"><div class="reel"><div>${EM('glass')}</div></div></div><div class="pass" id="kn" style="margin-top:16px;min-height:96px"><p style="max-width:300px">${who ? `<b style="color:var(--fg)">${esc(who.name)}</b> tritt an und nimmt das Handy.` : 'Eine Person aus dem Team nimmt das Handy.'}</p></div></div><div class="foot"><button class="btn" data-a="roll">Disziplin auslosen</button></div>`;
  let k = null;
  on(el, { quit: () => ask('Spiel verlassen?', 'Der Punktestand bleibt gespeichert, wenn ihr pausiert.', [['Pausieren', () => home()], ['Spiel beenden', () => { S.tab.run = null; save(); home(); }], ['Weiterspielen', null, 1]]), help: () => help('tab'), roll: async b => {
    if (k) return go('tabPlay', { g, k, t }, 'fade'); b.disabled = true; const ks = S.tab.kinds; if (!g.bag.length) g.bag = shuffle(ks); k = g.bag.pop();
    const strip = $('.reel div', el), seq = ['glass', ...Array.from({ length: 16 }, (_, i) => KIND[ks[i % ks.length]].i), KIND[k].i]; strip.innerHTML = seq.map(i => EM(i)).join('');
    const end = -(seq.length - 1) * 210; strip.style.transform = `translateY(${end}px)`;
    if (!reduced) { let c = 0; const iv = setInterval(() => { sfx('tick', .5); hap(4); if (++c > 13) clearInterval(iv); }, 105); await strip.animate([{ transform: 'none' }, { transform: `translateY(${end}px)` }], { duration: 1900, easing: 'cubic-bezier(.15,.75,.12,1.03)' }).finished; clearInterval(iv); }
    sfx('deal'); hap(20); anim($('.reel', el), [{ transform: 'scale(1.1)' }, { transform: 'none' }], SP.pop); const q = $('#kn', el); q.innerHTML = `<h1 style="font-size:32px">${KIND[k].n}</h1><p style="max-width:310px">${KIND[k].r}</p>`; popIn([...q.children], 60); b.textContent = 'Bereit'; b.disabled = false; } });
}, shown(el) { $$('.meter i', el).forEach(m => anim(m, [{ transform: 'scaleX(0)' }, { transform: 'none' }], SP.soft, 200)); } };
scr.tabPlay = { cls: 'tab', music: 'tabu', make(el, { g, k, t }) {
  const K = KIND[k], log = []; let skips = 3, pts = 0, cur = null, nxt = tcard(k), ck = null, dead = false, live = false;
  const card = (c, cls = '') => { const [w, x] = c.split('|'); return k === 'say' ? `<div class="tc ${cls}"><span class="stamp y">Erraten</span><span class="stamp nn">Weiter</span><header><h2 style="font-size:${fit(w, 46, 300)}px">${esc(w)}</h2></header><ul>${x.split(',').map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>` : k === 'quiz' ? `<div class="tc quiz ${cls}"><span class="stamp y">Erraten</span><span class="stamp nn">Weiter</span><header><h2>${esc(w)}</h2></header><div><small>Antwort</small><b>${esc(x)}</b></div></div>` : `<div class="tc solo ${cls}"><span class="stamp y">Erraten</span><span class="stamp nn">Weiter</span>${EM(K.i)}<h2 style="font-size:${fit(w, 44, 290)}px">${esc(w)}</h2>${k === 'draw' ? '<p>Einprägen, dann loszeichnen</p><button class="btn" data-a="paint" style="max-width:250px;margin-top:10px">Loszeichnen</button>' : ''}</div>`; };
  el.innerHTML = `<div class="phead"><button class="ic" data-a="pause" aria-label="Pause">${ICO.pause}</button>${ringH(76, S.tab.sec)}<div class="n"><span id="pt">0</span><small>Punkte</small></div></div><div class="deck"></div><div class="act ${k === 'say' || k === 'one' ? '' : 'two'}">${k === 'say' || k === 'one' ? `<button data-a="bad" data-q="1" style="--b:#8f1d24">${ICO.stop}${k === 'say' ? 'Tabu!' : 'Regelbruch'}</button>` : ''}<button data-a="skip" data-q="1" style="--b:rgba(255,240,210,.14)">${ICO.skip}<span id="sk">Weiter (3)</span></button><button data-a="ok" data-q="1" style="--b:#2f7a58">${ICO.ok}Erraten</button></div><div class="cd" style="background:${t.col}">3</div>`;
  const deck = $('.deck', el), upd = () => { const p = $('#pt', el); p.textContent = pts; anim(p, [{ transform: 'scale(1.5)' }, { transform: 'none' }], SP.pop); $('#sk', el).textContent = `Weiter (${skips})`; $('[data-a=skip]', el).disabled = !skips; };
  const deal = first => { cur = nxt; nxt = tcard(k); deck.innerHTML = (k === 'draw' ? '' : card(nxt, 'next')) + card(cur); const c = deck.lastElementChild; if (!first) anim(c, [{ transform: 'scale(.93) translateY(18px)' }, { transform: 'none' }], SP.soft); drag(c); };
  const act = async (r, dx = 0) => { if (!live) return; if (r === 'skip' && !skips) { toast('Keine Sprünge mehr übrig'); const c = deck.lastElementChild; c.style.transform = ''; return; }
    if (r === 'skip') skips--; pts += r === 'ok' ? K.pt : r === 'bad' ? -1 : 0; log.push({ w: k === 'quiz' ? cur.replace('|', ' ') : cur.split('|')[0], r }); sfx(r === 'ok' ? 'ok' : r === 'bad' ? 'bad' : 'skip'); hap(r === 'bad' ? 30 : 12); upd();
    const c = deck.lastElementChild; if (c && !reduced) { const gho = c.cloneNode(true); const cv = $('canvas', c); if (cv) { const n = $('canvas', gho); n.width = cv.width; n.height = cv.height; n.getContext('2d').drawImage(cv, 0, 0); } gho.style.cssText += ';pointer-events:none;z-index:5'; deal(); deck.append(gho); const s = r === 'ok' ? 1 : -1; gho.animate(r === 'bad' ? [{ transform: 'none' }, { transform: 'translateX(-12px)' }, { transform: 'translateX(12px)' }, { transform: 'translateX(-10px)' }, { transform: 'translateY(130%) rotate(9deg)' }] : [{ transform: `translateX(${dx}px) rotate(${dx / 18}deg)` }, { transform: `translate(${s * 135}%,-6%) rotate(${s * 24}deg)` }], { duration: r === 'bad' ? 480 : 330, easing: 'cubic-bezier(.4,0,.7,.6)', fill: 'forwards' }).finished.then(() => gho.remove()); } else deal(); };
  const drag = c => { let d = null; c.onpointerdown = e => { if (e.target.closest('button') || !live) return; d = { x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0 }; c.setPointerCapture(e.pointerId); };
    c.onpointermove = e => { if (!d) return; d.dx = e.clientX - d.x; c.style.transform = `translate(${d.dx}px,${(e.clientY - d.y) * .25}px) rotate(${d.dx / 18}deg)`; $('.y', c).style.opacity = clamp(d.dx / 90, 0, 1); $('.nn', c).style.opacity = clamp(-d.dx / 90, 0, 1); const n = $('.next', deck); if (n) n.style.transform = `scale(${.93 + .07 * clamp(Math.abs(d.dx) / 160, 0, 1)}) translateY(${18 - 18 * clamp(Math.abs(d.dx) / 160, 0, 1)}px)`; };
    c.onpointerup = c.onpointercancel = e => { if (!d) return; const q = d; d = null; const v = q.dx / Math.max(1, e.timeStamp - q.t); if (e.type === 'pointerup' && (Math.abs(q.dx) > 100 || Math.abs(v) > .7 && Math.abs(q.dx) > 30) && (q.dx > 0 || skips)) act(q.dx > 0 ? 'ok' : 'skip', q.dx); else { if (q.dx < -100) toast('Keine Sprünge mehr übrig'); const f = c.style.transform; c.style.transform = ''; $$('.stamp', c).forEach(s => s.style.opacity = 0); const n = $('.next', deck); if (n) n.style.transform = ''; anim(c, [{ transform: f || 'none' }, { transform: 'none' }], spring(.45, .62)); } }; };
  const paint = () => { const w = cur.split('|')[0]; deck.innerHTML = `<div class="paper"><canvas></canvas><button class="peek" data-q="1">Wort zeigen: halten</button><div class="tools"><div>${['#3a0d12', '#e02434', '#2f7de1', '#1f9d4d', '#f29a00'].map((c, i) => `<button data-c="${c}" aria-pressed="${!i}" aria-label="Farbe ${['Schwarz', 'Rot', 'Blau', 'Grün', 'Orange'][i]}"><i style="--a:${c}"></i></button>`).join('')}</div><div><button data-u="1" aria-label="Rückgängig">${ICO.undo}</button><button data-d="1" aria-label="Alles löschen">${ICO.trash}</button></div></div></div>`;
    const pa = deck.firstElementChild, cv = $('canvas', pa), x = cv.getContext('2d'), R = Math.min(3, devicePixelRatio || 1); let L = [], col = '#3a0d12', l = null; cv.width = cv.clientWidth * R; cv.height = cv.clientHeight * R; anim(pa, [{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.soft); sfx('paper');
    const seg1 = s => { x.strokeStyle = x.fillStyle = s.c; x.lineWidth = 6 * R; x.lineCap = x.lineJoin = 'round'; x.beginPath(); const p = s.p; if (p.length < 2) { x.arc(p[0][0], p[0][1], 3 * R, 0, 7); x.fill(); return; } x.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) x.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); x.lineTo(...p[p.length - 1]); x.stroke(); }, all = () => { x.clearRect(0, 0, cv.width, cv.height); L.forEach(seg1); };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.onpointerdown = e => { l = { c: col, p: [pt(e)] }; L.push(l); cv.setPointerCapture(e.pointerId); seg1(l); }; cv.onpointermove = e => { if (!l) return; (e.getCoalescedEvents?.() || [e]).forEach(q => l.p.push(pt(q))); all(); }; cv.onpointerup = cv.onpointercancel = () => l = null;
    const pk = $('.peek', pa); pk.onpointerdown = () => pk.textContent = w; pk.onpointerup = pk.onpointerleave = pk.onpointercancel = () => pk.textContent = 'Wort zeigen: halten';
    $('.tools', pa).onclick = e => { const b = e.target.closest('button'); if (!b) return; hap(); if (b.dataset.c) { col = b.dataset.c; $$('[data-c]', pa).forEach(q => q.setAttribute('aria-pressed', q === b)); } else { if (b.dataset.u) L.pop(); else L = []; all(); } }; };
  const over2 = () => { live = false; sfx('gong'); duck(1.8); hap(40); awake(false); setTimeout(() => !dead && go('tabRev', { g, k, t, log }, 'fade'), 650); };
  const pause = () => { if (!ck || !live) return; ck.pause(); live = false; ask('Pause', 'Die Uhr steht. Karte nicht verraten!', [['Weiterspielen', () => { live = true; ck.resume(); }], ['Runde abbrechen', () => home(), 1]]); };
  const vis = () => { if (document.hidden) pause(); }; document.addEventListener('visibilitychange', vis);
  on(el, { pause, bad: () => act('bad'), skip: () => act('skip'), ok: () => act('ok'), paint: () => live && paint() });
  (async () => { awake(true); const c = $('.cd', el); for (const x of ['3', '2', '1']) { if (dead) return; c.textContent = x; sfx('beep'); hap(10); const z = document.createElement('span'); z.textContent = x; c.replaceChildren(z); anim(z, [{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); await wait(780); } if (dead) return; sfx('go'); deal(true); live = true; ck = clock(S.tab.sec, (s, f, q) => setRing(el, s, f, q), over2); if (document.hidden) pause(); if (!reduced) await c.animate([{ clipPath: 'circle(100% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' }).finished; c.remove(); })();
  return () => { dead = true; ck && ck.stop(); awake(false); document.removeEventListener('visibilitychange', vis); };
} };
scr.tabRev = { cls: 'tab', music: 'tabu', make(el, { g, k, t, log }) {
  const pt = r => r === 'ok' ? KIND[k].pt : r === 'bad' ? -1 : 0, sum = () => log.reduce((a, x) => a + pt(x.r), 0), look = { ok: ['#2f7a58', ICO.ok], skip: ['#7a6238', ICO.skip], bad: ['#8f1d24', ICO.stop] }, row = (x, i) => `<button class="rev" data-a="r" data-v="${i}"><i style="background:${look[x.r][0]}">${look[x.r][1]}</i><span>${esc(x.w)}</span><b>${pt(x.r) > 0 ? '+' : ''}${pt(x.r)}</b></button>`;
  el.innerHTML = `<div class="scroll" style="padding-top:calc(var(--st) + 22px)"><div class="hero"><img src="i/q${sum() > 0 ? 1 : 0}.svg" alt="" style="height:170px"></div><div class="pass" style="margin-bottom:16px"><p>${esc(t.name)}</p><h1 id="sum" style="font-size:52px"></h1></div>${log.length ? `<p class="cap">Vertippt? Antippen zum Ändern</p><div class="grp" id="lg">${log.map(row).join('')}</div>` : '<p class="lead">Keine Karte geschafft. Die nächste Runde wird besser.</p>'}</div><div class="foot"><button class="btn" data-a="next">Weiter</button></div>`;
  const s = () => { const n = sum(); $('#sum', el).textContent = `${n > 0 ? '+' : ''}${n} ${Math.abs(n) === 1 ? 'Punkt' : 'Punkte'}`; }; s();
  on(el, { r: (b, i) => { const o = ['ok', 'skip', 'bad'].filter(q => q !== 'bad' || k === 'say' || k === 'one'); log[i].r = o[(o.indexOf(log[i].r) + 1) % o.length]; b.outerHTML = row(log[i], i); anim($$('.rev i', el)[i], [{ transform: 'scale(.4)' }, { transform: 'none' }], SP.pop); s(); },
    next: () => { t.pts += sum(); t.t++; g.turn++; const n = g.teams.length, m = Math.max(...g.teams.map(x => x.pts)); if (g.turn % n === 0 && m >= S.tab.goal && g.teams.filter(x => x.pts === m).length === 1) { S.tab.run = null; save(); go('win', { cls: 'tab', title: g.teams.find(x => x.pts === m).name, sub: 'gewinnt den Tabu-Mix', rows: [...g.teams].sort((a, b) => b.pts - a.pts).map(x => ({ name: x.name, pts: x.pts, av: `<span class="av" style="--a:${x.col};--z:52px">${g.teams.indexOf(x) + 1}</span>` })) }, 'fade'); } else { if (g.turn % n === 0 && m >= S.tab.goal) toast('Gleichstand! Noch eine Runde'); go('tabBoard', g, 'swap'); } } });
}, shown(el, p) { popIn($$('.rev', el), 45); if (p.log.filter(x => x.r === 'ok').length > 2) confetti(70); } };

/* ---------- Siegerehrung ---------- */
scr.win = { cls: '', make(el, p) {
  el.classList.add(p.cls); el.innerHTML = `<div class="scroll" style="padding-top:calc(var(--st) + 18px)"><div class="hero"><img src="i/${p.bild || 'trophy'}.svg" alt="" style="height:min(30vh,250px)"></div><h1 class="big" style="overflow-wrap:anywhere">${esc(p.title)}</h1><p class="lead">${esc(p.sub)}</p>${p.rows ? podium(p.rows) : ''}<div style="height:18px"></div>${p.extra || ''}</div><div class="foot"><button class="btn" data-a="home">Zum Hauptmenü</button></div>`;
  on(el, { home });
}, shown(el) { sfx('win'); duck(2.6); hap(40); confetti(160); setTimeout(() => el.isConnected && confetti(120), 900); anim($('.hero img', el), [{ transform: 'translateY(30%)', opacity: 0 }, { transform: 'none', opacity: 1 }], spring(.7, .85)); podAnim(el); } };

/* ---------- Geheime Missionen ---------- */
const LV = [['locker', 'Locker'], ['frech', 'Frech'], ['ab18', 'Ab 18']];
const ranking = () => { const r = S.mis.run; return r ? Object.keys(r.who).map(id => ({ ...P(id), pts: r.who[id].pts, w: r.who[id] })).sort((a, b) => b.pts - a.pts) : []; };
function mission(id) {
  const r = S.mis.run, pool = S.mis.lv.flatMap(l => MISSIONS[l].split('\n')), out = Object.values(r.who).flatMap(w => w.open.map(m => m.raw)); let raw = ''; for (let i = 0; i < 12; i++) { raw = draw('mis', pool); if (!out.includes(raw)) break; }
  const [pt, tx] = raw.split('|'), o = Object.keys(r.who).filter(x => x !== id); return { raw, pt: +pt, tx: tx.replaceAll('{p}', P(pick(o)).name), seen: false };
}
scr.misSet = { cls: 'mis', back: 1, music: 'mission', make(el) {
  const o = S.mis, A = [[1, '1'], [2, '2'], [3, '3']];
  el.innerHTML = `${bar('Geheime Missionen', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/a0.svg" alt=""></div><h1 class="big">Geheime Missionen</h1><p class="lead">Aufträge, die nebenbei den ganzen Abend laufen.</p><div class="grp">${plRow()}</div><p class="cap">Aufträge gleichzeitig</p><div class="grp"><div>${seg('open', A, o.open)}</div></div><p class="cap">Wie wild darf es werden?</p><div class="grp"><div class="chips" style="padding:14px">${LV.map(l => `<button class="chip" data-a="lv" data-v="${l[0]}" aria-pressed="${o.lv.includes(l[0])}">${l[1]}</button>`).join('')}</div></div><p class="lead" style="font-size:15px">Ein Nein zählt immer. Wer nicht mitmachen will, wird nicht überredet.</p></div><div class="foot"><button class="btn" data-a="start">Umschläge verteilen</button></div>`;
  bindSeg(el, 'open', A, v => { o.open = v; save(); });
  const start = () => { if (!need(3, start)) return; o.run = { t: Date.now(), who: {} }; S.players.forEach(p => o.run.who[p.id] = { pts: 0, open: [], done: [], swaps: 2 }); S.players.forEach(p => { for (let i = 0; i < o.open; i++) o.run.who[p.id].open.push(mission(p.id)); }); save(); go('misBoard', {}, 'swap'); sfx('paper'); };
  on(el, { back: () => pop('curtain'), help: () => help('mis'), players: () => playersSheet(), start, lv: (b, v) => { const h = o.lv.includes(v); if (h && o.lv.length === 1) return toast('Eine Stufe muss bleiben'); o.lv = h ? o.lv.filter(x => x !== v) : [...o.lv, v]; b.setAttribute('aria-pressed', !h); save(); } });
} };
scr.misBoard = { cls: 'mis', back: 1, music: 'mission', make(el) {
  const R = ranking(), fresh = R.some(p => p.w.open.some(m => !m.seen));
  /* später dazugekommene Mitspieler */ const late = S.players.filter(p => S.mis.run && !S.mis.run.who[p.id]);
  el.innerHTML = `${bar('Geheime Missionen', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/a1.svg" alt=""></div><h1 class="big">Wer schaut nach?</h1><p class="lead">${fresh ? 'Tippt auf euren Namen. Rote Zahlen sind ungeöffnete Umschläge.' : 'Tipp auf deinen Namen, um deine Aufträge zu sehen.'}</p><div class="grp">${R.map(p => { const n = p.w.open.filter(m => !m.seen).length; return `<button class="li" data-a="who" data-v="${p.id}"><span style="flex:none">${av(p, 40)}</span><span style="flex:1">${esc(p.name)}<small>${p.w.done.length === 1 ? '1 Auftrag geschafft' : `${p.w.done.length} Aufträge geschafft`}</small></span>${n ? `<span class="badge">${n}</span>` : ''}<b style="font:400 22px var(--disp)">${p.pts}</b>${ICO.next}</button>`; }).join('')}</div>${late.length ? `<button class="btn2" data-a="late">${esc(late.map(p => p.name).join(', '))} mitspielen lassen</button>` : ''}</div><div class="foot"><button class="btn" data-a="blitz">Blitzauftrag für alle</button><button class="btn2" data-a="end">Abend auswerten</button></div>`;
  on(el, { back: () => home(), help: () => help('mis'), who: (b, v) => go('misGate', { id: v }), blitz: () => { sfx('reveal', .6); hap(30); const R2 = ranking(); sheet('Blitzauftrag', `<p class="blz">${esc(draw('blitz', BLITZ))}</p><p class="cap">Wer war am schnellsten?</p><div class="grp">${R2.map(p => `<button class="li" data-a="w" data-v="${p.id}"><span style="flex:none">${av(p)}</span><span style="flex:1">${esc(p.name)}</span><b>+2</b></button>`).join('')}</div>`, (s, close) => on(s, { w: (c, x) => { S.mis.run.who[x].pts += 2; save(); sfx('ok'); confetti(70); toast(`+2 für ${P(x).name}`); close(); setTimeout(() => refresh(top()), 420); } }), { tall: true }); }, late: () => { late.forEach(p => { S.mis.run.who[p.id] = { pts: 0, open: [], done: [], swaps: 2 }; for (let i = 0; i < S.mis.open; i++) S.mis.run.who[p.id].open.push(mission(p.id)); }); save(); refresh(top()); },
    end: () => ask('Abend auswerten?', 'Danach sind alle Aufträge aufgedeckt und die Missionen vorbei.', [['Auswerten', () => { const r = ranking(); S.mis.run = null; save(); const tie = r[1] && r[0].pts === r[1].pts, win = r.filter(p => p.pts === r[0].pts); go('win', { cls: 'mis', title: win.map(p => p.name).join(' & '), sub: tie ? 'teilen sich den Titel Topagent' : 'ist Topagent des Abends', rows: r.map(p => ({ name: p.name, pts: p.pts, av: av(p, 52) })), extra: r.map(p => `<p class="cap">${esc(p.name)}</p><div class="grp">${p.w.done.map(m => `<div class="li" style="font-weight:500;font-size:16px"><span>${esc(m.tx)}</span><b>+${m.pt}</b></div>`).join('')}${p.w.open.map(m => `<div class="li" style="font-weight:500;font-size:16px;opacity:.6"><span>${esc(m.tx)}</span><b>offen</b></div>`).join('')}</div>`).join('') }, 'fade'); }], ['Weiterspielen', null, 1]]) });
}, shown(el) { popIn($$('.grp .li', el), 40); } };
scr.misGate = { cls: 'mis', back: 1, music: 'mission', make(el, { id }) {
  const p = P(id); el.innerHTML = `${bar('')}<div class="mid" style="gap:20px"><div class="pass">${av(p, 116)}<h1 style="font-size:44px">Nur ${esc(p.name)}!</h1><p>Alle anderen schauen weg</p></div><img src="i/a0.svg" alt="" style="height:min(32vh,260px)"></div><div class="foot"><div class="slide"><span>Schieben zum Öffnen</span><button aria-label="Öffnen">${ICO.next}</button></div></div>`;
  slider(el, () => { sfx('deal'); hap(20); go('misOwn', { id }, 'fade'); });
  on(el, { back: () => pop() });
} };
scr.misOwn = { cls: 'mis', music: 'mission', make(el, { id }) {
  const p = P(id), w = S.mis.run.who[id], one = (m, i) => m.seen ? `<div class="mcard" data-i="${i}"><span class="pts">+${m.pt}</span><p>${esc(m.tx)}</p><div class="ma"><button data-a="done" data-v="${i}">Geschafft</button><button data-a="caught" data-v="${i}">Erwischt</button><button data-a="swap" data-v="${i}" aria-label="Auftrag tauschen">${ICO.swap}</button></div></div>` : `<button class="seal" data-a="open" data-q="1" data-v="${i}">${EM('letter')}<span><b>Neuer Auftrag</b><small>Antippen und Siegel brechen</small></span></button>`;
  el.innerHTML = `<div class="bar"><span style="display:flex;align-items:center;gap:10px;font:400 22px var(--disp)">${av(p, 42)}${esc(p.name)}</span><span style="font:400 26px var(--disp);color:var(--acc)" id="mp">${w.pts}</span></div><div class="scroll"><div class="envs">${w.open.map(one).join('')}</div><p class="lead" style="margin-top:14px;font-size:15px" id="sws"></p></div><div class="foot"><button class="btn" data-a="bye">Verstecken und weitergeben</button></div>`;
  const E = $('.envs', el), sws = () => $('#sws', el).textContent = w.swaps ? `Du kannst noch ${w.swaps === 1 ? 'einmal' : 'zweimal'} tauschen.` : 'Tauschen ist aufgebraucht.'; sws();
  const put = (i, m) => { w.open[i] = m; save(); const o = E.children[i], t = document.createElement('div'); t.innerHTML = one(m, i); const n = t.firstElementChild; const sw = () => { o.replaceWith(n); anim(n, [{ transform: 'translateX(110%) rotate(6deg)' }, { transform: 'none' }], SP.soft); sfx('paper'); }; anim(o, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-70px) scale(.7)', opacity: 0 }], { duration: 260, easing: 'ease-in' }).then(sw); };
  const pts = (q, n) => { S.mis.run.who[q].pts += n; save(); if (q === id) { const x = $('#mp', el); x.textContent = w.pts; anim(x, [{ transform: 'scale(1.8)' }, { transform: 'none' }], SP.pop); } };
  on(el, { bye: () => pop(), open: async (b, i) => { const m = w.open[i]; m.seen = true; save(); sfx('paper'); hap(14); if (!reduced) await b.animate([{ transform: 'perspective(800px)' }, { transform: 'perspective(800px) rotateX(-88deg)' }], { duration: 190, easing: 'ease-in' }).finished; b.outerHTML = one(m, i); sfx('deal', .7); anim(E.children[i], [{ transform: 'perspective(800px) rotateX(80deg)' }, { transform: 'perspective(800px)' }], spring(.5, .6)); },
    done: (b, i) => { const m = w.open[i]; w.done.push({ tx: m.tx, pt: m.pt }); pts(id, m.pt); sfx('ok'); confetti(80); toast(`+${m.pt} für ${p.name}`); put(+i, mission(id)); },
    swap: (b, i) => { if (!w.swaps) return toast('Tauschen ist aufgebraucht'); w.swaps--; sws(); put(+i, mission(id)); },
    caught: (b, i) => sheet('Wer hat dich erwischt?', `<div class="grp">${Object.keys(S.mis.run.who).filter(x => x !== id).map(x => `<button class="li" data-a="w" data-v="${x}"><span style="flex:none">${av(P(x))}</span><span style="flex:1">${esc(P(x).name)}</span><b>+1</b></button>`).join('')}</div>`, (s, close) => on(s, { w: (c, x) => { pts(x, 1); sfx('bad'); toast(`1 Punkt für ${P(x).name}`); close(); put(+i, mission(id)); } })) });
}, shown(el) { popIn([...$('.envs', el).children], 90); } };

/* ---------- Letzte Runde (Kartenspiel in der Schenke) ---------- */
const RT = { los: ['Du bist dran', 'one'], duell: ['Duell', 'dagger'], alle: ['Alle aufgepasst', 'krug'], regel: ['Neue Regel', 'letter'], wahl: ['Zeigt auf drei', 'mime'], reihum: ['Zündschnur', 'candle'], oder: ['Entweder oder', 'mask'], quiz: ['Wirtshausquiz', 'orb'], schaetz: ['Schätzfrage', 'glass'], fluch: ['Schicksal', 'crypt'], eigen: ['Eigene Karte', 'quill'], phase: ['Die Kerze brennt', 'candle'], ende: ['Regel vorbei', 'letter'] };
const ZW = ['', 'einen', 'zwei', 'drei'], mg = n => S.run.mode === 'trink' ? `${ZW[n]} Schluck${n > 1 ? 'e' : ''}` : `${ZW[n]} Strafpunkt${n > 1 ? 'e' : ''}`;
const nm = id => `<b class="nm" style="--a:${P(id).col}">${esc(P(id).name)}</b>`;
function rtx(t, a, b) {
  const D = S.run.mode === 'trink', V = D ? { i: 'trink', t: 'trinkt', T: 'trinken' } : { i: 'nimm', t: 'bekommt', T: 'bekommen' };
  return esc(t).replace(/\{pt(\d)\} (\{a\}|\{b\}|diese Person)/g, (_, n, w) => `${V.t} ${w} ${mg(+n)}`).replace(/\{B(\d)\}/g, (_, n) => `${V.T} beide ${mg(+n)}`).replace(/\{(vi|v|V|i|t|T|n)(\d)\}/g, (_, k, n) => (k === 'n' ? '' : (({ vi: 'verteil', v: 'verteilt', V: 'verteilen' })[k] || V[k]) + ' ') + mg(+n)).replaceAll('{a}', nm(a)).replaceAll('{b}', nm(b));
}
const eigene = k => (S.own[k] || '').split('\n').map(x => x.trim()).filter(Boolean);
const ownSheet = (k, title, info, ph) => sheet(title, `<p style="font-weight:500;margin-bottom:12px;line-height:1.4">${info}</p><textarea id="own" rows="8" maxlength="6000" placeholder="${ph}" autocomplete="off">${esc(S.own[k] || '')}</textarea><p class="cap" id="ownn" style="margin-top:8px"></p>`, s => { const t = $('#own', s), n = () => { const c = eigene(k).length; $('#ownn', s).textContent = c ? `${c} ${c === 1 ? 'Karte' : 'Karten'} gespeichert` : 'Noch nichts eingetragen'; }; n(); t.oninput = () => { S.own[k] = t.value; save(); n(); }; }, { tall: true, done: () => refresh(top()) });
/* Stapel mischen: Arten verteilen, jeder kommt etwa gleich oft dran, später wird es wilder */
function newRun() {
  const o = S.run, N = o.len, W = o.lv.includes(4) ? { los: 28, duell: 14, alle: 19, regel: 7, wahl: 15, reihum: 9, oder: 12, fluch: 6 } : { los: 21, duell: 13, alle: 17, regel: 8, wahl: 13, reihum: 11, oder: 9, quiz: 7, schaetz: 5, fluch: 5 }, own = shuffle(eigene('run')).slice(0, Math.ceil(N / 4)), bag = [];
  const rest = N - own.length, sum = Object.values(W).reduce((a, b) => a + b, 0); for (const k in W) for (let i = 0; i < Math.round(W[k] / sum * rest); i++) bag.push(k); while (bag.length < rest) bag.push('alle'); bag.length = rest; own.forEach(x => bag.push('eigen'));
  const seq = shuffle(bag); for (let i = 1; i < seq.length; i++) if (seq[i] === seq[i - 1]) { const j = seq.findIndex((x, q) => q !== i && x !== seq[i] && seq[q - 1] !== seq[i] && seq[q + 1] !== seq[i] && x !== seq[i - 1] && x !== seq[i + 1]); if (j >= 0) [seq[i], seq[j]] = [seq[j], seq[i]]; }
  const cnt = {}; S.players.forEach(p => cnt[p.id] = 0); const wer = not => { const l = S.players.map(p => p.id).filter(x => x !== not), m = Math.min(...l.map(x => cnt[x])), id = pick(l.filter(x => cnt[x] === m)); cnt[id]++; return id; };
  const lv = [...o.lv].sort(), deck = []; let regelBis = -1;
  seq.forEach((k, i) => {
    if (k === 'regel') { if (i < regelBis || i > N - 7) k = 'alle'; else regelBis = i + 5; }
    const c = { k }; if (k === 'quiz') c.t = draw('r_quiz', QUIZ); else if (k === 'schaetz') c.t = draw('r_sch', SCHAETZ); else if (k === 'eigen') c.t = own.pop();
    else { const f = i / N, L = lv.length === 1 ? lv[0] : f < .34 ? (Math.random() < .75 ? lv[0] : pick(lv)) : f < .67 ? pick(lv) : (Math.random() < .6 ? lv[lv.length - 1] : pick(lv)); let l = RUNDE[k].filter(x => +x[0] === L); if (!l.length) l = RUNDE[k].filter(x => lv.includes(+x[0])); if (!l.length) l = RUNDE[k].filter(x => +x[0] < 3); if (l[0][0] === '4') c.s = 1; c.t = draw('r_' + k + (l[0][0]), l).slice(2); }
    if (/\{a\}/.test(c.t) || ['quiz', 'reihum'].includes(k)) c.a = wer(); if (/\{b\}/.test(c.t)) { if (!c.a) c.a = wer(); c.b = wer(c.a); }
    if (k === 'regel') c.d = 6 + rnd(5);
    deck.push(c);
  });
  deck.splice(Math.round(N * 2 / 3), 0, { k: 'phase', n: 2 }); deck.splice(Math.round(N / 3), 0, { k: 'phase', n: 1 });
  o.run = { deck, i: 0, rules: [], res: {}, duell: {}, wahl: {}, dran: cnt }; save(); return o.run;
}
const LVR = [[1, 'Locker'], [2, 'Wild'], [3, 'Ab 18']], lvr = () => S.run.geheim ? [...LVR, [4, 'Höllisch']] : LVR;
scr.runSet = { cls: 'run', back: 1, music: 'runde', make(el) {
  const o = S.run, M = [['trink', 'Schlucke'], ['punkt', 'Strafpunkte']], L = [[25, 'Kurz'], [45, 'Mittel'], [70, 'Lang']], n = eigene('run').length;
  el.innerHTML = `${bar('Letzte Runde', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/l0.svg" alt=""></div><h1 class="big">Letzte Runde</h1><p class="lead">Karten ziehen, bis die Kerze aus ist. Das Handy liegt in der Mitte.</p><div class="grp">${plRow()}<button class="li" data-a="own"><span>Eigene Karten<small>${n ? `${n} dabei` : 'Insider für eure Runde'}</small></span>${ICO.next}</button></div>
    <p class="cap">Worum wird gespielt?</p><div class="grp"><div>${seg('mode', M, o.mode)}</div></div><p class="cap">Stimmung</p><div class="grp"><div class="chips" style="padding:14px">${lvr().map(l => `<button class="chip ${l[0] === 4 ? 'hot' : ''}" data-a="lv" data-v="${l[0]}" aria-pressed="${o.lv.includes(l[0])}">${l[1]}</button>`).join('')}</div></div><p class="cap">Länge</p><div class="grp"><div>${seg('len', L, o.len)}</div></div>
    <p class="lead" style="font-size:15px">Jeder darf jede Karte ablehnen. Wer fährt oder nichts trinken mag, nimmt etwas ohne Alkohol. Trinkt zwischendurch Wasser.</p></div><div class="foot"><button class="btn" data-a="start">Kerze anzünden</button></div>`;
  bindSeg(el, 'mode', M, v => { o.mode = v; save(); }); bindSeg(el, 'len', L, v => { o.len = v; save(); });
  /* Geheimtür: fünfmal schnell auf das Bild tippen */
  let tz = 0, tt = 0; $('.hero', el).onclick = () => { const n = Date.now(); tz = n - tt < 700 ? tz + 1 : 1; tt = n; if (tz > 2) hap(6); if (tz < 5) return; tz = 0;
    if (o.geheim) { o.geheim = false; o.lv = o.lv.filter(x => x !== 4); if (!o.lv.length) o.lv = [1, 2]; save(); refresh(top()); sfx('door'); return toast('Wieder verschlossen'); }
    sfx('thunder'); hap(50); anim($('.hero img', el), [{ filter: 'none', transform: 'none' }, { filter: 'hue-rotate(-38deg) saturate(2.6) brightness(1.3)', transform: 'scale(1.08)' }, { filter: 'none', transform: 'none' }], { duration: 1100 });
    setTimeout(() => ask('Der Hinterraum', 'Hier wird es sehr direkt. Nur öffnen, wenn alle über 18 sind und Lust darauf haben. Jede Karte darf ohne Grund und ohne Strafe abgelehnt werden. Ein Nein wird nicht diskutiert.', [['Alle sind über 18 und dabei', () => { o.geheim = true; o.lv = [4]; save(); refresh(top()); sfx('reveal'); toast('Höllisch freigeschaltet'); const c = $('.chip.hot', top().el); c.scrollIntoView({ block: 'center', behavior: 'smooth' }); anim(c, [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop, 250); }], ['Lieber nicht', null, 1]]), 700); };
  const start = () => { if (!need(3, start)) return; newRun(); sfx('paper'); go('runPlay', {}, 'swap'); };
  on(el, { back: () => pop('curtain'), help: () => help('run'), players: () => playersSheet(), start, own: () => ownSheet('run', 'Eigene Karten', 'Eine Karte pro Zeile. <b>{a}</b> und <b>{b}</b> werden zu zufälligen Mitspielern.', '{a} erzählt die Geschichte vom letzten Urlaub.'),
    lv: (b, v) => { v = +v; const h = o.lv.includes(v); if (h && o.lv.length === 1) return toast('Eine Stufe muss bleiben'); o.lv = h ? o.lv.filter(x => x !== v) : [...o.lv, v]; b.setAttribute('aria-pressed', !h); save(); } });
} };
scr.runPlay = { cls: 'run', back: 1, music: 'runde', make(el) {
  const r = S.run.run, N = r.deck.length; let dead = false, zieht = false, fuse = null; awake(true);
  el.innerHTML = `<div class="bar"><button class="back" data-a="back">${ICO.back}Menü</button><button class="ic" data-a="menu" aria-label="Mehr">${I('<path d="M5 12h.01M12 12h.01M19 12h.01"/>')}</button></div><div class="kz"><i class="fl2"></i><i class="ko"></i><i class="kt"></i></div><div class="rgl"></div><div class="rdeck"></div><div class="foot"><div class="rnav"><button class="btn2" data-a="prev" aria-label="Vorige Karte">${ICO.back}</button><button class="btn" data-a="next">Weiter</button></div></div>`;
  const deck = $('.rdeck', el), kz = $('.kz', el), rg = $('.rgl', el);
  const st = () => { const f = 1 - r.i / Math.max(1, N - 1); kz.style.setProperty('--k', (6 + 28 * f) + 'px'); const act = r.rules.filter(x => r.i > x.i && r.i <= x.i + x.d); rg.innerHTML = act.map(x => `<button class="chip" data-a="rule" data-v="${x.i}">${EM('letter')}<span>${rtx(r.deck[x.i].t, r.deck[x.i].a, r.deck[x.i].b)}</span><em>${x.i + x.d - r.i + 1}</em></button>`).join(''); $('[data-a=prev]', el).disabled = !r.i; $('[data-a=next]', el).textContent = r.i === N - 1 ? 'Kerze auspusten' : 'Weiter'; };
  const erg = t => `<p class="erg">${t}</p>`, D = () => S.run.mode === 'trink', tk = (n, pl) => (D() ? (pl ? 'trinken' : 'trinkt') : (pl ? 'bekommen' : 'bekommt')) + ' ' + mg(n);
  const inhalt = i => { const c = r.deck[i], res = r.res[i], T = RT[c.k], big = (t, cl = '') => `<div class="rt ${cl}">${t}</div>`; let h = '';
    const [q, a] = ['quiz', 'schaetz', 'oder'].includes(c.k) ? c.t.split('|') : [];
    if (c.k === 'phase') h = big(c.n === 1 ? 'Mitternacht' : 'Geisterstunde', 'gr') + `<p>${c.n === 1 ? 'Ein Drittel der Kerze ist weg.' : 'Die Kerze flackert schon.'} ${D() ? 'Jetzt trinken alle ein Glas Wasser. Das zählt nicht mit.' : 'Zeit für eine kurze Pause: Getränke auffüllen, durchlüften.'}</p>`;
    else if (c.k === 'duell') h = big(rtx(c.t, c.a, c.b)) + (res ? erg(`${nm(res)} gewinnt. ${nm(res === c.a ? c.b : c.a)} ${tk(2)}.`) : `<p>Wer hat gewonnen?</p><div class="rw">${[c.a, c.b].map(x => `<button data-a="win" data-v="${x}">${av(P(x), 54)}<span>${esc(P(x).name)}</span></button>`).join('')}</div>`);
    else if (c.k === 'wahl') h = big(esc(c.t)) + (res ? erg(`${nm(res)} ${tk(2)}.`) : `<p>Zählt bis drei und zeigt. Auf wen zeigen die meisten?</p><div class="rw kl">${S.players.map(p => `<button data-a="vote" data-v="${p.id}">${av(p, S.players.length > 8 ? 38 : 46)}<span>${esc(p.name)}</span></button>`).join('')}</div>`);
    else if (c.k === 'reihum') h = big(esc(c.t), 'gr') + `<p>${nm(c.a)} fängt an, dann reihum. Wer hängt, etwas doppelt sagt oder beim Knall dran ist, ${tk(2)}.</p><button class="zs" data-a="fuse"><span>Zündschnur anzünden</span><i></i></button>`;
    else if (c.k === 'oder') h = `<div class="eo"><div>${esc(q)}</div><u>oder</u><div>${esc(a)}</div></div><p>Links ist oben, rechts ist unten. Alle zeigen auf drei. Die Minderheit ${tk(2)}.</p>`.replace('Links ist oben, rechts ist unten. Alle zeigen auf drei.', 'Alle zeigen auf drei nach oben oder unten.');
    else if (c.k === 'quiz' || c.k === 'schaetz') h = big(esc(q)) + `<p>${c.k === 'quiz' ? `${nm(c.a)} antwortet allein.` : 'Alle schätzen reihum laut.'}</p>` + (res ? `<div class="ans">${esc(a)}</div>` + erg(c.k === 'quiz' ? `Richtig? Dann verteilt ${nm(c.a)} ${mg(2)}. Falsch? Dann ${D() ? 'trinkt' : 'bekommt'} ${nm(c.a)} ${mg(2)}.` : `Wer am weitesten daneben liegt, ${tk(2)}. Wer am nächsten dran ist, verteilt ${mg(1)}.`) : `<button class="btn2" data-a="show">Antwort zeigen</button>`);
    else h = big(rtx(c.t, c.a, c.b)) + (c.k === 'regel' ? `<p>Gilt für die nächsten ${c.d} Karten. Oben könnt ihr sie nachlesen.</p>` : c.k === 'los' && !c.s ? '<p>Nicht dein Ding? Karte einfach ablehnen.</p>' : '');
    return `<div class="rk k-${c.k} ${c.s ? 'scharf' : ''}"><header>${EM(c.s ? 'flamme' : T[1])}<span>${T[0]}</span></header><div class="rb">${h}</div>${c.s && !res ? '<button class="veto" data-a="veto">Nein, andere Karte</button>' : ''}<footer>${i + 1} / ${N}</footer></div>`; };
  const drag = c => { let d = null; c.onpointerdown = e => { if (e.target.closest('button') || zieht) return; d = { x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0 }; c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { if (!d) return; d.dx = e.clientX - d.x; c.style.transform = `translate(${d.dx}px,${(e.clientY - d.y) * .2}px) rotate(${d.dx / 20}deg)`; };
    c.onpointerup = c.onpointercancel = e => { if (!d) return; const q = d; d = null; const v = Math.abs(q.dx) / Math.max(1, e.timeStamp - q.t); if (e.type === 'pointerup' && (Math.abs(q.dx) > 100 || v > .6 && Math.abs(q.dx) > 30)) return next(q.dx); const f = c.style.transform; c.style.transform = ''; anim(c, [{ transform: f || 'none' }, { transform: 'none' }], spring(.45, .62)); }; };
  const zeig = (how = 1) => { stopF(); deck.innerHTML = (r.i < N - 1 ? '<div class="rk hinten"></div>' : '') + inhalt(r.i); const c = deck.lastElementChild; drag(c); st(); if (how) { anim(c, how > 0 ? [{ transform: 'scale(.93) translateY(16px)' }, { transform: 'none' }] : [{ transform: 'translateX(-120%) rotate(-14deg)' }, { transform: 'none' }], SP.soft); popIn([...$('.rb', c).children], 60, 'translateY(16px)'); const k = r.deck[r.i].k; if (k === 'phase') { sfx('gong'); duck(1.6); } else if (k === 'regel') { sfx('paper'); hap(14); } else if (k === 'duell') hap(16); } };
  const zu = () => { save(); const c = deck.lastElementChild, n = document.createElement('div'); n.innerHTML = inhalt(r.i); const b = n.firstElementChild; c.replaceWith(b); drag(b); const e = $('.ans', b) || $('.erg', b); if (e) anim(e, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); st(); };
  const next = async (dx = 0) => { if (zieht || dead) return; if (r.i >= N - 1) return ende(); zieht = true; const c = r.deck[r.i]; if (c.k === 'regel' && !r.rules.some(x => x.i === r.i)) r.rules.push({ i: r.i, d: c.d }); r.i++; save(); sfx('deal', .8); hap(); const alt = deck.lastElementChild; if (!reduced) { const g = alt.cloneNode(true); zeig(); g.style.cssText += ';pointer-events:none;z-index:5;animation:none'; deck.append(g); const s = dx > 0 ? 1 : -1; g.animate([{ transform: `translateX(${dx}px) rotate(${dx / 20}deg)` }, { transform: `translate(${s * 135}%,-8%) rotate(${s * 22}deg)` }], { duration: 340, easing: 'cubic-bezier(.4,0,.7,.6)', fill: 'forwards' }).finished.then(() => g.remove(), () => {}); } else zeig();
    const aus = r.rules.find(x => x.i + x.d + 1 === r.i); if (aus) toast('Eine Regel ist vorbei'); await wait(260); zieht = false; };
  /* Zündschnur: brennt unterschiedlich lang, tickt immer schneller */
  const stopF = () => { if (fuse) { clearTimeout(fuse.t); fuse = null; } };
  const zuend = b => { if (fuse) return; const T = 14000 + rnd(17000), t0 = performance.now(); b.classList.add('an'); $('span', b).textContent = 'Los!'; sfx('go'); let k = 0; const tick = () => { if (dead || !b.isConnected) return stopF(); const f = (performance.now() - t0) / T; if (f >= 1) { stopF(); b.classList.remove('an'); b.classList.add('bum'); $('span', b).textContent = 'Bumm! Wer war dran?'; sfx('thunder'); hap(60); anim(deck.lastElementChild, [{ transform: 'translateX(-12px)' }, { transform: 'translateX(12px) rotate(1deg)' }, { transform: 'translateX(-8px)' }, { transform: 'none' }], { duration: 420 }); return; } sfx(k++ % 2 ? 'tick' : 'tock', .8); hap(4); fuse = { t: setTimeout(tick, 620 - 400 * f) }; }; fuse = { t: setTimeout(tick, 600) }; };
  const ende = () => { const best = o => { const e = Object.entries(o).filter(x => x[1] > 0), m = Math.max(0, ...e.map(x => x[1])); return m ? [e.filter(x => x[1] === m).map(x => esc(P(x[0]).name)).join(' & '), m] : null; }, A = [['Unschlagbar im Duell', best(r.duell), n => n === 1 ? '1 Sieg' : n + ' Siege'], ['Zeigefinger-Magnet', best(r.wahl), n => n === 1 ? '1 Mal gewählt' : n + ' Mal gewählt'], ['Vom Schicksal verfolgt', best(r.dran), n => n + ' Karten']].filter(x => x[1] && x[1][0].split(' & ').length < 3); S.run.run = null; save(); sfx('swoosh');
    go('win', { cls: 'run', bild: 'l1', title: 'Kerze aus', sub: 'Trinkt noch ein Glas Wasser und kommt gut heim.', extra: `<p class="cap">Ehrungen des Abends</p><div class="grp">${!A.length ? '<div class="li"><span>Heute gab es nur Gewinner</span></div>' : ''}${A.map(x => `<div class="li"><span>${x[1][0]}<small>${x[0]}</small></span><b>${x[2](x[1][1])}</b></div>`).join('')}</div>` }, 'fade'); };
  on(el, { back: () => home(), next: () => next(), prev: () => { if (zieht || !r.i) return; r.i--; r.rules = r.rules.filter(x => x.i < r.i); save(); sfx('swoosh', .5); zeig(-1); },
    win: (b, v) => { r.res[r.i] = v; r.duell[v] = (r.duell[v] || 0) + 1; sfx('ok'); confetti(40); zu(); }, vote: (b, v) => { r.res[r.i] = v; r.wahl[v] = (r.wahl[v] || 0) + 1; sfx('ok'); hap(16); zu(); }, veto: () => { if (zieht) return; const c = r.deck[r.i], l = RUNDE[c.k].filter(x => x[0] === '4' && x.slice(2) !== c.t), an = id => pick(S.players.map(p => p.id).filter(x => x !== id)); stopF(); c.t = draw('r_' + c.k + 4, l).slice(2); if (/\{a\}/.test(c.t) && !c.a) c.a = an(); if (/\{b\}/.test(c.t) && !c.b) c.b = an(c.a); save(); sfx('swoosh', .6); hap(); zeig(-1); }, show: () => { r.res[r.i] = 1; sfx('reveal', .6); hap(20); zu(); }, fuse: zuend,
    rule: (b, v) => { const c = r.deck[v]; sheet('Geltende Regel', `<p style="font-weight:600;font-size:19px;line-height:1.4">${rtx(c.t, c.a, c.b)}</p>`); },
    menu: () => sheet('Letzte Runde', `<div class="grp">${sw('mode', 'Ohne Alkohol weiterspielen', 'Strafpunkte statt Schlucke', S.run.mode !== 'trink')}</div><button class="btn2" data-a="rules">Regeln</button><button class="btn2" data-a="aus" style="margin-top:10px;color:#ff8079">Runde beenden</button>`, (s, close) => on(s, { mode: b => { S.run.mode = flip(b) ? 'punkt' : 'trink'; save(); zeig(0); }, rules: () => { close(); setTimeout(() => help('run'), 420); }, aus: () => { close(); setTimeout(ende, 420); } })) });
  zeig(0); return () => { dead = true; stopF(); awake(false); };
}, shown(el) { anim($('.rdeck', el).lastElementChild, [{ transform: 'translateY(70%) rotate(8deg)' }, { transform: 'none' }], SP.soft, 120); } };

/* ---------- Mordnacht (Krimi auf dem Spielbrett) ---------- */
if (S.kri.run && S.kri.run.v !== 2) { S.kri.run = null; save(); }
const KA = [...KRI.who, ...KRI.arm, ...KRI.room], K = id => KA.find(k => k[0] === id), WHO = id => KRI.who.some(k => k[0] === id), ROOM = id => !!BRETT.rooms[id];
const figur = (id, c = '') => `<img class="fi ${c}" src="i/f_${id}.svg" alt="">`;
const kcard = (id, c = '') => `<div class="kc ${WHO(id) ? 'kw' : ROOM(id) ? 'kr' : ''} ${c}">${WHO(id) ? `<img src="i/w_${id}.svg" alt="">` : ROOM(id) ? `<img src="i/r_${id}.svg" alt="">` : EM(K(id)[2])}<b>${K(id)[1]}</b></div>`;
const satz = v => `<b>${K(v[0])[1]}</b> mit <b>${K(v[1])[3]}</b> ${K(v[2])[3]}`;
const FELD = (() => { const f = new Set(), [mx, my, mw, mh] = BRETT.mitte; for (let y = 0; y < BRETT.r; y++) for (let x = 0; x < BRETT.c; x++) if (!(x >= mx && x < mx + mw && y >= my && y < my + mh) && !Object.values(BRETT.rooms).some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)) f.add(x + ',' + y); return f; })();
/* alle Ziele innerhalb der gewürfelten Schritte; ein Raum beendet den Weg */
function wege(von, n) {
  const D = new Map([[von, { d: 0, p: null }]]), q = [von];
  while (q.length) { const a = q.shift(), { d } = D.get(a); if (d >= n || (a !== von && a.startsWith('R:'))) continue; let nb;
    if (a.startsWith('R:')) nb = BRETT.doors.filter(t => 'R:' + t[0] === a).map(t => t[3] + ',' + t[4]);
    else { const [x, y] = a.split(',').map(Number); nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([i, j]) => (x + i) + ',' + (y + j)).filter(k => FELD.has(k)).concat(BRETT.doors.filter(t => t[3] === x && t[4] === y).map(t => 'R:' + t[0])); }
    for (const k of nb) if (!D.has(k)) { D.set(k, { d: d + 1, p: a }); q.push(k); } }
  D.delete(von); return D;
}
const pfad = (D, z) => { const p = []; while (z && D.has(z)) { p.unshift(z); z = D.get(z).p; } return p; };
const kr = () => S.kri.run, kid = () => kr().order[kr().turn], kch = id => kr().who[id].char;
const hatRaum = id => { const p = kr().pos[kch(id)]; return p.startsWith('R:') ? p.slice(2) : null; };
const sieger = r => r.order.filter(q => !r.who[q].out);

/* Vorbereitung: wer ermittelt, wer spielt welche Figur */
const kriSel = () => { const o = S.kri; o.sel = (o.sel || []).filter(id => S.players.some(p => p.id === id)); if (!o.sel.length) o.sel = S.players.slice(0, 6).map(p => p.id); o.chars = o.chars || {}; const used = new Set(); o.sel.forEach(id => { if (!o.chars[id] || used.has(o.chars[id])) o.chars[id] = KRI.who.map(k => k[0]).find(c => !used.has(c) && !o.sel.some(q => q !== id && o.chars[q] === c)) || KRI.who.map(k => k[0]).find(c => !used.has(c)); used.add(o.chars[id]); }); return o; };
scr.kriSet = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  const o = kriSel();
  el.innerHTML = `${bar('Mordnacht', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/k0.svg" alt=""></div><h1 class="big">Mordnacht</h1><p class="lead">Ein Mord im Schloss. Zieht über das Spielbrett und findet heraus, wer es war, womit und wo.</p>
    <div class="grp">${plRow()}${sw('pick', 'Karte selbst aussuchen', 'Wer mehrere passende Karten hat, wählt selbst. Das Handy wandert dann öfter.', o.pick)}</div>
    ${S.players.length ? `<p class="cap">Wer ermittelt? Höchstens sechs</p><div class="grp" id="kp">${S.players.map(p => { const on_ = o.sel.includes(p.id), c = o.chars[p.id]; return `<div class="li kpr ${on_ ? '' : 'off'}"><button class="kpn" data-a="sel" data-v="${p.id}" aria-pressed="${on_}">${av(p, 38)}<span>${esc(p.name)}<small>${on_ ? K(c)[1] : 'schaut zu'}</small></span></button>${on_ ? `<button class="kpf" data-a="char" data-v="${p.id}" aria-label="Figur wechseln" style="--a:${K(c)[2]}">${figur(c)}${ICO.swap}</button>` : ''}</div>`; }).join('')}</div>` : ''}
    <p class="cap">Tatwaffen</p><div class="strip">${KRI.arm.map(k => kcard(k[0])).join('')}</div><p class="cap">Räume</p><div class="strip">${KRI.room.map(k => kcard(k[0])).join('')}</div></div><div class="foot"><button class="btn" data-a="start">Spielbrett aufbauen</button></div>`;
  const start = () => { if (!need(3, start)) return; const k = kriSel(); if (k.sel.length < 3) return toast('Mindestens drei müssen ermitteln'); if (k.sel.length > 6) return toast('Höchstens sechs können ermitteln');
    const sol = [pick(KRI.who)[0], pick(KRI.arm)[0], pick(KRI.room)[0]], deck = shuffle(KA.map(x => x[0]).filter(x => !sol.includes(x))), order = shuffle(k.sel), who = {}, arm = {}, rm = shuffle(KRI.room.map(x => x[0]));
    order.forEach((id, i) => who[id] = { char: k.chars[id], hand: deck.filter((_, j) => j % order.length === i), seen: {}, mark: {}, out: false }); KRI.arm.forEach((a, i) => arm[a[0]] = rm[i]);
    k.run = { v: 2, sol, order, turn: 0, round: 1, who, pos: { ...BRETT.start }, arm, pub: [], log: [], phase: 'deal', steps: 0, dice: null, neu: true, fund: shuffle([...FELD].filter(f => !Object.values(BRETT.start).includes(f))).slice(0, 4), fall: [pick(FALL.wer), pick(FALL.wann), pick(FALL.fund)] }; save(); go('kriBoard', {}, 'swap'); };
  on(el, { back: () => pop('curtain'), help: () => help('kri'), players: () => playersSheet(), start, pick: b => { o.pick = flip(b); save(); },
    sel: (b, v) => { if (o.sel.includes(v)) o.sel = o.sel.filter(x => x !== v); else if (o.sel.length >= 6) return toast('Es gibt nur sechs Figuren'); else o.sel.push(v); if (!o.sel.length) o.sel = [v]; save(); refresh(top()); },
    char: (b, v) => { const l = KRI.who.map(x => x[0]), n = l[(l.indexOf(o.chars[v]) + 1) % 6], other = o.sel.find(q => q !== v && o.chars[q] === n); if (other) o.chars[other] = o.chars[v]; o.chars[v] = n; save(); refresh(top()); const f = $(`.kpf[data-v="${v}"] .fi`, top().el); anim(f, [{ transform: 'translateY(-26px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); } });
} };
const kriLog = () => { const r = kr(); return r.log.length ? `<div class="grp">${[...r.log].reverse().map(l => `<div class="li" style="align-items:flex-start">${av(P(l.p), 34)}<span style="flex:1;font-size:16px">${l.bad ? `Falsche Anklage. ${esc(P(l.p).name)} ermittelt nicht weiter.` : `${satz(l.v)}<small>${l.by ? `${esc(P(l.by).name)} konnte widerlegen` : 'Niemand konnte widerlegen'}</small>`}</span></div>`).join('')}</div>` : '<p class="lead" style="margin-top:20px">Noch hat niemand einen Verdacht geäußert.</p>'; };

/* Übergabe: nur eine Person schaut hin */
scr.kriGate = { cls: 'kri', back: 1, music: 'krimi', make(el, g) {
  const p = P(g.id), T = { see: ['Eine Karte für dich', `${g.by ? esc(P(g.by).name) : 'Jemand'} zeigt sie nur dir`], pick: ['Du kannst widerlegen', 'Such aus, welche Karte du zeigst'], note: ['Dein Notizbuch', 'Alle anderen schauen weg'] }[g.to];
  el.innerHTML = `${bar('', '', 'Brett')}<div class="mid" style="gap:14px"><p class="cap" style="margin:0">${T[0]}</p><img src="i/w_${kch(g.id)}.svg" alt="" style="height:min(34vh,290px);margin:-6px 0 -10px"><div class="pass"><h1>Nur ${esc(p.name)}!</h1><p>${T[1]}</p></div></div><div class="foot"><div class="slide"><span>Schieben zum Öffnen</span><button aria-label="Öffnen">${ICO.next}</button></div></div>`;
  slider(el, () => { sfx('door', .7); hap(20); go({ see: 'kriSee', pick: 'kriPick', note: 'kriNote' }[g.to], g, 'fade'); }); on(el, { back: () => pop() });
}, shown(el) { anim($('.mid img', el), [{ transform: 'translateY(26px) scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.soft, 120); } };
scr.kriSee = { cls: 'kri', music: 'krimi', make(el, g) {
  const s = kr().show; el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">${esc(P(s.by).name)} zeigt dir</h1><div class="flipc"><div class="fl">${kcard(s.card, 'huge')}<div class="kc huge rueck">${EM('letter')}</div></div></div><p class="lead" style="margin:0">Diese Karte ist nicht im Umschlag. Sie steht schon in deinem Notizbuch.</p></div><div class="foot"><button class="btn" data-a="ok">Gemerkt</button></div>`;
  on(el, { ok: () => { const r = kr(); r.who[g.id].seen[s.card] = s.by; r.phase = 'end'; r.show = null; save(); pop(); } });
}, async shown(el) { /* zwei halbe Drehungen, dazwischen wird die Rückseite ausgeblendet */
  const f = $('.fl', el), b = $('.rueck', f); if (reduced) { b.remove(); return; }
  await anim(f, [{ transform: 'translateY(70px) scale(.7)' }, { transform: 'translateY(-14px) scale(1.03)', offset: .6 }, { transform: 'translateY(-14px) scale(1.03) rotateY(90deg)' }], { duration: 760, easing: 'ease-in' }); b.remove(); sfx('deal'); hap(14); anim(f, [{ transform: 'translateY(-14px) scale(1.03) rotateY(-90deg)' }, { transform: 'none' }], spring(.5, .72));
} };
scr.kriPick = { cls: 'kri', music: 'krimi', make(el, g) {
  const r = kr(), has = r.who[g.id].hand.filter(c => r.v3.includes(c)); let c = has.length === 1 ? has[0] : null;
  el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">Welche zeigst du?</h1><p class="lead" style="margin:0">${esc(P(kid()).name)} verdächtigt ${satz(r.v3)}.</p><div class="kg big3" style="grid-template-columns:repeat(${has.length},minmax(0,150px));justify-content:center">${has.map(k => kcard(k).replace('<div class="kc', `<button data-a="c" data-v="${k}" aria-pressed="${c === k}" class="kc`).replace(/<\/div>$/, '</button>')).join('')}</div></div><div class="foot"><button class="btn" data-a="ok" ${c ? '' : 'disabled'}>${esc(P(kid()).name)} zeigen</button></div>`;
  on(el, { c: (b, v) => { c = v; $$('.kc', el).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.btn', el).disabled = false; }, ok: () => { r.show = { by: g.id, card: c }; r.phase = 'see'; save(); go('kriGate', { id: kid(), to: 'see', by: g.id }, 'swap'); } });
} };
/* Notizbuch: Zeilen sind Karten, Spalten sind Mitspieler */
function notiz(id, card, q) { const r = kr(), w = r.who[id]; if (w.hand.includes(card)) return [q === id ? 'y' : 'n', 1]; if (q === id) return ['n', 1]; if (w.seen[card]) return [w.seen[card] === q ? 'y' : 'n', 1]; if (r.pub.some(x => x.q === q && x.v.includes(card))) return ['n', 1]; return [['', 'n', 'm', 'y'][w.mark[card + '|' + q] || 0], 0]; }
scr.kriNote = { cls: 'kri', music: 'krimi', make(el, g) {
  const r = kr(), id = g.id, w = r.who[id], T = [['hand', 'Karten'], ['notiz', 'Notizbuch'], ['log', 'Verlauf']]; let tab = g.chain != null ? 'hand' : 'notiz'; const nx = g.chain != null && r.order[g.chain + 1];
  el.innerHTML = `<div class="bar"><span style="display:flex;align-items:center;gap:8px;font:800 19px var(--disp)">${figur(w.char, 'kl')}${esc(P(id).name)}</span></div><div style="padding:2px 18px 10px">${seg('tab', T, tab)}</div><div class="scroll" id="kb"></div><div class="foot"><button class="btn" data-a="zu">${g.chain == null ? 'Zuklappen' : nx ? `Weiter an ${esc(P(nx).name)}` : 'Das Spiel beginnt'}</button></div>`;
  const B = $('#kb', el), N = r.order.length, Z = { y: ICO.ok, n: ICO.x, m: '?', '': '' };
  const show = () => { B.innerHTML = tab === 'hand' ? `<p class="lead" style="margin:4px auto 14px">Das sind deine Karten. Sie liegen also nicht im Umschlag.</p><div class="kg big3">${w.hand.map(k => kcard(k)).join('')}</div>` : tab === 'log' ? kriLog() : `<p class="cap">Tippen: nein, vielleicht, ja, leer</p><div class="nb" style="--n:${N}"><div class="nh"><span></span>${r.order.map(q => av(P(q), 26)).join('')}</div>${[['Wer?', KRI.who], ['Womit?', KRI.arm], ['Wo?', KRI.room]].map(t => `<p>${t[0]}</p>${t[1].map(k => { const M = r.order.map(q => notiz(id, k[0], q)), done = M.some(m => m[0] === 'y'); return `<div class="nr ${done ? 'weg' : ''}"><span>${k[1]}</span>${M.map((m, i) => `<button data-a="m" data-v="${k[0]}|${r.order[i]}" class="${m[0]} ${m[1] ? 'fix' : ''}" aria-label="${k[1]}, ${esc(P(r.order[i]).name)}">${Z[m[0]]}</button>`).join('')}</div>`; }).join('')}`).join('')}</div><p class="lead" style="font-size:14px;margin-top:12px">Helle Zeichen trägt das Notizbuch selbst ein: deine Karten, gezeigte Karten und alle, die nicht widerlegen konnten.</p>`; };
  bindSeg(el, 'tab', T, v => { tab = v; show(); B.scrollTop = 0; popIn([...B.children].slice(0, 4), 30, 'translateY(12px)'); }); show();
  on(el, { zu: () => { if (g.chain == null) return pop(); if (nx) go('kriGate', { id: nx, to: 'note', chain: g.chain + 1 }, 'swap'); else { r.phase = 'roll'; save(); pop(); } },
    m: (b, v) => { if (b.classList.contains('fix')) return toast('Das steht schon fest'); w.mark[v] = ((w.mark[v] || 0) + 1) % 4; save(); const m = ['', 'n', 'm', 'y'][w.mark[v]]; b.className = m; b.innerHTML = Z[m]; b.parentNode.classList.toggle('weg', !!$('.y', b.parentNode)); if (b.firstElementChild) anim(b.firstElementChild, [{ transform: 'scale(.2)' }, { transform: 'none' }], SP.pop); } });
}, shown(el) { popIn($$('.kc', el), 90, 'translateY(50px) rotate(4deg)'); } };

/* ---------- Das Brett ---------- */
/* Würfel in echtem 3D, selbst gezeichnet: Lage = 3x3-Matrix, Flächen mit Normale, zwei Achsen und Augen */
const WF = (() => { const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], m = v => v.map(q => -q); return { 1: [X, Y, Z], 6: [m(X), Y, m(Z)], 3: [m(Z), Y, X], 4: [Z, Y, m(X)], 2: [X, m(Z), Y], 5: [X, Z, m(Y)] }; })();
const AUG = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const mal = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), auf3 = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const dreh = ([x, y, z], a) => { const c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]; };
function wurfZeichnen(g, w) { /* w: x, y Mitte am Boden, h Höhe, s halbe Kantenlänge, R Lage */
  const { x, h, s, R } = w, y = w.y - h, k = s * (1 + h / 520), sh = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.save(); g.translate(w.x + 6 + h * .25, w.y + s * .75 + h * .12); g.scale(s * (1.7 + h / 160), s * (1.15 + h / 200)); sh.addColorStop(0, `rgba(0,0,0,${.62 / (1 + h / 70)})`); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
  const F = Object.keys(WF).map(n => { const [u, v, o] = WF[n].map(q => auf3(R, q)); return { n: +n, u, v, o }; }).filter(f => f.o[2] > .015).sort((a, b) => a.o[2] - b.o[2]);
  const flaeche = (f, r, rad, col) => { g.save(); g.translate(x + f.o[0] * k, y + f.o[1] * k); g.transform(f.u[0] * k, f.u[1] * k, f.v[0] * k, f.v[1] * k, 0, 0); g.fillStyle = col; g.beginPath(); g.moveTo(-r + rad, -r); g.arcTo(r, -r, r, r, rad); g.arcTo(r, r, -r, r, rad); g.arcTo(-r, r, -r, -r, rad); g.arcTo(-r, -r, r, -r, rad); g.closePath(); g.fill(); return () => g.restore(); };
  F.forEach(f => flaeche(f, 1, .3, '#a98a5e')()); /* Kanten */
  /* Lücken an den abgerundeten Ecken füllen */ g.fillStyle = '#a98a5e'; g.beginPath(); g.arc(x, y, k * 1.02, 0, 7); g.fill();
  F.forEach(f => { const l = clamp(.60 + .30 * f.o[2] - .26 * f.o[1] - .16 * f.o[0], .34, 1), c = q => Math.round(q * l), zu = flaeche(f, .95, .27, `rgb(${c(255)},${c(246)},${c(228)})`); AUG[f.n].forEach(([a, b]) => { const r = f.n === 1 ? .27 : .18; g.fillStyle = f.n === 1 ? '#b3202c' : '#1d0a18'; g.beginPath(); g.arc(a * .5, b * .5, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(a * .5 + r * .2, b * .5 + r * .25, r * .55, 0, 7); g.fill(); }); zu(); });
}
/* Würfe berechnen: rein von unten, dreimal aufkommen, ausrollen */
function wuerfeln(cv, W, H, d, lebt) {
  const q = Math.min(3, devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = W * q; cv.height = H * q; const HOPS = [[0, .40, 190], [.40, .68, 80], [.68, .86, 26], [.86, 1, 0]];
  const w = d.map((n, i) => { const z = (i ? 1 : -1) * (.12 + Math.random() * .35), ax = [.55 + Math.random() * .4, -.6 - Math.random() * .3, .3], L = Math.hypot(...ax); return { n, x0: -60 + i * 34, y0: H * 1.04, x1: W / 2 + (i ? 46 : -46) + rnd(9) - 4, y1: H * .43 + rnd(28) - 14, A: 15 + rnd(4), ax: ax.map(v => v / L), T: 1350 + i * 190, k: -1, Z: mal(mal(dreh([1, 0, 0], .34), dreh([0, 1, 0], i ? -.26 : .26)), mal(dreh([0, 0, 1], z), WF[n])) }; });
  return new Promise(ok => { let t0 = null; const f = t => { if (!lebt()) return ok(); if (t0 === null) t0 = t; g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H); let ende = true;
    w.forEach((v, i) => { const p = reduced ? 1 : Math.min(1, (t - t0) / v.T), e = 1 - (1 - p) ** 2.1; if (p < 1) ende = false; const k = HOPS.findIndex(o => p <= o[1]), o = HOPS[k], b = (p - o[0]) / (o[1] - o[0]); if (k !== v.k) { v.k = k; if (k === 1) hap(16); else if (k === 2) hap(6); }
      wurfZeichnen(g, { x: v.x0 + (v.x1 - v.x0) * e, y: v.y0 + (v.y1 - v.y0) * e, h: k ? 4 * b * (1 - b) * o[2] : (1 - b * b) * 40 + 4 * b * (1 - b) * o[2] * .8, s: 30, R: mal(v.Z.length ? dreh(v.ax, v.A * (1 - p) ** 1.9) : v.Z, v.Z) }); });
    ende ? ok() : requestAnimationFrame(f); }; requestAnimationFrame(f); });
}
scr.kriBoard = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  const r = kr(); let c = 18, lock = false, ziel = null, dead = false; const TOK = {};
  el.innerHTML = `${bar('', `<button class="ic" data-a="menu" aria-label="Mehr">${I('<path d="M5 12h.01M12 12h.01M19 12h.01"/>')}</button>`, 'Menü')}<div class="kps">${r.order.map(q => `<button data-a="note" data-v="${q}" data-p="${q}" class="${r.who[q].out ? 'aus' : ''}" style="--a:${K(kch(q))[2]}" aria-label="Notizbuch von ${esc(P(q).name)}">${figur(kch(q))}<span>${esc(P(q).name)}</span><i></i></button>`).join('')}</div>
    <div class="kst"><div class="bb"><img class="bbg" src="i/brett.webp" alt="Spielbrett mit neun Räumen"><div class="lg"></div>${KRI.room.map(k => { const [x, y, w, h] = BRETT.rooms[k[0]]; return `<div class="rz" data-r="${k[0]}" style="--x:${x};--y:${y};--w:${w};--h:${h}"><b>${k[1]}</b></div>`; }).join('')}<div class="umsch">${EM('letter')}</div></div><div class="ov"></div></div><div class="kpan"></div>`;
  const bb = $('.bb', el), st = $('.kst', el), pan = $('.kpan', el), ov = $('.ov', el), lg = $('.lg', el);
  const mk = (id, h) => { const d = document.createElement('div'); d.className = 'tk ' + (WHO(id) ? 'tf' : 'tw'); d.innerHTML = h; bb.append(d); TOK[id] = d; return d; };
  KRI.who.forEach(k => { const d = mk(k[0], figur(k[0])); if (!r.order.some(q => kch(q) === k[0])) d.classList.add('npc'); }); KRI.arm.forEach(k => mk(k[0], EM(k[2])));
  /* Feldkoordinaten einer Figur; im Raum stehen alle nebeneinander */
  const ort = id => { if (!WHO(id)) { const R = r.arm[id], [x, y, w, h] = BRETT.rooms[R], l = KRI.arm.map(k => k[0]).filter(a => r.arm[a] === R), i = l.indexOf(id); return [x + w - .75 - i * 1.15, y + h - .72]; }
    const p = r.pos[id]; if (!p.startsWith('R:')) { const [x, y] = p.split(',').map(Number), l = KRI.who.map(k => k[0]).filter(a => r.pos[a] === p), i = l.indexOf(id); return [x + .5 + (l.length > 1 ? (i - (l.length - 1) / 2) * .5 : 0), y + .82]; }
    const [x, y, w, h] = BRETT.rooms[p.slice(2)], l = KRI.who.map(k => k[0]).filter(a => r.pos[a] === p), i = l.indexOf(id), n = l.length, W = Math.min(1.25, (w - 1.2) / n); return [x + w / 2 + (i - (n - 1) / 2) * W, y + h * (h > 4 ? .60 : .66) + (i % 2) * .25]; };
  const px = ([x, y]) => [(x + 1) * c, (y + 1) * c], setz = (id, q = ort(id)) => { const [X, Y] = px(q), t = TOK[id]; t.style.left = X + 'px'; t.style.top = Y + 'px'; t.style.zIndex = WHO(id) ? 10 + Math.round(q[1] * 4) : 6; t._q = q; };
  const alle = () => Object.keys(TOK).forEach(id => setz(id));
  /* Fundstücke: funkelnde Felder auf den Fluren */
  if (!r.fund) r.fund = []; const funde = () => { $$('.fund', bb).forEach(x => x.remove()); r.fund.forEach(f => { const [x, y] = f.split(',').map(Number), d = document.createElement('div'); d.className = 'fund'; d.style.cssText = `left:calc(${x + 1}*var(--c));top:calc(${y + 1}*var(--c))`; bb.append(d); }); }; funde();
  const mass = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; c = Math.min(w / 21, h / 25); bb.style.setProperty('--c', c + 'px'); bb.style.left = (w - c * 21) / 2 + 'px'; bb.style.top = Math.max(0, (h - c * 25) / 2) + 'px'; alle(); };
  const kam = (q, z = 1) => { if (reduced) return; if (!q) { bb.style.transform = ''; return; } const [X, Y] = px(q), w = st.clientWidth, h = st.clientHeight, L = parseFloat(bb.style.left), T = parseFloat(bb.style.top); const tx = clamp(w / 2 - L - X * z, w - L - c * 21 * z, -L), ty = clamp(h / 2 - T - Y * z, h - T - c * 25 * z, -T); bb.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; };
  const mitteR = R => { const [x, y, w, h] = BRETT.rooms[R]; return [x + w / 2, y + h / 2]; };
  const flug = async (id, ms = 700, hoch = 3.2) => { const t = TOK[id], a = t._q, b = ort(id); setz(id, b); if (reduced) return; const dx = (a[0] - b[0]) * c, dy = (a[1] - b[1]) * c; t.style.zIndex = 90; await t.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - hoch * c}px) scale(1.7)`, offset: .5 }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.45,.05,.4,1)' }).finished.catch(() => {}); setz(id); };
  const ring = () => { const id = kid(); $$('.kps button', el).forEach(b => b.classList.toggle('dran', b.dataset.p === id)); Object.entries(TOK).forEach(([k, t]) => t.classList.toggle('akt', k === kch(id) && ['roll', 'move', 'sus', 'end'].includes(r.phase))); $(`.kps [data-p="${id}"]`, el)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' }); };
  const leer = () => { lg.innerHTML = ''; ziel = null; $$('.rz', el).forEach(z => z.classList.remove('kann')); };
  const zeige = () => { ziel = wege(r.pos[kch(kid())], r.steps); if (r.frei) ziel.nur = 1; lg.innerHTML = [...ziel].filter(([k]) => !r.frei && !k.startsWith('R:')).map(([k, v]) => { const [x, y] = k.split(',').map(Number); return `<i style="left:calc(${x + 1}*var(--c));top:calc(${y + 1}*var(--c));animation-delay:${v.d * 45}ms"></i>`; }).join(''); $$('.rz', el).forEach(z => z.classList.toggle('kann', ziel.has('R:' + z.dataset.r))); };
  const panel = (neu = true) => {
    const id = kid(), n = esc(P(id).name), R = hatRaum(id), w = r.who[id], g = R && BRETT.geheim[R], k2 = (a, t, i, dis) => `<button class="kbt" data-a="${a}" ${dis ? 'disabled' : ''}>${i}<span>${t}</span></button>`; let h = '';
    if (r.phase === 'deal') h = `<h2>Ein Mord im Schloss</h2><p>${r.fall ? `${r.fall[0]} wurde ${r.fall[1]} tot aufgefunden. ${r.fall[2]}` : 'Schaut reihum eure Karten an, jeder nur seine eigenen.'}</p><button class="btn" data-a="deal">Reihum ansehen</button>`;
    if (r.phase === 'roll') h = `<h2>${n} ist dran</h2><p>${K(kch(id))[1]} steht ${R ? K(R)[3] : 'auf dem Flur'}.</p><button class="btn" data-a="wurf">Würfeln</button><div class="kr3">${g ? k2('gang', `Geheimgang: ${K(g)[1]}`, EM(K(g)[2])) : ''}${R && w.geholt ? k2('sus', 'Verdacht in diesem Raum', EM('mask')) : ''}${k2('acc', 'Anklage erheben', EM('dagger'))}</div>`;
    if (r.phase === 'move') h = r.frei ? '<h2>Generalschlüssel</h2><p>Tippe auf den Raum, in den du gehen möchtest.</p>' : `<h2>${r.steps} ${r.steps === 1 ? 'Schritt' : 'Schritte'}</h2><p>Tippe auf ein leuchtendes Feld oder einen leuchtenden Raum.</p>`;
    if (r.phase === 'sus') h = `<h2>${n} ist ${K(R)[3]}</h2><button class="btn" data-a="sus">Verdacht äußern</button><div class="kr3">${k2('acc', 'Anklage erheben', EM('dagger'))}${k2('end', 'Zug beenden', ICO.next)}</div>`;
    if (r.phase === 'ask') h = `<h2>${esc(P(r.by).name)} kann widerlegen</h2><p>Gib das Handy an ${esc(P(r.by).name)}.</p><button class="btn" data-a="ask">Karte aussuchen</button>`;
    if (r.phase === 'see') h = `<h2>${esc(P(r.show.by).name)} kann widerlegen</h2><p>Nur ${n} darf die Karte sehen.</p><button class="btn" data-a="see">Karte ansehen</button>`;
    if (r.phase === 'end') { const l = r.log[r.log.length - 1], s = l && l.t === r.tn; h = `<h2>${s ? (l.by ? 'Widerlegt' : 'Niemand kann widerlegen!') : `${n} bleibt auf dem Flur`}</h2><p>${s ? satz(l.v) : 'Kein Raum erreicht, also kein Verdacht.'}</p><button class="btn" data-a="end">Zug beenden</button><div class="kr3">${k2('acc', 'Anklage erheben', EM('dagger'))}</div>`; }
    pan.innerHTML = h; if (neu) popIn([...pan.children], 50, 'translateY(18px)'); ring();
  };
  const weiter = () => { const n = r.order.length; do { r.turn = (r.turn + 1) % n; if (!r.turn) r.round++; } while (r.who[r.order[r.turn]].out && sieger(r).length); r.phase = 'roll'; r.steps = 0; r.tn = (r.tn || 0) + 1; save(); leer(); kam(null); panel(); const b = document.createElement('div'); b.className = 'dranb'; b.innerHTML = `${figur(kch(kid()))}<b>${esc(P(kid()).name)}</b>`; ov.append(b); sfx('swoosh', .5); anim(b, [{ transform: 'translateX(-110%)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1, offset: .28 }, { transform: 'translateX(4%)', opacity: 1, offset: .74 }, { transform: 'translateX(110%)', opacity: 0 }], { duration: reduced ? 1 : 1500, easing: 'cubic-bezier(.3,.7,.3,1)' }).then(() => b.remove()); };
  const T = f => async (...a) => { if (lock || dead) return; lock = true; try { await f(...a); } finally { lock = false; } };
  const wurf = T(async () => {
    const d = [1 + rnd(6), 1 + rnd(6)]; r.dice = d; r.steps = d[0] + d[1]; r.phase = 'move'; r.who[kid()].geholt = false; save(); pan.innerHTML = '<h2>Die Würfel fallen</h2>'; setTimeout(() => dead || sfx('dice'), reduced ? 0 : 230);
    ov.innerHTML = '<div class="wurf"><canvas></canvas></div>'; const h = st.clientHeight; await wuerfeln($('canvas', ov), st.clientWidth, h, d, () => !dead);
    if (dead) return; hap(18); const s = document.createElement('b'); s.className = 'summe'; s.textContent = r.steps; $('.wurf', ov).append(s); sfx('pop'); anim(s, [{ transform: 'translate(-50%,0) scale(0)' }, { transform: 'translate(-50%,0) scale(1)' }], SP.pop); await wait(reduced ? 300 : 850); const o = $('.wurf', ov); await anim(o, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${h * .4}px) scale(.4)` }], { duration: 300, easing: 'ease-in' }); ov.innerHTML = ''; if (dead) return; panel(); zeige(); sfx('deal', .5);
  });
  const lauf = T(async z => {
    const id = kid(), ch = kch(id), p = pfad(ziel, z), t = TOK[ch]; leer(); pan.innerHTML = `<h2>${K(ch)[1]} zieht los</h2>`; if (p.length > 2) kam(t._q, 1.45);
    for (let i = 0; i < p.length; i++) { const last = i === p.length - 1, R = p[i].startsWith('R:'), a = t._q; r.pos[ch] = p[i]; r.steps = Math.max(0, r.steps - 1); if (R) { sfx('door', .8); hap(16); const q = mitteR(p[i].slice(2)); kam(q, 1.9); }
      const b = last ? ort(ch) : (([x, y]) => [x + .5, y + .82])(p[i].split(',').map(Number)), f = document.createElement('s'); if (!R) { f.className = 'spur'; f.style.left = (a[0] + 1) * c + 'px'; f.style.top = (a[1] + 1) * c + 'px'; lg.append(f); setTimeout(() => f.remove(), 2600); }
      setz(ch, b); if (!R) { sfx(i % 2 ? 'step' : 'step2', .8); hap(4); if (p.length > 2 && i % 2) kam(b, 1.45); }
      if (!reduced) await t.animate([{ transform: `translate(${(a[0] - b[0]) * c}px,${(a[1] - b[1]) * c}px)` }, { transform: `translate(${(a[0] - b[0]) * c / 2}px,${(a[1] - b[1]) * c / 2 - c * (R ? 1.6 : .85)}px) scale(1.1,1.16)`, offset: .5 }, { transform: 'scale(1.16,.84)', offset: .9 }, { transform: 'none' }], { duration: R ? 420 : 195, easing: 'ease-in-out' }).finished.catch(() => {}); if (dead) { save(); return; } }
    alle(); r.frei = 0; r.phase = z.startsWith('R:') ? 'sus' : 'end'; save(); if (r.fund.includes(z)) return fund(z); if (r.phase === 'sus') { const zr = $(`.rz[data-r="${z.slice(2)}"]`, el); zr.classList.add('blitz'); setTimeout(() => zr.classList.remove('blitz'), 900); await wait(reduced ? 0 : 520); if (dead) return; panel(); lock = false; verdacht(); } else { await wait(250); kam(null); panel(); }
  });
  const fund = async z => { const id = kid(), frei = [...FELD].filter(f => !r.fund.includes(f) && !Object.values(r.pos).includes(f)); r.fund = r.fund.filter(f => f !== z).concat(pick(frei)); const w = r.who[id], unb = r.order.filter(q => q !== id).flatMap(q => r.who[q].hand.map(c => [q, c])).filter(([q, c]) => !w.seen[c]), art = pick(['wurf', 'wurf', 'schluessel', ...(unb.length ? ['blatt', 'zeuge', 'zeuge'] : [])]); let t = '', em = 'one', extra = '';
    if (art === 'wurf') { r.phase = 'roll'; t = ['Rückenwind', 'Du darfst sofort noch einmal würfeln.']; em = 'horn'; } if (art === 'schluessel') { r.phase = 'move'; r.steps = 99; r.frei = 1; t = ['Generalschlüssel', 'Geh sofort in einen Raum deiner Wahl.']; em = 'tower'; }
    if (art === 'blatt') { const [q, c] = pick(unb); r.order.forEach(x => { if (x !== q && !r.who[x].seen[c]) r.who[x].seen[c] = q; }); t = ['Loses Blatt', `${esc(P(q).name)} hat diese Karte. Sie liegt nicht im Umschlag und steht jetzt in allen Notizbüchern.`]; extra = `<div style="display:grid;place-items:center;margin:4px 0 14px">${kcard(c, 'huge')}</div>`; } if (art === 'zeuge') { const [q, c] = pick(unb); r.show = { by: q, card: c }; r.phase = 'see'; t = ['Ein Zeuge', `Nur du darfst eine Karte von ${esc(P(q).name)} ansehen.`]; em = 'mask'; }
    save(); funde(); sfx('reveal', .7); hap(30); confetti(50); await wait(reduced ? 0 : 380); if (dead) return; kam(null); panel(); if (r.phase === 'move') zeige(); sheet(t[0], `${extra || `<div class="fbild">${EM(em)}</div>`}<p style="font-weight:500;font-size:18px;line-height:1.4;text-align:center;margin-bottom:16px">${t[1]}</p>`, (s, close) => on(s, { ok: () => close() }), { foot: '<div class="foot" style="padding-bottom:0"><button class="btn" data-a="ok">Nehme ich</button></div>' }); };
  const gang = T(async () => { const id = kid(), ch = kch(id), von = hatRaum(id), nach = BRETT.geheim[von], t = TOK[ch]; r.who[id].geholt = false; pan.innerHTML = '<h2>Durch den Geheimgang</h2>'; kam(mitteR(von), 1.9); sfx('door'); hap(18); await wait(reduced ? 0 : 520); await anim(t, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(8px) scale(.1) rotate(200deg)', opacity: 0 }], { duration: 420, easing: 'ease-in' }); t.style.opacity = 0; r.pos[ch] = 'R:' + nach; alle(); kam(mitteR(nach), 1.9); await wait(reduced ? 0 : 900); t.style.opacity = ''; sfx('door', .7); await anim(t, [{ transform: 'translateY(8px) scale(.1) rotate(-200deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); r.phase = 'sus'; save(); if (dead) return; panel(); lock = false; verdacht(); });
  /* Verdacht: Raum als Kulisse, dann Person und Waffe wählen */
  const verdacht = () => { if (lock || dead) return; const R = hatRaum(kid()), s = [null, null, R]; const rollen = (l, i) => `<div class="kwahl">${l.map(k => kcard(k[0]).replace('<div class="kc', `<button data-a="p" data-i="${i}" data-v="${k[0]}" aria-pressed="false" class="kc`).replace(/<\/div>$/, '</button>')).join('')}</div>`;
    sheet(K(R)[1], `<div class="kul"><img src="i/r_${R}.svg" alt=""><div class="kfig">${KRI.who.filter(k => r.pos[k[0]] === 'R:' + R).map(k => figur(k[0])).join('')}</div></div><p class="cap">Wen verdächtigst du?</p>${rollen(KRI.who, 0)}<p class="cap">Womit?</p>${rollen(KRI.arm, 1)}`, (sh, close) => on(sh, { p: (b, v) => { s[+b.dataset.i] = v; $$(`[data-i="${b.dataset.i}"]`, sh).forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); if (b.dataset.i === '0') { const f = $('.kfig', sh), e = $(`[src="i/f_${v}.svg"]`, f); $$('.neu', f).forEach(x => x.remove()); if (!e || !e.isConnected) { f.insertAdjacentHTML('beforeend', figur(v, 'neu')); anim(f.lastElementChild, [{ transform: 'translateX(120px)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.soft); } } $('.btn', sh).disabled = !(s[0] && s[1]); }, ja: () => { close(); setTimeout(() => pruefen(s), 380); } }), { tall: true, foot: '<div class="foot" style="padding-bottom:0"><button class="btn" data-a="ja" disabled>Verdacht aussprechen</button></div>' }); };
  const pruefen = T(async v => {
    const id = kid(), R = v[2], neuW = r.pos[v[0]] !== 'R:' + R, neuA = r.arm[v[1]] !== R; r.tn = r.tn || 0; pan.innerHTML = `<h2>${esc(P(id).name)} verdächtigt</h2><p>${satz(v)}</p>`; popIn([...pan.children], 60); kam(mitteR(R), 1.7);
    ov.innerHTML = `<div class="fan">${v.map(k => kcard(k)).join('')}</div>`; $$('.fan .kc', ov).forEach((k, i) => { setTimeout(() => sfx('paper'), i * 190); anim(k, [{ transform: `translateY(260px) rotate(${(i - 1) * 40}deg) scale(.5)`, opacity: 0 }, { transform: `rotate(${(i - 1) * 7}deg)`, opacity: 1 }], spring(.6, .7), i * 190); });
    await wait(reduced ? 600 : 1900); if (dead) return; await anim($('.fan', ov), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.3)' }], { duration: 280, easing: 'ease-in' }); ov.innerHTML = '';
    if (neuW) { r.pos[v[0]] = 'R:' + R; const q = r.order.find(x => kch(x) === v[0]); if (q && q !== id) r.who[q].geholt = true; } if (neuA) r.arm[v[1]] = R;
    const jobs = []; if (neuW) { sfx('swoosh'); jobs.push(flug(v[0])); } if (neuA) jobs.push(wait(160).then(() => flug(v[1]))); await Promise.all(jobs); alle(); if (jobs.length) { sfx('step'); hap(12); await wait(260); } if (dead) return; kam(null);
    const i = r.order.indexOf(id), n = r.order.length; let by = null, has = [];
    for (let k = 1; k < n; k++) { const q = r.order[(i + k) % n], b = $(`.kps [data-p="${q}"]`, el), m = $('i', b); has = r.who[q].hand.filter(x => v.includes(x)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); b.classList.add('prf'); pan.innerHTML = `<h2>Kann ${esc(P(q).name)} widerlegen?</h2><p>${satz(v)}</p>`; sfx('tick'); await wait(reduced ? 80 : 780); if (dead) return; b.classList.remove('prf'); m.innerHTML = has.length ? ICO.ok : ICO.x; m.className = has.length ? 'ja' : 'nein'; anim(m, [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop); if (has.length) { by = q; sfx('ok'); hap(22); break; } r.pub.push({ q, v }); sfx('skip', .7); anim(b, [{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 220 }); await wait(reduced ? 0 : 240); }
    r.log.push({ p: id, v, by, t: r.tn }); r.v3 = v;
    if (!by) { r.phase = 'end'; sfx('reveal'); hap(50); const f = document.createElement('div'); f.className = 'gluh'; ov.append(f); anim(f, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 1500 }).then(() => f.remove()); }
    else if (S.kri.pick && has.length > 1) { r.phase = 'ask'; r.by = by; } else { r.phase = 'see'; r.show = { by, card: has.find(x => r.who[id].seen[x] === by) || pick(has) }; /* zeigt lieber eine schon bekannte Karte */ }
    save(); await wait(reduced ? 0 : 420); if (!dead) panel();
  });
  const anklage = () => { const a = [null, null, null]; sheet('Anklage erheben', `<p style="font-weight:500;margin-bottom:12px">Du hast nur einen Versuch. Liegst du falsch, ermittelst du nicht weiter.</p>${[['Wer?', KRI.who], ['Womit?', KRI.arm], ['Wo?', KRI.room]].map((g, i) => `<p class="cap">${g[0]}</p><div class="kwahl">${g[1].map(k => kcard(k[0]).replace('<div class="kc', `<button data-a="p" data-i="${i}" data-v="${k[0]}" aria-pressed="false" class="kc`).replace(/<\/div>$/, '</button>')).join('')}</div>`).join('')}`, (s, close) => on(s, { p: (b, v) => { a[+b.dataset.i] = v; $$(`[data-i="${b.dataset.i}"]`, s).forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); $('.btn', s).disabled = a.includes(null); },
    yes: () => ask('Bist du sicher?', satz(a), [['Anklagen', () => { close(); setTimeout(() => go('kriEnd', { id: kid(), a }, 'auf'), 420); }], ['Noch nicht', null, 1]]) }), { tall: true, foot: '<div class="foot" style="padding-bottom:0"><button class="btn" data-a="yes" disabled>Anklagen</button></div>' }); };
  bb.addEventListener('click', e => { if (lock || !ziel || r.phase !== 'move') return; const q = bb.getBoundingClientRect(), z = q.width / (c * 21), x = (e.clientX - q.left) / z / c - 1, y = (e.clientY - q.top) / z / c - 1; let best = null, bd = 1.7; const R = Object.entries(BRETT.rooms).find(([, [a, b, w, h]]) => x >= a && x < a + w && y >= b && y < b + h); if (R) { if (ziel.has('R:' + R[0])) best = 'R:' + R[0]; } if (!best && !r.frei) for (const k of ziel.keys()) if (!k.startsWith('R:')) { const [a, b] = k.split(',').map(Number), d = Math.hypot(a + .5 - x, b + .5 - y); if (d < bd) { bd = d; best = k; } } if (best) { sfx('tap'); lauf(best); } else { toast(r.frei ? 'Tipp auf einen Raum' : 'So weit kommst du nicht'); hap(20); } });
  const frei = f => () => { if (!lock) f(); };
  on(el, { back: frei(() => home()), wurf, gang, sus: frei(verdacht), acc: frei(anklage), end: frei(weiter), deal: () => go('kriGate', { id: r.order[0], to: 'note', chain: 0 }), see: () => go('kriGate', { id: kid(), to: 'see', by: r.show.by }), ask: () => go('kriGate', { id: r.by, to: 'pick' }), note: (b, v) => { if (!lock && r.phase !== 'deal') go('kriGate', { id: v, to: 'note' }); },
    menu: () => sheet('Mordnacht', `<p class="cap">Bisherige Verdächtigungen</p>${kriLog()}<div class="row2"><button class="btn2" data-a="rules">Regeln</button><button class="btn2" data-a="aus" style="color:#ff8079">Spiel beenden</button></div>`, (s, close) => on(s, { rules: () => { close(); setTimeout(() => help('kri'), 420); }, aus: () => ask('Mordnacht beenden?', 'Der Fall bleibt dann ungelöst.', [['Beenden', () => { close(); S.kri.run = null; save(); setTimeout(home, 380); }], ['Weiter ermitteln', null, 1]]) }), { tall: r.log.length > 3 }) });
  const ro = new ResizeObserver(mass); ro.observe(st); panel(false); if (r.phase === 'move') zeige();
  el._auf = async () => { /* Aufbau: Brett klappt auf, Waffen und Figuren fallen an ihren Platz */ mass(); if (!r.neu || reduced) { r.neu = false; return; } r.neu = false; save(); lock = true; sfx('paper'); Object.values(TOK).forEach(t => t.style.visibility = 'hidden'); await bb.animate([{ transform: 'rotateX(74deg) rotateZ(-24deg) scale(.35)', opacity: 0, transformOrigin: '50% 50%' }, { transform: 'rotateX(40deg) rotateZ(8deg) scale(.86)', opacity: 1, offset: .55, transformOrigin: '50% 50%' }, { transform: 'none', opacity: 1, transformOrigin: '50% 50%' }], { duration: 1500, easing: 'cubic-bezier(.3,.7,.2,1)' }).finished.catch(() => {}); let i = 0; for (const [k, t] of Object.entries(TOK)) { setTimeout(() => { if (dead) return; t.style.visibility = ''; sfx(i % 2 ? 'step' : 'step2', .6); anim(t, [{ transform: `translateY(${-9 * c}px) scale(1.6)`, opacity: 0 }, { transform: 'none', opacity: 1 }], spring(.42, .62)); }, i++ * 85); } await wait(1300); lock = false; };
  return () => { dead = true; ro.disconnect(); };
}, shown(el) { el._auf && el._auf(); } };

/* Anklage: der Umschlag wird geöffnet */
scr.kriEnd = { cls: 'kri', make(el, { id, a }) {
  const r = kr(), good = a.every((x, i) => x === r.sol[i]); let dead = false; el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">${esc(P(id).name)} klagt an</h1><p class="lead" style="margin:0">${satz(a)}</p><div class="kuv"><div class="kk">${r.sol.map(k => good ? kcard(k) : '<div class="kc rueck"></div>').join('')}</div><i class="ku"></i><i class="kv"></i><i class="kl"></i><b class="ks">${EM('mask')}</b></div></div>`;
  (async () => { const U = $('.kuv', el); await anim(U, [{ transform: 'translateY(60vh) rotate(-14deg)' }, { transform: 'none' }], spring(.7, .7), 250); if (dead) return; duck(4); sfx('roll'); hap(20); await anim(U, Array.from({ length: 17 }, (_, i) => ({ transform: `translateX(${(i % 2 ? 1 : -1) * (1 + i * .7)}px) rotate(${(i % 2 ? 1 : -1) * i * .12}deg) scale(${1 + i * .01})` })), { duration: 1500 }); if (dead) return; const M = $('.mid', el), f = document.createElement('div'); f.className = 'foot';
    if (good) { U.classList.add('auf'); sfx('door'); await wait(reduced ? 0 : 650); if (dead) return; sfx('reveal'); hap(50); confetti(160); U.classList.add('raus'); await wait(reduced ? 0 : 900); M.children[0].textContent = 'Fall gelöst!'; M.children[1].innerHTML = `${esc(P(id).name)} hat recht: ${satz(r.sol)}`; popIn([M.children[0], M.children[1]], 80); f.innerHTML = '<button class="btn" data-a="fin">Zur Siegerehrung</button>'; }
    else { sfx('thunder'); hap(60); const g = document.createElement('div'); g.className = 'gluh weiss'; el.append(g); anim(g, [{ opacity: 0 }, { opacity: .9, offset: .06 }, { opacity: .15, offset: .16 }, { opacity: .8, offset: .24 }, { opacity: 0 }], { duration: 1000 }).then(() => g.remove()); U.classList.add('zu'); r.who[id].out = true; r.log.push({ p: id, bad: 1 }); save(); const l = sieger(r); M.children[0].textContent = 'Falsch!'; M.children[1].innerHTML = `Mindestens eine Angabe stimmt nicht. ${esc(P(id).name)} ermittelt nicht weiter, zeigt aber noch Karten.${l.length === 1 ? `<br><b>${esc(P(l[0]).name)}</b> ist als einzige Person noch im Rennen.` : ''}`; popIn([M.children[0], M.children[1]], 80); f.innerHTML = l.length ? '<button class="btn" data-a="next">Weiter</button>' : '<button class="btn" data-a="none">Umschlag öffnen</button>'; }
    await wait(500); if (dead) return; el.append(f); popIn([f]); })();
  const extra = `<p class="cap">Das Motiv</p><div class="grp"><div class="li" style="font-weight:500;line-height:1.4">${pick(FALL.motiv[r.sol[0]])}</div></div><p class="cap">Die Lösung</p><div class="kg big3" style="margin-bottom:14px">${r.sol.map(k => kcard(k)).join('')}</div>`, fin = p => { S.kri.run = null; save(); go('win', { cls: 'kri', extra, ...p }, 'fade'); };
  on(el, { fin: () => fin({ title: P(id).name, sub: 'hat den Fall gelöst', bild: `w_${kch(id)}` }), none: () => fin({ title: 'Ungelöst', sub: 'Der Mörder ist entkommen', bild: `w_${r.sol[0]}` }), next: () => { const n = r.order.length; do { r.turn = (r.turn + 1) % n; } while (r.who[r.order[r.turn]].out); r.phase = 'roll'; r.tn = (r.tn || 0) + 1; save(); pop(); } });
  return () => { dead = true; };
} };

/* ---------- Start ---------- */
stack.push(build('menu')); nav.append(top().el); enter(top());
document.addEventListener('gesturestart', e => e.preventDefault());
/* übrige Bilder und Musik in Ruhe vorladen */
addEventListener('load', () => setTimeout(() => ['menu', ...FX.map(n => 's_' + n)].forEach(n => hol(n).catch(() => {})), 300));
addEventListener('load', () => setTimeout(() => ['wald', ...KRI.who.flatMap(k => ['f_' + k[0], 'w_' + k[0]]), ...KRI.room.map(k => 'r_' + k[0]), 'cover', 'bg_imp', 'bg_tab', 'bg_mis', 'bg_kri', 'bg_run', 'l0', 'l1', 's0', 's1', 'q0', 'q1', 'a0', 'a1', 'k0', 'trophy'].forEach(n => { new Image().src = `i/${n}.svg`; }) || (new Image().src = 'i/brett.webp'), 600));
}
