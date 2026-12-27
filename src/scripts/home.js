const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);
const top = $('[data-top]');

// 1. The crossing: one bridge, dusk to morning
const cross = $('[data-cross]'), sky = $('[data-sky]'), am = sky.querySelector('.am'), shade = $('[data-shade]'), a = $('[data-a]'), b = $('[data-b]');
const show = (el, o) => { el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.02 ? 'hidden' : 'visible'; };

// 2. Product photos drift inside their frames
const drifts = [...document.querySelectorAll('[data-drift]')];

// 3. Allocation: scroll steps through the strategies, a click jumps to one
const al = $('[data-al]'), data = JSON.parse($('[data-json]').textContent), tabs = [...al.querySelectorAll('[data-tab]')], more = $('[data-more]');
const plot = al.querySelector('.plot'), names = al.querySelector('.names');
const most = Math.max(...data.map((d) => d.b.length));
while (plot.querySelectorAll('.col').length < most) { plot.append(plot.querySelector('.col').cloneNode(true)); names.append(names.firstElementChild.cloneNode()); }
const cols = [...plot.querySelectorAll('.col')], labs = [...names.children];
let now = -1;
const pick = (i) => {
  if (i === now) return; now = i;
  const bars = data[i].b, n = bars.length, gap = 4, w = Math.min(23.4, (78 - gap * (n - 1)) / n);
  cols.forEach((c, k) => {
    const on = k < n, x = Math.min(k, n) * (w + gap);
    for (const el of [c, labs[k]]) { el.style.setProperty('--x', x); el.style.setProperty('--w', w); el.style.opacity = on ? 1 : 0; }
    c.style.setProperty('--h', on ? bars[k][1] : 0);
    if (on) { c.querySelector('.val').textContent = bars[k][1] + '%'; labs[k].textContent = bars[k][0]; }
  });
  tabs.forEach((t, k) => t.setAttribute('aria-pressed', String(k === i)));
  more.textContent = 'Read about ' + data[i].n; more.href = data[i].u;
};
const pinQ = matchMedia('(min-width: 900px) and (min-height: 660px)');
const setPin = () => al.classList.toggle('pin', pinQ.matches && !still);
setPin(); pinQ.addEventListener('change', setPin);
tabs.forEach((t, i) => t.addEventListener('click', () => {
  if (!al.classList.contains('pin')) return pick(i);
  const y = al.offsetTop + ((i + 0.5) / data.length) * (al.offsetHeight - innerHeight);
  window.lenis ? window.lenis.scrollTo(y, { duration: 0.8 }) : scrollTo(0, y);
}));
pick(0);

const frame = () => {
  const y = scrollY, vh = innerHeight;
  const span = cross.offsetHeight - vh, p = clamp(y / span);
  if (y < cross.offsetHeight + 50) {
    const m = still ? (p > 0.45 ? 1 : 0) : ease(clamp((p - 0.16) / 0.5));
    if (!still) sky.style.transform = `scale(${(1 + 0.1 * p).toFixed(4)})`;
    am.style.setProperty('--e', (m * 142).toFixed(2) + '%');
    shade.style.opacity = (1 - clamp(m * 1.25)).toFixed(3);
    show(a, still ? 1 - m : 1 - clamp((p - 0.14) / 0.16)); show(b, still ? m : clamp((p - 0.62) / 0.14));
    a.style.translate = still ? '' : `0 ${(-60 * clamp((p - 0.14) / 0.16)).toFixed(1)}px`;
    top.classList.toggle('ink-r', m > 0.3); top.classList.toggle('ink-l', m > 0.56);
  }
  top.classList.toggle('solid', y > cross.offsetHeight - 90);
  if (!still) for (const d of drifts) { const r = d.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) d.firstElementChild.style.translate = `0 ${(((r.top + r.height / 2 - vh / 2) / vh) * -6).toFixed(2)}%`; }
  if (al.classList.contains('pin')) { const q = clamp((y - al.offsetTop) / (al.offsetHeight - vh)); pick(Math.min(data.length - 1, Math.floor(q * data.length))); }
};
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); }); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); frame();
