// Florabella's one vase renderer (Moo, Dec 10: "Make the specials be the whole vase / wrap"): the glass vase, the kraft wrap,
// the bouquet fanned out of its mouth and one stem per flower. The vase builder (/v2/) and the homepage (/v2/home/) both draw with it,
// so a special looks the same everywhere. Each page brings its own CSS for .scene / .fw (the builder's look A rules).
//   FBVase.make({ BY, ORDER, art, calm }) → { arrange, paint, drawStems, kick, blend }
//   FBVase.mini(sceneEl, stems, 'vase' | 'wrap', r)  draws a still picture (the homepage's special cards)
window.FBVase = (() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const MOUTH = 58;
  const KIND = { rose: 1, tulip: 2, sunflower: 0, daisy: 1, lily: 1, lilyw: 1, hydrangea: 0, carnation: 2, eucalyptus: 3, babys: 4 };
  const SZ = { rose: .86, tulip: .82, sunflower: 1, daisy: .9, lily: 1, lilyw: 1, hydrangea: 1.02, carnation: .84, eucalyptus: 1.1, babys: 1.1 };
  const FILL = { eucalyptus: 1, babys: 1 };
  const LEAFY = {};
  // sprigs (Moo, Dec 9: "make sure they look good in all rotations"): the photo's stalk end, in % of the picture, joins our stem, and the sprig points along it
  const BASE = { eucalyptus: [50, 97.5], babys: [50, 97.5] };
  const THICK = { sunflower: 1.45, hydrangea: 1.35, lily: 1.2, lilyw: 1.2, tulip: 1.15, rose: 1.1, daisy: 1, carnation: .95, eucalyptus: .8, babys: .62 };
  const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10007) / 10007; };
  const VASE = `  <path d="M30.5,96 C26,93 24.5,87 25.5,81 C27,72 34,68 38,63 C39.5,61 39.6,59.6 39.6,58 L60.4,58 C60.4,59.6 60.5,61 62,63 C66,68 73,72 74.5,81 C75.5,87 74,93 69.5,96 Z" style="fill:url(#fbVg);stroke:rgba(110,140,125,.8);stroke-width:.8"/>
    <g clip-path="url(#fbVc)"><path d="M24,81 H76 V97 H24Z" style="fill:url(#fbWg)"/><ellipse cx="50" cy="81" rx="26" ry="2" style="fill:#eef8f4;opacity:.5"/><path d="M24,91.4 H76 V97 H24Z" style="fill:#fff;opacity:.2"/><path d="M25,91.4 Q50,93.8 75,91.4" style="fill:none;stroke:#fff;stroke-opacity:.5;stroke-width:.6"/></g>
    <ellipse cx="50" cy="58" rx="10.4" ry="1.4" style="fill:rgba(255,255,255,.3);stroke:rgba(110,140,125,.85);stroke-width:.7"/>
    <path d="M31.4,84 C30.8,77 34.4,72.4 38.6,69" style="fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;opacity:.8"/>
    <path d="M69.6,78 C70.8,81.5 70.8,85 69.2,88.5" style="fill:none;stroke:#fff;stroke-width:1;stroke-linecap:round;opacity:.45"/>`;
  const WRAPB = `<ellipse cx="50" cy="50" rx="27" ry="19" style="fill:#3a2a10;opacity:.2;filter:url(#fbSoft)"/>
    <g filter="url(#fbPaper)"><path d="M47,75 L15,43 Q22,31 35,24.5 Q43,30.5 53,30 L56.5,75 Z" style="fill:url(#fbKr)"/>
    <path d="M53,75 L85,43 Q78,31 65,24.5 Q57,30.5 47,30 L43.5,75 Z" style="fill:url(#fbKf)"/></g>
    <path d="M15,43 Q22,31 35,24.5" style="fill:none;stroke:#e6c896;stroke-width:.5;opacity:.8"/><path d="M85,43 Q78,31 65,24.5" style="fill:none;stroke:#7d5a30;stroke-width:.5;opacity:.5"/>
    <path d="M23,46 Q26,38 31,40 Q34,32.5 40,35 Q44,29 50,32.5 Q56,29 60,35 Q66,32.5 69,40 Q74,38 77,46 L58,73 L42,73 Z" style="fill:url(#fbTs);opacity:.97"/>
    <path d="M23,46 Q26,38 31,40 Q34,32.5 40,35 Q44,29 50,32.5 Q56,29 60,35 Q66,32.5 69,40 Q74,38 77,46" style="fill:none;stroke:#fff;stroke-width:.45;opacity:.9"/>
    <ellipse cx="50" cy="52" rx="20" ry="13" style="fill:#5a4320;opacity:.16;filter:url(#fbSoft)"/>`;
  const WRAPF = `<g filter="url(#fbLift)"><g filter="url(#fbPaper)"><path d="M19,55 C30,60.5 40,62.4 50,62 C60,62.4 70,60.5 81,55 L57.5,97 C52.5,98.8 47.5,98.8 42.5,97 Z" style="fill:url(#fbKf)"/>
    <path d="M19,55 C26,58.6 32,60.6 37.5,61.6 L47.6,98.2 C45.8,98 44,97.6 42.5,97 Z" style="fill:#8f6a3c;opacity:.38"/></g></g>
    <path d="M37.5,61.6 L47.6,98.2" style="stroke:#f3dcb4;stroke-width:.45;opacity:.75"/>
    <path d="M19,55 C30,60.5 40,62.4 50,62 C60,62.4 70,60.5 81,55" style="fill:none;stroke:#e8cda2;stroke-width:.6;opacity:.9"/>
    <g filter="url(#fbBow)"><path d="M28.6,68.6 Q50,72.4 71.4,68.6 L70.2,72.8 Q50,76.6 29.8,72.8 Z" style="fill:url(#fbRb)"/>
    <path d="M50,71.6 C46,77 44.5,82 43.6,86.6 L46.4,85.4 L47.6,88 C48.6,83 49.4,77.5 50,71.6 Z" style="fill:#b8903f"/>
    <path d="M50,71.6 C54,77 55.5,82 56.4,86.6 L53.6,85.4 L52.4,88 C51.4,83 50.6,77.5 50,71.6 Z" style="fill:#c79f4b"/>
    <path d="M50,71.6 C45,64.6 36.6,65 37.4,70.4 C38.2,75.6 45.6,74.4 50,71.6 Z" style="fill:url(#fbRb)"/>
    <path d="M50,71.6 C55,64.6 63.4,65 62.6,70.4 C61.8,75.6 54.4,74.4 50,71.6 Z" style="fill:url(#fbRb)"/>
    <path d="M48.6,70.6 C45,67.6 40.6,67.6 40,70" style="fill:none;stroke:#f6e6b8;stroke-width:.5;opacity:.8"/>
    <path d="M51.4,70.6 C55,67.6 59.4,67.6 60,70" style="fill:none;stroke:#f6e6b8;stroke-width:.5;opacity:.6"/>
    <ellipse cx="50" cy="71.6" rx="2.3" ry="2.7" style="fill:#c29a46"/><ellipse cx="49.5" cy="70.8" rx="1" ry="1.1" style="fill:#f1dc9c;opacity:.7"/></g>`;
  // gradients, paper grain, clip paths: added once to any page that draws a vase
  const DEFS = `<linearGradient id="fbKr" x1="0" x2="1"><stop offset="0" stop-color="#a9814f"/><stop offset=".3" stop-color="#cfa877"/><stop offset=".55" stop-color="#c49a66"/><stop offset="1" stop-color="#9b7444"/></linearGradient>
<linearGradient id="fbKf" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#b88f5c"/><stop offset=".45" stop-color="#d6b07e"/><stop offset=".7" stop-color="#c9a06c"/><stop offset="1" stop-color="#a27a49"/></linearGradient>
<linearGradient id="fbTs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ef"/><stop offset="1" stop-color="#e9e0cf"/></linearGradient>
<linearGradient id="fbRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d08f"/><stop offset=".45" stop-color="#c9a24e"/><stop offset=".55" stop-color="#b48c3c"/><stop offset="1" stop-color="#d9bb6e"/></linearGradient>
<filter id="fbPaper" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 -1.4 1" result="d"/><feComposite in="d" in2="SourceGraphic" operator="in" result="m"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="m"/></feMerge></filter>
<filter id="fbSoft" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="fbLift" x="-.2" y="-.2" width="1.4" height="1.4"><feDropShadow dx="0" dy="-1" stdDeviation="1.2" flood-color="#3a2a10" flood-opacity=".3"/></filter>
<filter id="fbBow" x="-.3" y="-.3" width="1.6" height="1.6"><feDropShadow dx="0" dy=".6" stdDeviation=".6" flood-color="#3a2a10" flood-opacity=".35"/></filter><defs>
  <linearGradient id="fbVg" x1="0" x2="1"><stop offset="0" stop-color="#7f9d8c" stop-opacity=".5"/><stop offset=".16" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset=".84" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#7f9d8c" stop-opacity=".55"/></linearGradient>
  <linearGradient id="fbWg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeadf" stop-opacity=".5"/><stop offset="1" stop-color="#86b8a8" stop-opacity=".6"/></linearGradient>
  <clipPath id="fbAbove"><rect x="-60" y="-60" width="220" height="141"/></clipPath><clipPath id="fbBelow"><rect x="-60" y="81" width="220" height="80"/></clipPath>
  <clipPath id="fbVc"><path d="M30.5,96 C26,93 24.5,87 25.5,81 C27,72 34,68 38,63 C39.5,61 39.6,59.6 39.6,58 L60.4,58 C60.4,59.6 60.5,61 62,63 C66,68 73,72 74.5,81 C75.5,87 74,93 69.5,96 Z"/></clipPath></defs>`;
  const ensureDefs = () => { if (document.getElementById('fbVg')) return; const d = document.createElement('div'); d.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${DEFS}</svg>`; document.body.prepend(d.firstChild); };

  function make({ BY, ORDER, art, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches }) {
    // the bouquet: a dome of flowers fanned out from the vase mouth, the big ones in the middle
    function arrange(s) {
      const all = [];
      for (const id of ORDER) for (let k = 0; k < (s[id] || 0); k++) all.push({ key: `${id}.${k}`, id, sym: BY[id].sym });
      all.sort((a, b) => KIND[a.sym] - KIND[b.sym]);
      const list = all.slice(0, 36), n = list.length;
      const g = Math.max(.66, Math.min(1.1, 1.14 - .016 * n));
      const Rx = Math.min(38, 7 + 6.1 * Math.sqrt(n)), Ry = Rx * .76, cy = MOUTH - (n >= 8 ? 15 : 10) - Ry * .55;
      const out = list.map((h, i) => {
        const r = n === 1 ? 0 : Math.min(1, Math.sqrt(i / (n - .6))), t = i * 2.39996 + 2.4;
        const fill = !!FILL[h.sym], out = fill ? 1.12 : 1;
        let dx = Math.cos(t) * r, dy = Math.sin(t) * r; if (dy > 0) dy *= .55; if (n === 1) dx = .1;
        const k = SZ[h.sym] * g * (.94 + hash(h.key + '~') * .12);
        const x = 50 + dx * Rx * out, y = Math.min(cy + dy * Ry * out, MOUTH - 11 * k - 4), j = hash(h.key);
        return { ...h, x, y, k, j, r, fill };
      });
      // fit: scale the whole arrangement about the vase mouth so no head leaves the picture (never into the glass, never off the edge)
      let fit = 1;
      for (const h of out) {
        const half = 13.5 * h.k, ex = Math.abs(h.x - 50) + half, ey = MOUTH - h.y + half;
        fit = Math.min(fit, 48 / ex, (MOUTH - 1) / ey);
      }
      return out.map((h, i) => {
        const ax = (h.x - 50) * fit, ay = (MOUTH - h.y) * fit, a = Math.atan2(ax, ay) * 180 / Math.PI;
        return { ...h, a, L: Math.hypot(ax, ay), k: h.k * fit, sd: 26 + hash(h.key + '^') * 9, r: BASE[h.sym] ? (h.j - .5) * 14 : -a * .5 + (h.j - .5) * 16, z: h.fill ? 2 + (i % 3) : 60 - Math.round(h.r * 40), leaf: LEAFY[h.sym] && h.j > .35, lr: h.j > .67 ? -38 : -142 };
      });
    }
    function paint(scene, s, fresh) {
      if (!scene.querySelector('.vase').innerHTML) scene.querySelector('.vase').innerHTML = VASE;
      if (!scene.querySelector('.stems')) {
        const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'stems'); sv.setAttribute('viewBox', '0 0 100 100'); sv.setAttribute('aria-hidden', 'true');
        sv.innerHTML = '<g clip-path="url(#fbAbove)"><g class="sa"></g></g><g clip-path="url(#fbBelow)"><g class="sw"></g></g>';
        (scene.querySelector('.wrapb') || scene.querySelector('.vase')).after(sv); stemRO.observe(scene);
      }
      const heads = arrange(s);
      const have = new Map($$('.fw:not(.gone)', scene).map((e) => [e.dataset.key, e]));
      const born = [];
      for (const h of heads) {
        let el = have.get(h.key);
        if (!el) {
          el = document.createElement('div'); el.className = 'fw grow'; el.dataset.key = h.key;
          const [bx, by] = BASE[h.sym] || [50, 56]; el.dataset.sym = h.sym;
          el.innerHTML = `<span class="hd">${art(h.id)}<i class="bp" style="left:${bx}%;top:${by}%"></i></span>`;
          scene.append(el); born.push(el);
        }
        have.delete(h.key);
        el.style.cssText = `--py:${MOUTH};--a:${h.a.toFixed(1)};--L:${h.L.toFixed(2)};--k:${h.k.toFixed(3)};--r:${h.r.toFixed(1)};--lr:${h.lr};--sd:${h.sd.toFixed(1)};z-index:${h.z}`;
      }
      for (const el of have.values()) { el.classList.add('gone'); setTimeout(() => { el.remove(); kick(scene, 60); }, 480); }
      scene.classList.toggle('has', heads.length > 0);
      if (born.length) {
        void scene.offsetWidth;
        born.forEach((el, i) => {
          const go = () => el.classList.remove('grow');
          if (fresh && fresh.key === el.dataset.key && !calm()) setTimeout(go, fresh.delay);
          else if (fresh === 'intro' && !calm()) setTimeout(go, 80 + i * 55);
          else go();
        });
      }
      kick(scene, calm() ? 60 : (fresh === 'intro' ? 80 + born.length * 55 : fresh && fresh.delay ? fresh.delay : 0) + 950);
    }

    // stems (Moo, Dec 9): one curve per flower, from where it meets the head down through the vase neck to near the bottom,
    // dimmed and bent a touch under the water line; in the wrap they gather inside the cone and a few cut ends show below it.
    // Drawn from where each head really is on screen, so they stay joined while the heads spring into place.
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const pt = (p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
    function stemPath(P, key, m) {
      const j1 = hash(key + 'a'), j2 = hash(key + 'b'), j3 = hash(key + 'c'), s = cl((P[0] - 50) / 34, -1, 1);
      const mix = (v, w) => [v[0] + (w[0] - v[0]) * m, v[1] + (w[1] - v[1]) * m];
      const vN = [50 + s * 6.4 + (j1 - .5) * 3.2, 58.4], wN = [50 + s * 6 + (j1 - .5) * 3, 63];
      const vB = [cl(50 - s * 12 + (j2 - .5) * 9, 33, 67), 92.4 + j3 * 2], wB = [cl(50 - s * 2.6 + (j1 - .5) * 6, 45.4, 54.6), j3 > .58 ? 99.2 + j2 * 2 : 95.2];
      const vM = [vN[0] + (vB[0] - vN[0]) * .4 + s * 1.2, 73], wM = [50 + s * 2.2 + (j2 - .5) * 1.8, 74.6];
      const q = [P, mix(vN, wN), mix(vM, wM), mix(vB, wB)];
      let d = `M${pt(P)}`;
      for (let i = 0; i < 3; i++) {
        const p1 = q[i], p2 = q[i + 1], p0 = q[i - 1] || [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]], p3 = q[i + 2] || [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        if (!i) { const bow = (j3 - .5) * 2.4; c1[0] += bow; c2[0] += bow * .6; }
        d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
      }
      return d;
    }
    function drawStems(sc, now) {
      const sv = sc.querySelector('.stems'); if (!sv) return;
      const R = sc.getBoundingClientRect(); if (!R.width) return;
      const u = 100 / R.width, mt = sc._mt;
      if (mt) { const k = Math.min(1, (now - mt.t0) / mt.d); sc._m = mt.from + (mt.to - mt.from) * (k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2); if (k >= 1) sc._mt = null; }
      const m = sc._m || 0;
      let A = '', W = '';
      for (const el of sc.querySelectorAll('.fw')) {
        const bp = el.querySelector('.bp'); if (!bp) continue;
        const op = +getComputedStyle(el.querySelector('.hd')).opacity; if (op < .02) continue;
        const b = bp.getBoundingClientRect(), key = el.dataset.key, d = stemPath([(b.left - R.left) * u, (b.top - R.top) * u], key, m);
        const w = (THICK[el.dataset.sym] || 1) * (.86 + hash(key + 'w') * .28), dash = op < .99 ? ` stroke-dasharray="${op.toFixed(3)} 2"` : '';
        A += `<path d="${d}" pathLength="1" stroke="#43733a" stroke-width="${w.toFixed(2)}"${dash}/><path d="${d}" pathLength="1" stroke="#86b569" stroke-opacity=".45" stroke-width="${(w * .32).toFixed(2)}"${dash}/>`;
        W += `<path d="${d}" pathLength="1" stroke="#4d7c4b" stroke-width="${w.toFixed(2)}"${dash}/>`;
      }
      sv.querySelector('.sa').innerHTML = A;
      const sw = sv.querySelector('.sw'), f = 1 - m;
      sw.setAttribute('transform', `translate(${(.35 * f).toFixed(3)} ${(.3 * f).toFixed(3)}) translate(50 81) scale(${(1 + .07 * f).toFixed(4)} 1) translate(-50 -81)`);
      sw.setAttribute('opacity', (.8 + .2 * m).toFixed(3)); sw.innerHTML = W;
    }
    const stemLive = new Set(); let stemRaf = 0;
    function stemTick(now) { stemRaf = 0; for (const sc of stemLive) { drawStems(sc, now); if (now > sc._until && !sc._mt) stemLive.delete(sc); } if (stemLive.size) stemRaf = requestAnimationFrame(stemTick); }
    function kick(sc, ms) { sc._until = Math.max(sc._until || 0, performance.now() + ms); stemLive.add(sc); if (!stemRaf) stemRaf = requestAnimationFrame(stemTick); }
    const stemRO = new ResizeObserver((es) => es.forEach((e) => drawStems(e.target, performance.now())));
    // vase ⇄ wrap: the stems slide from the vase shape to the cone shape (380 ms, eased; instant with Reduce Motion)
    function blend(sc, to) {
      if (calm()) { sc._mt = null; sc._m = to; drawStems(sc, performance.now()); return; }
      sc._mt = { from: sc._m || 0, to, t0: performance.now(), d: 380 }; kick(sc, 420);
    }
    return { arrange, paint, drawStems, kick, blend };
  }

  // a still picture of a bouquet in its vase or wrap (r is what make() returned)
  function mini(sc, s, mode, r) {
    ensureDefs();
    sc.classList.add('scene', 'mini');
    if (!sc.querySelector('.ground')) sc.insertAdjacentHTML('afterbegin', '<div class="ground"></div>');
    if (!sc.querySelector('.vase')) sc.insertAdjacentHTML('beforeend', '<svg class="vase" viewBox="0 0 100 100" aria-hidden="true"></svg>');
    if (mode === 'wrap' && !sc.querySelector('.wrapb')) sc.querySelector('.vase').insertAdjacentHTML('afterend', `<svg class="wrapb" viewBox="0 0 100 100" aria-hidden="true">${WRAPB}</svg><svg class="wrapf" viewBox="0 0 100 100" aria-hidden="true">${WRAPF}</svg>`);
    sc.classList.toggle('wrapm', mode === 'wrap'); sc._m = mode === 'wrap' ? 1 : 0;
    r.paint(sc, s, null);
  }
  // which drawing each flower photo uses (a special's flowers → their shape, size and stem)
  const PHOTO = { rose_red: 'rose', rose_pink: 'rose', rose_white: 'rose', rose_yellow: 'rose', tulip_red: 'tulip', tulip_pink: 'tulip', tulip_purple: 'tulip', sunflower: 'sunflower', daisy_orange: 'daisy', daisy_coral: 'daisy', lily_pink: 'lily', lily_white: 'lilyw', hydrangea: 'hydrangea', carnation: 'carnation', eucalyptus: 'eucalyptus', babys: 'babys' };
  return { MOUTH, PHOTO, VASE, WRAPB, WRAPF, DEFS, ensureDefs, hash, make, mini };
})();
