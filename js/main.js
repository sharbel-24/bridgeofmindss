/* Bridge of Minds — interactions
   GSAP + ScrollTrigger, Lenis smooth scroll, Three.js particle bridge. Vanilla JS, no framework. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  /* ---------------- Content ---------------- */
  const services = [
    { name: 'Brand strategy & identity', video: 'media/p1.mp4',
      text: 'Positioning, naming, identity systems and brand stories built to last — rooted in who you are, why you exist and who you are for.',
      tags: ['Brand audit', 'Positioning', 'Visual identity', 'Tone of voice', 'Guidelines'] },
    { name: 'Integrated marketing', video: 'media/p5.mp4',
      text: 'One plan across every touchpoint: launches, campaigns and always-on activity that move together across Lebanon, the UAE and the wider MENA region.',
      tags: ['Go-to-market', 'Campaign strategy', 'Media planning', 'Launches'] },
    { name: 'Communications & PR', video: 'media/p2.mp4',
      text: 'A tailored, digital-first PR approach built on the brand story — forming meaningful relationships with your audience and giving the brand its human side.',
      tags: ['Press relations', 'Digital PR', 'Influencers', 'Openings & events', 'Crisis comms'] },
    { name: 'Digital & social media', video: 'media/p6.mp4',
      text: 'Social strategy, community and performance — content calendars and paid media that keep the right people talking about you.',
      tags: ['Social strategy', 'Community management', 'Paid social', 'Analytics'] },
    { name: 'Creative & content', video: 'media/p3.mp4',
      text: 'Art direction, photography, film and copy — the craft that turns a strategy into something people stop to look at.',
      tags: ['Art direction', 'Photo & video', 'Copywriting', 'Web & digital design'] }
  ];
  const work = [
    { client: 'Kempinski Hotels', sector: 'Hospitality', tag: 'PR · Hotel opening', v: 'p1' },
    { client: 'Resense Spa', sector: 'Wellness', tag: 'Watch preview', v: 'p2' },
    { client: 'Laboratoire SVR', sector: 'Dermocosmetics', tag: 'Watch preview', v: 'p3' },
    { client: 'TONIA Chocolatier', sector: 'Food & beverage', tag: 'Watch preview', v: 'p4' },
    { client: 'Saint Georges University of Beirut', sector: 'Education', tag: 'Watch preview', v: 'p5' },
    { client: 'Honor', sector: 'Technology', tag: 'Watch preview', v: 'p6' }
  ];
  const clientsA = ['Kempinski Hotels', 'Movenpick', 'Caudalie', 'Laboratoire SVR', 'Revitalash', 'HTC', 'Honor', 'BHV', 'Iflix', 'Zwitsal', 'Castania', 'House of Marmalade'];
  const clientsB = ['Resense Spa', 'TONIA Chocolatier', 'Le Rouge Beirut', 'Nanaya Beach Club', 'Hemingway’s', 'Arab Open University', 'La Siesta', 'Pharmagroup', 'Iris Beirut', 'Maison Mirath', '3F Perfumes', 'Katana'];
  const clientGrid = ['Kempinski Hotels', 'Movenpick', 'Caudalie', 'Laboratoire SVR', 'Honor', 'HTC', 'BHV', 'Iflix', 'Revitalash', 'Zwitsal', 'Castania', 'Resense Spa', 'TONIA Chocolatier', 'Saint Georges University of Beirut', 'Arab Open University', 'Pharmagroup', 'MedCities', 'La Siesta Hotel & Beach Resort', 'Le Rouge Beirut', 'House of Marmalade', 'Nicolas Jebran', 'Fair Trade', 'Finance Swiss', 'Kempinski Al Othman Al Khobar'];
  const quotes = [
    { q: 'The team is fully dedicated to handling Resense Spa as if it’s their own.', n: 'Rita Salem', r: 'Wellness & Spa Director, Resense Spa' },
    { q: '…great buzz in 6 months within the Lebanese market.', n: 'Nadine Hamdan', r: 'COO & Art Director' },
    { q: '…raises the bar consistently.', n: 'Melhem Tawk', r: 'Managing Director' }
  ];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  $('#services-list').innerHTML = services.map((s, i) => `
    <li class="services__item" data-video="${s.video}">
      <button class="services__row" aria-expanded="false" aria-controls="svc-${i}" data-cursor="Open">
        <span class="services__name">${esc(s.name)}</span><span class="services__plus" aria-hidden="true">+</span>
      </button>
      <div class="services__body" id="svc-${i}"><div class="services__inner">
        <p>${esc(s.text)}</p><ul>${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div></div>
    </li>`).join('');

  $('.work__end').insertAdjacentHTML('beforebegin', work.map((w) => `
    <article class="card" data-cursor="Play">
      <div class="card__media">
        <span class="card__tag">${esc(w.tag)}</span>
        <img src="media/${w.v}.jpg" alt="" width="640" height="400">
        <video muted loop playsinline preload="none" data-src="media/${w.v}.mp4" aria-hidden="true"></video>
      </div>
      <div class="card__info"><h3 class="card__title">${esc(w.client)}</h3><span class="card__sector">${esc(w.sector)}</span></div>
    </article>`).join(''));

  const rowHTML = (arr) => { const one = arr.map((c) => `<span>${esc(c)}</span>`).join(''); return one + one; };
  $('[data-marquee="1"]').innerHTML = rowHTML(clientsA);
  $('[data-marquee="-1"]').innerHTML = rowHTML(clientsB);
  $('#clientGrid').innerHTML = clientGrid.map((c) => `<div>${esc(c)}</div>`).join('');
  $('#quotes').innerHTML = quotes.map((q, i) => `
    <figure class="quotes__item${i === 0 ? ' is-active' : ''}" style="margin:0">
      <blockquote>“${esc(q.q)}”</blockquote>
      <figcaption><b>${esc(q.n)}</b><span>${esc(q.r)}</span></figcaption>
    </figure>`).join('') + '<p class="note">Testimonials from bridgeofminds.com, shortened.</p>';
  $('#year').textContent = new Date().getFullYear();

  /* ---------------- Footer clocks ---------------- */
  const clocks = $$('[data-tz]');
  const tick = () => clocks.forEach((el) => {
    try { el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()); } catch (e) { /* noop */ }
  });
  tick(); setInterval(tick, 15000);

  /* ---------------- Form ---------------- */
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget, st = $('#formStatus');
    const name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) { st.textContent = 'Please add your name, a valid email and a short message.'; return; }
    st.textContent = `Thanks, ${name}. This template form isn’t connected to a mail service yet — wire it to your backend, or email info@bridgeofminds.com.`;
  });

  /* ---------------- Reel modal ---------------- */
  const reel = $('#reel'), reelVideo = $('#reelVideo');
  const openReel = () => { reelVideo.src = 'media/hero.mp4'; reel.classList.add('is-open'); reelVideo.play().catch(() => {}); lenis && lenis.stop(); $('#reelClose').focus(); };
  const closeReel = () => { reel.classList.remove('is-open'); reelVideo.pause(); lenis && lenis.start(); };
  $('#reelOpen').addEventListener('click', openReel);
  $('#reelClose').addEventListener('click', closeReel);
  reel.addEventListener('click', (e) => { if (e.target === reel) closeReel(); });

  /* ---------------- Fallback without GSAP ---------------- */
  let lenis = null;
  if (!hasGsap) {
    $('#loader').remove(); document.body.classList.remove('is-loading'); window.__bomReady = true;
    $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } }));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out', duration: 1.2 });

  /* ---------------- Lenis smooth scroll ---------------- */
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const scrollTo = (target) => {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.6, offset: 0 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  /* ---------------- Text splitting (word masks) ---------------- */
  const splitWords = (el) => {
    const nodes = Array.from(el.childNodes); el.innerHTML = '';
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
          const m = document.createElement('span'); m.className = 'mask';
          const i = document.createElement('span'); i.textContent = part; m.appendChild(i); el.appendChild(m);
        });
      } else {
        const m = document.createElement('span'); m.className = 'mask';
        const i = document.createElement('span'); i.appendChild(n); m.appendChild(i); el.appendChild(m);
      }
    });
    return $$('.mask > span', el);
  };

  /* ---------------- Cursor ---------------- */
  if (fine && !reduce) {
    document.body.classList.add('has-cursor');
    const dot = $('.cursor'), ring = $('.cursor-ring'), label = $('span', ring);
    gsap.set([dot, ring], { x: innerWidth / 2, y: innerHeight / 2 });
    const dx = gsap.quickTo(dot, 'x', { duration: .15, ease: 'power3' }), dy = gsap.quickTo(dot, 'y', { duration: .15, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: .55, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .55, ease: 'power3' });
    addEventListener('pointermove', (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener('mouseleave', () => ring.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => ring.classList.remove('is-hidden'));
    document.addEventListener('pointerover', (e) => {
      const lab = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, input, textarea, label');
      ring.classList.toggle('is-label', !!lab);
      ring.classList.toggle('is-hover', !lab && !!link);
      label.textContent = lab ? lab.dataset.cursor : '';
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const s = el.classList.contains('contact__circle') ? .45 : .3;
        xTo((e.clientX - r.left - r.width / 2) * s); yTo((e.clientY - r.top - r.height / 2) * s);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ---------------- Navigation + menu ---------------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  let menuOpen = false;
  const menuLinks = $$('.menu__list a'), menuAside = $$('.menu__aside > div');
  const menuTl = gsap.timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    .to(menu, { clipPath: 'circle(150% at calc(100% - 60px) 44px)', duration: 1.1, ease: 'expo.inOut' })
    .from(menuLinks, { yPercent: 110, stagger: .05, duration: 1 }, '-=.45')
    .from(menuAside, { y: 30, opacity: 0, stagger: .06, duration: .8 }, '<.2');
  const toggleMenu = (open) => {
    menuOpen = open; burger.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
    $('.burger__label').textContent = open ? 'Close' : 'Menu';
    if (open) { menuTl.timeScale(1).play(); lenis && lenis.stop(); }
    else { menuTl.timeScale(1.6).reverse(); lenis && lenis.start(); }
  };
  burger.addEventListener('click', () => toggleMenu(!menuOpen));
  const onNavScroll = () => nav.classList.toggle('is-scrolled', (window.scrollY || document.documentElement.scrollTop) > 40);
  addEventListener('scroll', onNavScroll, { passive: true }); onNavScroll();
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (menuOpen) toggleMenu(false); if (reel.classList.contains('is-open')) closeReel(); } });

  $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => {
    const href = a.getAttribute('href'); if (!href || href[0] !== '#') return;
    e.preventDefault();
    if (menuOpen) { toggleMenu(false); setTimeout(() => scrollTo(href), 450); } else scrollTo(href);
  }));

  if (lenis) {
    lenis.on('scroll', ({ scroll, direction }) => {
      nav.classList.toggle('is-hidden', direction === 1 && scroll > innerHeight * .6 && !menuOpen);
    });
  }

  /* ---------------- Preloader → hero intro ---------------- */
  const heroVideo = $('#heroVideo');
  const heroLines = $$('[data-hero-line] > span');
  gsap.set(heroLines, { yPercent: 105 });
  gsap.set('[data-hero-meta]', { opacity: 0, y: 30 });
  gsap.set(nav, { opacity: 0 });
  const counter = { v: 0 };
  let ready = false;
  const markReady = () => { ready = true; };
  if (heroVideo.readyState >= 3) markReady(); else { heroVideo.addEventListener('canplay', markReady, { once: true }); setTimeout(markReady, 2600); }
  heroVideo.play().catch(() => {});
  const runLoader = () => {
    gsap.to(counter, { v: 100, duration: 1.8, ease: 'power2.inOut',
      onUpdate: () => { $('#loaderCount').textContent = Math.round(counter.v); gsap.set('#loaderBar', { scaleX: counter.v / 100 }); },
      onComplete: function finish() {
        if (!ready) { setTimeout(finish, 120); return; }
        window.__bomReady = true;
        const tl = gsap.timeline();
        tl.to('#loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
          .add(() => { $('#loader').remove(); document.body.classList.remove('is-loading'); lenis && lenis.start(); ScrollTrigger.refresh(); })
          .fromTo('#heroMedia', { scale: 1.25 }, { scale: 1, duration: 2.2 }, '<.2')
          .to(heroLines, { yPercent: 0, stagger: .12, duration: 1.4 }, '<.25')
          .to('[data-hero-meta]', { opacity: 1, y: 0, duration: 1 }, '<.5')
          .to(nav, { opacity: 1, duration: .8 }, '<');
      } });
  };
  if (reduce) { $('#loader').remove(); document.body.classList.remove('is-loading'); gsap.set([heroLines, '[data-hero-meta]', nav], { clearProps: 'all' }); window.__bomReady = true; lenis && lenis.start(); }
  else runLoader();

  if (reduce) return; // everything below is decorative motion

  /* ---------------- Hero scroll: video frames down, title drifts apart ---------------- */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('#heroMedia', { scale: .88, borderRadius: 32, ease: 'none' }, 0)
    .to('[data-hero-line="l"]', { xPercent: -12, ease: 'none' }, 0)
    .to('[data-hero-line="r"]', { xPercent: 12, ease: 'none' }, 0)
    .to('.hero__inner', { opacity: 0, ease: 'none' }, .3);
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top',
    onLeave: () => heroVideo.pause(), onEnterBack: () => heroVideo.play().catch(() => {}) });

  /* ---------------- Section themes (background colour transitions) ---------------- */
  $$('[data-theme]').forEach((sec) => {
    ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => { if (self.isActive) document.body.classList.toggle('theme-light', sec.dataset.theme === 'light'); } });
  });

  /* ---------------- Word-mask reveals ---------------- */
  $$('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 110, rotate: 4, stagger: .045, duration: 1.3,
      scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1.2, scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  /* ---------------- About: scrubbed statement + counters ---------------- */
  const st = $('#statement');
  st.innerHTML = st.textContent.split(' ').map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
  gsap.to($$('.w', st), { opacity: 1, stagger: .1, ease: 'none',
    scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 40%', scrub: true } });
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', o = { v: end > 1000 ? end - 40 : 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
  });

  /* ---------------- Parallax ---------------- */
  $$('[data-speed]').forEach((el) => {
    gsap.to(el, { yPercent: parseFloat(el.dataset.speed) * 100, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------------- Services: accordion + hover video follower ---------------- */
  $$('.services__item').forEach((item) => {
    const btn = $('.services__row', item), body = $('.services__body', item);
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.services__item.is-open').forEach((o) => { if (o !== item) { o.classList.remove('is-open'); $('.services__row', o).setAttribute('aria-expanded', 'false'); gsap.to($('.services__body', o), { height: 0, duration: .7, ease: 'expo.inOut' }); } });
      item.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open);
      gsap.to(body, { height: open ? 'auto' : 0, duration: .8, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
    });
  });
  gsap.from('.services__item', { y: 60, opacity: 0, stagger: .08, duration: 1.2, scrollTrigger: { trigger: '.services__list', start: 'top 85%' } });
  if (fine) {
    const fol = $('#follower'), fv = $('video', fol);
    const fx = gsap.quickTo(fol, 'x', { duration: .7, ease: 'power3' }), fy = gsap.quickTo(fol, 'y', { duration: .7, ease: 'power3' });
    const list = $('#services-list');
    list.addEventListener('pointermove', (e) => { fx(e.clientX + 30); fy(e.clientY - 110); });
    $$('.services__item').forEach((item) => item.addEventListener('pointerenter', () => {
      if (!fv.src.endsWith(item.dataset.video)) { fv.src = item.dataset.video; }
      fv.play().catch(() => {});
      gsap.to(fol, { opacity: 1, scale: 1, rotate: gsap.utils.random(-6, 6), duration: .6 });
    }));
    list.addEventListener('pointerleave', () => { gsap.to(fol, { opacity: 0, scale: .6, duration: .5 }); fv.pause(); });
  }

  /* ---------------- Work: horizontal reel, video previews, tilt ---------------- */
  const track = $('#workTrack'), cards = $$('.card');
  const playCard = (c) => { const v = $('video', c); if (!v.src) v.src = v.dataset.src; v.play().then(() => c.classList.add('is-playing')).catch(() => {}); };
  const stopCard = (c) => { const v = $('video', c); c.classList.remove('is-playing'); if (v.src) v.pause(); };
  cards.forEach((c) => {
    if (fine) {
      const media = $('.card__media', c);
      c.addEventListener('pointerenter', () => playCard(c));
      c.addEventListener('pointerleave', () => { stopCard(c); gsap.to(media, { rotateX: 0, rotateY: 0, duration: .8 }); });
      c.addEventListener('pointermove', (e) => {
        const r = media.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(media, { rotateY: px * 10, rotateX: -py * 10, duration: .6, ease: 'power3' });
      });
    }
  });
  if (!fine && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => (en.isIntersecting ? playCard(en.target) : stopCard(en.target))), { threshold: .6 });
    cards.forEach((c) => io.observe(c));
  }

  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#workPin', pin: true, start: 'top top', end: () => '+=' + dist(), scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => gsap.set('#workProgress', { scaleX: s.progress }) } });
    cards.forEach((c) => {
      gsap.fromTo($('img', c), { scale: 1.25, xPercent: -6 }, { scale: 1.05, xPercent: 6, ease: 'none',
        scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => gsap.set(track, { clearProps: 'transform' });
  });
  const step = (dir) => { const w = cards[0].getBoundingClientRect().width + 24; track.scrollBy({ left: dir * w, behavior: 'smooth' }); };
  $('#workPrev').addEventListener('click', () => step(-1));
  $('#workNext').addEventListener('click', () => step(1));
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  /* ---------------- Philosophy: clip-path section transition ---------------- */
  gsap.fromTo('.philosophy', { clipPath: 'inset(8% 6% 0% 6% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: '.philosophy', start: 'top bottom', end: 'top 15%', scrub: true } });

  /* ---------------- Clients: velocity-reactive marquee ---------------- */
  $$('[data-marquee]').forEach((row) => {
    const dir = +row.dataset.marquee; let x = dir > 0 ? 0 : -50, boost = 0, sign = 1;
    const setX = gsap.quickSetter(row, 'xPercent');
    gsap.ticker.add((t, dt) => {
      const v = lenis ? lenis.velocity : 0;
      if (Math.abs(v) > .5) sign = v < 0 ? -1 : 1;
      boost += (Math.min(Math.abs(v), 60) - boost) * .08;
      x -= dir * sign * (0.0022 + boost * 0.0009) * dt;
      if (x <= -50) x += 50; if (x > 0) x -= 50;
      setX(x);
    });
  });
  gsap.from('#clientGrid > div', { opacity: 0, y: 30, stagger: { each: .03, from: 'random' }, duration: 1, scrollTrigger: { trigger: '#clientGrid', start: 'top 85%' } });

  /* ---------------- Testimonials ---------------- */
  const qs = $$('.quotes__item'); let qi = 0, qTimer;
  const showQ = (n) => {
    const cur = qs[qi]; qi = (n + qs.length) % qs.length; const nx = qs[qi];
    gsap.to(cur, { opacity: 0, y: -20, duration: .5, ease: 'power2.in', onComplete: () => {
      cur.classList.remove('is-active'); nx.classList.add('is-active');
      gsap.fromTo(nx, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 });
    } });
  };
  const autoQ = () => { clearInterval(qTimer); qTimer = setInterval(() => showQ(qi + 1), 7000); };
  $('#qNext').addEventListener('click', () => { showQ(qi + 1); autoQ(); });
  $('#qPrev').addEventListener('click', () => { showQ(qi - 1); autoQ(); });
  autoQ();

  /* ---------------- Contact circle pulse + footer word ---------------- */
  gsap.from('.contact__circle', { scale: 0, rotate: -90, duration: 1.6, ease: 'elastic.out(1, .6)', scrollTrigger: { trigger: '.contact__circle', start: 'top 90%' } });
  const fw = $('#footWord');
  fw.innerHTML = fw.textContent.split('').map((ch) => `<span>${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
  const fit = () => {
    fw.style.fontSize = '100px';
    const w = $$('span', fw).reduce((a, s) => a + s.getBoundingClientRect().width, 0) || 1;
    fw.style.fontSize = (100 * fw.clientWidth / w * .985).toFixed(2) + 'px';
  };
  fit(); document.fonts && document.fonts.ready.then(() => { fit(); ScrollTrigger.refresh(); });
  addEventListener('resize', fit);
  gsap.from($$('span', fw), { yPercent: 100, opacity: 0, stagger: .035, duration: 1.4, scrollTrigger: { trigger: '#footer', start: 'top 70%' } });

  /* ---------------- Three.js: particle bridge between two minds ---------------- */
  const glHost = $('#gl');
  if (window.THREE && glHost) {
    const T = window.THREE;
    let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' }); } catch (e) { renderer = null; }
    if (renderer) {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      glHost.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const cam = new T.PerspectiveCamera(50, 1, .1, 100); cam.position.set(0, 0, 9);
      const group = new T.Group(); scene.add(group);
      const N_SHORE = 1400, N_ARC = 900;
      const pos = new Float32Array((N_SHORE * 2 + N_ARC) * 3), col = new Float32Array(pos.length), seed = new Float32Array(N_SHORE * 2 + N_ARC);
      const c1 = new T.Color('#4b3dff'), c2 = new T.Color('#b8b1ff'), c3 = new T.Color('#efeae2');
      let k = 0;
      const put = (x, y, z, c, s) => { pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; seed[k] = s; k++; };
      // two "minds": soft spheres of points on either shore
      [-4.2, 4.2].forEach((cx) => {
        for (let i = 0; i < N_SHORE; i++) {
          const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = 1.35 * Math.cbrt(Math.random());
          const s = Math.sqrt(1 - u * u);
          put(cx + r * s * Math.cos(th), -.4 + r * u, r * s * Math.sin(th), Math.random() > .7 ? c2 : c1, Math.random());
        }
      });
      // the bridge: an arc of particles flowing between them (positions animated in the shader)
      for (let i = 0; i < N_ARC; i++) put(0, 0, 0, Math.random() > .5 ? c3 : c2, Math.random());
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3));
      geo.setAttribute('color', new T.BufferAttribute(col, 3));
      geo.setAttribute('seed', new T.BufferAttribute(seed, 1));
      const isArc = new Float32Array(seed.length); for (let i = N_SHORE * 2; i < seed.length; i++) isArc[i] = 1;
      geo.setAttribute('arc', new T.BufferAttribute(isArc, 1));
      const mat = new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexColors: true,
        uniforms: { uT: { value: 0 }, uPR: { value: renderer.getPixelRatio() } },
        vertexShader: `
          attribute float seed; attribute float arc; varying vec3 vC; varying float vA; uniform float uT; uniform float uPR;
          void main(){
            vec3 p = position;
            if (arc > .5) {
              float t = fract(seed + uT * .06);
              float x = mix(-4.2, 4.2, t);
              float y = -.4 + 2.6 * sin(t * 3.14159);
              float j = (fract(seed * 91.7) - .5) * .35;
              p = vec3(x, y + j, (fract(seed * 47.3) - .5) * .35);
              vA = sin(t * 3.14159);
            } else {
              p += .06 * vec3(sin(uT + seed * 40.), cos(uT * .8 + seed * 30.), sin(uT * .6 + seed * 20.));
              vA = .75;
            }
            vC = color;
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_PointSize = (arc > .5 ? 3.2 : 2.2) * uPR * (8. / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying vec3 vC; varying float vA;
          void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vC, vA * smoothstep(.5, 0., d)); }`
      });
      group.add(new T.Points(geo, mat));
      const size = () => { const w = glHost.clientWidth, h = glHost.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 700 ? 14 : 9; cam.updateProjectionMatrix(); };
      const glRO = new ResizeObserver(size); glRO.observe(glHost); size();
      let mx = 0, my = 0, visible = false;
      addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
      ScrollTrigger.create({ trigger: '.philosophy', start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; } });
      gsap.to(group.position, { y: 1.2, ease: 'none', scrollTrigger: { trigger: '.philosophy', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.ticker.add((time) => {
        if (!visible) return;
        mat.uniforms.uT.value = time;
        group.rotation.y += ((mx * .5) - group.rotation.y) * .04;
        group.rotation.x += ((my * .3) - group.rotation.x) * .04;
        renderer.render(scene, cam);
      });
    }
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
