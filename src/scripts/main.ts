// Presentation only. Every word on the page is already in the HTML.
const root = document.documentElement;
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const io = (els: NodeListOf<Element> | Element[], fn: (el: Element) => void, opts: IntersectionObserverInit) => {
  if (!('IntersectionObserver' in window)) return els.forEach(fn);
  const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } }), opts);
  els.forEach((el) => o.observe(el));
};

/* boot: name types in once per session; any input skips it */
if (root.classList.contains('boot')) {
  const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const skip = () => { root.classList.add('boot-skip'); evs.forEach((e) => removeEventListener(e, skip)); };
  evs.forEach((e) => addEventListener(e, skip, { passive: true }));
  setTimeout(() => root.classList.remove('boot'), 2200);
}

/* § labels type once, loop steps light in order */
if (motionOK) {
  io(document.querySelectorAll('.lab'), (el) => el.classList.add('typed'), { threshold: 0.6 });
  io(document.querySelectorAll('[data-loop]'), (el) => el.classList.add('on'), { threshold: 0.35 });
} else {
  document.querySelectorAll('.lab').forEach((el) => el.classList.add('typed'));
  document.querySelectorAll('[data-loop]').forEach((el) => el.classList.add('on'));
}

/* nav: mark section in view on the home page */
const links = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>('[data-nav]').forEach((a) => links.set(a.dataset.nav!, a));
const spy: Record<string, string> = { projects: 'projects', notes: 'notes', contact: 'contact' };
const secs = Object.keys(spy).map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
if (secs.length && 'IntersectionObserver' in window) {
  const o = new IntersectionObserver((es) => es.forEach((e) => {
    const l = links.get(spy[e.target.id]);
    if (!l) return;
    if (e.isIntersecting) { links.forEach((x) => x.removeAttribute('aria-current')); l.setAttribute('aria-current', 'true'); }
    else if (l.getAttribute('aria-current') === 'true') { l.removeAttribute('aria-current'); links.get('index')?.setAttribute('aria-current', 'page'); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => o.observe(s));
}

/* copy email */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.textContent = 'copied ✓';
      if (status) status.textContent = 'Copied';
    } catch {
      const link = btn.closest('div')?.parentElement?.querySelector('a[href^="mailto:"]');
      if (link) { const r = document.createRange(); r.selectNodeContents(link); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      if (status) status.textContent = 'Address selected';
    }
    setTimeout(() => { btn.textContent = label; if (status) status.textContent = ''; }, 2000);
  });
});
