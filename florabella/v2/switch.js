// Florabella v2: the "A · Builder / B · Home" switch, so Dr Phil can see both versions (Moo, Dec 10).
// Both pages load this file. The choice is remembered (fb-version); /v2/ opens the homepage when he last picked it.
// Links: /florabella/v2/?v=builder and /florabella/v2/?v=home (or /florabella/v2/home/).
(() => {
  const root = document.documentElement, here = root.dataset.fbv === 'home' ? 'home' : 'builder';
  const href = { builder: here === 'home' ? '../?v=builder' : '?v=builder', home: here === 'home' ? '?v=home' : 'home/?v=home' };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `
.vsw{position:fixed;z-index:70;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:999px;
  font:600 12.5px/1 'Outfit',system-ui,-apple-system,sans-serif;color:var(--ink,#1d3a26);background:color-mix(in srgb,var(--card,#fff) 78%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink,#1d3a26) 12%,transparent),0 6px 16px -8px rgba(0,0,0,.35);
  opacity:0;transform:translateY(8px);transition:opacity .4s cubic-bezier(.22,1,.36,1),transform .4s cubic-bezier(.22,1,.36,1)}
.vsw.in{opacity:.92;transform:none}
.vsw a{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:5px;height:30px;padding:0 12px;border-radius:999px;color:inherit;text-decoration:none;white-space:nowrap;opacity:.72;transition:opacity .3s,color .3s}
.vsw a b{font-weight:800;font-size:11px;letter-spacing:.04em;opacity:.7}
.vsw a[aria-current]{opacity:1;color:#14231a}
.vsw .th{position:absolute;z-index:0;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:var(--sun,#ffd23f);box-shadow:0 2px 6px -2px rgba(120,90,0,.45);
  transform:translateX(calc(var(--i,0) * 100%));transition:transform .36s cubic-bezier(.22,1,.36,1)}
body:has(.toast.show) .vsw,body:has(#sheet:not([hidden])) .vsw{opacity:0;pointer-events:none}
html.leaving body{opacity:0;transition:opacity .22s ease}
@media (prefers-reduced-motion: reduce){.vsw,.vsw .th,.vsw a{transition:none}html.leaving body{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const nav = document.createElement('nav');
  nav.className = 'vsw'; nav.setAttribute('aria-label', 'Site version');
  nav.style.setProperty('--i', here === 'home' ? 1 : 0);
  nav.innerHTML = `<span class="th" aria-hidden="true"></span><a data-v="builder" href="${href.builder}"><b>A</b>Builder</a><a data-v="home" href="${href.home}"><b>B</b>Home</a>`;
  nav.querySelector(`[data-v=${here}]`).setAttribute('aria-current', 'page');
  document.body.appendChild(nav);
  requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.add('in')));
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const v = a.dataset.v;
    try { localStorage.setItem('fb-version', v); } catch (err) {}
    e.preventDefault();
    if (v === here) return;
    nav.style.setProperty('--i', v === 'home' ? 1 : 0);
    nav.querySelectorAll('a').forEach((x) => x.toggleAttribute('aria-current', x === a));
    if (calm()) { location.href = a.href; return; }
    // the thumb slides, the page fades, the next page cross-fades in (@view-transition where the browser has it)
    setTimeout(() => { root.classList.add('leaving'); setTimeout(() => { location.href = a.href; }, 200); }, 240);
  });
  // back/forward cache: don't come back faded out
  addEventListener('pageshow', () => { root.classList.remove('leaving'); nav.style.setProperty('--i', here === 'home' ? 1 : 0); nav.querySelectorAll('a').forEach((x) => x.toggleAttribute('aria-current', x.dataset.v === here)); });
})();
