import Lenis from 'lenis';

const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const top = document.querySelector('[data-top]');
const btn = document.querySelector('[data-menu]');
const drops = [...document.querySelectorAll('[data-drop]')];
const wide = matchMedia('(min-width: 1080px)');

if (!still) {
  const lenis = new Lenis({ lerp: 0.12, anchors: true });
  window.lenis = lenis;
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

// menus
const openDrop = (d, on) => { d.classList.toggle('open', on); d.querySelector('button').setAttribute('aria-expanded', String(on)); top.classList.toggle('has-open', drops.some((x) => x.classList.contains('open'))); };
const closeAll = (but) => drops.forEach((d) => d !== but && openDrop(d, false));
drops.forEach((d) => {
  let t;
  d.addEventListener('pointerenter', (e) => { if (!wide.matches || e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => { closeAll(d); openDrop(d, true); }, 90); });
  d.addEventListener('pointerleave', (e) => { if (!wide.matches || e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => openDrop(d, false), 180); });
  d.querySelector('button').addEventListener('click', (e) => { const on = d.classList.contains('open'); if (wide.matches && on && e.detail) return; closeAll(d); openDrop(d, !on); });
  d.addEventListener('focusout', (e) => { if (wide.matches && !d.contains(e.relatedTarget)) openDrop(d, false); });
});
const menu = (on) => { btn.setAttribute('aria-expanded', String(on)); btn.textContent = on ? 'Close' : 'Menu'; root.classList.toggle('menu-open', on); on ? window.lenis?.stop() : window.lenis?.start(); if (!on) closeAll(); };
btn.addEventListener('click', () => menu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const d = drops.find((x) => x.classList.contains('open'));
  if (d) { openDrop(d, false); d.querySelector('button').focus(); } else if (root.classList.contains('menu-open')) { menu(false); btn.focus(); }
});
document.addEventListener('pointerdown', (e) => { if (wide.matches && !e.target.closest('[data-drop]')) closeAll(); });
wide.addEventListener('change', () => menu(false));

// page-top photo: the header turns solid once it has passed, and the photo drifts slightly
const head = document.querySelector('[data-head]');
if (head) {
  const pic = head.querySelector('.head-p');
  const f = () => { const y = scrollY; top.classList.toggle('solid', y > head.offsetHeight - 90); if (!still && y < innerHeight * 1.2) pic.style.translate = `0 ${(y * 0.22).toFixed(1)}px`; };
  addEventListener('scroll', f, { passive: true }); f();
}

// Until the form has a backend it hands the message to the visitor's email app.
document.querySelectorAll('[data-form]').forEach((form) => form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\n\n${d.msg}`;
  location.href = `mailto:support@acepro.in?subject=${encodeURIComponent('Website enquiry: ' + d.subject)}&body=${encodeURIComponent(body)}`;
  form.querySelector('[data-status]').textContent = 'Your email app should open with the message filled in. Press send there to finish. If nothing opened, call 022-26528671.';
}));
