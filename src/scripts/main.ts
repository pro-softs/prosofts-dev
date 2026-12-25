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
if (motionOK && root.classList.contains('tw-on')) {
  (window as any).__tw = true;
  const lines = [...document.querySelectorAll<HTMLElement>('.cmd, .lab .tw')];
  // command output prints a beat after the command, one line at a time
  document.querySelectorAll<HTMLElement>('.out').forEach((o) => [...o.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i))));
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
  // a section's content waits for its heading, then appears block by block
  const gates = [...document.querySelectorAll<HTMLElement>('.sec')].filter((s) => s.querySelector(':scope > .lab'));
  gates.forEach((s) => { s.classList.add('gate'); [...s.children].filter((c) => !c.classList.contains('lab')).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i))); });
  const open = (el: HTMLElement) => { if (el.parentElement?.classList.contains('lab')) el.closest('.sec')?.classList.add('go'); };
  const finish = (el: HTMLElement) => { sets.get(el)!.forEach((c) => c.classList.add('on')); el.classList.remove('typing'); el.classList.add('done'); open(el); };
  const seen = new Set<HTMLElement>();
  // always top to bottom: queuing a line also queues every untyped line above it
  const enqueue = (el: HTMLElement) => {
    for (const l of lines) { if (!seen.has(l)) { seen.add(l); queue.push(l); } if (l === el) break; }
    run();
  };
  const wait = (ms: number) => new Promise((r) => setTimeout(r, rush ? 0 : ms));
  const run = async () => {
    if (running) return;
    running = true;
    while (queue.length) {
      const el = queue.shift()!;
      const chars = sets.get(el)!;
      el.prepend(caret);
      await wait(260);
      for (const c of chars) {
        c.classList.add('on');
        c.after(caret);
        await wait(queue.length ? 12 : 45);
      }
      el.classList.remove('typing');
      el.classList.add('done');
      if (el.parentElement?.classList.contains('lab')) { open(el); await wait(380); }
      else {
        // let the command's output finish printing before the next line types
        const outs = [...(el.parentElement?.children || [])].filter((c) => c !== el && c.classList.contains('out'));
        const n = outs.reduce((k, o) => Math.max(k, o.children.length), 0);
        if (outs.length) await wait(650 + Math.min(n, 24) * 55);
      }
    }
    running = false;
  };
  // lines already above the viewport (deep link, restored scroll) just show; lines coming into view type
  const start = () => {
    const o = new IntersectionObserver((es) => es.forEach((e) => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) { o.unobserve(el); enqueue(el); }
      else if (e.boundingClientRect.top < 0 && !seen.has(el)) { o.unobserve(el); seen.add(el); finish(el); }
    }), { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    lines.forEach((el) => o.observe(el));
  };
  if (root.classList.contains('boot')) setTimeout(start, 900); else start();
  addEventListener('keydown', (e) => { if (e.key === 'Escape') rush = true; });
  document.querySelectorAll('[data-loop]').length && io(document.querySelectorAll('[data-loop]'), (el) => el.classList.add('on'), { threshold: 0.35 });
} else {
  document.querySelectorAll('[data-loop]').forEach((el) => el.classList.add('on'));
}

