/* Progressive enhancement only: every word on the page is plain HTML. */
const root = document.documentElement;
const motion = root.classList.contains('motion');
(window as any).__rv = true;

/* reveal on scroll */
const rv = document.querySelectorAll<HTMLElement>('.rv');
if (motion && 'IntersectionObserver' in window) {
  const o = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  rv.forEach((el) => {
    // anything already above the fold on load shows at once
    if (el.getBoundingClientRect().bottom < 0) el.classList.add('in'); else o.observe(el);
  });
} else rv.forEach((el) => el.classList.add('in'));

/* launch-check mock: ticks the list off once it is in view */
document.querySelectorAll<HTMLElement>('[data-checks]').forEach((box) => {
  const items = [...box.querySelectorAll<HTMLElement>('.checks li')];
  const score = box.querySelector<HTMLElement>('[data-score]');
  const done = () => { items.forEach((li) => { li.classList.add('ok'); const s = li.querySelector('.st'); if (s) s.textContent = 'fixed'; }); if (score) score.textContent = `${items.length}/${items.length}`; };
  if (!motion || !('IntersectionObserver' in window)) return done();
  items.forEach((li) => { li.classList.remove('ok'); const s = li.querySelector('.st'); if (s) s.textContent = 'open'; });
  if (score) score.textContent = `0/${items.length}`;
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    items.forEach((li, i) => setTimeout(() => {
      li.classList.add('ok');
      const s = li.querySelector('.st'); if (s) s.textContent = 'fixed';
      if (score) score.textContent = `${i + 1}/${items.length}`;
    }, 500 + i * 520));
  }, { threshold: 0.5 });
  o.observe(box);
});

/* compose form on /contact: clean mailto (spaces as %20, not +) */
document.querySelectorAll<HTMLFormElement>('form.compose').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = (n: string) => encodeURIComponent((f.elements.namedItem(n) as HTMLInputElement).value.trim());
  location.href = `${f.getAttribute('action')}?subject=${v('subject')}&body=${v('body')}`;
}));

/* project form on home: turn the fields into one email */
document.querySelectorAll<HTMLFormElement>('form[data-brief]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(f);
  const g = (k: string) => String(fd.get(k) ?? '').trim();
  const need = g('need') || 'Not sure yet';
  const lines = [
    `Name: ${g('name')}`, `Email: ${g('email')}`,
    g('company') && `Company: ${g('company')}`, g('url') && `App / site: ${g('url')}`,
    `I need: ${need}`, '', g('message'),
  ].filter((x) => x !== '' && x !== undefined && x !== false);
  const subject = `${need}${g('company') ? ' · ' + g('company') : ''}`;
  location.href = `${f.getAttribute('action')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}));

/* copy email */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      btn.textContent = 'Copied ✓';
      if (status) status.textContent = 'Copied';
    } catch {
      const link = btn.closest('section, div')?.parentElement?.querySelector('a[href^="mailto:"]');
      if (link) { const r = document.createRange(); r.selectNodeContents(link); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      if (status) status.textContent = 'Address selected';
    }
    setTimeout(() => { btn.textContent = label; if (status) status.textContent = ''; }, 2000);
  });
});

/* close mobile menu after picking a link */
document.querySelectorAll<HTMLDetailsElement>('details.menu').forEach((d) => d.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) d.open = false;
}));
