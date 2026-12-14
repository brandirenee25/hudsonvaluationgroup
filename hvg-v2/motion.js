/* Astra restyle v3: small scroll reveals. Content stays visible without JS and with reduced motion. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ready(fn) { if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () {
    if (reduce || !('IntersectionObserver' in window)) { root.classList.remove('js'); return; }

    // lavender accent lines (existing :before of the small labels)
    var st = d.createElement('style');
    st.textContent = '.js .label[data-ax-line]:before,.js .mk-section-label[data-ax-line]:before,.js .mk-eyebrow[data-ax-line]:before,.js .ax-tag[data-ax-line]:before{transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);transform-origin:left center}.js .label[data-ax-line]:not(.ax-in):before,.js .mk-section-label[data-ax-line]:not(.ax-in):before,.js .mk-eyebrow[data-ax-line]:not(.ax-in):before,.js .ax-tag[data-ax-line]:not(.ax-in):before{opacity:0;transform:scaleX(0)}';
    d.head.appendChild(st);

    var lines = [].slice.call(d.querySelectorAll('main h2.ax-tag, main .ax-tag-c, main .page-hero .label, main .mk-section-label, main .mk-eyebrow'));
    lines.forEach(function (el) { el.setAttribute('data-ax-line', ''); });
    var heads = [].slice.call(d.querySelectorAll('main h2, main .ax-h2, main .ax-svc-title, main .ax-bottom-title, main h1'));
    heads = heads.filter(function (el) { return !el.closest('summary') && !el.closest('.page-hero,.bw-hero,.ho-hero'); });
    heads.forEach(function (el) { el.setAttribute('data-ax-fade', ''); });
    var wipes = [].slice.call(d.querySelectorAll('main .ax-face, main .mk-county-img, main .mk-band-art, main picture img:not(.ax-hero-media img)'));
    wipes = wipes.filter(function (el) { return !el.closest('.ax-hero-media'); }).map(function (el) { return el.closest('picture') && el.closest('picture').classList.contains('ax-face') ? el.closest('picture') : el; });
    wipes.forEach(function (el) { el.setAttribute('data-ax-wipe', ''); });
    var locks = [].slice.call(d.querySelectorAll('[data-ax-lock]'));

    var targets = new Map();
    function watch(el, target) { var list = targets.get(el) || []; list.push(target); targets.set(el, list); io.observe(el); }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        (targets.get(e.target) || [e.target]).forEach(function (t) { t.classList.add('ax-in'); });
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
    lines.concat(heads, locks).forEach(function (el) { watch(el, el); });
    // clipped photos are observed through their unclipped parent, so the wipe can start
    wipes.forEach(function (el) { watch(el.parentElement || el, el); });
  });
})();
