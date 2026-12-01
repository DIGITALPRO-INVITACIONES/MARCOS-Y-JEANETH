{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- UBICACIONES (pega aquí los enlaces de Google Maps) ---------- */
const LINK_IGLESIA = 'https://www.google.com/maps/search/?api=1&query=Iglesia+San+Lorenzo+Colcapirhua+Cochabamba';
const LINK_DOMICILIO = 'https://maps.app.goo.gl/VgJUBXq83Qu7DQ9W6';
$('#map-iglesia').href = LINK_IGLESIA;
if (LINK_DOMICILIO) { const b = $('#map-domicilio'); b.href = LINK_DOMICILIO; b.hidden = false; }

/* pedir ubicación por WhatsApp */
$$('.ask-loc').forEach(a => a.href = `https://wa.me/${a.dataset.num}?text=` + encodeURIComponent('¡Hola! ¿Me podrían enviar la ubicación del domicilio para la recepción de la boda de Marcos y Jeaneth? Gracias.'));

/* ---------- MÚSICA ---------- */
const music = $('#music'), musicBtn = $('#music-toggle');
let musicWanted = false;
const musicState = () => {
  const on = !music.paused;
  musicBtn.setAttribute('aria-pressed', String(on));
  musicBtn.setAttribute('aria-label', on ? 'Pausar música' : 'Reproducir música');
};
music.addEventListener('play', musicState); music.addEventListener('pause', musicState);
musicBtn.addEventListener('click', () => {
  if (music.paused) { musicWanted = true; music.play().catch(musicState); } else { musicWanted = false; music.pause(); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) music.pause(); else if (musicWanted) music.play().catch(musicState);
});

/* ---------- ANIMACIONES ---------- */
const animBtn = $('#anim-toggle');
let animOn = !reduced;
const animState = () => {
  document.body.classList.toggle('still', !animOn);
  animBtn.setAttribute('aria-pressed', String(animOn));
  animBtn.setAttribute('aria-label', animOn ? 'Pausar animaciones' : 'Reanudar animaciones');
};
animBtn.addEventListener('click', () => { animOn = !animOn; animState(); });

const petalColors = ['#f6c4cf', '#e9a3b2', '#fde4ea', '#f9cdb6', '#ffffff', '#f2adbb'];
const petalos = $('#petalos');
for (let i = 0; i < 18; i++) {
  const el = document.createElement('i');
  el.style.cssText = `--x:${Math.random() * 100}%;--s:${12 + Math.random() * 10}px;--c:${petalColors[i % petalColors.length]};--d:${13 + Math.random() * 12}s;--delay:-${Math.random() * 25}s;--drift:${-70 + Math.random() * 140}px;--r:${260 + Math.random() * 480}deg`;
  petalos.append(el);
}

/* palomas que cruzan la pantalla */
const cielo = $('#cielo'), NS = 'http://www.w3.org/2000/svg';
function launchDove() {
  if (!animOn || document.hidden || !$('#cover').hidden) return;
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 140 100'); s.setAttribute('class', 'flyer' + (Math.random() < .5 ? ' rev' : ''));
  const u = document.createElementNS(NS, 'use'); u.setAttribute('href', '#paloma'); s.append(u);
  s.style.setProperty('--y', (8 + Math.random() * 55) + 'vh');
  s.style.setProperty('--w', (48 + Math.random() * 40) + 'px');
  s.style.setProperty('--t', (11 + Math.random() * 6) + 's');
  s.addEventListener('animationend', () => s.remove());
  cielo.append(s);
}
setInterval(launchDove, 9000);

/* ---------- NOMBRES LETRA POR LETRA ---------- */
let idx = 0;
$$('.names .n').forEach(el => {
  const t = el.textContent; el.textContent = '';
  [...t].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', idx++); s.textContent = ch; el.append(s); });
});
$('.names').setAttribute('aria-label', 'Marcos y Jeaneth');

/* ---------- ENTRADA DE SECCIONES ---------- */
$$('.reveal').forEach(sec => [...sec.children].forEach((c, i) => c.style.setProperty('--d', (i * .1).toFixed(2) + 's')));
const observer = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
}), { threshold: .08 });

/* ---------- ABRIR: el corazón ---------- */
let opened = false;
function openInvitation() {
  if (opened) return; opened = true;
  musicWanted = true; music.play().catch(musicState);
  // estallido de pétalos y destellos dorados desde el corazón
  const burst = $('#burst'), r = $('#open').getBoundingClientRect();
  burst.style.setProperty('--cx', (r.left + r.width / 2) + 'px');
  const cols = ['#e9cf8a', '#b8903a', '#f6c4cf', '#e9a3b2', '#ffffff'];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220;
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--c:${cols[i % cols.length]};--tx:${Math.cos(a) * d}px;--ty:${Math.sin(a) * d}px;--r:${Math.random() * 540}deg;--br:${i % 2 ? '70% 10% 70% 10%' : '50%'}`;
    burst.append(p);
  }
  $('#cover').classList.add('opening');
  setTimeout(() => $('#cover').classList.add('leaving'), reduced ? 50 : 1500);
  setTimeout(() => {
    $('#cover').hidden = true; $('#invitation').hidden = false; $('#controls').hidden = false;
    document.body.classList.add('entered'); animState();
    window.scrollTo(0, 0); $('.names').focus({ preventScroll: true });
    $$('.reveal').forEach(s => observer.observe(s));
    setTimeout(launchDove, 1200);
  }, reduced ? 200 : 2300);
}
$('#open').addEventListener('click', openInvitation);

/* ---------- CALENDARIO (diciembre 2026 empieza en martes) ---------- */
const cal = $('#cal-days');
for (let d = 0; d <= 31; d++) {
  const s = document.createElement('span'); s.style.setProperty('--i', d);
  if (d > 0) { s.textContent = d; if (d % 7 === 6) s.classList.add('sun'); if (d === 5) s.classList.add('chosen'); }
  cal.append(s);
}

/* ---------- CUENTA REGRESIVA ---------- */
const target = new Date('2026-12-05T13:30:00-04:00').getTime();
const units = [['days', 86400000], ['hours', 3600000], ['minutes', 60000], ['seconds', 1000]];
function count() {
  let n = target - Date.now();
  if (n <= 0) { $('#countdown').hidden = true; $('#today').hidden = false; return; }
  units.forEach(([id, ms]) => {
    const el = document.getElementById(id), v = String(Math.floor(n / ms)).padStart(2, '0'); n %= ms;
    if (el.textContent !== v) { el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
  });
}
count(); setInterval(count, 1000);

/* ---------- FOTOS AMPLIABLES ---------- */
const box = $('#lightbox');
$$('[data-full]').forEach(b => b.addEventListener('click', () => {
  const img = $('#lb-img'); img.src = b.dataset.full; img.alt = b.querySelector('img').alt; box.showModal();
}));
$('.close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });

/* ---------- CONFIRMACIÓN ---------- */
$('#rsvp').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#guest').value.trim(), people = $('#people').value;
  let msg = '¡Hola! ' + (name ? `Soy ${name}. ` : '') + 'Confirmo mi asistencia a la boda de Marcos y Jeaneth el sábado 5 de diciembre de 2026.';
  msg += people === '1' ? ' Asistiré 1 persona.' : ` Asistiremos ${people} personas.`;
  window.open('https://wa.me/59179731686?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});
}
