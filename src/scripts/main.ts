// vitabene Shop – globales Verhalten: Tracking, Menü, Announcement, Modal, Warenkorb
const TRACKING_DEMO = true; // Demo-Panel "Tracking-Log" – bei Go-live auf false

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const store = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem(k);
      return v ? (JSON.parse(v) as T) : d;
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  },
};

/* ---------- Tracking ---------- */
const w = window as any;
w.dataLayer = w.dataLayer || [];
let tcount = 0;
export function track(event: string, data: Record<string, unknown> = {}) {
  w.dataLayer.push({ event, ...data });
  if (!TRACKING_DEMO) return;
  tcount++;
  const n = $('#tlog-n'),
    list = $('#tlog-list');
  if (n) n.textContent = String(tcount);
  if (list) {
    const li = document.createElement('li');
    const extra = Object.values(data).filter(Boolean).join(' · ');
    li.textContent = `${new Date().toLocaleTimeString('de-AT')}  ${event}${extra ? ' – ' + extra : ''}`;
    list.prepend(li);
  }
}
w.vbTrack = track;
if (TRACKING_DEMO) {
  const tl = $('#tlog');
  if (tl) tl.hidden = false;
  $('#tlog-pill')?.addEventListener('click', (e) => {
    const list = $('#tlog-list')!;
    list.hidden = !list.hidden;
    (e.currentTarget as HTMLElement).setAttribute('aria-expanded', String(!list.hidden));
  });
}
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (el) track(el.dataset.track!, { pos: el.dataset.pos, text: (el.textContent || '').trim().slice(0, 40) });
});
const depths = [25, 50, 75, 100];
window.addEventListener(
  'scroll',
  () => {
    const h = document.documentElement;
    const pct = ((h.scrollTop + innerHeight) / h.scrollHeight) * 100;
    while (depths.length && pct >= depths[0]) track('scroll_depth', { percent: depths.shift() });
    $('#header')?.classList.toggle('is-small', h.scrollTop > 40);
    $('#mbar')?.classList.toggle('is-on', h.scrollTop > 420);
  },
  { passive: true },
);
$$('details').forEach((d) =>
  d.addEventListener('toggle', () => d.open && track('faq_open', { q: d.querySelector('summary')?.textContent?.trim().slice(0, 50) })),
);

