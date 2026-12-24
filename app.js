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
const P = id => (S.kri.run && S.kri.run.pl || []).find(p => p.id === id) || S.players.find(p => p.id === id) || NET.lob.find(p => p.id === id) || { id, name: 'Weg', col: '#888' };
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
RULES.kri = ['So geht die Mordnacht', ['<b>Drei Karten bilden die Lösung:</b> wer es war, warum, und wo der Nachtstern versteckt ist. Alle anderen Karten werden an euch verteilt.', '<b>Bist du dran, würfelst du</b> und ziehst über Treppen und Wehrgänge durch das Schloss. Vier Räume sind durch Falltüren verbunden.', '<b>In einem Raum äußerst du einen Verdacht:</b> wer und warum. Als Versteck gilt der Raum, in dem du stehst. Reihum wird geprüft, wer das widerlegen kann. Die gezeigte Karte siehst nur du.', '<b>Funkelnde Steine</b> sind Fundstücke. Bleibst du darauf stehen, bekommst du einen Vorteil, zum Beispiel einen zweiten Wurf oder einen Zeugen.', '<b>Das Notizbuch</b> trägt vieles selbst ein. Leuchtet eine Zeile golden, hat niemand diese Karte.', '<b>Sicher?</b> Dann löse den Fall. Stimmt alles, gewinnst du. Liegst du falsch, ermittelst du nicht weiter.', '<b>Mit mehreren Handys</b> hat jeder seine Karten und sein Notizbuch bei sich. Das Gastgeber-Handy muss anbleiben.']];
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
/* Werwolf ist ein eigener Bereich mit eigener Seite */
const werwolf = async () => { if (!FREI) return ask('Nur über eure Webseite', 'Werwolf läuft in dieser Sammlung auf edgstudios.github.io/Testlauf.', [['Alles klar', null, 1]]); try { if (!localStorage.getItem('ww-names') && S.players.length > 5 && S.players.length < 11) { localStorage.setItem('ww-names', JSON.stringify(S.players.map(p => p.name))); localStorage.setItem('ww-n', S.players.length); } } catch (e) {} busy = true; if (reduced) return location.href = 'werwolf/'; const c = $('#curtain'), [l, q] = $$('img', c); c.style.visibility = 'visible'; sfx('curtain'); const z = { duration: 520, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }; q.animate([{ transform: 'translateX(101%) scaleX(-1)' }, { transform: 'translateX(0) scaleX(-1)' }], z); await l.animate([{ transform: 'translateX(-101%)' }, { transform: 'translateX(0)' }], z).finished; location.href = 'werwolf/'; };
/* Zurück aus dem Seitenspeicher: Vorhang wieder auf */
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
scr.menu = { cls: '', id: 'menu', music: 'menu', make(el) {
  const run = S.mis.run, lead = run && ranking()[0], n = S.players.length, krn = S.kri.run, rr = S.run.run, tr = S.tab.run;
  el.innerHTML = `<div id="set">${MENU_SVG}</div><div id="shade"></div><div id="logo"><h1>Bühne frei</h1><p>Eine Nacht, sechs Spiele</p></div>
    <div id="mtop"><button class="plp glass" data-a="players">${n ? `<span class="stack">${S.players.slice(0, 4).map(p => av(p, 30)).join('')}</span>${n > 4 ? '+' + (n - 4) : ''}` : `${ICO.people.replace('<svg', '<svg width="24" height="24" style="margin-left:6px"')} Wer spielt mit?`}</button><button class="ic glass" data-a="sound" aria-label="Ton">${ICO.note}</button></div>
    <div id="games">${SPIEL('werwolf', 'wolf', 'Werwolf', 'Die Nacht erwacht')}${SPIEL('impSet', 'mask', 'Imposter', 'Einer blufft')}${SPIEL(rr ? 'runPlay' : 'runSet', 'krug', 'Letzte Runde', rr ? `<i class="live"></i>Karte ${rr.i + 1} von ${rr.deck.length}` : 'Das Trinkspiel')}${SPIEL(tr ? 'tabBoard' : 'tabSet', 'book', 'Tabu-Mix', tr ? `<i class="live"></i>${tr.teams.map(t => t.pts).join(' zu ')}` : 'Erklären, zeichnen')}${SPIEL(run ? 'misBoard' : 'misSet', 'letter', 'Missionen', run ? `<i class="live"></i>${lead && lead.pts ? `${esc(lead.name)} führt mit ${lead.pts}` : 'Läuft gerade'}` : 'Den ganzen Abend')}${SPIEL(krn ? 'kriBoard' : S.kri.net && NET.on ? 'kriLobby' : 'kriSet', 'dagger', 'Mordnacht', krn ? `<i class="live"></i>${esc(P(krn.order[krn.turn]).name)} ist dran` : 'Krimi im Schloss')}</div>`;
  /* Klippe und Figur immer zwischen Titel und Knöpfen halten */
  const fitS = () => { const W = el.clientWidth || 390, H = el.clientHeight || 844, g = $('#games', el).offsetHeight, tb = $('#mtop', el).offsetHeight, lo = $('#logo', el), lh = lo.offsetHeight, ly = tb + 2, a = ly + lh, b = H - g - 14, k = Math.max(W / 393, 1e-3), s = clamp((b - a) / 330, k, k * 1.14), base = clamp(216 + (b - a) / s, 480, 552), v = $('#set svg', el), full = 852 * s, y = b - base * s; lo.style.top = ly + clamp((b - a - 330 * s) * .4, 0, 40) + 'px'; v.style.width = Math.max(W, 393 * s) + 'px'; v.style.left = Math.min(0, (W - 393 * s) * .45) + 'px'; v.setAttribute('preserveAspectRatio', 'xMidYMin slice'); v.style.height = Math.max(full, H - y) + 'px'; v.style.top = Math.min(0, y) + 'px'; };
  const ro = new ResizeObserver(fitS); ro.observe(el);
  on(el, { players: () => playersSheet(), sound: soundSheet, play: (b, v) => { hap(14); if (v === 'werwolf') return werwolf(); go(v, v === 'tabBoard' ? S.tab.run : {}, 'curtain'); } });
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
  el.classList.add(p.cls); el.innerHTML = `<div class="scroll" style="padding-top:calc(var(--st) + 18px)"><div class="hero"><img src="i/${p.bild || 'trophy'}.svg" alt="" style="height:min(30vh,250px)"></div><h1 class="big" style="overflow-wrap:anywhere">${esc(p.title)}</h1><p class="lead">${esc(p.sub)}</p>${p.rows ? podium(p.rows) : ''}<div style="height:18px"></div>${p.extra || ''}</div><div class="foot"><button class="btn" data-a="${p.lobby ? 'lobby' : 'home'}">${p.lobby ? 'Zurück in die Lobby' : 'Zum Hauptmenü'}</button></div>`;
  on(el, { home, lobby: () => { if (!NET.on) return home(); if (NET.host) { S.kri.run = null; save(); NET.send({ t: 'lobby' }); } go('kriLobby', {}, 'fade'); } });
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
  const o = S.run, N = o.len, W = o.lv.includes(4) ? { los: 34, duell: 7, alle: 17, regel: 4, reihum: 8, oder: 16, fluch: 3 } : { los: 21, duell: 13, alle: 17, regel: 8, wahl: 13, reihum: 11, oder: 9, quiz: 7, schaetz: 5, fluch: 5 }, own = shuffle(eigene('run')).slice(0, Math.ceil(N / 4)), bag = [];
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
  /* Höllisch: die drei Lieblingskarten kommen in jeder Runde früh dran */
  deck.filter(c => c.s && c.k === 'los').slice(0, 3).forEach((c, i) => { const t = SCHARF.los[i], x = deck.find(d => d.t === t); if (x) x.t = c.t; c.t = t; });
  deck.splice(Math.round(N * 2 / 3), 0, { k: 'phase', n: 2 }); deck.splice(Math.round(N / 3), 0, { k: 'phase', n: 1 });
  o.run = { v: 3, deck, i: 0, rules: [], res: {}, duell: {}, wahl: {}, dran: cnt }; save(); return o.run;
}
if (S.run.run && S.run.run.v !== 3 && S.run.run.deck.some(c => c.s)) { S.run.run = null; save(); } /* alte Höllisch-Runden haben noch die alten Karten */
const LVR = [[1, 'Locker'], [2, 'Wild'], [3, 'Ab 18']], lvr = () => S.run.geheim ? [...LVR, [4, 'Höllisch']] : LVR;
scr.runSet = { cls: 'run', back: 1, music: 'runde', make(el) {
  const o = S.run, M = [['trink', 'Schlucke'], ['punkt', 'Strafpunkte']], L = [[25, 'Kurz'], [45, 'Mittel'], [70, 'Lang']], n = eigene('run').length;
  el.innerHTML = `${bar('Letzte Runde', helpB, 'Menü')}<div class="scroll"><div class="hero"><img src="i/l0.svg" alt=""></div><h1 class="big">Letzte Runde</h1><p class="lead">Karten ziehen, bis die Kerze aus ist. Das Handy liegt in der Mitte.</p><div class="grp">${plRow()}<button class="li" data-a="own"><span>Eigene Karten<small>${n ? `${n} dabei` : 'Insider für eure Runde'}</small></span>${ICO.next}</button></div>
    <p class="cap">Worum wird gespielt?</p><div class="grp"><div>${seg('mode', M, o.mode)}</div></div><p class="cap">Stimmung</p><div class="grp"><div class="chips" style="padding:14px">${lvr().map(l => `<button class="chip ${l[0] === 4 ? 'hot' : ''}" data-a="lv" data-v="${l[0]}" aria-pressed="${o.lv.includes(l[0])}">${l[1]}</button>`).join('')}</div></div><p class="cap">Länge</p><div class="grp"><div>${seg('len', L, o.len)}</div></div>
    <p class="lead" style="font-size:15px">Jeder darf jede Karte ablehnen. Wer fährt oder nichts trinken mag, nimmt etwas ohne Alkohol. Trinkt zwischendurch Wasser.</p></div><div class="foot"><button class="btn" data-a="start">Kerze anzünden</button></div>`;
  bindSeg(el, 'mode', M, v => { o.mode = v; save(); }); bindSeg(el, 'len', L, v => { o.len = v; save(); });
  /* Geheimtür: zehnmal schnell auf das Bild tippen */
  let tz = 0, tt = 0; $('.hero', el).onclick = () => { const n = Date.now(); tz = n - tt < 700 ? tz + 1 : 1; tt = n; if (tz < 10) return; tz = 0;
    if (o.geheim) { o.geheim = false; o.lv = o.lv.filter(x => x !== 4); if (!o.lv.length) o.lv = [1, 2]; save(); refresh(top()); sfx('door'); return toast('Wieder verschlossen'); }
    sfx('thunder'); hap(50); anim($('.hero img', el), [{ filter: 'none', transform: 'none' }, { filter: 'hue-rotate(-38deg) saturate(2.6) brightness(1.3)', transform: 'scale(1.08)' }, { filter: 'none', transform: 'none' }], { duration: 1100 });
    setTimeout(() => ask('Der Hinterraum', 'Hier wird es sehr explizit. Nur öffnen, wenn alle über 18 sind und Lust darauf haben. Jede Karte darf ohne Grund und ohne Strafe abgelehnt werden. Ein Nein wird nicht diskutiert.', [['Alle sind über 18 und dabei', () => { o.geheim = true; o.lv = [4]; save(); refresh(top()); sfx('reveal'); toast('Höllisch freigeschaltet'); const c = $('.chip.hot', top().el); c.scrollIntoView({ block: 'center', behavior: 'smooth' }); anim(c, [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop, 250); }], ['Lieber nicht', null, 1]]), 700); };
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

/* ---------- Mehrere Handys: ein Gerät ist Gastgeber, alle anderen treten per Code bei ----------
   Erst direkte Verbindung (WebRTC über PeerJS), sonst verschlüsselt über einen öffentlichen Vermittler (MQTT). */
const lib = src => new Promise((ok, no) => { if ($(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
const NCFG = Object.assign({ peer: { debug: 0 }, mqtt: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], warte: 6000 }, window.__netz || {});
const zufall = (n, a = 'ABCDEFGHJKLMNPQRSTUVWXYZ') => [...crypto.getRandomValues(new Uint8Array(n))].map(x => a[x % a.length]).join('');
/* sehr kleiner MQTT-Client: verbinden, abonnieren, senden */
function mqtt(url, onMsg, onAuf, onZu) {
  const E = new TextEncoder(), D = new TextDecoder(), ws = new WebSocket(url, 'mqtt'); ws.binaryType = 'arraybuffer'; let buf = new Uint8Array(0), iv, zu = false;
  const str = s => { const b = E.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, pak = (h, body) => { const o = [h]; let n = body.length; do { let x = n % 128; n = n >> 7; if (n) x |= 128; o.push(x); } while (n); const r = new Uint8Array(o.length + body.length); r.set(o); r.set(body, o.length); if (ws.readyState === 1) ws.send(r); };
  const ende = () => { if (zu) return; zu = true; clearInterval(iv); onZu && onZu(); };
  ws.onopen = () => pak(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('bf' + zufall(14))]); ws.onclose = ws.onerror = ende;
  ws.onmessage = e => { const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n; for (;;) { if (buf.length < 2) return; let i = 1, l = 0, m = 1, x; do { if (i >= buf.length) return; x = buf[i++]; l += (x & 127) * m; m *= 128; } while (x & 128); if (buf.length < i + l) return; const p = buf.slice(i, i + l), t = buf[0] >> 4; buf = buf.slice(i + l); if (t === 2) { if (p[1]) { ws.close(); return; } iv = setInterval(() => pak(0xC0, []), 25000); onAuf(); } else if (t === 3) { const tl = p[0] << 8 | p[1]; onMsg(D.decode(p.slice(2, 2 + tl)), p.slice(2 + tl)); } } };
  return { sub: t => pak(0x82, [0, 1, ...str(t), 0]), pub: (t, b) => { const h = str(t), r = new Uint8Array(h.length + b.length); r.set(h); r.set(b, h.length); pak(0x30, r); }, close: () => { zu = true; clearInterval(iv); try { ws.close(); } catch (e) {} } };
}
async function tresor(code) { /* Schlüssel und Thema nur aus dem Code abgeleitet */
  const h = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), key = await crypto.subtle.importKey('raw', await h('mordnacht-schluessel-' + code), 'AES-GCM', false, ['encrypt', 'decrypt']), th = 'buehnefrei/' + [...await h('mordnacht-thema-' + code)].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join('');
  return { th, zu: async o => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(o)))), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return r; }, auf: async b => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)))) };
}
const NET = { on: false, host: false, me: '', code: '', da: false, lob: [], rx: null, status: null, _x: [], _c: new Map(),
  meld() { this.status && this.status(); },
  /* an alle (Gastgeber) oder an den Gastgeber (Gast) */
  send(o, ausser) { if (this.host) this._c.forEach((c, k) => { if (k !== ausser && c.pid) c.send(o); }); else if (this._h) this._h.send(o); },
  zu(pid, o) { this._c.forEach(c => { if (c.pid === pid) c.send(o); }); },
  online(pid) { return pid === this.me || (this.host ? [...this._c.values()].some(c => c.pid === pid && Date.now() - c.t < 16000) : (this.lob.find(p => p.id === pid) || {}).on !== false); },
  close() { this.on = this.host = this.da = false; this._x.forEach(f => { try { f(); } catch (e) {} }); this._x = []; this._c.clear(); this._h = null; this.lob = []; clearInterval(this._iv); this._nr = (this._nr || 0) + 1; this.weg = ''; },
  _neu(k, send) { const c = { send: o => { try { send(o); } catch (e) {} }, t: Date.now(), pid: '' }; this._c.set(k, c); return c; },
  _in(k, d) { const c = this._c.get(k); if (!c || !d) return; const war = c.pid && Date.now() - c.t < 16000; c.t = Date.now(); if (d.t === 'hi') { c.pid = d.id; this._c.forEach((x, y) => { if (y !== k && x.pid === d.id) this._c.delete(y); }); } if (!c.pid) return; if (d.t === 'ping') { c.send({ t: 'pong' }); if (!war) this.meld(); return; } this.rx && this.rx(d, c, k); },
  async gastgeber(code) {
    this.close(); this.on = this.host = true; this.code = code; const nr = this._nr, ok = () => nr === this._nr; this.weg = 'verbinde';
    const auf = w => { if (!ok()) return; this.da = true; this.weg = w; this.meld(); };
    const T = await tresor(code); if (!ok()) return;
    const vermittler = (u, i) => { if (!ok()) return; let zu = false; const m = mqtt(u, async (t, b) => { try { const d = await T.auf(b), k = 'm' + i + d.c; if (!ok()) return; if (!this._c.has(k)) { if (d.m.t !== 'hi') return m.pub(T.th + '/c/' + d.c, await T.zu({ t: 'wer' })); let q = Promise.resolve(); this._neu(k, o => { q = q.then(async () => m.pub(T.th + '/c/' + d.c, await T.zu(o))); }); } this._in(k, d.m); } catch (e) {} }, () => { m.sub(T.th + '/h'); auf(this.weg === 'direkt' ? 'direkt' : 'vermittler'); }, () => { if (!zu) setTimeout(() => vermittler(u, i), 4000); }); this._x.push(() => { zu = true; m.close(); }); };
    NCFG.mqtt.forEach(vermittler);
    const peer = async () => { if (!ok()) return; try { await lib('v/peer.js'); } catch (e) { return; } if (!ok()) return; const p = new Peer('bf-mordnacht-' + code.toLowerCase(), NCFG.peer); let tot = false; const neu = ms => { if (tot || !ok()) return; tot = true; try { p.destroy(); } catch (e) {} setTimeout(peer, ms); };
      p.on('open', () => auf('direkt')); p.on('connection', c => { const k = 'p' + c.connectionId; c.on('open', () => { this._neu(k, o => c.open && c.send(o)); }); c.on('data', d => { if (!this._c.has(k)) this._neu(k, o => c.open && c.send(o)); this._in(k, d); }); c.on('close', () => { const x = this._c.get(k); if (x) { x.t = 0; this.meld(); } }); }); p.on('disconnected', () => { try { tot || p.reconnect(); } catch (e) {} }); p.on('error', e => { if (['unavailable-id', 'network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) neu(6000); }); this._x.push(() => { tot = true; p.destroy(); }); };
    peer(); this._iv = setInterval(() => this.meld(), 5000);
  },
  /* Gast: hallo(o) liefert die Begrüßung; verbindet sich nach Aussetzern von selbst neu */
  async gast(code, hallo) {
    this.close(); this.on = true; this.code = code; const nr = this._nr, ok = () => nr === this._nr, T = await tresor(code); if (!ok()) return; let zuletzt = 0, auf = [], runde = 0, start = 0;
    const weg = () => { auf.forEach(f => { try { f(); } catch (e) {} }); auf = []; this._h = null; }; this._x.push(weg);
    const rein = (d, h, art) => { if (!ok() || !d) return; if (d.t === 'wer') return h.send(hallo()); if (this._h && this._h !== h && Date.now() - zuletzt < 9000) return; zuletzt = Date.now(); if (this._h !== h) { this._h = h; this.weg = art; } if (!this.da) { this.da = true; this.meld(); } if (d.t !== 'pong') this.rx && this.rx(d); };
    const versuch = async () => { const n = ++runde, gilt = () => ok() && n === runde; weg(); start = Date.now();
      const viaM = () => NCFG.mqtt.forEach(u => { if (!gilt() || this.da) return; const c = zufall(10); let q = Promise.resolve(); const m = mqtt(u, async (t, b) => { try { rein(await T.auf(b), h, 'vermittler'); } catch (e) {} }, () => { m.sub(T.th + '/c/' + c); setTimeout(() => gilt() && h.send(hallo()), 150); }), h = { send: o => { q = q.then(async () => m.pub(T.th + '/h', await T.zu({ c, m: o }))); } }; auf.push(() => m.close()); });
      const z = setTimeout(viaM, NCFG.warte); auf.push(() => clearTimeout(z));
      try { await lib('v/peer.js'); if (!gilt()) return; const p = new Peer(undefined, NCFG.peer); auf.push(() => p.destroy()); p.on('open', () => { if (!gilt()) return; const c = p.connect('bf-mordnacht-' + code.toLowerCase(), { reliable: true }), h = { send: o => c.open && c.send(o) }; c.on('open', () => h.send(hallo())); c.on('data', d => gilt() && rein(d, h, 'direkt')); c.on('close', () => { if (gilt() && this._h === h) zuletzt = Math.min(zuletzt, Date.now() - 11000); }); }); p.on('error', () => { if (gilt() && !this.da) { clearTimeout(z); viaM(); } }); } catch (e) { clearTimeout(z); viaM(); } };
    versuch(); this._iv = setInterval(() => { if (!ok()) return; const a = Date.now() - zuletzt; if (this._h) this._h.send({ t: 'ping' }); if (this.da && a > 13000) { this.da = false; this.meld(); versuch(); } else if (!this.da && Date.now() - start > NCFG.warte + 6000) { this.meld(); versuch(); } }, 3000);
    const wach = () => { if (!document.hidden && ok()) { if (this._h) this._h.send({ t: 'sync' }); } }; document.addEventListener('visibilitychange', wach); this._x.push(() => document.removeEventListener('visibilitychange', wach));
  } };

/* ---------- Mordnacht: Wer war es, warum, und wo liegt der Nachtstern? ---------- */
if (S.kri.run && S.kri.run.v !== 4) { S.kri.run = null; save(); }
const KA = [...KRI.who, ...KRI.arm, ...KRI.room], K = id => KA.find(k => k[0] === id), WHO = id => KRI.who.some(k => k[0] === id), ROOM = id => !!BURG.rooms[id];
const figur = (id, c = '') => `<img class="fi ${c}" src="i/f_${id}.svg" alt="">`;
const kcard = (id, c = '') => `<div class="kc ${WHO(id) ? 'kw' : ROOM(id) ? 'kr' : 'km'} ${c}">${WHO(id) ? `<img src="i/w_${id}.svg" alt="">` : ROOM(id) ? `<img src="i/r_${id}.svg" alt="">` : EM(K(id)[2])}<b>${K(id)[1]}</b></div>`;
const kbtn = (id, attr) => kcard(id).replace('<div class="kc', `<button ${attr} class="kc`).replace(/<\/div>$/, '</button>');
const satz = v => `<b>${K(v[0])[1]}</b> war es <b>${K(v[1])[3]}</b>, der Stern liegt <b>${K(v[2])[3]}</b>`;
/* alle Ziele innerhalb der Schritte; ein Raum beendet den Weg */
function wege(von, n) { const D = new Map([[von, { d: 0, p: null }]]), q = [von]; while (q.length) { const a = q.shift(), { d } = D.get(a); if (d >= n || (a !== von && a.startsWith('R:'))) continue; for (const k of WEG[a]) if (!D.has(k)) { D.set(k, { d: d + 1, p: a }); q.push(k); } } D.delete(von); return D; }
const pfad = (D, z) => { const p = []; while (z && D.has(z)) { p.unshift(z); z = D.get(z).p; } return p; };
const kr = () => S.kri.run, kid = () => kr().order[kr().turn], kch = id => kr().who[id].char, sieger = r => r.order.filter(q => !r.who[q].out);
const hatRaum = id => { const p = kr().pos[kch(id)]; return p.startsWith('R:') ? p.slice(2) : null; };
const darf = id => !NET.on || NET.me === id, ICHN = id => NET.on && id === NET.me;

/* Spielregeln als Ereignisse: jedes Handy wendet dasselbe Ereignis an und hat danach denselben Stand */
function regel(r, e) {
  const id = r.order[r.turn], ch = r.who[id].char, w = r.who[id];
  const weiter = () => { const n = r.order.length; for (let i = 0; i < n; i++) { r.turn = (r.turn + 1) % n; if (!r.who[r.order[r.turn]].out) break; } r.phase = 'roll'; r.steps = 0; r.frei = 0; r.show = null; r.tn++; };
  if (e.k === 'los') r.phase = 'roll';
  if (e.k === 'wurf') { r.steps = e.d[0] + e.d[1]; r.phase = 'move'; w.geholt = false; }
  if (e.k === 'lauf') { r.pos[ch] = e.z; r.steps = 0; r.frei = 0; r.phase = e.z.startsWith('R:') ? 'frag' : 'end'; const f = e.f; if (f) { r.fund = r.fund.filter(x => x !== e.z).concat(f.neu); if (f.art === 'wurf') r.phase = 'roll'; if (f.art === 'schluessel') { r.phase = 'move'; r.steps = 99; r.frei = 1; } if (f.art === 'blatt') r.order.forEach(x => { if (x !== f.q && !r.who[x].seen[f.c]) r.who[x].seen[f.c] = f.q; }); if (f.art === 'zeuge') { r.show = { by: f.q, card: f.c }; r.phase = 'see'; } } }
  if (e.k === 'fall') { r.pos[ch] = 'R:' + BURG.falltuer[r.pos[ch].slice(2)]; w.geholt = false; r.phase = 'frag'; }
  if (e.k === 'frag') { const v = e.v, i = r.order.indexOf(id), n = r.order.length, z = 'R:' + v[2]; r.v3 = v; if (r.pos[v[0]] !== z) { r.pos[v[0]] = z; const q = r.order.find(x => r.who[x].char === v[0]); if (q && q !== id) r.who[q].geholt = true; } let by = null; for (let k = 1; k < n; k++) { const q = r.order[(i + k) % n]; if (r.who[q].hand.some(x => v.includes(x))) { by = q; break; } r.pub.push({ q, v }); } r.by = by; r.log.push({ p: id, v, by, t: r.tn }); r.phase = by ? 'ask' : 'end'; if (by && e.card) { r.show = { by, card: e.card }; r.phase = 'see'; } }
  if (e.k === 'zeig') { r.show = { by: r.by, card: e.card }; r.phase = 'see'; }
  if (e.k === 'seen') { if (r.show) w.seen[r.show.card] = r.show.by; r.show = null; r.phase = 'end'; }
  if (e.k === 'ende') weiter();
  if (e.k === 'klage') { const gut = e.a.every((x, i) => x === r.sol[i]); r.klage = { id, a: e.a, gut }; if (gut) r.fertig = id; else { w.out = true; r.log.push({ p: id, bad: 1 }); if (sieger(r).length) weiter(); else r.fertig = '-'; } }
  r.n++;
}
/* Ereignis auslösen: hier abspielen und an alle anderen Handys schicken */
const Q = []; let spielt = false, brett = null;
async function tu(e) { const r = kr(); if (!r || spielt || Q.length) return; e.n = r.n + 1; if (NET.on) NET.send({ t: 'ev', e }); await ablauf(e); }
async function ablauf(e) { spielt = true; try { if (brett && brett.lebt() && !(Q.length > 1)) await brett.spiel(e); else regel(kr(), e); } catch (x) { console.error(x); } spielt = false; save(); if (e.k === 'klage') return go('kriEnd', { ...kr().klage }, 'auf'); if (brett && brett.lebt()) brett.panel(); if (Q.length) ablauf(Q.shift()); }
function ausNetz(e) { const r = kr(); if (!r) return; const soll = r.n + (spielt ? 1 : 0) + Q.length + 1; if (e.n < soll) return; if (e.n > soll) { if (!NET.host) NET.send({ t: 'sync' }); return; } if (spielt) Q.push(e); else ablauf(e); }
function neuerFall(order, chars, pl) {
  const sol = [pick(KRI.who)[0], pick(KRI.arm)[0], pick(KRI.room)[0]], deck = shuffle(KA.map(x => x[0]).filter(x => !sol.includes(x))), who = {}; order.forEach((id, i) => who[id] = { char: chars[id], hand: deck.filter((_, j) => j % order.length === i), seen: {}, mark: {}, out: false });
  return { v: 4, n: 0, tn: 1, sol, order, turn: 0, who, pos: { ...BURG.start }, pub: [], log: [], phase: 'deal', steps: 0, neu: true, pl, fund: shuffle(Object.keys(BURG.ort).filter(f => !Object.values(BURG.start).includes(f))).slice(0, 4), fall: [pick(FALL.wer), pick(FALL.wann)] };
}

if (window.__netz) window.__stand = () => ({ spielt, q: Q.length, busy, oben: top().name, brett: !!(brett && brett.lebt()), n: kr() && kr().n, sheet: !!sheetUp, da: NET.da });
/* ---------- Vorbereitung ---------- */
const kriSel = () => { const o = S.kri; o.sel = (o.sel || []).filter(id => S.players.some(p => p.id === id)); if (!o.sel.length) o.sel = S.players.slice(0, 6).map(p => p.id); o.chars = o.chars || {}; const used = new Set(); o.sel.forEach(id => { if (!o.chars[id] || used.has(o.chars[id])) o.chars[id] = KRI.who.map(k => k[0]).find(c => !used.has(c) && !o.sel.some(q => q !== id && o.chars[q] === c)) || KRI.who.map(k => k[0]).find(c => !used.has(c)); used.add(o.chars[id]); }); return o; };
scr.kriSet = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  el.innerHTML = `${bar('Mordnacht', helpB, 'Menü')}<div class="scroll"><div class="khero"><img src="i/burg.webp" alt=""><h1 class="big">Mordnacht</h1></div><p class="lead">Der Nachtstern ist gestohlen, und jemand musste dafür sterben. Wer war es, warum, und wo ist das Juwel versteckt?</p>
    <button class="gross" data-a="host">${EM('handys')}<span><b>Jeder mit eigenem Handy</b><small>Raum öffnen, die anderen scannen den QR-Code</small></span>${ICO.next}</button>
    <button class="gross" data-a="join">${EM('letter')}<span><b>Mit Code beitreten</b><small>Jemand anderes hat schon einen Raum</small></span>${ICO.next}</button>
    <button class="gross" data-a="ein">${EM('candle')}<span><b>Ein Handy für alle</b><small>Es liegt in der Mitte und wandert für geheime Karten</small></span>${ICO.next}</button>
    <p class="cap">Motive</p><div class="strip">${KRI.arm.map(k => kcard(k[0])).join('')}</div><p class="cap">Verstecke</p><div class="strip">${KRI.room.map(k => kcard(k[0])).join('')}</div></div>`;
  const web = () => { if (FREI) return true; ask('Nur über eure Webseite', 'Mehrere Handys verbinden sich über edgstudios.github.io/Testlauf. Öffnet dort die Mordnacht, dann klappt es ohne Anmeldung.', [['Alles klar', null, 1]]); return false; };
  on(el, { back: () => pop('curtain'), help: () => help('kri'), ein: () => go('kriEin'), host: () => web() && go('kriName', { host: 1 }), join: () => web() && go('kriName', {}) });
}, shown(el) { popIn($$('.gross', el), 70); } };
scr.kriEin = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  const o = kriSel();
  el.innerHTML = `${bar('Ein Handy', helpB)}<div class="scroll"><h1 class="big">Wer ermittelt?</h1><p class="lead">Drei bis sechs Leute. Tippt auf die Figur, um sie zu wechseln.</p><div class="grp">${plRow()}${sw('pick', 'Karte selbst aussuchen', 'Wer mehrere passende Karten hat, wählt selbst. Das Handy wandert dann öfter.', o.pick)}</div>
    ${S.players.length ? `<div class="grp">${S.players.map(p => { const on_ = o.sel.includes(p.id), c = o.chars[p.id]; return `<div class="li kpr ${on_ ? '' : 'off'}"><button class="kpn" data-a="sel" data-v="${p.id}" aria-pressed="${on_}">${av(p, 38)}<span>${esc(p.name)}<small>${on_ ? K(c)[1] : 'schaut zu'}</small></span></button>${on_ ? `<button class="kpf" data-a="char" data-v="${p.id}" aria-label="Figur wechseln" style="--a:${K(c)[2]}">${figur(c)}${ICO.swap}</button>` : ''}</div>`; }).join('')}</div>` : ''}</div><div class="foot"><button class="btn" data-a="start">Schloss betreten</button></div>`;
  const start = () => { if (!need(3, start)) return; const k = kriSel(); if (k.sel.length < 3) return toast('Mindestens drei müssen ermitteln'); NET.close(); k.run = neuerFall(shuffle(k.sel), k.chars); save(); go('kriBoard', {}, 'swap'); };
  on(el, { back: () => pop(), help: () => help('kri'), players: () => playersSheet(), start, pick: b => { o.pick = flip(b); save(); },
    sel: (b, v) => { if (o.sel.includes(v)) o.sel = o.sel.filter(x => x !== v); else if (o.sel.length >= 6) return toast('Es gibt nur sechs Figuren'); else o.sel.push(v); if (!o.sel.length) o.sel = [v]; save(); refresh(top()); },
    char: (b, v) => { const l = KRI.who.map(x => x[0]), n = l[(l.indexOf(o.chars[v]) + 1) % 6], other = o.sel.find(q => q !== v && o.chars[q] === n); if (other) o.chars[other] = o.chars[v]; o.chars[v] = n; save(); refresh(top()); const f = $(`.kpf[data-v="${v}"] .fi`, top().el); anim(f, [{ transform: 'translateY(-26px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); } });
} };

/* ---------- Beitreten und Lobby ---------- */
const ichId = () => { if (!S.kri.me) { S.kri.me = 'g' + zufall(10); save(); } return S.kri.me; };
scr.kriName = { cls: 'kri', back: 1, music: 'krimi', make(el, p) {
  el.innerHTML = `${bar('')}<div class="mid" style="gap:16px"><h1 class="big">${p.host ? 'Raum öffnen' : 'Beitreten'}</h1><form class="kform"><label for="kn">Dein Name</label><input id="kn" maxlength="14" autocomplete="off" autocapitalize="words" value="${esc(S.kri.name || '')}" placeholder="Name">${p.host ? '' : `<label for="kc">Code</label><input id="kc" class="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(p.code || '')}" placeholder="ABCDE">`}<button hidden></button></form><p class="lead" id="ks" role="status" style="margin:0;min-height:46px"></p></div><div class="foot"><button class="btn" data-a="ok">${p.host ? 'Weiter' : 'Beitreten'}</button></div>`;
  const ok = () => { const n = $('#kn', el).value.trim(); if (!n) { toast('Trag deinen Namen ein'); return $('#kn', el).focus(); } S.kri.name = n; save(); document.activeElement?.blur?.();
    if (p.host) { S.kri.net = { host: 1, code: zufall(5) }; S.kri.run = null; save(); netzHost([]); go('kriLobby', {}, 'swap'); return; }
    const c = $('#kc', el).value.trim().toUpperCase(); if (c.length !== 5) return toast('Der Code hat fünf Buchstaben'); const b = $('.btn', el); b.disabled = true; b.textContent = 'Verbinde …'; $('#ks', el).textContent = 'Das dauert manchmal ein paar Sekunden.';
    S.kri.net = { code: c }; S.kri.run = null; save(); netzGast(c); const t = setTimeout(() => { if (NET.da || !el.isConnected) return; NET.close(); S.kri.net = null; save(); b.disabled = false; b.textContent = 'Noch mal versuchen'; $('#ks', el).textContent = 'Keinen Raum gefunden. Stimmt der Code, und ist das Gastgeber-Handy an?'; }, 26000); NET._x.push(() => clearTimeout(t)); };
  $('form', el).onsubmit = e => { e.preventDefault(); ok(); }; on(el, { back: () => { if (!NET.da) NET.close(); pop(); }, ok });
} };
/* Gastgeber: verwaltet Lobby und verteilt Ereignisse */
const lobSend = () => { NET.lob = NET.lob.map(p => ({ ...p, on: NET.online(p.id) })); NET.send({ t: 'lob', pl: NET.lob, code: NET.code }); };
const freieFigur = w => { const u = new Set(NET.lob.map(p => p.char)); return w && !u.has(w) ? w : KRI.who.map(k => k[0]).find(c => !u.has(c)); };
const lobbyNeu = () => { const o = top(); if (o.name === 'kriLobby' && !busy) refresh(o); };
function netzHost(lob) {
  NET.gastgeber(S.kri.net.code); NET.me = ichId(); NET.lob = lob.length ? lob : [{ id: NET.me, name: S.kri.name, col: COL[0], char: 'morwen', on: true }]; let alt = '';
  NET.status = () => { lobSend(); const j = JSON.stringify(NET.lob) + NET.da; if (j !== alt) { alt = j; lobbyNeu(); brett && brett.lebt() && !spielt && brett.panel(false); } };
  NET.rx = (d, c, k) => { const r = kr();
    if (d.t === 'hi') { const p = NET.lob.find(x => x.id === d.id); if (r && !r.fertig) { if (!r.order.includes(d.id)) return c.send({ t: 'nein', m: 'Die Runde läuft schon. Bei der nächsten kannst du mitspielen.' }); c.send({ t: 'run', r }); } else { if (p) p.name = d.name; else { if (NET.lob.length >= 6) return c.send({ t: 'nein', m: 'Der Raum ist voll. Höchstens sechs können mitspielen.' }); NET.lob.push({ id: d.id, name: d.name, col: COL.find(x => !NET.lob.some(q => q.col === x)), char: freieFigur(d.char), on: true }); sfx('pop'); hap(16); } } NET.status(); }
    if (d.t === 'char') { const p = NET.lob.find(x => x.id === c.pid), n = freieFigur(d.c); if (p && n === d.c) p.char = n; NET.status(); }
    if (d.t === 'raus') { if (!r) NET.lob = NET.lob.filter(x => x.id !== c.pid); c.t = 0; NET.status(); }
    if (d.t === 'sync' && r) c.send({ t: 'run', r }); if (d.t === 'ev' && r) { NET.send(d, k); ausNetz(d.e); } };
}
function netzGast(code) {
  NET.gast(code, () => ({ t: 'hi', id: ichId(), name: S.kri.name, char: S.kri.lieb })); NET.me = ichId(); NET.status = () => { lobbyNeu(); brett && brett.lebt() && !spielt && brett.panel(false); };
  NET.rx = d => { const o = top();
    if (d.t === 'nein') { NET.close(); S.kri.net = null; save(); ask('Das klappt gerade nicht', d.m, [['Okay', () => home(), 1]]); }
    if (d.t === 'lob') { NET.lob = d.pl; if (o.name === 'kriName' && !kr()) go('kriLobby', {}, 'swap'); else NET.status(); }
    if (d.t === 'run') { const alt = kr(), m = alt && alt.who[NET.me] && alt.sol.join() === d.r.sol.join() ? alt.who[NET.me].mark : {}, neu = !alt || alt.sol.join() !== d.r.sol.join(); if (alt && !neu && d.r.n <= alt.n) return; Q.length = 0; S.kri.run = d.r; if (d.r.who[NET.me]) d.r.who[NET.me].mark = m; save(); const auf = () => { if (busy) return setTimeout(auf, 200); if (['kriLobby', 'kriName', 'win'].includes(top().name)) go('kriBoard', {}, 'swap'); else if (top().name === 'kriBoard') refresh(top()); }; auf(); }
    if (d.t === 'ev') ausNetz(d.e); if (d.t === 'lobby') { S.kri.run = null; save(); if (!['kriLobby'].includes(top().name)) home().then(() => go('kriLobby', {}, 'fade')); }
    if (d.t === 'zu') { NET.close(); S.kri.net = null; S.kri.run = null; save(); if (stack.length > 1) home(); toast('Der Raum wurde geschlossen'); } };
}
const netzAus = () => { if (NET.on) { NET.send(NET.host ? { t: 'zu' } : { t: 'raus' }); setTimeout(() => NET.close(), 400); } S.kri.net = null; S.kri.run = null; save(); };
/* nach dem Neuladen wieder verbinden */
const netzWieder = () => { const n = S.kri.net; if (!n || NET.on || !FREI) return; if (n.host) netzHost(kr() && kr().pl ? kr().pl : []); else netzGast(n.code); };
scr.kriLobby = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  const L = NET.lob, ich = L.find(p => p.id === NET.me) || {}, link = location.origin + location.pathname.replace(/index\.html$/, '') + '?k=' + NET.code; awake(true);
  el.innerHTML = `${bar('Lobby', helpB, 'Verlassen')}<div class="scroll">${NET.host ? `<div class="qrk"><div class="qr" aria-label="QR-Code zum Beitreten"></div><p>Mit der iPhone-Kamera scannen<br>oder Code eingeben</p><b class="kcode">${NET.code}</b><button class="btn2" data-a="teil">Link verschicken</button></div>` : `<h1 class="big" style="margin-top:6px">Du bist drin</h1><p class="lead">Raum <b style="color:#fff">${NET.code}</b>. ${esc((L[0] || {}).name || 'Der Gastgeber')} startet das Spiel.</p>`}
    <p class="nst ${NET.da ? 'ok' : ''}"><i></i>${NET.da ? 'Verbunden' : 'Verbindung wird aufgebaut …'}</p>
    <p class="cap">${L.length} von 6 dabei</p><div class="ldet">${L.map(p => `<div class="ld ${p.on === false ? 'off' : ''}" style="--a:${K(p.char)[2]}"><img src="i/w_${p.char}.svg" alt=""><b>${esc(p.name)}</b><small>${p.on === false ? 'Verbindung weg' : K(p.char)[1]}</small></div>`).join('')}${L.length < 3 ? Array.from({ length: 3 - L.length }, () => '<div class="ld leer"><span>?</span><b>Frei</b><small>wartet</small></div>').join('') : ''}</div>
    <p class="cap">Deine Figur</p><div class="kwahl">${KRI.who.map(k => { const b = L.find(p => p.char === k[0]); return kbtn(k[0], `data-a="char" data-v="${k[0]}" aria-pressed="${ich.char === k[0]}" ${b && b.id !== NET.me ? 'disabled' : ''}`); }).join('')}</div></div>${NET.host ? `<div class="foot"><button class="btn" data-a="start" ${L.filter(p => p.on !== false).length < 3 ? 'disabled' : ''}>${L.length < 3 ? `Noch ${3 - L.length} ${L.length === 2 ? 'Person' : 'Leute'}` : 'Ermittlung starten'}</button></div>` : ''}`;
  if (NET.host) lib('v/qr.js').then(() => { const q = qrcode(0, 'M'); q.addData(link); q.make(); const n = q.getModuleCount(), b = $('.qr', el); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; if (b) b.innerHTML = `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path d="${d}" fill="#150a26"/></svg>`; }).catch(() => {});
  on(el, { back: () => ask('Raum verlassen?', NET.host ? 'Der Raum wird dann für alle geschlossen.' : 'Du kannst mit dem Code wieder beitreten.', [['Verlassen', () => { netzAus(); home(); }], ['Bleiben', null, 1]]), help: () => help('kri'),
    teil: async () => { try { if (navigator.share) await navigator.share({ title: 'Mordnacht', text: `Komm in meinen Raum: ${NET.code}`, url: link }); else { await navigator.clipboard.writeText(link); toast('Link kopiert'); } } catch (e) {} },
    char: (b, v) => { S.kri.lieb = v; save(); if (NET.host) { if (freieFigur(v) === v) ich.char = v; NET.status(); } else NET.send({ t: 'char', c: v }); },
    start: () => { const pl = L.filter(p => p.on !== false); if (pl.length < 3) return; NET.lob = pl; const ch = {}; pl.forEach(p => ch[p.id] = p.char); S.kri.run = neuerFall(shuffle(pl.map(p => p.id)), ch, pl.map(({ id, name, col, char }) => ({ id, name, col, char }))); kr().phase = 'roll'; save(); lobSend(); NET.send({ t: 'run', r: kr() }); go('kriBoard', {}, 'swap'); } });
  return () => awake(false);
} };

/* ---------- Geheime Karten und Notizbuch ---------- */
const kriLog = () => { const r = kr(); return r.log.length ? `<div class="grp">${[...r.log].reverse().map(l => `<div class="li" style="align-items:flex-start">${av(P(l.p), 34)}<span style="flex:1;font-size:16px">${l.bad ? `Falsche Anklage. ${esc(P(l.p).name)} ermittelt nicht weiter.` : `${satz(l.v)}<small>${l.by ? `${esc(P(l.by).name)} konnte widerlegen` : 'Niemand konnte widerlegen'}</small>`}</span></div>`).join('')}</div>` : '<p class="lead" style="margin-top:20px">Noch hat niemand einen Verdacht geäußert.</p>'; };
scr.kriGate = { cls: 'kri', back: 1, music: 'krimi', make(el, g) {
  const p = P(g.id), T = { see: ['Eine Karte für dich', `${g.by ? esc(P(g.by).name) : 'Jemand'} zeigt sie nur dir`], pick: ['Du kannst widerlegen', 'Such aus, welche Karte du zeigst'], note: ['Dein Notizbuch', 'Alle anderen schauen weg'] }[g.to];
  el.innerHTML = `${bar('', '', 'Schloss')}<div class="mid" style="gap:14px"><p class="cap" style="margin:0">${T[0]}</p><img src="i/w_${kch(g.id)}.svg" alt="" style="height:min(34vh,290px);margin:-6px 0 -10px"><div class="pass"><h1>Nur ${esc(p.name)}!</h1><p>${T[1]}</p></div></div><div class="foot"><div class="slide"><span>Schieben zum Öffnen</span><button aria-label="Öffnen">${ICO.next}</button></div></div>`;
  slider(el, () => { sfx('door', .7); hap(20); go({ see: 'kriSee', pick: 'kriPick', note: 'kriNote' }[g.to], g, 'fade'); }); on(el, { back: () => pop() });
}, shown(el) { anim($('.mid img', el), [{ transform: 'translateY(26px) scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.soft, 120); } };
scr.kriSee = { cls: 'kri', music: 'krimi', make(el, g) {
  const s = kr().show || g.s; g.s = s; el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">${esc(P(s.by).name)} zeigt dir</h1><div class="flipc"><div class="fl">${kcard(s.card, 'huge')}<div class="kc huge rueck">${EM('letter')}</div></div></div><p class="lead" style="margin:0">Diese Karte gehört nicht zur Lösung. Sie steht schon in deinem Notizbuch.</p></div><div class="foot"><button class="btn" data-a="ok">Gemerkt</button></div>`;
  on(el, { ok: async () => { await pop(); tu({ k: 'seen' }); } });
}, async shown(el) { const f = $('.fl', el), b = $('.rueck', f); if (reduced) { b.remove(); return; }
  await anim(f, [{ transform: 'translateY(70px) scale(.7)' }, { transform: 'translateY(-14px) scale(1.03)', offset: .6 }, { transform: 'translateY(-14px) scale(1.03) rotateY(90deg)' }], { duration: 760, easing: 'ease-in' }); b.remove(); sfx('deal'); hap(14); anim(f, [{ transform: 'translateY(-14px) scale(1.03) rotateY(-90deg)' }, { transform: 'none' }], spring(.5, .72)); } };
scr.kriPick = { cls: 'kri', music: 'krimi', make(el, g) {
  const r = kr(), has = r.who[g.id].hand.filter(c => r.v3.includes(c)); let c = has.length === 1 ? has[0] : null;
  el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">${has.length > 1 ? 'Welche zeigst du?' : 'Du kannst widerlegen'}</h1><p class="lead" style="margin:0">${esc(P(kid()).name)} vermutet: ${satz(r.v3)}.</p><div class="kg big3" style="width:100%;grid-template-columns:repeat(${has.length},minmax(0,150px));justify-content:center">${has.map(k => kbtn(k, `data-a="c" data-v="${k}" aria-pressed="${c === k}"`)).join('')}</div></div><div class="foot"><button class="btn" data-a="ok" ${c ? '' : 'disabled'}>Nur ${esc(P(kid()).name)} zeigen</button></div>`;
  on(el, { c: (b, v) => { c = v; $$('.kc', el).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.btn', el).disabled = false; }, ok: async () => { await pop(); tu({ k: 'zeig', card: c }); } });
}, shown(el) { popIn($$('.kc', el), 90, 'translateY(60px)'); } };
function notiz(id, card, q) { const r = kr(), w = r.who[id]; if (w.hand.includes(card)) return [q === id ? 'y' : 'n', 1]; if (q === id) return ['n', 1]; if (w.seen[card]) return [w.seen[card] === q ? 'y' : 'n', 1]; if (r.pub.some(x => x.q === q && x.v.includes(card))) return ['n', 1]; return [['', 'n', 'm', 'y'][w.mark[card + '|' + q] || 0], 0]; }
scr.kriNote = { cls: 'kri', back: 1, music: 'krimi', make(el, g) {
  const r = kr(), id = g.id, w = r.who[id], T = [['hand', 'Karten'], ['notiz', 'Notizbuch'], ['log', 'Verlauf']]; let tab = g.tab || (g.chain != null ? 'hand' : 'notiz'); const nx = g.chain != null && r.order[g.chain + 1];
  el.innerHTML = `<div class="bar"><span style="display:flex;align-items:center;gap:8px;font:800 19px var(--disp)">${figur(w.char, 'kl')}${esc(P(id).name)}</span></div><div style="padding:2px 18px 10px">${seg('tab', T, tab)}</div><div class="scroll" id="kb"></div><div class="foot"><button class="btn" data-a="zu">${g.chain == null ? 'Zuklappen' : nx ? `Weiter an ${esc(P(nx).name)}` : 'Die Ermittlung beginnt'}</button></div>`;
  const B = $('#kb', el), N = r.order.length, Z = { y: ICO.ok, n: ICO.x, m: '?', '': '' };
  const show = () => { B.innerHTML = tab === 'hand' ? `<p class="lead" style="margin:4px auto 14px">Das sind deine Karten. Sie gehören also nicht zur Lösung.</p><div class="kg big3">${w.hand.map(k => kcard(k)).join('')}</div>` : tab === 'log' ? kriLog() : `<p class="cap">Tippen: nein, vielleicht, ja, leer</p><div class="nb" style="--n:${N}"><div class="nh"><span></span>${r.order.map(q => av(P(q), 26)).join('')}</div>${[['Wer?', KRI.who], ['Warum?', KRI.arm], ['Wo?', KRI.room]].map(t => `<p>${t[0]}</p>${t[1].map(k => { const M = r.order.map(q => notiz(id, k[0], q)), done = M.some(m => m[0] === 'y'), alle = !done && M.every(m => m[0] === 'n'); return `<div class="nr ${done ? 'weg' : ''} ${alle ? 'heiss' : ''}"><span>${k[1]}</span>${M.map((m, i) => `<button data-a="m" data-v="${k[0]}|${r.order[i]}" class="${m[0]} ${m[1] ? 'fix' : ''}" aria-label="${k[1]}, ${esc(P(r.order[i]).name)}">${Z[m[0]]}</button>`).join('')}</div>`; }).join('')}`).join('')}</div><p class="lead" style="font-size:14px;margin-top:12px">Helle Zeichen trägt das Notizbuch selbst ein. Leuchtet eine Zeile golden, hat niemand diese Karte.</p>`; };
  bindSeg(el, 'tab', T, v => { tab = v; show(); B.scrollTop = 0; popIn([...B.children].slice(0, 4), 30, 'translateY(12px)'); }); show();
  on(el, { zu: async () => { if (g.chain == null) return pop(); if (nx) go('kriGate', { id: nx, to: 'note', chain: g.chain + 1 }, 'swap'); else { await pop(); tu({ k: 'los' }); } },
    m: (b, v) => { if (b.classList.contains('fix')) return toast('Das steht schon fest'); w.mark[v] = ((w.mark[v] || 0) + 1) % 4; save(); const m = ['', 'n', 'm', 'y'][w.mark[v]]; b.className = m; b.innerHTML = Z[m]; const n = b.parentNode, bs = $$('button', n); n.classList.toggle('weg', !!$('.y', n)); n.classList.toggle('heiss', bs.every(x => x.classList.contains('n'))); if (b.firstElementChild) anim(b.firstElementChild, [{ transform: 'scale(.2)' }, { transform: 'none' }], SP.pop); } });
}, shown(el) { popIn($$('.kc', el), 90, 'translateY(50px) rotate(4deg)'); } };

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

/* ---------- Das Schloss ---------- */
scr.kriBoard = { cls: 'kri', back: 1, music: 'krimi', make(el) {
  const r = kr(); let k = .9, ziel = null, dead = false, gast = NET.on && !r.order.includes(NET.me); const TOK = {}, net = NET.on, me = NET.me; if (net) awake(true);
  el.innerHTML = `${bar('', `<span class="kbr">${net ? `<span class="nst kl2 ${NET.da ? 'ok' : ''}"><i></i>${NET.code}</span>` : ''}<button class="ic" data-a="menu" aria-label="Mehr">${I('<path d="M5 12h.01M12 12h.01M19 12h.01"/>')}</button></span>`, 'Menü')}<div class="kps">${r.order.map(q => `<button data-a="note" data-v="${q}" data-p="${q}" class="${r.who[q].out ? 'aus' : ''}" style="--a:${K(kch(q))[2]}" aria-label="${esc(P(q).name)}">${figur(kch(q))}<span>${ICHN(q) ? 'Du' : esc(P(q).name)}</span><i></i></button>`).join('')}</div>
    <div class="kst"><div class="bb"><img class="bbg" src="i/burg.webp" alt="Schloss im Querschnitt mit neun Räumen"><div class="fens"></div><div class="lg"></div>${KRI.room.map(q => { const [x, y, w, h] = BURG.rooms[q[0]]; return `<div class="rz" data-r="${q[0]}" style="--x:${x};--y:${y};--w:${w};--h:${h}"><b>${q[1]}</b></div>`; }).join('')}</div><div class="ov"></div></div><div class="kpan ${net ? 'mitd' : ''}"></div>${net && !gast ? `<div class="dock"><button class="dh" data-a="hand" aria-label="Deine Karten">${r.who[me].hand.map((c, i, a) => `<span style="--i:${i - (a.length - 1) / 2}">${kcard(c)}</span>`).join('')}</button><button class="dn" data-a="buch">${EM('book')}Notizbuch</button></div>` : ''}`;
  const bb = $('.bb', el), st = $('.kst', el), pan = $('.kpan', el), ov = $('.ov', el), lg = $('.lg', el);
  KRI.who.forEach(q => { const d = document.createElement('div'); d.className = 'tk tf'; d.innerHTML = figur(q[0]); bb.append(d); TOK[q[0]] = d; if (!r.order.some(x => kch(x) === q[0])) d.classList.add('npc'); });
  const ort = id => { const p = r.pos[id], l = KRI.who.map(q => q[0]).filter(a => r.pos[a] === p), i = l.indexOf(id), n = l.length; if (!p.startsWith('R:')) { const [x, y] = BURG.ort[p]; return [x + (n > 1 ? (i - (n - 1) / 2) * 11 : 0), y + 3]; } const [x, y, w, h] = BURG.rooms[p.slice(2)], W = Math.min(23, (w - 22) / n); return [x + w / 2 + (i - (n - 1) / 2) * W, y + h - 5 - (i % 2) * 3]; };
  const px = ([x, y]) => [(x + 14) * k, (y + 44) * k], setz = (id, q = ort(id)) => { const [X, Y] = px(q), t = TOK[id]; t.style.left = X + 'px'; t.style.top = Y + 'px'; t.style.zIndex = 10 + Math.round(q[1] / 5); t._q = q; }, alle = () => Object.keys(TOK).forEach(id => setz(id));
  const funde = () => { $$('.fund', bb).forEach(x => x.remove()); r.fund.forEach(f => { const [x, y] = BURG.ort[f], d = document.createElement('div'); d.className = 'fund'; d.style.cssText = `left:calc(${x + 14}*var(--k));top:calc(${y + 42}*var(--k))`; bb.append(d); }); };
  const mass = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; k = Math.min(w / 428, h / 530); bb.style.setProperty('--k', k + 'px'); bb.style.left = (w - k * 428) / 2 + 'px'; bb.style.top = Math.max(0, (h - k * 530) / 2) + 'px'; alle(); };
  const kam = (q, z = 1) => { if (reduced) return; if (!q) { bb.style.transform = ''; return; } const [X, Y] = px(q), w = st.clientWidth, h = st.clientHeight, L = parseFloat(bb.style.left), T = parseFloat(bb.style.top); bb.style.transform = `translate(${clamp(w / 2 - L - X * z, Math.min(-L, w - L - k * 428 * z), -L)}px,${clamp(h / 2 - T - Y * z, Math.min(-T, h - T - k * 530 * z), -T)}px) scale(${z})`; };
  const mitteR = R => { const [x, y, w, h] = BURG.rooms[R]; return [x + w / 2, y + h / 2]; };
  const flug = async (id, ms = 750) => { const t = TOK[id], a = t._q, b = ort(id); setz(id, b); if (reduced) return; const dx = (a[0] - b[0]) * k, dy = (a[1] - b[1]) * k; t.style.zIndex = 90; await t.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2 - 60 * k}px) scale(1.7)`, offset: .5 }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.45,.05,.4,1)' }).finished.catch(() => {}); setz(id); };
  const ring = () => { const id = kid(); $$('.kps button', el).forEach(b => { const q = b.dataset.p; b.classList.toggle('dran', q === id); b.classList.toggle('aus', !!r.who[q].out); b.classList.toggle('weg', net && !NET.online(q)); }); Object.entries(TOK).forEach(([q, t]) => t.classList.toggle('akt', q === kch(id) && r.phase !== 'deal')); };
  const leer = () => { lg.innerHTML = ''; ziel = null; $$('.rz', el).forEach(z => z.classList.remove('kann')); };
  const zeige = () => { ziel = wege(r.pos[kch(kid())], r.steps); lg.innerHTML = [...ziel].filter(([q]) => !r.frei && !q.startsWith('R:')).map(([q, v]) => { const [x, y] = BURG.ort[q]; return `<i style="left:calc(${x + 14}*var(--k));top:calc(${y + 44}*var(--k));animation-delay:${v.d * 45}ms"></i>`; }).join(''); $$('.rz', el).forEach(z => z.classList.toggle('kann', ziel.has('R:' + z.dataset.r))); };
  const k2 = (a, t, i) => `<button class="kbt" data-a="${a}">${i}<span>${t}</span></button>`;
  const panel = (neu = true) => {
    if (dead) return; const id = kid(), n = esc(P(id).name), R = hatRaum(id), w = r.who[id], g = R && BURG.falltuer[R], ich = darf(id), l = r.log[r.log.length - 1], s = l && l.t === r.tn && l.v; let h = ''; const wart = (t, u) => `<h2>${t}</h2><p>${u}</p>`; leer();
    const nst = $('.nst', el); nst && nst.classList.toggle('ok', NET.da);
    if (r.phase === 'deal') h = `<h2>Mord im Schloss</h2><p>${r.fall[0]} wurde ${r.fall[1]} tot aufgefunden. Der Nachtstern ist verschwunden.</p><button class="btn" data-a="deal">Karten reihum ansehen</button>`;
    if (r.phase === 'roll') h = ich ? `<h2>${net ? 'Du bist dran' : n + ' ist dran'}</h2><p>${K(kch(id))[1]} steht ${R ? K(R)[3] : 'auf der Treppe'}.</p><button class="btn" data-a="wurf">Würfeln</button><div class="kr3">${g ? k2('fall', `Falltür: ${K(g)[1]}`, EM(K(g)[2])) : ''}${R && w.geholt ? k2('frag', 'Hier Verdacht äußern', EM('mask')) : ''}${k2('klage', 'Fall lösen', EM('krone'))}</div>` : wart(`${n} ist dran`, r.tn < 2 && r.fall ? `${r.fall[0]} wurde ${r.fall[1]} tot aufgefunden. Der Nachtstern ist verschwunden.` : 'Schau so lange in dein Notizbuch.');
    if (r.phase === 'move') h = ich ? (r.frei ? '<h2>Generalschlüssel</h2><p>Tippe auf den Raum, in den du gehen möchtest.</p>' : `<h2>${r.steps} Schritte</h2><p>Tippe auf einen leuchtenden Stein oder Raum.</p>`) : wart(r.frei ? `${n} hat den Generalschlüssel` : `${n} hat ${r.steps} Schritte`, 'Wohin es wohl geht?');
    if (r.phase === 'frag') h = ich ? `<h2>${net ? 'Du bist' : n + ' ist'} ${K(R)[3]}</h2><button class="btn" data-a="frag">Verdacht äußern</button><div class="kr3">${k2('klage', 'Fall lösen', EM('krone'))}${k2('ende', 'Zug beenden', ICO.next)}</div>` : wart(`${n} ist ${K(R)[3]}`, 'Gleich kommt ein Verdacht.');
    if (r.phase === 'ask') { const b = esc(P(r.by).name); h = darf(r.by) ? `<h2>${net ? 'Du kannst widerlegen' : b + ' kann widerlegen'}</h2><p>${net ? satz(r.v3) : `Gib das Handy an ${b}.`}</p><button class="btn" data-a="ask">Karte aussuchen</button>` : wart(`${b} kann widerlegen`, `${b} sucht gerade eine Karte aus.`); }
    if (r.phase === 'see') h = ich ? `<h2>${esc(P(r.show.by).name)} hat etwas für ${net ? 'dich' : n}</h2><p>Nur ${net ? 'du siehst' : n + ' darf'} die Karte${net ? '' : ' sehen'}.</p><button class="btn" data-a="see">Karte ansehen</button>` : wart(`${esc(P(r.show.by).name)} ${net && r.show.by === me ? 'zeigst' : 'zeigt'} eine Karte`.replace(new RegExp('^' + esc(P(me).name || '~') + ' zeigst'), 'Du zeigst'), `Nur ${n} bekommt sie zu sehen.`);
    if (r.phase === 'end') h = `<h2>${s ? (l.by ? 'Widerlegt' : 'Niemand kann widerlegen!') : ich && net ? 'Du bleibst auf der Treppe' : `${n} bleibt auf der Treppe`}</h2><p>${s ? satz(l.v) : 'Kein Raum erreicht, also kein Verdacht.'}</p>${ich ? `<button class="btn" data-a="ende">Zug beenden</button><div class="kr3">${k2('klage', 'Fall lösen', EM('krone'))}</div>` : ''}`;
    const wart2 = r.phase === 'ask' ? r.by : id; if (net && NET.host && !darf(wart2) && !NET.online(wart2)) h = `<h2>${esc(P(wart2).name)} ist nicht verbunden</h2><p>Kurz warten, oder für ${esc(P(wart2).name)} weitermachen.</p><button class="btn2" data-a="ersatz">Weitermachen</button>`;
    if (net && !NET.da) h = '<h2>Verbindung unterbrochen</h2><p>Ich verbinde dich automatisch neu. Lass die App offen.</p>';
    pan.innerHTML = h; if (neu) popIn([...pan.children], 50, 'translateY(18px)'); ring(); if (r.phase === 'move' && ich) zeige();
  };
  const banner = () => { const id = kid(), b = document.createElement('div'); b.className = 'dranb'; b.innerHTML = `${figur(kch(id))}<b>${ICHN(id) ? 'Du bist dran' : esc(P(id).name)}</b>`; ov.append(b); sfx(ICHN(id) ? 'gong' : 'swoosh', .5); if (ICHN(id)) hap(40); anim(b, [{ transform: 'translateX(-110%)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1, offset: .28 }, { transform: 'translateX(4%)', opacity: 1, offset: .74 }, { transform: 'translateX(110%)', opacity: 0 }], { duration: reduced ? 1 : 1500, easing: 'cubic-bezier(.3,.7,.3,1)' }).then(() => b.remove()); };
  /* zu jedem Ereignis die passende Szene */
  const SZ = {
    los: async e => regel(r, e),
    wurf: async e => { regel(r, e); pan.innerHTML = '<h2>Die Würfel fallen</h2>'; setTimeout(() => dead || sfx('dice'), reduced ? 0 : 230); ov.innerHTML = '<div class="wurf"><canvas></canvas></div>'; const h = st.clientHeight; await wuerfeln($('canvas', ov), st.clientWidth, h, e.d, () => !dead); if (dead) return; hap(18); const s = document.createElement('b'); s.className = 'summe'; s.textContent = r.steps; $('.wurf', ov).append(s); sfx('pop'); anim(s, [{ transform: 'translate(-50%,0) scale(0)' }, { transform: 'translate(-50%,0) scale(1)' }], SP.pop); await wait(reduced ? 200 : 750); await anim($('.wurf', ov), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${h * .4}px) scale(.4)` }], { duration: 280, easing: 'ease-in' }); ov.innerHTML = ''; },
    lauf: async e => { const ch = kch(kid()), t = TOK[ch], n = P(kid()).name; leer(); pan.innerHTML = `<h2>${K(ch)[1]} zieht los</h2>`; regel(r, e); if (e.p.length > 2) kam(t._q, 1.4);
      for (let i = 0; i < e.p.length; i++) { if (dead) return; const q = e.p[i], R = q.startsWith('R:'), last = i === e.p.length - 1, a = t._q, b = last ? ort(ch) : [BURG.ort[q][0], BURG.ort[q][1] + 3]; if (R) { sfx('door', .8); hap(16); kam(mitteR(q.slice(2)), 2); } else { const f = document.createElement('s'); f.className = 'spur'; f.style.left = (a[0] + 14) * k + 'px'; f.style.top = (a[1] + 44) * k + 'px'; lg.append(f); setTimeout(() => f.remove(), 2600); sfx(i % 2 ? 'step' : 'step2', .8); hap(4); if (e.p.length > 2 && i % 2) kam(b, 1.4); } setz(ch, b); if (!reduced) await t.animate([{ transform: `translate(${(a[0] - b[0]) * k}px,${(a[1] - b[1]) * k}px)` }, { transform: `translate(${(a[0] - b[0]) * k / 2}px,${(a[1] - b[1]) * k / 2 - k * (R ? 26 : 15)}px) scale(1.1,1.16)`, offset: .5 }, { transform: 'scale(1.14,.86)', offset: .9 }, { transform: 'none' }], { duration: R ? 430 : 205, easing: 'ease-in-out' }).finished.catch(() => {}); }
      if (dead) return; alle(); if (e.z.startsWith('R:')) { const z = $(`.rz[data-r="${e.z.slice(2)}"]`, el); z.classList.add('blitz'); setTimeout(() => z.classList.remove('blitz'), 900); await wait(reduced ? 0 : 480); } else await wait(220); if (e.f) { funde(); sfx('reveal', .7); hap(30); confetti(40); const f = e.f, T = { wurf: ['Rückenwind', `${esc(n)} darf noch einmal würfeln.`, 'horn'], schluessel: ['Generalschlüssel', `${esc(n)} darf in jeden Raum.`, 'tower'], blatt: ['Loses Blatt', `${esc(P(f.q).name)} hat diese Karte. Sie gehört nicht zur Lösung und steht jetzt in allen Notizbüchern.`], zeuge: ['Ein Zeuge', `Nur ${esc(n)} darf eine Karte von ${esc(P(f.q).name)} sehen.`, 'mask'] }[f.art]; ov.innerHTML = `<div class="fkart">${f.art === 'blatt' ? kcard(f.c) : EM(T[2])}<h3>${T[0]}</h3><p>${T[1]}</p></div>`; const c = ov.firstElementChild; await anim(c, [{ transform: 'scale(.3) rotate(-14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.pop); await wait(f.art === 'blatt' ? 3600 : 2100); if (dead) return; await anim(c, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(40px) scale(.8)' }], { duration: 260 }); ov.innerHTML = ''; } if (r.phase !== 'frag') kam(null); },
    fall: async e => { const ch = kch(kid()), t = TOK[ch], von = hatRaum(kid()), nach = BURG.falltuer[von]; pan.innerHTML = '<h2>Durch die Falltür</h2>'; kam(mitteR(von), 2); sfx('door'); hap(18); await wait(reduced ? 0 : 520); if (dead) return; await anim(t, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(26px) scale(.1) rotate(200deg)', opacity: 0 }], { duration: 420, easing: 'ease-in' }); t.style.opacity = 0; regel(r, e); alle(); kam(mitteR(nach), 2); await wait(reduced ? 0 : 900); if (dead) return; t.style.opacity = ''; sfx('door', .7); await anim(t, [{ transform: 'translateY(-60px) scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], spring(.5, .6)); },
    frag: async e => { const v = e.v, id = kid(), R = v[2], hol = r.pos[v[0]] !== 'R:' + R, i = r.order.indexOf(id), n = r.order.length; pan.innerHTML = `<h2>${ICHN(id) ? 'Dein Verdacht' : `${esc(P(id).name)} vermutet`}</h2><p>${satz(v)}</p>`; popIn([...pan.children], 60); kam(mitteR(R), 1.8);
      ov.innerHTML = `<div class="fan">${v.map(q => kcard(q)).join('')}</div>`; $$('.fan .kc', ov).forEach((q, j) => { setTimeout(() => dead || sfx('paper'), j * 190); anim(q, [{ transform: `translateY(260px) rotate(${(j - 1) * 40}deg) scale(.5)`, opacity: 0 }, { transform: `rotate(${(j - 1) * 7}deg)`, opacity: 1 }], spring(.6, .7), j * 190); }); await wait(reduced ? 500 : 2000); if (dead) return; await anim($('.fan', ov), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.3)' }], { duration: 280, easing: 'ease-in' }); ov.innerHTML = ''; regel(r, e); if (hol) { sfx('swoosh'); await flug(v[0]); sfx('step'); hap(12); } alle(); await wait(200); if (dead) return; kam(null);
      for (let q = 1; q < n; q++) { const p = r.order[(i + q) % n], b = $(`.kps [data-p="${p}"]`, el), m = $('i', b), kann = p === r.by; b.classList.add('prf'); pan.innerHTML = `<h2>${ICHN(p) ? 'Kannst du' : `Kann ${esc(P(p).name)}`} widerlegen?</h2><p>${satz(v)}</p>`; sfx('tick'); await wait(reduced ? 60 : 760); if (dead) return; b.classList.remove('prf'); m.innerHTML = kann ? ICO.ok : ICO.x; m.className = kann ? 'ja' : 'nein'; anim(m, [{ transform: 'scale(0)' }, { transform: 'none' }], SP.pop); if (kann) { sfx('ok'); hap(22); break; } sfx('skip', .7); await wait(reduced ? 0 : 220); }
      if (!r.by) { sfx('reveal'); hap(50); const f = document.createElement('div'); f.className = 'gluh'; ov.append(f); anim(f, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 1500 }).then(() => f.remove()); } await wait(reduced ? 0 : 400); },
    zeig: async e => { regel(r, e); if (net) { const a = $(`.kps [data-p="${r.show.by}"]`, el).getBoundingClientRect(), b = $(`.kps [data-p="${kid()}"]`, el).getBoundingClientRect(), o = ov.getBoundingClientRect(), c = document.createElement('div'); c.className = 'kc rueck flieg'; ov.append(c); sfx('deal'); await anim(c, [{ transform: `translate(${a.left - o.left}px,${a.top - o.top}px) scale(.6)` }, { transform: `translate(${(a.left + b.left) / 2 - o.left}px,90px) rotate(180deg) scale(1.2)`, offset: .5 }, { transform: `translate(${b.left - o.left}px,${b.top - o.top}px) rotate(360deg) scale(.6)` }], { duration: 900, easing: 'ease-in-out' }); c.remove(); } },
    seen: async e => regel(r, e),
    ende: async e => { regel(r, e); $$('.kps i', el).forEach(i => { i.className = ''; i.innerHTML = ''; }); kam(null); banner(); },
    klage: async e => { regel(r, e); }
  };
  const handSheet = () => sheet('Deine Karten', `<p style="font-weight:500;margin-bottom:12px">Sie gehören nicht zur Lösung.</p><div class="kg big3">${r.who[me].hand.map(c => kcard(c)).join('')}</div>`, s => popIn($$('.kc', s), 80, 'translateY(60px) rotate(5deg)'));
  const wahl = (g, i) => `<p class="cap">${g[0]}</p><div class="kwahl">${g[1].map(q => kbtn(q[0], `data-a="p" data-i="${i}" data-v="${q[0]}" aria-pressed="false"`)).join('')}</div>`;
  const verdacht = () => { if (spielt || dead || sheetUp) return; const R = hatRaum(kid()), s = [null, null, R]; if (!R) return;
    sheet(K(R)[1], `<div class="kul"><img src="i/r_${R}.svg" alt=""><div class="kfig">${KRI.who.filter(q => r.pos[q[0]] === 'R:' + R).map(q => figur(q[0])).join('')}</div></div>${wahl(['Wer war es?', KRI.who], 0)}${wahl(['Warum?', KRI.arm], 1)}<p class="lead" style="font-size:15px;margin:0 0 6px">Als Versteck gilt der Raum, in dem du stehst.</p>`, (sh, close) => on(sh, { p: (b, v) => { s[+b.dataset.i] = v; $$(`[data-i="${b.dataset.i}"]`, sh).forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); if (b.dataset.i === '0') { const f = $('.kfig', sh); $$('.neu', f).forEach(x => x.remove()); if (!$(`[src="i/f_${v}.svg"]`, f)) { f.insertAdjacentHTML('beforeend', figur(v, 'neu')); anim(f.lastElementChild, [{ transform: 'translateX(120px)', opacity: 0 }, { transform: 'none', opacity: 1 }], SP.soft); } } $('.btn', sh).disabled = !(s[0] && s[1]); },
      ja: () => { close(); const i = r.order.indexOf(kid()), n = r.order.length; let card = null; if (!net) for (let q = 1; q < n; q++) { const p = r.order[(i + q) % n], h = r.who[p].hand.filter(x => s.includes(x)); if (h.length) { if (!(S.kri.pick && h.length > 1)) card = h.find(x => r.who[kid()].seen[x] === p) || pick(h); break; } } setTimeout(() => tu({ k: 'frag', v: s, card }), 380); } }), { tall: true, foot: '<div class="foot" style="padding-bottom:0"><button class="btn" data-a="ja" disabled>Verdacht aussprechen</button></div>' }); };
  const anklage = () => { const a = [null, null, null]; sheet('Fall lösen', `<p style="font-weight:500;margin-bottom:12px">Du hast nur einen Versuch. Liegst du falsch, ermittelst du nicht weiter.</p>${[['Wer war es?', KRI.who], ['Warum?', KRI.arm], ['Wo liegt der Nachtstern?', KRI.room]].map(wahl).join('')}`, (s, close) => on(s, { p: (b, v) => { a[+b.dataset.i] = v; $$(`[data-i="${b.dataset.i}"]`, s).forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); $('.btn', s).disabled = a.includes(null); },
    yes: () => ask('Bist du sicher?', satz(a), [['Fall lösen', () => { close(); setTimeout(() => tu({ k: 'klage', a }), 420); }], ['Noch nicht', null, 1]]) }), { tall: true, foot: '<div class="foot" style="padding-bottom:0"><button class="btn" data-a="yes" disabled>Lösung vorlegen</button></div>' }); };
  const laufe = async z => { const id = kid(), p = pfad(ziel, z), e = { k: 'lauf', z, p }; if (r.fund.includes(z)) { const w = r.who[id], frei = Object.keys(BURG.ort).filter(f => !r.fund.includes(f) && f !== z && !Object.values(r.pos).includes(f)), unb = r.order.filter(q => q !== id).flatMap(q => r.who[q].hand.map(c => [q, c])).filter(([q, c]) => !w.seen[c]), art = pick(['wurf', 'wurf', 'schluessel', ...(unb.length ? ['blatt', 'zeuge', 'zeuge'] : [])]), [q, c] = unb.length ? pick(unb) : []; e.f = { art, q, c, neu: pick(frei) }; } await tu(e); if (!dead && r.phase === 'frag' && darf(kid())) setTimeout(verdacht, 250); };
  bb.addEventListener('click', e => { if (spielt || !ziel || r.phase !== 'move' || !darf(kid())) return; const q = bb.getBoundingClientRect(), z = q.width / 428, x = (e.clientX - q.left) / z - 14, y = (e.clientY - q.top) / z - 44, R = Object.entries(BURG.rooms).find(([, [a, b, w, h]]) => x >= a && x < a + w && y >= b && y < b + h); let best = R && ziel.has('R:' + R[0]) ? 'R:' + R[0] : null, bd = 26; if (!best && !r.frei) for (const o of ziel.keys()) if (!o.startsWith('R:')) { const [a, b] = BURG.ort[o], d = Math.hypot(a - x, b - y); if (d < bd) { bd = d; best = o; } } if (best) { sfx('tap'); laufe(best); } else { toast(r.frei ? 'Tipp auf einen Raum' : 'So weit kommst du nicht'); hap(20); } });
  const frei = f => (...a) => { if (!spielt) f(...a); };
  on(el, { back: frei(() => home()), wurf: () => tu({ k: 'wurf', d: [1 + rnd(6), 1 + rnd(6)] }), fall: async () => { await tu({ k: 'fall' }); if (!dead && r.phase === 'frag') setTimeout(verdacht, 250); }, frag: frei(verdacht), klage: frei(anklage), ende: () => tu({ k: 'ende' }), deal: () => go('kriGate', { id: r.order[0], to: 'note', chain: 0 }),
    see: frei(() => go(net ? 'kriSee' : 'kriGate', { id: kid(), to: 'see', by: r.show.by })), ask: frei(() => go(net ? 'kriPick' : 'kriGate', { id: r.by, to: 'pick' })), hand: handSheet, buch: frei(() => go('kriNote', { id: me })),
    note: frei((b, v) => { if (r.phase === 'deal') return; if (net) return v === me ? go('kriNote', { id: me }) : toast(`${P(v).name} spielt ${K(kch(v))[1]}`); go('kriGate', { id: v, to: 'note' }); }),
    ersatz: () => { if (r.phase === 'ask') return tu({ k: 'zeig', card: pick(r.who[r.by].hand.filter(c => r.v3.includes(c))) }); if (r.phase === 'see') return tu({ k: 'seen' }); tu({ k: 'ende' }); },
    menu: () => sheet('Mordnacht', `${net ? `<p style="font-weight:600;margin-bottom:12px">Raum ${NET.code}. Wer rausfliegt, kommt mit demselben Code wieder rein.</p>` : ''}<p class="cap">Bisherige Verdächtigungen</p>${kriLog()}<div class="row2"><button class="btn2" data-a="rules">Regeln</button><button class="btn2" data-a="aus" style="color:#ff8079">${net && !NET.host ? 'Aussteigen' : 'Spiel beenden'}</button></div>`, (s, close) => on(s, { rules: () => { close(); setTimeout(() => help('kri'), 420); }, aus: () => ask(net && !NET.host ? 'Aussteigen?' : 'Mordnacht beenden?', net && NET.host ? 'Der Raum wird für alle geschlossen.' : 'Der Fall bleibt dann ungelöst.', [['Beenden', () => { close(); netzAus(); setTimeout(home, 480); }], ['Weiter ermitteln', null, 1]]) }), { tall: r.log.length > 3 }) });
  const ro = new ResizeObserver(mass); ro.observe(st); funde();
  brett = { lebt: () => !dead && top() && top().el === el, spiel: async e => { if (sheetUp) await wait(60); await SZ[e.k](e); if (dead && kr() === r) { /* Szene abgebrochen: Regel trotzdem anwenden */ if (r.n < e.n) regel(r, e); } }, panel }; panel(false);
  el._auf = async () => { mass(); if (!r.neu || reduced) { r.neu = false; return; } r.neu = false; save(); spielt = true; sfx('curtain', .7); Object.values(TOK).forEach(t => t.style.visibility = 'hidden'); await bb.animate([{ transform: 'translateY(46%) scale(.55)', opacity: 0, transformOrigin: '50% 100%', filter: 'brightness(.2)' }, { transform: 'translateY(-1.5%) scale(1.02)', opacity: 1, offset: .7, transformOrigin: '50% 100%', filter: 'brightness(.8)' }, { transform: 'none', opacity: 1, transformOrigin: '50% 100%', filter: 'none' }], { duration: 1500, easing: 'cubic-bezier(.3,.7,.2,1)' }).finished.catch(() => {}); let i = 0; for (const t of Object.values(TOK)) setTimeout(() => { if (dead) return; t.style.visibility = ''; sfx(i % 2 ? 'step' : 'step2', .6); anim(t, [{ transform: `translateY(${-170 * k}px) scale(1.6)`, opacity: 0 }, { transform: 'none', opacity: 1 }], spring(.42, .62)); }, i++ * 110); await wait(900); spielt = false; if (dead) return; if (net && !gast) { banner(); await wait(900); if (!dead && !sheetUp && r.n === 0) handSheet(); } if (Q.length) ablauf(Q.shift()); };
  return () => { dead = true; ro.disconnect(); if (net) awake(false); };
}, shown(el) { el._auf && el._auf(); } };

/* ---------- Der Umschlag wird geöffnet ---------- */
scr.kriEnd = { cls: 'kri', make(el, { id, a, gut }) {
  const r = kr(), n = ICHN(id) ? 'Du' : esc(P(id).name); let dead = false; el.innerHTML = `<div class="mid" style="gap:16px;padding-top:var(--st)"><h1 class="big">${ICHN(id) ? 'Du löst den Fall' : `${n} löst den Fall`}</h1><p class="lead" style="margin:0">${satz(a)}</p><div class="kuv"><div class="kk">${r.sol.map(q => gut ? kcard(q) : '<div class="kc rueck"></div>').join('')}</div><i class="ku"></i><i class="kv"></i><i class="kl"></i><b class="ks">${EM('mask')}</b></div></div>`;
  (async () => { const U = $('.kuv', el); await anim(U, [{ transform: 'translateY(60vh) rotate(-14deg)' }, { transform: 'none' }], spring(.7, .7), 250); if (dead) return; duck(4); sfx('roll'); hap(20); await anim(U, Array.from({ length: 17 }, (_, i) => ({ transform: `translateX(${(i % 2 ? 1 : -1) * (1 + i * .7)}px) rotate(${(i % 2 ? 1 : -1) * i * .12}deg) scale(${1 + i * .01})` })), { duration: 1500 }); if (dead) return; const M = $('.mid', el), f = document.createElement('div'); f.className = 'foot';
    if (gut) { U.classList.add('auf'); sfx('door'); await wait(reduced ? 0 : 650); if (dead) return; sfx('reveal'); hap(50); confetti(160); U.classList.add('raus'); await wait(reduced ? 0 : 900); M.children[0].textContent = 'Fall gelöst!'; M.children[1].innerHTML = `${n === 'Du' ? 'Du hast' : n + ' hat'} recht: ${satz(r.sol)}`; popIn([M.children[0], M.children[1]], 80); f.innerHTML = '<button class="btn" data-a="fin">Zur Siegerehrung</button>'; }
    else { sfx('thunder'); hap(60); const g = document.createElement('div'); g.className = 'gluh weiss'; el.append(g); anim(g, [{ opacity: 0 }, { opacity: .9, offset: .06 }, { opacity: .15, offset: .16 }, { opacity: .8, offset: .24 }, { opacity: 0 }], { duration: 1000 }).then(() => g.remove()); U.classList.add('zu'); const l = sieger(r); M.children[0].textContent = 'Falsch!'; M.children[1].innerHTML = `Mindestens eine Angabe stimmt nicht. ${n === 'Du' ? 'Du ermittelst nicht weiter, zeigst' : n + ' ermittelt nicht weiter, zeigt'} aber noch Karten.${l.length === 1 ? `<br><b>${esc(P(l[0]).name)}</b> ist als einzige Person noch im Rennen.` : ''}`; popIn([M.children[0], M.children[1]], 80); f.innerHTML = l.length ? '<button class="btn" data-a="next">Weiter</button>' : '<button class="btn" data-a="none">Umschlag öffnen</button>'; }
    await wait(500); if (dead) return; el.append(f); popIn([f]); })();
  const S1 = pick(FALL.schluss[r.sol[1]]).replaceAll('{w}', K(r.sol[0])[1]), extra = `<p class="cap">Was wirklich geschah</p><div class="grp"><div class="li" style="font-weight:500;line-height:1.4">${S1[0].toUpperCase() + S1.slice(1)}</div></div><p class="cap">Die Lösung</p><div class="kg big3" style="margin-bottom:14px">${r.sol.map(q => kcard(q)).join('')}</div>`, fin = p => { const net = NET.on; if (!net || NET.host) S.kri.run = null; save(); go('win', { cls: 'kri', extra, lobby: net, ...p }, 'fade'); };
  on(el, { fin: () => fin({ title: P(id).name, sub: 'hat den Fall gelöst', bild: `w_${kch(id)}` }), none: () => fin({ title: 'Ungelöst', sub: `${K(r.sol[0])[1]} ist entkommen`, bild: `w_${r.sol[0]}` }), next: async () => { await pop(); if (Q.length && !spielt) ablauf(Q.shift()); } });
  return () => { dead = true; };
} };

/* ---------- Start ---------- */
stack.push(build('menu')); nav.append(top().el); enter(top()); netzWieder();
{ const k = new URLSearchParams(location.search).get('k'); if (k && FREI) { history.replaceState(null, '', location.pathname); if (!(S.kri.net && S.kri.net.code === k.toUpperCase())) { S.kri.net = null; S.kri.run = null; NET.close(); save(); setTimeout(() => go('kriName', { code: k.toUpperCase().slice(0, 5) }, 'curtain'), 900); } else if (!kr()) setTimeout(() => go('kriLobby', {}, 'curtain'), 1500); } }
document.addEventListener('gesturestart', e => e.preventDefault());
/* übrige Bilder und Musik in Ruhe vorladen */
addEventListener('load', () => setTimeout(() => ['menu', ...FX.map(n => 's_' + n)].forEach(n => hol(n).catch(() => {})), 300));
addEventListener('load', () => setTimeout(() => ['wald', ...KRI.who.flatMap(k => ['f_' + k[0], 'w_' + k[0]]), ...KRI.room.map(k => 'r_' + k[0]), 'cover', 'bg_imp', 'bg_tab', 'bg_mis', 'bg_kri', 'bg_run', 'l0', 'l1', 's0', 's1', 'q0', 'q1', 'a0', 'a1', 'k0', 'trophy'].forEach(n => { new Image().src = `i/${n}.svg`; }) || (new Image().src = 'i/burg.webp'), 600));
}
