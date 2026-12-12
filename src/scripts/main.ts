// Presentation only. Every word on the page is already in the HTML.
const root = document.documentElement;
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;

/* boot sequence: skippable on any input */
if (root.classList.contains('boot')) {
  const skip = () => {
    root.classList.add('boot-skip');
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => removeEventListener(e, skip));
  };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => addEventListener(e, skip, { passive: true, once: true }));
  setTimeout(() => root.classList.remove('boot'), 2600);
}

/* count-up: 0 → final, then the original text is restored exactly */
if (motionOK && root.classList.contains('boot')) {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const final = el.textContent ?? '';
    const target = Number(el.dataset.count);
    const suffix = final.replace(/^[\d.,]+/, '');
    if (!target) return;
    el.setAttribute('aria-label', final);
    const start = performance.now() + 850, dur = 700;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / dur));
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = k >= 1 ? final : `${Math.round(target * eased)}${suffix}`;
      if (k < 1 && !root.classList.contains('boot-skip')) requestAnimationFrame(tick);
      else el.textContent = final;
    };
    requestAnimationFrame(tick);
  });
}

/* typewriter section titles, once */
const titles = document.querySelectorAll<HTMLElement>('.sec-title');
if (motionOK && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('typed'); io.unobserve(e.target); }
  }, { threshold: 0.6 });
  titles.forEach((t) => io.observe(t));
} else titles.forEach((t) => t.classList.add('typed'));

/* timeline dots light at 40% of the viewport */
const rows = document.querySelectorAll<HTMLElement>('.timeline li');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('lit'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -60% 0px' });
  rows.forEach((r) => io.observe(r));
}

/* nav: background after scroll, current section highlight */
const nav = document.querySelector<HTMLElement>('.nav');
const onScroll = () => nav?.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const navLinks = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>('[data-nav]').forEach((a) => navLinks.set(a.dataset.nav!, a));
if (location.pathname.startsWith('/writing')) navLinks.get('writing')?.setAttribute('aria-current', 'true');
const sections = ['work', 'writing', 'hire'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
if (sections.length) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = navLinks.get(e.target.id);
      if (!link) continue;
      if (e.isIntersecting) { navLinks.forEach((l) => l.removeAttribute('aria-current')); link.setAttribute('aria-current', 'true'); }
      else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* copy email */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy!;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'copied';
      if (status) status.textContent = 'Copied';
    } catch {
      // fallback: select the address so it can be copied by hand
      const link = btn.parentElement?.parentElement?.querySelector('a[href^="mailto:"]') ?? btn.parentElement?.querySelector('a[href^="mailto:"]');
      if (link) { const r = document.createRange(); r.selectNodeContents(link); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      if (status) status.textContent = 'Address selected. Press copy.';
    }
    setTimeout(() => { btn.textContent = label; if (status) status.textContent = ''; }, 2000);
  });
});

/* work filter */
const chips = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const cards = document.querySelectorAll<HTMLElement>('[data-work] .wcard');
const fstatus = document.querySelector<HTMLElement>('[data-filter-status]');
chips.forEach((chip) => chip.addEventListener('click', () => {
  const f = chip.dataset.filter!;
  const apply = () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let n = 0;
    cards.forEach((card) => {
      const show = f === 'all' || card.dataset.tags!.split(' ').includes(f);
      card.hidden = !show;
      if (show) n++;
    });
    if (fstatus) fstatus.textContent = `${n} project${n === 1 ? '' : 's'} shown`;
  };
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (motionOK && d.startViewTransition) d.startViewTransition(apply);
  else apply();
}));
