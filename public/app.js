/* app.js – Mekanismen. Kugghjul, remmar, kedjor och spakar som överför och
   förstärker krafter, teknik åk 4–6 (Lgr22 TK.4-6.2.2). Allt ritas i kod,
   ingen bildfil och ingen talsyntes – bara förinspelade mp3 via window.__rost. */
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
  if (typ === 'kugghjul') ritaKugghjul(w, h);
  else if (typ === 'rem') ritaRem(w, h);
  else ritaKraft(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Ett kugghjul med tänder, nav och en tydlig eker så rotation syns. */
function kugghjul(cx, cy, r, n, farg, farg2) {
  const yttre = r, inre = r * 0.80, steg = Math.PI * 2 / n;
  ctx.beginPath();
  for (let k = 0; k < n; k++) {
    const a = k * steg - Math.PI / 2;
    const punkter = [[inre, a], [yttre, a + steg * 0.22], [yttre, a + steg * 0.44], [inre, a + steg * 0.66]];
    punkter.forEach(function (p, j) {
      const x = cx + Math.cos(p[1]) * p[0], y = cy + Math.sin(p[1]) * p[0];
      if (k === 0 && j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
  }
  ctx.closePath();
  ctx.fillStyle = farg; ctx.fill();
  ctx.strokeStyle = farg2 || '#8A6A3A'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
  ctx.fillStyle = farg2 || '#C9A15E'; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = '#FBF7EF'; ctx.fill();
  /* eker */
  ctx.strokeStyle = farg2 || '#8A6A3A'; ctx.lineWidth = Math.max(2, r * 0.07);
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r * 0.14, cy + Math.sin(a) * r * 0.14);
    ctx.lineTo(cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44);
    ctx.stroke();
  }
}

/* Bågformad pil runt ett hjul: riktning 1 = medsols, -1 = motsols. */
function pil(cx, cy, r, riktning, farg) {
  const a0 = riktning > 0 ? -Math.PI * 0.78 : Math.PI * 1.22;
  const a1 = a0 + riktning * Math.PI * 0.52;
  ctx.strokeStyle = farg || '#D9534F'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, riktning < 0); ctx.stroke();
  const slut = a1, hx = cx + Math.cos(slut) * r, hy = cy + Math.sin(slut) * r;
  const vinkel = slut + riktning * Math.PI / 2;
  ctx.fillStyle = farg || '#D9534F';
  ctx.beginPath();
  ctx.moveTo(hx + Math.cos(vinkel) * 12, hy + Math.sin(vinkel) * 12);
  ctx.lineTo(hx + Math.cos(vinkel + 2.5) * 10, hy + Math.sin(vinkel + 2.5) * 10);
  ctx.lineTo(hx + Math.cos(vinkel - 2.5) * 10, hy + Math.sin(vinkel - 2.5) * 10);
  ctx.closePath(); ctx.fill();
}

function fragaFraga(t, w, h) { text(t, w / 2, h * 0.09, Math.min(w * 0.026, 20), '#2C2A26'); }

/* Nivå 1: kugghjul i rad. Antal hjul och storlekar följer frågan. */
function ritaKugghjul(w, h) {
  const cy = h * 0.55, r = Math.min(w * 0.11, h * 0.26);
  const i = S.i;
  if (i === 4) {
    /* stort hjul 30 kuggar och litet 10, i ingrepp */
    const stor = Math.min(w * 0.19, h * 0.34), liten = stor / 3;
    const cx1 = w * 0.34, cx2 = cx1 + stor * 0.80 + liten * 0.80;
    kugghjul(cx1, cy, stor, 30, '#E0B072', '#A97B34');
    kugghjul(cx2, cy, liten, 10, '#8FB3D9', '#4E7CA8');
    text('30 kuggar', cx1, cy + stor + 26, Math.min(w * 0.020, 17), '#7A5A20');
    text('10 kuggar', cx2, cy + liten + 30, Math.min(w * 0.020, 17), '#33587F');
    pil(cx1, cy, stor * 0.72, 1, '#D9534F');
    text('?', cx2, cy, Math.min(liten * 0.9, 40), '#33587F');
    fragaFraga('Stort hjul driver litet hjul', w, h);
    return;
  }
  const antal = i === 0 ? 2 : i === 1 ? 3 : i === 2 ? 4 : 2;
  const mellan = r * 1.72;
  const start = w / 2 - (antal - 1) * mellan / 2;
  const farg = ['#E0B072', '#8FB3D9', '#B8D48A', '#E8B4C8'];
  for (let k = 0; k < antal; k++) {
    kugghjul(start + k * mellan, cy, r, 14, farg[k % farg.length], '#8A7A5A');
  }
  pil(start, cy, r * 0.74, 1, '#D9534F');
  const sista = start + (antal - 1) * mellan;
  if (antal > 1) text('?', sista, cy, Math.min(r * 0.9, 42), '#5C5346');
  fragaFraga(i === 3 ? 'Två hjul i ingrepp' : antal + ' kugghjul i rad', w, h);
}

/* Nivå 2: rak rem, korsad rem, kedja och liten skiva som driver stor. */
function ritaRem(w, h) {
  const i = S.i, cy = h * 0.55;
  const r = Math.min(w * 0.105, h * 0.24);
  if (i === 4) {
    const liten = r * 0.62, stor = r * 1.35;
    const cx1 = w * 0.30, cx2 = w * 0.70;
    remBand(cx1, cy, liten, cx2, cy, stor, false);
    kugghjul(cx1, cy, liten, 12, '#8FB3D9', '#4E7CA8');
    kugghjul(cx2, cy, stor, 26, '#E0B072', '#A97B34');
    pil(cx1, cy, liten * 0.8, 1, '#D9534F');
    text('liten', cx1, cy + liten + 26, Math.min(w * 0.019, 16), '#33587F');
    text('stor', cx2, cy + stor + 26, Math.min(w * 0.019, 16), '#7A5A20');
    fragaFraga('Liten skiva driver stor skiva', w, h);
    return;
  }
  const cx1 = w * 0.30, cx2 = w * 0.70;
  const korsad = i === 1;
  remBand(cx1, cy, r, cx2, cy, r, korsad);
  if (i >= 2) {
    /* kedja: två drev med tänder och en kedjelinje */
    kugghjul(cx1, cy, r, 12, '#B9B2A4', '#6E675B');
    kugghjul(cx2, cy, r * 0.78, 10, '#B9B2A4', '#6E675B');
    kedja(cx1, cy, r, cx2, cy, r * 0.78);
  } else {
    kugghjul(cx1, cy, r, 18, '#8FB3D9', '#4E7CA8');
    kugghjul(cx2, cy, r, 18, '#8FB3D9', '#4E7CA8');
  }
  pil(cx1, cy, r * 0.74, 1, '#D9534F');
  text('?', cx2, cy, Math.min(r * 0.9, 40), '#5C5346');
  fragaFraga(i === 0 ? 'Rak rem' : i === 1 ? 'Korsad rem' : 'Kedja mellan två drev', w, h);
}

function remBand(x1, y1, r1, x2, y2, r2, korsad) {
  ctx.strokeStyle = '#4A4A4A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  if (korsad) {
    ctx.beginPath();
    ctx.moveTo(x1 - r1 * 0.55, y1 - r1 * 0.84); ctx.lineTo(x2 + r2 * 0.55, y2 + r2 * 0.84);
    ctx.moveTo(x1 - r1 * 0.55, y1 + r1 * 0.84); ctx.lineTo(x2 + r2 * 0.55, y2 - r2 * 0.84);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(x1, y1 - r1); ctx.lineTo(x2, y2 - r2);
    ctx.moveTo(x1, y1 + r1); ctx.lineTo(x2, y2 + r2);
    ctx.stroke();
  }
}