/* ---------- Announcement ---------- */
const ann = $('#announce');
if (ann) {
  const closed = store.get<number>('vb_ann', 0);
  if (Date.now() - closed > 7 * 864e5) ann.hidden = false;
  const msgs = $$('.announce__msg', ann);
  let i = 0,
    paused = false;
  ann.addEventListener('mouseenter', () => (paused = true));
  ann.addEventListener('mouseleave', () => (paused = false));
  ann.addEventListener('focusin', () => (paused = true));
  ann.addEventListener('focusout', () => (paused = false));
  if (msgs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(() => {
      if (paused) return;
      msgs[i].classList.remove('is-active');
      i = (i + 1) % msgs.length;
      msgs[i].classList.add('is-active');
    }, 5000);
  $('[data-announce-close]', ann)?.addEventListener('click', () => {
    ann.hidden = true;
    store.set('vb_ann', Date.now());
  });
}

/* ---------- Mobile-Menü ---------- */
const mm = $('#mmenu');
const setMenu = (open: boolean) => {
  mm?.classList.toggle('is-open', open);
  document.body.classList.toggle('lock', open);
  $('[data-menu-open]')?.setAttribute('aria-expanded', String(open));
  if (open) $<HTMLElement>('[data-menu-close]', mm!)?.focus();
};
$('[data-menu-open]')?.addEventListener('click', () => setMenu(true));
$$('[data-menu-close]').forEach((b) => b.addEventListener('click', () => setMenu(false)));

/* ---------- Cookie ---------- */
const ck = $('#cookie');
if (ck && !store.get('vb_cookie', '')) setTimeout(() => (ck.hidden = false), 1500);
$$('[data-cookie]').forEach((b) =>
  b.addEventListener('click', () => {
    store.set('vb_cookie', b.dataset.cookie);
    ck!.hidden = true;
    track('cookie_consent', { choice: b.dataset.cookie });
  }),
);
$$('[data-cookie-open]').forEach((b) =>
  b.addEventListener('click', (e) => {
    e.preventDefault();
    ck!.hidden = false;
  }),
);

/* ---------- Beratungs-Modal ---------- */
const modal = $('#modal');
const form = $<HTMLFormElement>('#modal-form');
if (modal && form) {
  const steps = $$('.mstep', modal);
  const next = $<HTMLButtonElement>('#m-next')!;
  const back = $<HTMLButtonElement>('#m-back')!;
  let cur = 1;
  let lastFocus: HTMLElement | null = null;
  const TOTAL = 5;
  const valid = () => {
    const st = steps[cur - 1];
    if (cur === 1) return !!$('input:checked', st);
    if (cur === 2) return !!$('input:checked', st);
    if (cur === 5) return $$<HTMLInputElement>('[required]', st).every((i) => (i.type === 'checkbox' ? i.checked : i.value.trim().length > 1));
    return true;
  };
  const show = (n: number) => {
    cur = n;
    steps.forEach((s) => (s.hidden = Number(s.dataset.step) !== n));
    const done = n > TOTAL;
    $('#m-prog')!.hidden = done;
    $('#m-foot')!.hidden = done;
    if (!done) {
      $('#m-stepname')!.textContent = steps[n - 1].dataset.name!;
      $('#m-stepnum')!.textContent = `Schritt ${n} von ${TOTAL}`;
      $('#m-bar')!.style.width = `${(n / TOTAL) * 100}%`;
      back.hidden = n === 1;
      next.firstChild!.textContent = n === TOTAL ? 'Anfrage senden' : 'Weiter';
      next.disabled = !valid();
      track('modal_step', { step: n, name: steps[n - 1].dataset.name });
    }
    $('.modal__body', modal)!.scrollTop = 0;
  };
  const open = (btn?: HTMLElement) => {
    lastFocus = btn || null;
    $<HTMLInputElement>('#m-produkt')!.value = btn?.dataset.produkt || '';
    if (btn?.dataset.variante) {
      const r = $$<HTMLInputElement>('input[name="variante"]', modal).find((i) => i.value === btn.dataset.variante);
      if (r) r.checked = true;
    }
    modal.classList.add('is-open');
    document.body.classList.add('lock');
    show(cur > TOTAL ? 1 : cur);
    $<HTMLElement>('.modal__x', modal)?.focus();
    track('modal_open', { produkt: btn?.dataset.produkt });
  };
  const close = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('lock');
    lastFocus?.focus();
  };
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const opener = t.closest<HTMLElement>('[data-modal]');
    if (opener) {
      e.preventDefault();
      open(opener);
    }
    if (t.closest('[data-modal-close]')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) close();
      setMenu(false);
    }
    if (e.key === 'Tab' && modal.classList.contains('is-open')) {
      const f = $$<HTMLElement>('button:not([hidden]):not([disabled]), a[href], input:not([type=hidden]), select, textarea', form).filter(
        (el) => el.offsetParent !== null,
      );
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    }
  });
  form.addEventListener('input', () => (next.disabled = !valid()));
  form.addEventListener('change', (e) => {
    next.disabled = !valid();
    if ((e.target as HTMLElement).matches('[data-auto]')) setTimeout(() => show(cur + 1), 180);
  });
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (!next.disabled) next.click();
    }
  });
  back.addEventListener('click', () => show(cur - 1));
  next.addEventListener('click', async () => {
    if (cur < TOTAL) return show(cur + 1);
    next.disabled = true;
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as any).toString(),
      });
    } catch {}
    track('generate_lead', { form: 'beratung' });
    show(TOTAL + 1);
  });
}

/* ---------- Warenkorb ---------- */
export type CartItem = { slug: string; name: string; preis: number; icon: string; mode: string; qty: number };
export const cart = {
  items: () => store.get<CartItem[]>('vb_cart', []),
  save(items: CartItem[]) {
    store.set('vb_cart', items);
    cart.badge();
    document.dispatchEvent(new CustomEvent('vb:cart'));
  },
  add(it: CartItem) {
    const items = cart.items();
    const ex = items.find((i) => i.slug === it.slug && i.mode === it.mode);
    if (ex) ex.qty += it.qty;
    else items.push(it);
    cart.save(items);
  },
  badge() {
    const n = cart.items().reduce((a, i) => a + i.qty, 0);
    $$('[data-cart-count]').forEach((b) => {
      b.textContent = String(n);
      b.hidden = n === 0;
    });
  },
};
w.vbCart = cart;
cart.badge();
let toastT: number;
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-add]');
  if (!b) return;
  e.preventDefault();
  const d = b.dataset;
  const box = b.closest('[data-buybox]');
  const modeEl = box?.querySelector<HTMLInputElement>('input[name="modus"]:checked');
  const mode = modeEl?.value || d.mode || 'kauf';
  const preis = Number(modeEl?.dataset.preis || d.preis);
  const qty = Number(box?.querySelector('output')?.textContent || 1);
  cart.add({ slug: d.add!, name: d.name!, preis, icon: d.icon || 'package', mode, qty });
  track('add_to_cart', { item: d.name, mode, value: preis * qty });
  b.classList.add('is-added');
  setTimeout(() => b.classList.remove('is-added'), 1400);
  const t = $('#toast')!;
  $('#toast-text')!.textContent = `${d.name!.replace('vitabene ', '')} liegt im Warenkorb.`;
  t.classList.add('is-on');
  clearTimeout(toastT);
  toastT = window.setTimeout(() => t.classList.remove('is-on'), 3500);
});
// Mengenwähler
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-qty]');
  if (!b || b.closest('[data-cart-list]')) return;
  const out = b.parentElement!.querySelector('output')!;
  out.textContent = String(Math.max(1, Number(out.textContent) + Number(b.dataset.qty)));
});
