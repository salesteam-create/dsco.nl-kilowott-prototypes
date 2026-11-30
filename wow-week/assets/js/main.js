/* WOW Week in Alkmaar · interaction & motion
   GSAP 3 + ScrollTrigger + Lenis (vendored in /assets/js) */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Share links (works without motion) ---------- */
  (function shareLinks() {
    var url = encodeURIComponent(location.href.split('#')[0]);
    var text = encodeURIComponent('The WOW Week in Alkmaar · Dutch Seating Company · 27 December – 3 January');
    var map = {
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + url,
      whatsapp: 'https://wa.me/?text=' + text + '%20' + url,
      pinterest: 'https://pinterest.com/pin/create/button/?url=' + url + '&description=' + text,
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + url
    };
    $$('[data-share]').forEach(function (a) { a.href = map[a.getAttribute('data-share')]; });
    var copy = $('[data-copy]');
    if (copy) copy.addEventListener('click', function () {
      var done = function () { copy.textContent = 'Link copied'; setTimeout(function () { copy.textContent = 'Copy link'; }, 2200); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href.split('#')[0]).then(done, done); else done();
    });
  })();

  if (typeof gsap === 'undefined') { var l = $('.loader'); if (l) l.remove(); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Text splitting (keeps <em> etc.) ---------- */
  function splitWords(el, masked) {
    var out = document.createDocumentFragment();
    function walk(node, parent) {
      node.childNodes.forEach(function (child) {
        if (child.nodeType === 3) {
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { parent.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'word';
            w.textContent = part;
            if (masked) {
              var m = document.createElement('span');
              m.className = 'line';
              m.style.display = 'inline-block';
              m.style.verticalAlign = 'top';
              m.appendChild(w);
              parent.appendChild(m);
            } else parent.appendChild(w);
          });
        } else if (child.nodeType === 1) {
          var clone = child.cloneNode(false);
          parent.appendChild(clone);
          walk(child, clone);
        }
      });
    }
    walk(el, out);
    el.innerHTML = '';
    el.appendChild(out);
    return $$('.word', el);
  }

  /* ---------- Reduced motion: show everything, no smooth scroll ---------- */
  if (reduce) {
    var ld = $('.loader'); if (ld) ld.remove();
    headerAndDock(null);
    roomInterval();
    return;
  }

  /* ---------- Smooth scroll ---------- */
  var lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  $$('[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var t = id && id.length > 1 ? $(id) : null;
      if (!t) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: id === '#visit' ? -40 : 0, duration: 1.8 });
    });
  });

  /* ---------- Prepare split text ---------- */
  $$('[data-split]').forEach(function (el) { splitWords(el, true); gsap.set($$('.word', el), { yPercent: 110 }); });
  var scrubSets = $$('[data-scrub-words]').map(function (el) { return { el: el, words: splitWords(el, false) }; });

  /* ---------- Loader → hero intro ---------- */
  var heroImg = $('.hero__media img');
  gsap.set('[data-hero]', { y: 30, opacity: 0 });
  gsap.set('.hero__title .line-inner', { yPercent: 110 });

  gsap.set('.loader__wow i', { yPercent: 105 });
  var intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  intro
    .to('.loader__wow i', { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.05)
    .to('.loader__meta', { opacity: 1, duration: 0.8 }, 0.5)
    .to('.loader__bar', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.2)
    .to('.loader__wow i', { yPercent: -110, duration: 0.8, stagger: 0.06, ease: 'power3.in' }, 1.6)
    .to('.loader__meta', { opacity: 0, duration: 0.4 }, 1.6)
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 2.05)
    .fromTo(heroImg, { scale: 1.3 }, { scale: 1.06, duration: 2.4, ease: 'expo.out' }, 2.2)
    .to('.hero__title .line-inner', { yPercent: 0, duration: 1.4, stagger: 0.12 }, 2.45)
    .to('[data-hero]', { y: 0, opacity: 1, duration: 1.2, stagger: 0.09 }, 2.7)
    .add(function () {
      var l = $('.loader'); if (l) l.remove();
      lenis.start();
      ScrollTrigger.refresh();
    }, 3.2);

  var started = false;
  function go() { if (started) return; started = true; intro.play(); }
  if (heroImg.complete) setTimeout(go, 150);
  else { heroImg.addEventListener('load', go); heroImg.addEventListener('error', go); }
  setTimeout(go, 2500);

  /* ---------- Hero scroll-out ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero__media', { yPercent: 18, ease: 'none' }, 0)
    .to('.hero__content', { yPercent: -12, opacity: 0, ease: 'none' }, 0);

  /* ---------- Generic reveals ---------- */
  $$('[data-reveal]').forEach(function (el) {
    gsap.from(el, { y: 36, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('[data-split]').forEach(function (el) {
    gsap.to($$('.word', el), { yPercent: 0, duration: 1.3, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-img-reveal]').forEach(function (fr) {
    var img = $('img', fr);
    var inner = img && img.hasAttribute('data-inner-parallax');
    var tl = gsap.timeline({ scrollTrigger: { trigger: fr, start: 'top 88%' } });
    tl.fromTo(fr, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
    if (img && !inner) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.15);
  });
  $$('[data-inner-parallax]').forEach(function (img) {
    gsap.set(img, { scale: 1.18 });
    gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('[data-speed]').forEach(function (el) {
    var s = parseFloat(el.getAttribute('data-speed')) || 0;
    gsap.fromTo(el, { y: function () { return s * window.innerHeight * 0.5; } }, {
      y: function () { return -s * window.innerHeight * 0.5; }, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
    });
  });

  /* ---------- Word-by-word scrub (manifesto + quote) ---------- */
  scrubSets.forEach(function (set) {
    var isManifesto = set.el.classList.contains('manifesto__text');
    gsap.to(set.words, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: {
        trigger: isManifesto ? '.manifesto' : set.el,
        start: isManifesto ? 'top 60%' : 'top 80%',
        end: isManifesto ? 'bottom 75%' : 'bottom 45%',
        scrub: true
      }
    });
  });

  /* ---------- Responsive, pinned chapters ---------- */
  var mm = gsap.matchMedia();

  mm.add('(min-width: 861px)', function () {
    /* Programme: horizontal gallery */
    var track = $('.programme__track');
    var pin = $('.programme__pin');
    var bar = $('.programme__bar i');
    var count = $('.programme__count');
    var cards = $$('.card', track);
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };

    var horiz = gsap.to(track, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: function () { return '+=' + dist(); },
        pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: function (self) {
          gsap.set(bar, { scaleX: self.progress });
          var i = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
          count.textContent = (i < 10 ? '0' + i : i) + ' / ' + (cards.length < 10 ? '0' + cards.length : cards.length);
        }
      }
    });
    cards.forEach(function (card) {
      var img = $('.card__media:not(.card__media--product) img', card);
      if (img) gsap.fromTo(img, { xPercent: -3 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: horiz, start: 'left right', end: 'right left', scrub: true } });
      gsap.from($('.card__body', card), { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: card, containerAnimation: horiz, start: 'left 85%' } });
    });

    /* Spotlight: the window grows continuously from the moment it enters view,
       then opens to full bleed while pinned. Linear easing + scrub smoothing keeps
       the motion evenly spread over the scroll instead of bunching up. */
    ScrollTrigger.create({ trigger: '.spotlight', start: 'top top', end: '+=180%', pin: true, anticipatePin: 1 });
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.spotlight', start: 'top bottom',
        end: function () { return '+=' + window.innerHeight * 2.8; },
        scrub: 1.2, invalidateOnRefresh: true
      }
    })
      // approach: section scrolls into view, window already widening
      .fromTo('.spotlight__media', { clipPath: 'inset(16% 32% 26% 32%)' }, { clipPath: 'inset(8% 20% 16% 20%)', duration: 1 }, 0)
      .fromTo('.spotlight__media img', { scale: 1.3 }, { scale: 1.14, duration: 1 }, 0)
      // pinned: open to full bleed
      // explicit from-values: browsers shorten inset() to 3 values, which GSAP would read as left = 0 (a sideways jump)
      .fromTo('.spotlight__media', { clipPath: 'inset(8% 20% 16% 20%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'sine.inOut', immediateRender: false }, 1)
      .to('.spotlight__media img', { scale: 1, duration: 1.3 }, 1)
      .to('.spotlight__label', { opacity: 0, y: 30, duration: 0.45 }, 1)
      .to('.spotlight__shade', { opacity: 1, duration: 0.5 }, 1.7)
      .fromTo('.spotlight__content', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power1.out' }, 1.9)
      .to({}, { duration: 0.4 }, 2.4);

    /* Room: paintings change on the wall as you scroll */
    var pieces = $$('.room__art .piece');
    var title = $('[data-room-title]'), meta = $('[data-room-meta]'), dots = $$('.room__dots i');
    var current = 0;
    function show(i) {
      if (i === current) return;
      // paintings on a wall don't slide: a calm crossfade only
      gsap.to(pieces[current], { opacity: 0, duration: 0.9, ease: 'power1.inOut' });
      gsap.to(pieces[i], { opacity: 1, duration: 0.9, ease: 'power1.inOut' });
      title.textContent = pieces[i].getAttribute('data-title');
      meta.textContent = pieces[i].getAttribute('data-meta');
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
      current = i;
    }
    gsap.set(pieces, { opacity: 0 }); gsap.set(pieces[0], { opacity: 1 });
    gsap.fromTo('.room__scene', { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.room', start: 'top bottom', end: 'top top', scrub: true } });
    ScrollTrigger.create({
      trigger: '.room', start: 'top top', end: '+=180%', pin: true,
      onUpdate: function (self) { show(Math.min(pieces.length - 1, Math.floor(self.progress * pieces.length))); }
    });

    return function () { current = 0; };
  });

  mm.add('(max-width: 860px)', function () {
    $$('.card').forEach(function (card) {
      gsap.from(card, { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } });
    });
    gsap.fromTo('.spotlight__media img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.spotlight', start: 'top bottom', end: 'bottom top', scrub: true } });
    var stop = roomInterval();
    return stop;
  });

  /* ---------- Materials marquee (speeds up with scroll) ---------- */
  var row = $('[data-marquee]');
  if (row) {
    row.innerHTML += row.innerHTML;
    $$('img', row).forEach(function (im, i) { if (i >= $$('img', row).length / 2) im.alt = ''; });
    var loop = gsap.to(row, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
    var boost = gsap.quickTo(loop, 'timeScale', { duration: 0.6, ease: 'power2.out' });
    lenis.on('scroll', function (e) { boost(1 + Math.min(4, Math.abs(e.velocity) * 0.12)); });
  }

  /* ---------- Visit: giant WOW drifts ---------- */
  gsap.fromTo('[data-bigword]', { xPercent: 2 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- Header + dock ---------- */
  headerAndDock(lenis);

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* ===== helpers ===== */
  function headerAndDock() {
    var header = $('.header'), dock = $('.dock');
    var hero = $('.hero'), visit = $('#visit');
    function update() {
      var y = window.scrollY || document.documentElement.scrollTop;
      var heroEnd = hero.offsetHeight - 90;
      header.classList.toggle('is-solid', y > heroEnd);
      var vt = visit.getBoundingClientRect().top;
      dock.classList.toggle('is-on', y > heroEnd * 0.7 && vt > window.innerHeight * 0.6);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function roomInterval() {
    var pieces = $$('.room__art .piece');
    var title = $('[data-room-title]'), meta = $('[data-room-meta]'), dots = $$('.room__dots i');
    if (!pieces.length) return function () {};
    pieces.forEach(function (p, k) { p.style.opacity = k === 0 ? 1 : 0; p.style.transition = 'opacity .9s ease'; });
    var i = 0;
    var id = setInterval(function () {
      pieces[i].style.opacity = 0;
      i = (i + 1) % pieces.length;
      pieces[i].style.opacity = 1;
      title.textContent = pieces[i].getAttribute('data-title');
      meta.textContent = pieces[i].getAttribute('data-meta');
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    }, 3200);
    return function () { clearInterval(id); pieces.forEach(function (p) { p.style.transition = ''; p.style.opacity = ''; }); };
  }
})();