function kedja(x1, y1, r1, x2, y2, r2) {
  ctx.strokeStyle = '#3F3A33'; ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1 - r1); ctx.lineTo(x2, y2 - r2);
  ctx.moveTo(x1, y1 + r1); ctx.lineTo(x2, y2 + r2);
  ctx.stroke();
  ctx.fillStyle = '#3F3A33';
  for (let t = 0.08; t < 0.95; t += 0.11) {
    [y1 - r1, y1 + r1].forEach(function (yy) {
      const y2b = yy === y1 - r1 ? y2 - r2 : y2 + r2;
      ctx.beginPath();
      ctx.arc(x1 + (x2 - x1) * t, yy + (y2b - yy) * t, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

/* Nivå 3: spett med sten, fast rulle och rörlig rulle. */
function ritaKraft(w, h) {
  const i = S.i;
  if (i <= 1) {
    /* spett: stöd nära stenen, handen längst ut */
    const bas = h * 0.78, cx = w * 0.46, spann = Math.min(w * 0.62, 520);
    ctx.fillStyle = '#C9A15E';
    ctx.beginPath(); ctx.roundRect(cx - spann / 2, bas - 12, spann, 16, 6); ctx.fill();
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2; ctx.stroke();
    /* stöd */
    const stod = cx - spann * 0.16;
    ctx.fillStyle = '#7A6A55';
    ctx.beginPath(); ctx.moveTo(stod, bas + 4); ctx.lineTo(stod - 26, bas + 62); ctx.lineTo(stod + 26, bas + 62); ctx.closePath(); ctx.fill();
    /* sten */
    ctx.fillStyle = '#9A9A9A';
    ctx.beginPath(); ctx.ellipse(cx - spann * 0.40, bas - 44, 34, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6E6E6E'; ctx.lineWidth = 2; ctx.stroke();
    /* handen längst ut */
    const hand = cx + spann * 0.46;
    ctx.fillStyle = '#E7A98F';
    ctx.beginPath(); ctx.arc(hand, bas - 22, 15, 0, Math.PI * 2); ctx.fill();
    /* kraftpil nedåt */
    ctx.strokeStyle = '#D9534F'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hand, bas - 76); ctx.lineTo(hand, bas - 40); ctx.stroke();
    ctx.fillStyle = '#D9534F';
    ctx.beginPath(); ctx.moveTo(hand, bas - 30); ctx.lineTo(hand - 9, bas - 46); ctx.lineTo(hand + 9, bas - 46); ctx.closePath(); ctx.fill();
    text('?', hand, bas - 100, Math.min(w * 0.034, 26), '#8A6A3A');
    text('stöd', stod, bas + 82, Math.min(w * 0.018, 15), '#6B6558');
    text('sten', cx - spann * 0.40, bas - 88, Math.min(w * 0.018, 15), '#5C5346');
    fragaFraga('Ett spett och en tung sten', w, h);
    return;
  }
  if (i === 2) {
    /* fast rulle i taket */
    const cx = w * 0.46, topp = h * 0.20, r = Math.min(w * 0.07, h * 0.15);
    ctx.fillStyle = '#8A7A5A';
    ctx.beginPath(); ctx.roundRect(cx - 90, topp - 14, 180, 12, 4); ctx.fill();
    kugghjul(cx, topp + r, r, 16, '#B9B2A4', '#6E675B');
    ctx.strokeStyle = '#3F3A33'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - r, topp + r); ctx.lineTo(cx - r, h * 0.74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + r, topp + r); ctx.lineTo(cx + r, h * 0.52); ctx.stroke();
    /* låda */
    ctx.fillStyle = '#C9A15E';
    ctx.beginPath(); ctx.roundRect(cx - r - 40, h * 0.74, 80, 60, 6); ctx.fill();
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2; ctx.stroke();
    /* hand som drar nedåt */
    ctx.fillStyle = '#E7A98F';
    ctx.beginPath(); ctx.arc(cx + r, h * 0.56, 13, 0, Math.PI * 2); ctx.fill();
    text('?', cx + r + 44, h * 0.52, Math.min(w * 0.030, 24), '#8A6A3A');
    fragaFraga('En fast rulle i taket', w, h);
    return;
  }
  if (i === 3) {
    /* rörlig rulle: repet går upp till taket, rullen bär lådan */
    const cx = w * 0.46, topp = h * 0.18, r = Math.min(w * 0.065, h * 0.14), ry = h * 0.56;
    ctx.fillStyle = '#8A7A5A';
    ctx.beginPath(); ctx.roundRect(cx - 100, topp - 14, 200, 12, 4); ctx.fill();
    kugghjul(cx, ry, r, 16, '#B9B2A4', '#6E675B');
    ctx.strokeStyle = '#3F3A33'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - r, ry); ctx.lineTo(cx - r, topp); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + r, ry); ctx.lineTo(cx + r, topp - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + r, topp - 6); ctx.lineTo(cx + r + 90, topp - 6); ctx.stroke();
    ctx.fillStyle = '#C9A15E';
    ctx.beginPath(); ctx.roundRect(cx - 34, ry + r + 8, 68, 54, 6); ctx.fill();
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#E7A98F';
    ctx.beginPath(); ctx.arc(cx + r + 90, topp + 16, 13, 0, Math.PI * 2); ctx.fill();
    text('?', cx + r + 90, topp - 34, Math.min(w * 0.030, 24), '#8A6A3A');
    text('två rep', cx, ry + r + 84, Math.min(w * 0.018, 15), '#5C5346');
    fragaFraga('En rörlig rulle med två rep', w, h);
    return;
  }
  /* litet kugghjul driver stort */
  const liten = Math.min(w * 0.075, h * 0.17), stor = liten * 2.4;
  const cx1 = w * 0.32, cx2 = cx1 + liten * 0.82 + stor * 0.82;
  kugghjul(cx1, cy0(h), liten, 10, '#8FB3D9', '#4E7CA8');
  kugghjul(cx2, cy0(h), stor, 24, '#E0B072', '#A97B34');
  pil(cx1, cy0(h), liten * 0.8, 1, '#D9534F');
  text('litet', cx1, cy0(h) + liten + 24, Math.min(w * 0.018, 15), '#33587F');
  text('stort', cx2, cy0(h) + stor + 24, Math.min(w * 0.018, 15), '#7A5A20');
  fragaFraga('Litet kugghjul driver stort', w, h);
}
function cy0(h) { return h * 0.52; }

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
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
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
