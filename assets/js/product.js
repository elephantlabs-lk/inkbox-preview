// InkBox — product page (sample: InkTank 3-in-1 Wi-Fi Printer). Self-contained: catalog, shared cart, header, gallery, buy box, sections.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-LK');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = (p) => `images/products/${p.img}.webp`;
  const inst = (price) => price >= 10000 ? `<span class="inst">or 3 × <b>${rs(Math.ceil(price / 3 / 10) * 10)}</b> interest-free <i>KOKO</i><i>Mintpay</i></span>` : '';

  // ---------- Catalog (sample) ----------
  const PRODUCTS = [
    { id: 1, name: 'InkTank 3-in-1 Wi-Fi Printer', img: 'ink-tank-printer', price: 54900, was: 61900, rating: 4.8, n: 214 },
    { id: 2, name: 'Ink Refill Set · C, M, Y, K', img: 'ink-bottles', price: 6400, was: 7200, rating: 4.9, n: 532 },
    { id: 3, name: 'A4 Copy Paper 80gsm · 500 sheets', img: 'a4-paper', price: 2150, was: 2400, rating: 4.8, n: 960 },
    { id: 4, name: 'Desk Essentials Kit', img: 'desk-set', price: 4750, was: 5600, rating: 4.6, n: 64 },
    { id: 5, name: 'Compact Mono Laser Printer', img: 'laser-printer', price: 39900, was: 42500, rating: 4.7, n: 128 },
    { id: 6, name: 'Gel Pen & Highlighter Set · 24', img: 'gel-pens', price: 1590, was: 1850, rating: 4.7, n: 341 },
    { id: 7, name: 'Hardcover Notebook Trio · A5', img: 'notebooks', price: 2490, was: 2950, rating: 4.9, n: 176 },
    { id: 8, name: 'Everyday School Backpack', img: 'backpack', price: 5900, was: 6900, rating: 4.7, n: 98 },
    { id: 9, name: 'All-in-One Colour Laser', img: 'colour-laser', price: 118000, rating: 4.7, n: 41 },
    { id: 10, name: 'High-Yield Black Toner', img: 'toner', price: 9800, rating: 4.6, n: 87 },
    { id: 11, name: 'Document Files & Folders Set', img: 'files', price: 1990, rating: 4.6, n: 57 },
    { id: 14, name: 'Glossy Photo Paper A4 · 50 sheets', img: 'photo-paper', price: 2650, rating: 4.8, n: 203 },
    { id: 15, name: 'InkTank Photo 6-Colour Printer', img: 'ink-tank-printer', price: 79900, rating: 4.8, n: 37 },
    { id: 16, name: 'Mono Laser Pro · Duplex + Wi-Fi', img: 'laser-printer', price: 64900, rating: 4.7, n: 29 },
    { id: 21, name: 'InkTank 3-in-1 + Extra Ink Set', img: 'ink-tank-printer', price: 60300, rating: 4.8, n: 214 },
    { id: 22, name: 'InkTank Home Office Kit', img: 'ink-tank-printer', price: 64900, rating: 4.8, n: 214 },
  ];
  const P = (id) => PRODUCTS.find((p) => p.id === id);

  // ---------- Shared cart (same storage key as the home page) ----------
  const KEY = 'ib-cart';
  const cart = new Map(JSON.parse(localStorage.getItem(KEY) || '[]'));
  const drawer = $('[data-drawer]'), scrim = $('[data-scrim]'), FREE = 10000;
  const openCart = (o) => { drawer.classList.toggle('open', o); scrim.classList.toggle('on', o); };
  $('[data-cart-open]').onclick = () => openCart(true); $('[data-cart-close]').onclick = scrim.onclick = () => openCart(false);
  function draw() {
    const ls = [...cart].map(([id, q]) => [P(id), q]).filter(([p]) => p);
    const tot = ls.reduce((a, [p, q]) => a + p.price * q, 0), cnt = ls.reduce((a, [, q]) => a + q, 0);
    $('[data-cart-items]').innerHTML = ls.length ? ls.map(([p, q]) => `<div class="ln"><img src="${IMG(p)}" alt=""><div><b>${p.name}</b><small>${rs(p.price)}</small></div><b>× ${q}</b></div>`).join('') : '<p class="empty">Your cart is empty.</p>';
    $('[data-cart-total]').textContent = rs(tot); $('[data-cart-count]').textContent = cnt;
    const left = FREE - tot; $('[data-ship]').innerHTML = (left > 0 ? `Add <b>${rs(left)}</b> more for free delivery` : '<b>Free island-wide delivery unlocked</b>') + `<div class="bar"><i style="width:${Math.min(100, tot / FREE * 100)}%"></i></div>`;
    localStorage.setItem(KEY, JSON.stringify([...cart]));
  }
  draw();
  let tt;
  function toast(msg, img) { const t = $('[data-toast]'); t.innerHTML = `${img ? `<img src="${img}" alt="">` : ''}<span>${msg}</span>`; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); }
  function fly(fromImg) {
    const n = $('[data-cart-count]'); const bump = () => { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); };
    if (reduce || !fromImg) return bump();
    const a = fromImg.getBoundingClientRect(), b = $('[data-cart-open]').getBoundingClientRect(), f = document.createElement('img');
    f.src = fromImg.src; f.className = 'flyer'; Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', objectFit: 'cover' });
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.08)`; f.style.opacity = '.3'; }));
    setTimeout(() => { f.remove(); bump(); }, 800);
  }
  function add(id, q = 1, fromImg) {
    cart.set(id, (cart.get(id) || 0) + q); draw(); fly(fromImg); $('.hd').classList.remove('hide');
    toast(`${P(id).name}${q > 1 ? ` × ${q}` : ''} added. <a href="#" data-view-cart>View cart</a>`, IMG(P(id)));
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-view-cart]')) { e.preventDefault(); openCart(true); return; }
    const b = e.target.closest('[data-add]'); if (!b) return;
    const host = b.closest('.pc, .fbt-i, .ln'); add(+b.dataset.add, 1, host && host.querySelector('img'));
    const old = b.innerHTML; b.textContent = b.classList.contains('ss-add') ? '✓' : 'Added ✓'; b.classList.add('done'); setTimeout(() => { b.innerHTML = old; b.classList.remove('done'); }, 1300);
  });

  // ---------- Header: rotator, glass, hide on scroll, progress, back to top ----------
  (() => { const s = $$('[data-rotator] b'); let i = 0; setInterval(() => { s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 4000); })();
  const hd = $('.hd'), bar = $('[data-sprog]'), top = $('[data-totop]'), ring = $('[data-ring]'), sub = $('[data-subnav]'), mbar = $('[data-mbar]');
  let lastY = scrollY, tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
    bar.style.transform = `scaleX(${p})`; hd.classList.toggle('shadow', y > 10);
    const pastBuy = y > $('.buy').offsetTop + $('.buy').offsetHeight - 120;
    hd.classList.toggle('hide', pastBuy || (y > 400 && y > lastY && !hd.classList.contains('open')));
    sub.classList.toggle('stuck', pastBuy); mbar.classList.toggle('show', y > $('.bx-act').offsetTop + 60);
    top.classList.toggle('show', y > 900); ring.style.strokeDashoffset = 132 * (1 - p);
    lastY = y; tick = false; }); }, { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  $('[data-menu]').onclick = () => hd.classList.toggle('open');

  // ---------- Search overlay (products) ----------
  const srch = $('[data-srch]'), sIn = $('[data-srch-input]'), sRes = $('[data-srch-res]');
  const renderS = () => { const q = sIn.value.toLowerCase().trim(); const list = PRODUCTS.filter((p) => p.id < 20 && (!q || p.name.toLowerCase().includes(q))).slice(0, 6);
    sRes.innerHTML = list.length ? `<h4>${q ? 'Products' : 'Trending'}</h4><div class="sr-p">${list.map((p) => `<div class="sr-i"><img src="${IMG(p)}" alt=""><div><b>${p.name}</b><span>${rs(p.price)}</span></div><button class="ss-add" data-add="${p.id}" aria-label="Add">+</button></div>`).join('')}</div>` : '<p class="none">Nothing found.</p>'; };
  $('[data-search-open]').onclick = () => { srch.classList.add('open'); setTimeout(() => sIn.focus(), 60); renderS(); };
  const closeS = () => srch.classList.remove('open');
  $('[data-srch-close]').onclick = closeS; srch.addEventListener('click', (e) => { if (e.target === srch) closeS(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeS(); closeZoom(); } });
  sIn.addEventListener('input', renderS);

  // ---------- Gallery ----------
  const GAL = [['products/ink-tank-printer', 'Front view'], ['ak/f-inktank', 'On the desk'], ['ak/g-wireless', 'Print from your phone'], ['ak/g-refill', 'Refilling the ink tank'], ['ak/f-photo', 'Photo prints'], ['ak/s-home', 'At home']];
  const track = $('[data-track]'), thumbs = $('[data-thumbs]'), main = $('[data-galmain]');
  track.innerHTML = GAL.map(([src, alt]) => `<div class="gs"><img src="images/${src}.webp" alt="${alt}"></div>`).join('');
  thumbs.innerHTML = GAL.map(([src, alt], k) => `<button class="${k ? '' : 'on'}" aria-label="${alt}"><img src="images/${src}.webp" alt=""></button>`).join('');
  let gi = 0;
  const go = (k) => { gi = (k + GAL.length) % GAL.length; track.style.transform = `translateX(${-gi * 100}%)`; $$('button', thumbs).forEach((b, j) => b.classList.toggle('on', j === gi)); $('[data-gcount]').textContent = `${gi + 1} / ${GAL.length}`; };
  $$('button', thumbs).forEach((b, k) => { b.onclick = () => go(k); b.onmouseenter = () => matchMedia('(hover: hover)').matches && go(k); });
  $('[data-gprev]').onclick = () => go(gi - 1); $('[data-gnext]').onclick = () => go(gi + 1);
  let sx = null; main.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  main.addEventListener('pointerup', (e) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) go(gi + (dx < 0 ? 1 : -1)); });
  // hover zoom (desktop)
  main.addEventListener('mousemove', (e) => { if (!matchMedia('(hover: hover)').matches) return; const im = $$('.gs img', track)[gi], r = main.getBoundingClientRect();
    im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; im.classList.add('zoom'); });
  main.addEventListener('mouseleave', () => $$('.gs img', track).forEach((im) => im.classList.remove('zoom')));
  function closeZoom() {}

  // ---------- Buy box: bundles, colour, qty, instalments, delivery ----------
  const BUNDLES = [[1, 'Printer only', 54900, 61900], [21, '+ Extra ink set', 60300, 68300], [22, 'Home office kit', 64900, 75150]];
  let bundle = 0;
  const qty = $('[data-qty]');
  const setPrice = () => { const [, name, price, was] = BUNDLES[bundle], q = Math.max(1, +qty.value || 1);
    $('[data-price]').textContent = rs(price * q); $('[data-was]').textContent = rs(was * q); $('[data-save]').textContent = `Save ${rs((was - price) * q)}`;
    $('[data-inst]').innerHTML = inst(price * q); $('[data-bundle-name]').textContent = name; $('[data-sn-price]').textContent = rs(price); $('[data-mb-price]').textContent = rs(price);
    $('.mbar span').textContent = `or 3 × ${rs(Math.ceil(price / 3 / 10) * 10)}`; };
  $$('[data-bundles] .oc').forEach((b) => b.onclick = () => { bundle = +b.dataset.b; $$('[data-bundles] .oc').forEach((x) => x.classList.toggle('on', x === b)); setPrice(); });
  $$('[data-colours] button').forEach((b) => b.onclick = () => { $$('[data-colours] button').forEach((x) => x.classList.toggle('on', x === b)); $('[data-colour-name]').textContent = b.dataset.c;
    main.classList.toggle('graphite', b.dataset.c === 'Graphite'); });
  $('[data-qm]').onclick = () => { qty.value = Math.max(1, (+qty.value || 1) - 1); setPrice(); };
  $('[data-qp]').onclick = () => { qty.value = Math.min(9, (+qty.value || 1) + 1); setPrice(); };
  qty.addEventListener('input', setPrice);
  const addMain = (img) => add(BUNDLES[bundle][0], Math.max(1, +qty.value || 1), img);
  $('[data-buy-add]').onclick = () => addMain($$('.gs img', track)[gi]);
  $('[data-buy-add2]').onclick = () => addMain($('.sn-buy img'));
  $('[data-buy-add3]').onclick = () => addMain($$('.gs img', track)[gi]);
  $('[data-buy-now]').onclick = () => { addMain(null); openCart(true); };
  $('[data-wishbig]').onclick = (e) => { const b = e.currentTarget; b.classList.toggle('on'); toast(b.classList.contains('on') ? 'Saved to your wishlist' : 'Removed from your wishlist'); };
  setPrice();
  // delivery checker (sample rules)
  const DIST = ['Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla', 'Monaragala', 'Ratnapura', 'Kegalle'];
  const sel = $('[data-district]'); sel.innerHTML = DIST.map((d) => `<option>${d}</option>`).join('');
  const dlv = () => { const d = sel.value, days = d === 'Colombo' ? 1 : ['Gampaha', 'Kalutara'].includes(d) ? 2 : ['Jaffna', 'Kilinochchi', 'Mannar', 'Mullaitivu', 'Vavuniya', 'Trincomalee', 'Batticaloa', 'Ampara', 'Monaragala'].includes(d) ? 4 : 3;
    const when = new Date(); when.setDate(when.getDate() + days); if (when.getDay() === 0) when.setDate(when.getDate() + 1);
    $('[data-dlv-out]').innerHTML = `Arrives <b>${when.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</b> · <span class="free">Free delivery</span>${d === 'Colombo' ? ' · or <b>pick up today</b> at our Colombo store' : ''}`; };
  sel.onchange = dlv; dlv();

  // ---------- Sub-nav scrollspy ----------
  const links = $$('.sn-links a'), secs = links.map((a) => $(a.getAttribute('href')));
  const spy = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => s && spy.observe(s));

  // ---------- Overview stats count-up ----------
  const cio = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting) return; cio.unobserve(en.target);
    $$('[data-to]', en.target).forEach((b) => { const end = +b.dataset.to, pre = b.dataset.pre || '', suf = b.dataset.suf || '', t0 = performance.now();
      const st = (t) => { const k = Math.min(1, (t - t0) / 1500), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.textContent = pre + v.toLocaleString('en-LK') + suf; if (k < 1) requestAnimationFrame(st); };
      reduce ? (b.textContent = pre + end.toLocaleString('en-LK') + suf) : requestAnimationFrame(st); }); }), { threshold: 0.4 });
  cio.observe($('[data-ovstats]'));

  // ---------- Frequently bought together ----------
  const FBT = [1, 2, 3, 14]; const on = new Set(FBT);
  const fbt = $('[data-fbt]');
  const drawFbt = () => { const tot = FBT.filter((id) => on.has(id)).reduce((a, id) => a + P(id).price, 0), n = on.size;
    fbt.innerHTML = `<div class="fbt-row">${FBT.map((id, k) => { const p = P(id); return `${k ? '<span class="fbt-plus">+</span>' : ''}<label class="fbt-i${on.has(id) ? ' on' : ''}"><input type="checkbox" ${on.has(id) ? 'checked' : ''} ${k ? '' : 'disabled'} data-fbt-id="${id}"><img src="${IMG(p)}" alt=""><b>${k ? '' : 'This item: '}${p.name}</b><span>${rs(p.price)}</span></label>`; }).join('')}</div>
      <div class="fbt-tot"><small>Total for ${n} item${n > 1 ? 's' : ''}</small><strong>${rs(tot)}</strong>${inst(tot)}<button class="pill" data-fbt-add>Add ${n} to Cart</button></div>`;
    $$('[data-fbt-id]', fbt).forEach((c) => c.onchange = () => { c.checked ? on.add(+c.dataset.fbtId) : on.delete(+c.dataset.fbtId); drawFbt(); });
    $('[data-fbt-add]', fbt).onclick = () => [...on].forEach((id, k) => setTimeout(() => add(id, 1, $$('.fbt-i img', fbt)[FBT.indexOf(id)]), k * 200)); };
  drawFbt();

  // ---------- Compare ----------
  const CMP = [['', 'InkTank 3-in-1 Wi-Fi', 'InkTank Photo 6-Colour', 'Compact Mono Laser', 'All-in-One Colour Laser'],
    ['img', 'ink-tank-printer', 'ink-tank-printer', 'laser-printer', 'colour-laser'],
    ['Price', 'Rs 54,900', 'Rs 79,900', 'Rs 39,900', 'Rs 118,000'],
    ['Best for', 'Home & school', 'Photos', 'Office documents', 'Busy colour office'],
    ['Print, copy, scan', '✓', '✓', 'Print only', '✓ + fax'],
    ['Colour', '✓', '✓ 6 inks', '—', '✓'],
    ['Wi-Fi & phone printing', '✓', '✓', '✓', '✓'],
    ['Auto two-sided', '—', '—', '—', '✓'],
    ['Pages per ink / toner', '7,500 black', '2,000 photos', '3,000', '2,300 colour'],
    ['Cost per black page', '≈ Rs 1', '≈ Rs 1.5', '≈ Rs 3', '≈ Rs 3'],
    ['', 'add:1', 'add:15', 'add:5', 'add:9']];
  $('[data-cmp]').innerHTML = CMP.map((r, ri) => `<tr>${r.map((c, ci) => {
    if (ri === 0) return ci ? `<th class="${ci === 1 ? 'cur' : ''}">${ci === 1 ? '<span class="you">You\'re viewing</span>' : ''}${c}</th>` : '<th></th>';
    if (r[0] === 'img') return ci ? `<td class="${ci === 1 ? 'cur' : ''}"><img src="images/products/${c}.webp" alt=""></td>` : '<td></td>';
    if (String(c).startsWith('add:')) return `<td class="${ci === 1 ? 'cur' : ''}"><button class="pill${ci === 1 ? '' : ' ghost'}" data-add="${c.slice(4)}">Add to Cart</button></td>`;
    return ci ? `<td class="${ci === 1 ? 'cur' : ''}${c === '—' ? ' no' : c.startsWith('✓') ? ' yes' : ''}">${c}</td>` : `<td class="lbl">${c}</td>`; }).join('')}</tr>`).join('');

  // ---------- Specs + in the box ----------
  const SPECS = [['Functions', 'Print, copy, scan'], ['Print technology', 'Refillable ink tank (4 colours)'], ['Print speed', 'Up to 33 ppm draft · 10 ipm black (ISO)'], ['Print resolution', '5760 × 1440 dpi'],
    ['Connectivity', 'Wi-Fi, Wi-Fi Direct, USB'], ['Mobile printing', 'iOS & Android app'], ['Paper sizes', 'A4, A5, A6, B5, 4×6", 5×7", envelopes'], ['Paper tray', '100 sheets'],
    ['Scanner', 'Flatbed, 1200 × 2400 dpi'], ['Ink yield', '7,500 black / 6,000 colour pages'], ['Dimensions', '375 × 347 × 179 mm'], ['Weight', '3.9 kg'],
    ['Power', '220–240 V'], ['Warranty', '2 years (manufacturer)'], ['Model code', 'IT-310']];
  const specs = $('[data-specs]'); specs.innerHTML = SPECS.map(([k, v], i) => `<div class="${i > 7 ? 'more' : ''}"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('[data-specs-more]').onclick = (e) => { specs.classList.toggle('all'); e.target.textContent = specs.classList.contains('all') ? 'Show fewer' : 'Show all specifications'; };
  const BOX = [['🖨️', 'InkTank 3-in-1 printer'], ['🧴', '4 starter ink bottles (C, M, Y, K)'], ['🔌', 'Power cable'], ['🔗', 'USB cable'], ['📘', 'Quick start guide'], ['🛡️', 'Warranty card']];
  $('[data-inbox]').innerHTML = BOX.map(([i, t]) => `<div><span>${i}</span>${t}</div>`).join('');
  $('.sample') && 0;

  // ---------- Reviews (sample) ----------
  $('[data-rvbars]').innerHTML = [[5, 82], [4, 13], [3, 3], [2, 1], [1, 1]].map(([s, v]) => `<div><span>${s} ★</span><i><b style="--v:${v / 100}"></b></i><em>${v}%</em></div>`).join('');
  $('[data-rvtags]').innerHTML = ['Easy setup (68)', 'Low ink cost (54)', 'Quiet (31)', 'Great photos (29)', 'Wi-Fi works well (27)'].map((t, i) => `<button class="${i ? '' : 'on'}">${t}</button>`).join('');
  const REV = [['Nimesha P.', 'Colombo', 5, 'Best buy for school work', 'We print worksheets every day for two kids and still haven\'t needed new ink after four months. Setup over WhatsApp took ten minutes.', 'Easy setup'],
    ['Ruwan D.', 'Kandy', 5, 'Photos look great', 'Printed family photos on the glossy paper and they look like lab prints. Delivery to Kandy took two days.', 'Great photos'],
    ['Fathima R.', 'Galle', 4, 'Good value, a little slow on photos', 'Very cheap to run. Photo prints take a minute each, but documents are quick. Happy with it.', 'Low ink cost']];
  $('[data-rvlist]').innerHTML = REV.map(([n, c, s, t, b, tag]) => `<article class="rvi"><div class="rvi-h"><span class="av">${n[0]}</span><div><b>${n}</b><small>${c} · Verified buyer</small></div><i>${'★'.repeat(s)}${'☆'.repeat(5 - s)}</i></div>
    <h4>${t}</h4><p>${b}</p><div class="rvi-f"><span class="tg">${tag}</span><button>Helpful (12)</button></div></article>`).join('');
  const rio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: 0.3 });
  rio.observe($('[data-rvbars]'));
  $$('[data-rvtags] button').forEach((b) => b.onclick = () => $$('[data-rvtags] button').forEach((x) => x.classList.toggle('on', x === b)));

  // ---------- FAQ ----------
  const FAQ = [['Which ink does this printer use?', 'The Ink Refill Set · C, M, Y, K (IT-310 bottles). Each bottle has a keyed tip, so it only fits the right tank. Use the Ink Finder on our home page to double-check.'],
    ['Can I print from my phone?', 'Yes. Connect the printer to your Wi-Fi and use the free app on iPhone or Android. You can also print without Wi-Fi using Wi-Fi Direct.'],
    ['Do you help with setup?', 'Yes, free. Message us on WhatsApp after delivery and we\'ll set it up with you, including Wi-Fi and the first ink fill.'],
    ['Can I pay in instalments?', 'Yes. Split the price into 3 interest-free payments with KOKO or Mintpay at checkout, or pay by card, bank transfer or cash on delivery.'],
    ['What does the warranty cover?', '2 years of manufacturer warranty. If something goes wrong, bring it to our Colombo store or we arrange collection.']];
  $('[data-faq]').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}<i></i></summary><p>${a}</p></details>`).join('');

  // ---------- You may also like ----------
  const ALSO = [2, 14, 3, 15, 5, 7];
  $('[data-also]').innerHTML = ALSO.map((id) => { const p = P(id), off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    return `<div class="pc"><div class="im">${off ? `<span class="off">-${off}%</span>` : ''}<img src="${IMG(p)}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3><div class="rt"><i>★★★★★</i> ${p.rating} (${p.n})</div>
      <div class="pr"><b>${rs(p.price)}</b>${p.was ? `<s>${rs(p.was)}</s>` : ''}</div>${inst(p.price)}<button class="add" data-add="${p.id}">Add to Cart</button></div>`; }).join('');

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$('.ovc, .pp-sec, .ov-stats').forEach((el) => { el.classList.add('rv'); io.observe(el); });
})();