/* a small shell at the bottom of the home page */
const shell = document.getElementById('shell');
const data = document.getElementById('sh-data');
if (shell && data) {
  const D = JSON.parse(data.textContent || '{}') as {
    email: string; cal: string; github: string; linkedin: string;
    projects: { kind: string; slug: string; name: string; part: string; when: string; status: string; line: string; page?: string }[];
    notes: { slug: string; title: string }[];
  };
  const log = shell.querySelector<HTMLElement>('.sh-log')!;
  const form = shell.querySelector('form')!;
  const input = shell.querySelector<HTMLInputElement>('#sh')!;
  const hist: string[] = []; let hi = 0;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
  const a = (href: string, t: string) => `<a href="${esc(href)}"${href.startsWith('http') ? ' rel="noopener"' : ''}>${esc(t)}</a>`;
  const print = (html: string, cls = '') => { const d = document.createElement('div'); d.className = 'sh-line ' + cls; d.innerHTML = html; log.append(d); };
  const find = (q: string) => D.projects.find((p) => p.slug === q.replace(/^~?\/?(projects\/)?/, '').replace(/\/$/, ''));
  const go = (href: string) => setTimeout(() => (href.startsWith('http') ? window.open(href, '_blank', 'noopener') : (location.href = href)), 500);
  const cmds: Record<string, (args: string[]) => void> = {
    help: () => print([
      ['work', 'where I have worked, and my role'], ['ls', 'projects I build'], ['cat &lt;project&gt;', 'what it is and what I did'], ['open &lt;project&gt;', 'go to its page'],
      ['notes', 'things I have written'], ['whoami', 'who I am'], ['mail', 'my email'], ['cal', 'book a free 15-min call'], ['clear', 'clear the screen'],
    ].map(([c, d]) => `<span class="c">${c}</span><span class="d">${d}</span>`).join(''), 'grid'),
    work: () => print(D.projects.filter((p) => p.kind === 'x').map((p) => `<span class="c">${esc(p.when)}</span><span class="d">${esc(p.name)} · ${esc(p.part)}</span>`).join(''), 'grid'),
    ls: () => print(D.projects.filter((p) => p.kind === 'p').map((p) => `<span class="c">${esc(p.slug)}/</span><span class="d">${esc(p.part)} · ${esc(p.when)}</span>`).join(''), 'grid'),
    cat: ([q]) => {
      if (!q) return print('cat: which project? try <span class="c">ls</span>', 'err');
      const p = find(q); if (!p) return print(`cat: ${esc(q)}: no such project`, 'err');
      print(`<b>${esc(p.name)}</b> <span class="d">[${esc(p.status)}] · ${esc(p.when)}</span><br><span class="c">${esc(p.part)}</span><br>${esc(p.line)}${p.page ? `<br>${a(p.page, 'open ' + p.slug + ' →')}` : ''}`);
    },
    open: ([q]) => {
      const p = q && find(q); if (!p) return print(`open: ${esc(q || '')}: no such project`, 'err');
      if (!p.page) return print(`${esc(p.name)} has no page yet. <span class="c">cat ${esc(p.slug)}</span> shows what I have.`);
      print(`opening ${esc(p.page)} …`); go(p.page);
    },
    notes: () => print(D.notes.map((n) => a('/writing/' + n.slug, n.title)).join('<br>')),
    whoami: () => print('Proshanto Gupta. Software engineer and entrepreneur in Bengaluru. First engineer or CTO for 10+ years. Now: taking ideas and vibe-coded apps to production-ready systems. ' + a(D.cal, 'Book a call') + '.'),
    mail: () => print(a('mailto:' + D.email, D.email)),
    cal: () => { print('opening my calendar …'); go(D.cal); },
    clear: () => { log.textContent = ''; },
    sudo: (args) => {
      if (args.join(' ') === 'hire proshanto') { print('permission granted. opening my calendar …'); go(D.cal); }
      else print('nice try.', 'err');
    },
  };
  Object.assign(cmds, { experience: cmds.work, history: cmds.work, cv: cmds.work, resume: cmds.work, log: cmds.work, ll: cmds.ls, dir: cmds.ls, tree: cmds.ls, email: cmds.mail, contact: cmds.mail, book: cmds.cal, man: cmds.help, '?': cmds.help, cls: cmds.clear });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = '';
    print(`<span class="p">$</span> ${esc(raw)}`, 'echo');
    if (!raw) return;
    hist.push(raw); hi = hist.length;
    const [c, ...args] = raw.split(/\s+/);
    (cmds[c.toLowerCase()] || (() => print(`${esc(c)}: command not found. Try <span class="c">help</span>.`, 'err')))(args);
    input.scrollIntoView({ block: 'nearest' });
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { e.preventDefault(); input.value = hist[--hi]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; }
    else if (e.key === 'Tab') {
      const parts = input.value.split(/\s+/); const last = parts.pop() || '';
      const pool = parts.length ? D.projects.map((p) => p.slug) : Object.keys(cmds);
      const hit = pool.filter((x) => x.startsWith(last));
      if (last && hit.length) { e.preventDefault(); if (hit.length === 1) input.value = [...parts, hit[0]].join(' ') + ' '; else print(hit.join('  '), 'd'); }
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); log.textContent = ''; }
  });
  shell.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('a')) input.focus({ preventScroll: true }); });
  addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable) {
      e.preventDefault(); input.scrollIntoView({ block: 'center' }); input.focus({ preventScroll: true });
    }
  });
}

/* nav: mark section in view on the home page */
const links = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>('[data-nav]').forEach((a) => links.set(a.dataset.nav!, a));
const spy: Record<string, string> = { work: 'work', projects: 'projects', notes: 'notes', contact: 'contact' };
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

/* contact form: build a clean mailto link (spaces as %20, not +) */
document.querySelectorAll<HTMLFormElement>('form.compose').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = (n: string) => encodeURIComponent((f.elements.namedItem(n) as HTMLInputElement).value.trim());
  location.href = `${f.getAttribute('action')}?subject=${v('subject')}&body=${v('body')}`;
}));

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
