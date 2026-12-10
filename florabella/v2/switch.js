// Florabella v2: the A · B · C switch, so Dr Phil can see every version (Moo, Dec 10).
// A Builder (the vase builder, /v2/), B Sleek (the homepage, /v2/home/), C Stand (the homepage in the stand's look).
// Both pages load this file. The pick is remembered (fb-version); /v2/ opens the Sleek homepage by default (Moo, Dec 10: "sleek is certainly the move for home") unless Builder was the last pick.
// Links: /florabella/v2/?v=builder · /florabella/v2/?v=home · /florabella/v2/?v=stand
(() => {
  const root = document.documentElement, onHome = root.dataset.fbv === 'home';
  const now = () => (onHome ? (root.dataset.look === 'stand' ? 'stand' : 'home') : 'builder');
  const OPTS = [['builder', 'A', 'Builder'], ['home', 'B', 'Sleek'], ['stand', 'C', 'Stand']];
  const idx = (v) => OPTS.findIndex((o) => o[0] === v);
  const href = (v) => (v === 'builder' ? (onHome ? '../?v=builder' : '?v=builder') : (onHome ? '?v=' + v : 'home/?v=' + v));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `
.vsw{position:fixed;z-index:70;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,1fr);padding:3px;border-radius:999px;
  font:600 12.5px/1 'Outfit',system-ui,-apple-system,sans-serif;color:var(--ink,#1d3a26);background:color-mix(in srgb,var(--card,#fff) 78%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink,#1d3a26) 12%,transparent),0 6px 16px -8px rgba(0,0,0,.35);
  opacity:0;transform:translateY(8px);transition:opacity .4s cubic-bezier(.22,1,.36,1),transform .4s cubic-bezier(.22,1,.36,1)}
.vsw.in{opacity:.94;transform:none}
.vsw a{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:4px;height:30px;padding:0 10px;border-radius:999px;color:inherit;text-decoration:none;white-space:nowrap;opacity:.72;transition:opacity .3s,color .3s}
.vsw a b{font-weight:800;font-size:11px;letter-spacing:.04em;opacity:.7}
.vsw a[aria-current]{opacity:1;color:#14231a}
.vsw .th{position:absolute;z-index:0;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / 3);border-radius:999px;background:var(--sun,#ffd23f);box-shadow:0 2px 6px -2px rgba(120,90,0,.45);
  transform:translateX(calc(var(--i,0) * 100%));transition:transform .36s cubic-bezier(.22,1,.36,1)}
body:has(.toast.show) .vsw,body:has(#sheet:not([hidden])) .vsw{opacity:0;pointer-events:none}
html.leaving body{opacity:0;transition:opacity .22s ease}
html.tt *{transition:background-color .35s,color .35s,opacity .35s!important}
@media (prefers-reduced-motion: reduce){.vsw,.vsw .th,.vsw a{transition:none}html.leaving body{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const nav = document.createElement('nav');
  nav.className = 'vsw'; nav.setAttribute('aria-label', 'Site version');
  nav.innerHTML = '<span class="th" aria-hidden="true"></span>' + OPTS.map(([v, l, n]) => `<a data-v="${v}" href="${href(v)}"><b>${l}</b>${n}</a>`).join('');
  const show = (v) => { nav.style.setProperty('--i', idx(v)); nav.querySelectorAll('a').forEach((x) => x.toggleAttribute('aria-current', x.dataset.v === v)); };
  show(now());
  document.body.appendChild(nav);
  requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.add('in')));
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const v = a.dataset.v;
    e.preventDefault();
    try { localStorage.setItem('fb-version', v); } catch (err) {}
    if (v === now()) return;
    show(v);
    // B and C are the same page: the look cross-fades in place
    if (onHome && v !== 'builder') {
      const apply = () => { root.dataset.look = v === 'stand' ? 'stand' : 'home'; };
      try { history.replaceState(null, '', '?v=' + v + location.hash); } catch (err) {}
      if (calm()) apply();
      else if (document.startViewTransition) document.startViewTransition(apply);
      else { root.classList.add('tt'); apply(); setTimeout(() => root.classList.remove('tt'), 400); }
      return;
    }
    if (calm()) { location.href = a.href; return; }
    // the thumb slides, the page fades, the next page cross-fades in (@view-transition where the browser has it)
    setTimeout(() => { root.classList.add('leaving'); setTimeout(() => { location.href = a.href; }, 200); }, 240);
  });
  // back/forward cache: don't come back faded out
  addEventListener('pageshow', () => { root.classList.remove('leaving'); show(now()); });
})();
