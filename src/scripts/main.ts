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

/* terminal typing: commands and headings type in letter by letter as they scroll into view,
   with one block cursor that follows the line being typed. Text stays in the DOM the whole time
   (untyped letters are only transparent), so readers, search and screen readers get it all. */
const caret = document.createElement('span');
caret.className = 'caret';
caret.setAttribute('aria-hidden', 'true');
if (motionOK) {
  const lines = [...document.querySelectorAll<HTMLElement>('.cmd, .lab .tw')];
  const queue: HTMLElement[] = [];
  let running = false, rush = false;
  const prep = (el: HTMLElement) => {
    const text = el.textContent || '';
    el.textContent = '';
    const chars = [...text].map((c) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; el.append(s); return s; });
    el.classList.add('typing');
    return chars;
  };
  const sets = new Map(lines.map((el) => [el, prep(el)]));
  const wait = (ms: number) => new Promise((r) => setTimeout(r, rush ? 0 : ms));
  const run = async () => {
    if (running) return;
    running = true;
    while (queue.length) {
      const el = queue.shift()!;
      const chars = sets.get(el)!;
      el.append(caret);
      await wait(260);
      for (const c of chars) {
        c.classList.add('on');
        c.after(caret);
        await wait(queue.length ? 14 : 34 + Math.random() * 40);
      }
      el.classList.remove('typing');
    }
    running = false;
  };
  const start = () => io(lines, (el) => { queue.push(el); run(); }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
  if (root.classList.contains('boot')) setTimeout(start, 900); else start();
  addEventListener('keydown', (e) => { if (e.key === 'Escape') rush = true; });
  document.querySelectorAll('[data-loop]').length && io(document.querySelectorAll('[data-loop]'), (el) => el.classList.add('on'), { threshold: 0.35 });
} else {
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
