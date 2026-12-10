/* app.js – Vattenvägen. Vatten som lösningsmedel och transportör,
   kemi åk 7–9 (Lgr22 KE.7-9.1.3). Allt ritas i kod, ingen bildfil och ingen
   talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'glas') ritaGlas(w, h);
  else if (typ === 'vaxt') ritaVaxt(w, h);
  else ritaKropp(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: ett glas vatten där en sockerbit löses upp, plus sand och olja. */
function ritaGlas(w, h) {
  const bw = Math.min(w * 0.24, 190), bh = Math.min(h * 0.50, 230);
  const cx = w * 0.30, bas = h * 0.80, y = bas - bh;
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath();
  ctx.moveTo(cx - bw / 2, y); ctx.lineTo(cx + bw / 2, y);
  ctx.lineTo(cx + bw * 0.42, bas); ctx.lineTo(cx - bw * 0.42, bas);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#BFE0EE';
  ctx.beginPath();
  ctx.moveTo(cx - bw * 0.48, y + bh * 0.26);
  ctx.lineTo(cx + bw * 0.48, y + bh * 0.26);
  ctx.lineTo(cx + bw * 0.42, bas - 3); ctx.lineTo(cx - bw * 0.42, bas - 3);
  ctx.closePath(); ctx.fill();
  /* sockerbit som håller på att lösas upp */
  ctx.save();
  ctx.translate(cx - bw * 0.10, y + bh * 0.60);
  ctx.rotate(-0.18);
  ctx.fillStyle = 'rgba(255,255,255,.95)';
  ctx.beginPath(); ctx.roundRect(-bw * 0.15, -bw * 0.15, bw * 0.30, bw * 0.30, 5); ctx.fill();
  ctx.strokeStyle = '#9FB6C2'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.roundRect(-bw * 0.15, -bw * 0.15, bw * 0.30, bw * 0.30, 5); ctx.stroke();
  ctx.restore();
  /* partiklar som sprids i vattnet */
  ctx.fillStyle = '#FFFFFF';
  [[-0.26, 0.40], [-0.04, 0.34], [0.20, 0.42], [-0.18, 0.52], [0.08, 0.56],
   [0.28, 0.52], [-0.30, 0.66], [0.00, 0.70], [0.24, 0.68], [-0.12, 0.78], [0.14, 0.82]].forEach(function (p) {
    ctx.beginPath();
    ctx.arc(cx + p[0] * bw, y + p[1] * bh, Math.max(2.4, bw * 0.017), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - bw / 2, y); ctx.lineTo(cx - bw * 0.42, bas);
  ctx.lineTo(cx + bw * 0.42, bas); ctx.lineTo(cx + bw / 2, y);
  ctx.stroke();
  text('socker löses upp', cx, bas + 28, Math.min(w * 0.024, 19), '#2C2A26');

  /* höger: sand som sjunker och olja som flyter */
  const dx = w * 0.68, db = h * 0.72, dw = Math.min(w * 0.20, 150), dh = Math.min(h * 0.30, 130);
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  ctx.beginPath(); ctx.roundRect(dx - dw / 2, db - dh, dw, dh, 10); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(dx - dw / 2, db - dh, dw, dh, 10); ctx.stroke();
  ctx.fillStyle = '#BFE0EE';
  ctx.beginPath(); ctx.roundRect(dx - dw / 2 + 3, db - dh * 0.55, dw - 6, dh * 0.55 - 3, 8); ctx.fill();
  /* sand på botten */
  ctx.fillStyle = '#A98B55';
  ctx.beginPath();
  ctx.moveTo(dx - dw / 2 + 3, db - 3);
  ctx.quadraticCurveTo(dx, db - dh * 0.28, dx + dw / 2 - 3, db - 3);
  ctx.closePath(); ctx.fill();
  /* oljelager ovanpå */
  ctx.fillStyle = '#E8C547';
  ctx.beginPath(); ctx.roundRect(dx - dw / 2 + 6, db - dh * 0.62, dw - 12, dh * 0.07, 4); ctx.fill();
  ctx.fillStyle = '#2C2A26';
  ctx.font = '700 ' + Math.round(Math.min(w * 0.021, 17)) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('olja', dx, db - dh * 0.72);
  ctx.fillText('sand', dx, db - dh * 0.10);
  text('Vad löses i vatten?', w / 2, h * 0.12, Math.min(w * 0.030, 23), '#2C2A26');
}

/* Nivå 2: växt med rötter i mark, färgat vatten som stiger och avdunstar. */
function ritaVaxt(w, h) {
  const markY = h * 0.74, cx = w * 0.38;
  /* mark */
  ctx.fillStyle = '#C8A97E';
  ctx.fillRect(0, markY, w, h - markY);
  ctx.fillStyle = '#8C6E4A';
  ctx.fillRect(0, markY, w, 4);
  /* rötter */
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  [[-40, 34], [-14, 46], [16, 40], [44, 30]].forEach(function (r) {
    ctx.beginPath();
    ctx.moveTo(cx, markY);
    ctx.quadraticCurveTo(cx + r[0] * 0.5, markY + r[1] * 0.6, cx + r[0], markY + r[1]);
    ctx.stroke();
  });
  /* stjälk med färgat vatten */
  ctx.strokeStyle = '#7FB069'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(cx, markY + 4); ctx.lineTo(cx, h * 0.26); ctx.stroke();
  ctx.strokeStyle = '#D25555'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(cx, markY - 6); ctx.lineTo(cx, h * 0.30); ctx.stroke();
  /* löv */
  [[-1, h * 0.44, h * 0.12], [1, h * 0.36, h * 0.13], [-1, h * 0.30, h * 0.10]].forEach(function (l) {
    ctx.fillStyle = '#7FB069';
    ctx.beginPath();
    ctx.ellipse(cx + l[0] * w * 0.075, l[1], w * 0.085, l[2], l[0] * 0.35, 0, Math.PI * 2);
    ctx.fill();
  });
  /* pilar uppåt i stjälken */
  ctx.strokeStyle = '#D25555'; ctx.lineWidth = 2.6;
  for (let k = 0; k < 3; k += 1) {
    const yy = h * 0.66 - k * h * 0.12;
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.035, yy); ctx.lineTo(cx + w * 0.035, yy - h * 0.05);
    ctx.lineTo(cx + w * 0.022, yy - h * 0.035); ctx.moveTo(cx + w * 0.035, yy - h * 0.05);
    ctx.lineTo(cx + w * 0.048, yy - h * 0.035);
    ctx.stroke();
  }
  /* avdunstande droppar ovanför bladen */
  ctx.fillStyle = '#9CC8DE';
  [[0.0, -0.06], [0.03, -0.11], [-0.03, -0.14]].forEach(function (p) {
    const x = cx + p[0] * w, y = h * 0.22 + p[1] * h;
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.quadraticCurveTo(x + 7, y + 2, x, y + 7);
    ctx.quadraticCurveTo(x - 7, y + 2, x, y - 9);
    ctx.fill();
  });
  text('vatten avdunstar', cx + w * 0.02, h * 0.14, Math.min(w * 0.022, 18), '#6B6558');
  text('rötter tar upp vatten och mineraler', cx, h * 0.90, Math.min(w * 0.024, 19), '#3B3227');

  /* höger: glas med rött vatten och vit blomma som färgas */
  const gx = w * 0.76, gb = h * 0.80, gw = Math.min(w * 0.13, 92), gh = Math.min(h * 0.24, 110);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath();
  ctx.moveTo(gx - gw / 2, gb - gh); ctx.lineTo(gx + gw / 2, gb - gh);
  ctx.lineTo(gx + gw * 0.40, gb); ctx.lineTo(gx - gw * 0.40, gb);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E9A6A6';
  ctx.beginPath();
  ctx.moveTo(gx - gw * 0.46, gb - gh * 0.55); ctx.lineTo(gx + gw * 0.46, gb - gh * 0.55);
  ctx.lineTo(gx + gw * 0.40, gb - 2); ctx.lineTo(gx - gw * 0.40, gb - 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(gx - gw / 2, gb - gh); ctx.lineTo(gx - gw * 0.40, gb);
  ctx.lineTo(gx + gw * 0.40, gb); ctx.lineTo(gx + gw / 2, gb - gh);
  ctx.stroke();
  /* stjälk och blomma */
  ctx.strokeStyle = '#7FB069'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(gx, gb - gh); ctx.lineTo(gx, gb - gh - h * 0.14); ctx.stroke();
  for (let k = 0; k < 5; k += 1) {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = k === 0 ? '#E9A6A6' : '#F6E7E7';
    ctx.beginPath();
    ctx.ellipse(gx + Math.cos(a) * 12, gb - gh - h * 0.14 + Math.sin(a) * 12, 10, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#E8C547';
  ctx.beginPath(); ctx.arc(gx, gb - gh - h * 0.14, 5, 0, Math.PI * 2); ctx.fill();
  text('färgen följer med upp', gx, gb + 26, Math.min(w * 0.021, 17), '#2C2A26');
}

/* Nivå 3: kroppen – hjärta, blodkärl, njurar och svett. */
function ritaKropp(w, h) {
  const cx = w * 0.34, top = h * 0.18, hh = Math.min(h * 0.62, 300);
  /* kropp */
  ctx.fillStyle = '#F3D9C6';
  ctx.beginPath(); ctx.arc(cx, top + hh * 0.10, hh * 0.10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - hh * 0.15, top + hh * 0.22);
  ctx.quadraticCurveTo(cx - hh * 0.24, top + hh * 0.55, cx - hh * 0.17, top + hh * 0.92);
  ctx.lineTo(cx + hh * 0.17, top + hh * 0.92);
  ctx.quadraticCurveTo(cx + hh * 0.24, top + hh * 0.55, cx + hh * 0.15, top + hh * 0.22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#D8B49B'; ctx.lineWidth = 2; ctx.stroke();
  /* blodkärl */
  ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - hh * 0.12, top + hh * 0.30);
  ctx.quadraticCurveTo(cx, top + hh * 0.40, cx + hh * 0.12, top + hh * 0.34);
  ctx.moveTo(cx, top + hh * 0.40);
  ctx.quadraticCurveTo(cx - hh * 0.05, top + hh * 0.62, cx - hh * 0.10, top + hh * 0.84);
  ctx.moveTo(cx, top + hh * 0.42);
  ctx.quadraticCurveTo(cx + hh * 0.08, top + hh * 0.64, cx + hh * 0.11, top + hh * 0.84);
  ctx.stroke();
  /* hjärta */
  ctx.fillStyle = '#C0392B';
  const hx = cx, hy = top + hh * 0.34, hs = hh * 0.055;
  ctx.beginPath();
  ctx.moveTo(hx, hy + hs);
  ctx.bezierCurveTo(hx - hs * 1.8, hy - hs * 0.3, hx - hs * 0.8, hy - hs * 1.5, hx, hy - hs * 0.5);
  ctx.bezierCurveTo(hx + hs * 0.8, hy - hs * 1.5, hx + hs * 1.8, hy - hs * 0.3, hx, hy + hs);
  ctx.fill();
  /* njurar */
  ctx.fillStyle = '#A34A3F';
  [[-1, 0.62], [1, 0.62]].forEach(function (k) {
    ctx.beginPath();
    ctx.ellipse(cx + k[0] * hh * 0.075, top + hh * k[1], hh * 0.042, hh * 0.065, k[0] * 0.3, 0, Math.PI * 2);
    ctx.fill();
  });
  text('njurar', cx, top + hh * 0.74, Math.min(w * 0.020, 16), '#5C3A20');
  /* svettdroppar */
  ctx.fillStyle = '#7FB6CF';
  [[-0.20, 0.04], [-0.26, 0.12], [0.20, 0.06]].forEach(function (p) {
    const x = cx + p[0] * hh, y = top + p[1] * hh;
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.quadraticCurveTo(x + 6, y + 2, x, y + 6);
    ctx.quadraticCurveTo(x - 6, y + 2, x, y - 8);
    ctx.fill();
  });
  text('svett kyler', cx, top + hh * 0.02, Math.min(w * 0.020, 16), '#4A6B7C');

  /* höger: blodåder med syre och näring som färdas */
  const vx = w * 0.72, vy = h * 0.42, vh = Math.min(h * 0.44, 210);
  ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(vx - w * 0.06, vy + vh * 0.5);
  ctx.bezierCurveTo(vx - w * 0.10, vy, vx + w * 0.10, vy + vh * 0.2, vx + w * 0.06, vy - vh * 0.5);
  ctx.stroke();
  ctx.fillStyle = '#FFF3D6';
  [[-0.04, 0.36], [0.0, 0.14], [0.035, -0.10], [-0.02, -0.34]].forEach(function (p) {
    ctx.beginPath();
    ctx.arc(vx + p[0] * w, vy + p[1] * vh, 6, 0, Math.PI * 2); ctx.fill();
  });
  text('blodet bär syre och näring', vx, vy + vh * 0.5 + 30, Math.min(w * 0.021, 17), '#2C2A26');
  text('Vad gör vattnet i kroppen?', w / 2, h * 0.09, Math.min(w * 0.028, 22), '#2C2A26');
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () {
    if (!S.klar || $('#nastarad').hidden) return;
    $('#nastarad').hidden = true;
    stegaVidare();
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
