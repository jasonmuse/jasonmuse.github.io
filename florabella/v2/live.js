// Starts the vase builder with Florabella's list as it is now.
// With a database in config.js: the list Dr Phil keeps on admin.html (last copy first, so the page never waits twice;
// when the newer copy arrives after the page opened and differs, FLORABELLA_REFRESH (in the builder) changes the page over to it smoothly).
// Without one: the sample list in flowers.js (and, in the mockup, changes saved on this phone).
(() => {
  const C = window.FLORABELLA_DB || {};
  let started = false;
  const sig = () => JSON.stringify([window.FLORABELLA_FLOWERS, window.FLORABELLA_SPECIALS]);
  let shown = ''; // the list the page started with
  const go = () => { if (!started) { started = true; shown = sig(); window.FLORABELLA_START(); } };
  if (!(C.url && C.key)) return go();
  const use = (r) => { if (!r) return false; if (Array.isArray(r.flowers) && r.flowers.length) window.FLORABELLA_FLOWERS = r.flowers; if (Array.isArray(r.specials)) window.FLORABELLA_SPECIALS = r.specials; return true; };
  window.FLORABELLA_LIVE = true;
  let cached = null; try { cached = JSON.parse(localStorage.getItem('florabella.live')); } catch (e) {}
  if (use(cached)) go();
  const t = setTimeout(go, 2500);
  fetch(C.url.replace(/\/$/, '') + '/rest/v1/shop_state?select=flowers,specials&id=eq.' + encodeURIComponent(C.shop || 'florabella'), { headers: { apikey: C.key }, cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : []))
    .then((rows) => {
      const r = rows && rows[0]; if (!r) return;
      try { localStorage.setItem('florabella.live', JSON.stringify(r)); } catch (e) {}
      if (!started) { use(r); return; }
      // the page already opened on the saved copy (or on the sample list, if the network was slow): when the newer one differs, it changes over to it
      if (use(r) && sig() !== shown && window.FLORABELLA_REFRESH) { shown = sig(); window.FLORABELLA_REFRESH(); }
    })
    .catch(() => {})
    .finally(() => { clearTimeout(t); go(); });
})();
