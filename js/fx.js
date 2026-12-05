/* Animations and hover effects. Each one can be switched off here. */
{
const FX = {
  typewriter: true,    // home entries type themselves out on first visit
  photoReveal: true,   // home squares fade up one by one
  cursor: false,        // blinking block after "NOW"
  scrollReveal: true,  // case study sections slide up as they arrive
  squaresSwap: false,   // hovering a project swaps the three squares
  scramble: true,      // text shuffles briefly on hover
  follow: false,        // small preview follows the cursor
  swipe: true,          // new page slides in from the right
  rotate: true,         // title cycles through Designer, Developer, Content creator
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => [...r.querySelectorAll(s)];
const items = $('.it');
const sqImgs = $('.side .ph img');
let typing = false;

/* typewriter */
if (FX.typewriter && !reduce && items.length) {
  let seen = false;
  try { seen = sessionStorage.getItem('typed') === '1'; sessionStorage.setItem('typed', '1'); } catch (e) {}
  if (!seen) {
    typing = true;
    const lines = items.flatMap(it => {
      const r = it.getBoundingClientRect();
      it.style.minWidth = r.width + 'px'; it.style.minHeight = r.height + 'px';
      return $('span', it).map(s => { const t = s.textContent; s.textContent = ''; s.dataset.t = t; return s; });
    });
    let i = 0;
    const next = () => {
      if (i >= lines.length) { typing = false; items.forEach(it => { it.style.minWidth = ''; it.style.minHeight = ''; }); addCursor(); return; }
      const s = lines[i], t = s.dataset.t; let k = 0;
      const step = () => {
        k += 2; s.textContent = t.slice(0, k);
        if (k < t.length) setTimeout(step, 14); else { i++; setTimeout(next, 60); }
      };
      step();
    };
    setTimeout(next, 250);
  } else addCursor();
} else addCursor();

/* blinking cursor */
function addCursor() {
  if (!FX.cursor) return;
  $('.it span').forEach(s => { if (/NOW\s*$/.test(s.textContent) && !s.querySelector('.cur')) s.insertAdjacentHTML('beforeend', '<i class="cur" aria-hidden="true"></i>'); });
}

/* photo reveal */
if (FX.photoReveal && !reduce) $('.side .ph').forEach((p, k) => { p.style.animationDelay = (0.35 + k * 0.18) + 's'; p.classList.add('rise'); });

/* scroll reveal */
if (FX.scrollReveal && !reduce && 'IntersectionObserver' in window) {
  const els = $('.sec, .cs-head + .fig, .arc .e');
  els.forEach(e => e.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

/* squares swap */
if (FX.squaresSwap && sqImgs.length) {
  const orig = sqImgs.map(i => i.getAttribute('src'));
  const set = list => sqImgs.forEach((img, k) => { if (img.getAttribute('src') === list[k]) return; img.classList.add('fade'); setTimeout(() => { img.src = list[k]; img.classList.remove('fade'); }, 140); });
  items.forEach(it => {
    const imgs = (it.dataset.imgs || '').split(' ').filter(Boolean).map(f => 'images/' + f);
    if (!imgs.length) return;
    imgs.forEach(src => { const p = new Image(); p.src = src; });
    it.addEventListener('mouseenter', () => { document.body.classList.add('swapping'); set(imgs); });
    it.addEventListener('mouseleave', () => { document.body.classList.remove('swapping'); set(orig); });
  });
}

/* letter scramble */
if (FX.scramble && !reduce && fine) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/-+';
  const scramble = el => {
    if (typing || el.dataset.busy) return;
    const targets = el.matches('.it') ? $('span', el) : [el];
    el.dataset.busy = '1';
    const orig = targets.map(t => t.firstChild && t.firstChild.nodeType === 3 ? t.firstChild.textContent : null);
    let f = 0;
    const tick = () => {
      f++;
      targets.forEach((t, k) => {
        const o = orig[k]; if (o == null) return;
        t.firstChild.textContent = [...o].map((c, i) => c === ' ' || i < f ? c : chars[(Math.random() * chars.length) | 0]).join('');
      });
      if (f < Math.max(...orig.map(o => o ? o.length : 0))) setTimeout(tick, 26);
      else { targets.forEach((t, k) => { if (orig[k] != null) t.firstChild.textContent = orig[k]; }); delete el.dataset.busy; }
    };
    tick();
  };
  items.forEach(it => it.addEventListener('mouseenter', () => scramble(it)));
  $('.arc a.e b').forEach(b => b.closest('a').addEventListener('mouseenter', () => scramble(b)));
}

/* preview follows the cursor */
if (FX.follow && fine) {
  const box = document.createElement('div'); box.className = 'follow'; box.setAttribute('aria-hidden', 'true');
  const im = document.createElement('img'); im.alt = ''; document.body.appendChild(box);
  let x = 0, y = 0, cx = 0, cy = 0, on = false, raf = 0;
  const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; box.style.transform = `translate(${cx + 18}px, ${cy + 18}px)`; if (on || Math.abs(x - cx) > .5) raf = requestAnimationFrame(loop); else raf = 0; };
  const bind = (el, src) => {
    el.addEventListener('mouseenter', e => { if (!im.parentNode) box.appendChild(im); im.src = src; x = cx = e.clientX; y = cy = e.clientY; on = true; box.classList.add('on'); if (!raf) loop(); });
    el.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; if (!raf) loop(); });
    el.addEventListener('mouseleave', () => { on = false; box.classList.remove('on'); });
  };
  items.forEach(it => { const f = (it.dataset.imgs || '').split(' ')[0]; if (f) bind(it, 'images/' + f); });
  $('.arc a.e[data-preview]').forEach(a => bind(a, a.dataset.preview));
}

/* swipe between pages: one coloured band sweeps across and reveals the new page */
if (FX.swipe && !reduce) {
  if (document.documentElement.classList.contains('swipein')) {
    const band = document.createElement('div'); band.className = 'band-swipe'; band.setAttribute('aria-hidden', 'true');
    document.documentElement.appendChild(band);
    setTimeout(() => { band.remove(); document.documentElement.classList.remove('swipein'); }, 900);
  }
  try { sessionStorage.removeItem('swipe'); } catch (e) {}
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href'); if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href)) return;
    try { sessionStorage.setItem('swipe', '1'); } catch (_) {}
  });
}
/* rotating title */
const rot = document.querySelector('.rot');
if (FX.rotate && rot && !reduce) {
  const words = rot.dataset.words.split('|'); let w = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  (async () => {
    await wait(2600);
    for (;;) {
      rot.classList.add('typing');
      const cur = words[w];
      for (let k = cur.length; k >= 0; k--) { rot.textContent = cur.slice(0, k); await wait(45); }
      w = (w + 1) % words.length; const nx = words[w];
      for (let k = 1; k <= nx.length; k++) { rot.textContent = nx.slice(0, k); await wait(70); }
      rot.classList.remove('typing');
      await wait(2200);
    }
  })();
}
}
