// Florabella v2: moving between the homepage and the vase builder.
// Moo, Dec 10 ~6:45pm: "We're going w sleek btw". The Sleek homepage is THE homepage (/v2/ opens it), and the A · B · C pill is gone
// (it was only there so Dr Phil could compare looks). The builder is reached from the homepage's "Build your own vase" / "Build a vase",
// and you get back with its ‹ or the Florabella title. Nothing is lost: /florabella/v2/?v=builder opens the builder directly,
// and /florabella/v2/home/?v=stand shows look C, "the stand" (no visible link to it).
// What's left here: the page fades out before it leaves (the builder's way home uses it), and comes back unfaded from the back/forward cache.
(() => {
  const st = document.createElement('style');
  st.textContent = 'html.leaving body{opacity:0;transition:opacity .22s ease}html.tt *{transition:background-color .35s,color .35s,opacity .35s!important}@media (prefers-reduced-motion: reduce){html.leaving body{transition:none}}';
  document.head.appendChild(st);
  addEventListener('pageshow', () => document.documentElement.classList.remove('leaving'));
})();
