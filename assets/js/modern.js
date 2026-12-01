// InkBox — modern interaction layer (runs after ak.js has rendered the page).
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ARR = '<svg class="arr" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // 1. Short logo curtain, first visit of the session only
  if (!reduce && !sessionStorage.getItem('ib-intro')) {
    sessionStorage.setItem('ib-intro', '1');
    const c = document.createElement('div'); c.className = 'intro'; c.innerHTML = '<img src="assets/logo/inkbox-icon-white.svg" alt="">';
    document.body.appendChild(c);
    const out = () => { c.classList.add('out'); setTimeout(() => c.remove(), 1100); };
    addEventListener('load', () => setTimeout(out, 350)); setTimeout(out, 1800);
  }

  // Marquee: duplicate the items so the loop is seamless
  const mq = $('[data-mq]'); mq.innerHTML += mq.innerHTML.replace(/<span>/g, '<span aria-hidden="true">');

  // 2. Header: glass, hide on scroll down, scroll progress; back-to-top ring
  const hd = $('.hd'), bar = $('[data-sprog]'), top = $('[data-totop]'), ring = $('[data-ring]');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
    bar.style.transform = `scaleX(${p})`;
    hd.classList.toggle('hide', y > 400 && y > lastY && !hd.classList.contains('open'));
    top.classList.toggle('show', y > 900);
    ring.style.strokeDashoffset = 132 * (1 - p);
    // hero parallax
    const hero = $('[data-hero]');
    if (!reduce && y < hero.offsetHeight + 200) $$('.sl > img', hero).forEach((im) => (im.style.translate = `0 ${y * 0.25}px`));
    lastY = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  // 3. Hero headline: word-by-word rise
  $$('.sl h1').forEach((h) => {
    h.innerHTML = h.innerHTML.split(/(<br>)/).map((part) => part === '<br>' ? part :
      part.split(' ').filter(Boolean).map((w, i) => `<span class="w"><span style="transition-delay:${0.08 * i}s">${w}</span></span>`).join(' ')).join('');
  });
  $$('.sl .pill, .fc .pill, .split-t .lm').forEach((b) => { if (!b.querySelector('svg')) b.insertAdjacentHTML('beforeend', ARR); });

  // 4. Feature cards: tags, spotlight, tilt
  const TAGS = ['Best seller', 'New', 'Genuine', 'Photo', 'Season', 'Business'];
  $$('.fc').forEach((c, i) => { c.insertAdjacentHTML('afterbegin', `<span class="tag">${TAGS[i]}</span><span class="spot"></span>`); });
  const tilt = (card, e) => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${y * 100}%`);
    card.style.setProperty('--ry', `${(x - 0.5) * 6}deg`); card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
  };
  if (fine && !reduce) {
    document.addEventListener('pointermove', (e) => { const c = e.target.closest('.fc, .sc'); if (c) tilt(c, e); });
    document.addEventListener('pointerout', (e) => { const c = e.target.closest('.fc, .sc'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } });
  }
  const decorateSeries = () => $$('.sc').forEach((c) => { if (!c.querySelector('.spot')) { c.insertAdjacentHTML('afterbegin', '<span class="spot"></span>'); const p = c.querySelector('.pill'); if (p) p.insertAdjacentHTML('beforeend', ARR); } });
  decorateSeries();
  new MutationObserver(decorateSeries).observe($('[data-series]'), { childList: true });

  // 5. Tabs: sliding indicator
  const tabs = $('[data-tabs]'), ind = document.createElement('span'); ind.className = 'ind'; tabs.prepend(ind);
  const moveInd = () => { const b = $('button.on', tabs); ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  $$('button', tabs).forEach((b) => b.addEventListener('click', () => requestAnimationFrame(moveInd)));
  addEventListener('resize', moveInd); document.fonts.ready.then(moveInd); moveInd();

  // 6. Categories: arrows + drag to scroll
  const cats = $('[data-cats]'), cw = document.createElement('div'); cw.className = 'cats-wrap';
  cats.parentNode.insertBefore(cw, cats); cw.appendChild(cats);
  cw.insertAdjacentHTML('beforeend', '<button class="c-arr l" aria-label="Scroll left"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button class="c-arr r" aria-label="Scroll right"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>');
  const arrows = () => { $('.c-arr.l', cw).classList.toggle('show', cats.scrollLeft > 5); $('.c-arr.r', cw).classList.toggle('show', cats.scrollLeft < cats.scrollWidth - cats.clientWidth - 5); };
  $('.c-arr.l', cw).onclick = () => cats.scrollBy({ left: -cats.clientWidth * 0.8, behavior: 'smooth' });
  $('.c-arr.r', cw).onclick = () => cats.scrollBy({ left: cats.clientWidth * 0.8, behavior: 'smooth' });
  cats.addEventListener('scroll', arrows, { passive: true }); arrows();
  const dragScroll = (el) => {
    let down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; el.classList.add('drag'); } el.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { down = false; setTimeout(() => el.classList.remove('drag'), 0); });
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  };
  dragScroll(cats); dragScroll($('[data-prods]'));

  // 7. Product cards: wishlist, quick view, "selling fast" bar
  const HEART = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  $$('.pc').forEach((c, i) => {
    $('.im', c).insertAdjacentHTML('beforeend', '<span class="qv">Quick view</span>');
    c.insertAdjacentHTML('afterbegin', `<button class="wish" aria-label="Add to wishlist">${HEART}</button>`);
    const v = [0.78, 0.62, 0.45, 0.84, 0.36, 0.7, 0.55, 0.4][i % 8];
    $('.pr', c).insertAdjacentHTML('afterend', `<div class="stock">Selling fast · ${Math.round(v * 100)}% sold<div class="bar"><i style="--v:${v}"></i></div></div>`);
  });
  document.addEventListener('click', (e) => {
    const w = e.target.closest('.wish'); if (!w) return;
    w.classList.toggle('on'); toast(w.classList.contains('on') ? 'Saved to your wishlist' : 'Removed from your wishlist');
  });
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); } }), { threshold: 0.4 });
  $$('.pc').forEach((c) => io.observe(c));

  // 8. Fly-to-cart + toast (instead of popping the drawer open)
  const cartBtn = $('[data-cart-open]');
  let tt;
  function toast(msg, img) {
    const t = $('[data-toast]'); t.innerHTML = `${img ? `<img src="${img}" alt="">` : ''}<span>${msg}</span>`;
    t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600);
  }
  document.addEventListener('cart:add', (e) => {
    const { btn, product } = e.detail, host = btn.closest('.pc, .hs-pop, .ss-item, .if-p, .sr-i, .pf-r, .tool, .srch-in'), src = host && host.querySelector('img'), b = cartBtn.getBoundingClientRect(), a = src ? src.getBoundingClientRect() : null;
    const img = `images/products/${product.img}.webp`;
    if (!reduce && src) {
      const f = document.createElement('img'); f.src = src.src; f.className = 'flyer';
      Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
      document.body.appendChild(f);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        f.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.08)`; f.style.opacity = '.3';
      }));
      setTimeout(() => { f.remove(); const n = $('[data-cart-count]'); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }, 800);
    }
    hd.classList.remove('hide');
    toast(`${product.name} added. <a href="#" data-view-cart>View cart</a>`, img);
  });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-view-cart]')) { e.preventDefault(); cartBtn.click(); } });

  // 9. Count-up stats
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    $$('.stats b', en.target).forEach((b) => {
      const m = b.textContent.match(/^([\d,]+)(.*)$/); if (!m || reduce) return;
      const end = +m[1].replace(/,/g, ''), suf = m[2], t0 = performance.now(), dur = 1600;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(end * e2).toLocaleString('en-LK') + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }), { threshold: 0.4 });
  cio.observe($('.band'));

  // 10. Tech carousel: swipe/drag + highlight current
  const track = $('[data-tech]'), prev = $('[data-tprev]'), next = $('[data-tnext]');
  const mark = () => { const i = $$('[data-bars] i').findIndex((x) => x.classList.contains('on')); $$('.tc', track).forEach((c, k) => c.classList.toggle('cur', k === i)); };
  [prev, next].forEach((b) => b.addEventListener('click', () => setTimeout(mark)));
  mark();
  let sx = null;
  track.addEventListener('pointerdown', (e) => { sx = e.clientX; track.classList.add('drag'); });
  addEventListener('pointerup', (e) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; track.classList.remove('drag'); if (Math.abs(dx) > 50) (dx < 0 ? next : prev).click(); });
  track.addEventListener('dragstart', (e) => e.preventDefault());

  // 11. Section titles + product rows reveal (titles get their own trigger)
  const tio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); tio.unobserve(en.target); } }), { threshold: 0.2 });
  $$('.st').forEach((s) => { if (!s.closest('.rv')) { s.classList.add('rv'); tio.observe(s); } });

  // Sample product page: printer cards, images and titles open product.html
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, .wish')) return;
    const c = e.target.closest('.pc .im, .pc h3, .sc');
    if (c) { e.preventDefault(); location.href = 'product.html'; }
  });
  $$('.pc .im, .pc h3').forEach((el) => (el.style.cursor = 'pointer'));
})();
