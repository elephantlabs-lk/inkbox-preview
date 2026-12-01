// InkBox — "Shop by Scene": scene list + big photo with shoppable hotspots. Uses PRODUCTS + cart from ak.js.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rs = (n) => 'Rs ' + n.toLocaleString('en-LK');
  // Extra sample products that appear only in scenes
  [{ id: 9, name: 'All-in-One Colour Laser', img: 'colour-laser', price: 118000, rating: 4.7, n: 41 },
   { id: 10, name: 'High-Yield Black Toner', img: 'toner', price: 9800, rating: 4.6, n: 87 },
   { id: 11, name: 'Document Files & Folders Set', img: 'files', price: 1990, rating: 4.6, n: 57 }]
    .forEach((p) => { if (!PRODUCTS.find((x) => x.id === p.id)) PRODUCTS.push(p); });
  const P = (id) => PRODUCTS.find((p) => p.id === id);

  // [image, label, title, text, hotspots: [productId, x%, y%]]
  const SC = [
    ['s-home', 'Home', 'Homework, sorted.', 'One printer for school sheets, forms and family photos, with ink that lasts the whole term.', [[1, 70, 47], [2, 84, 62], [3, 61, 71], [6, 96, 51]]],
    ['s-study', 'Study', 'Your desk. Your best term.', 'Notebooks, pens and a bag that keep up with long nights and early mornings.', [[8, 89, 38], [6, 93, 61], [7, 88, 77]]],
    ['s-office', 'Office', 'The office that never runs out.', 'Colour laser speed for the team, with paper and toner delivered every month.', [[9, 73, 49], [3, 60, 75], [10, 88, 30]]],
    ['s-business', 'Business', 'Stock room, under control.', 'Bulk paper, toner and supplies with one invoice a month and low-stock alerts.', [[3, 92, 33], [10, 95, 84], [11, 86, 70]]],
  ];
  const root = $('[data-shopscene]');
  root.innerHTML = `
    <div class="ss-list" role="tablist">${SC.map(([, label, title, text, hs], k) => {
      const tot = hs.reduce((a, [id]) => a + P(id).price, 0);
      return `<button class="ss-tab" role="tab" data-k="${k}"><span class="ss-num">0${k + 1}</span>
        <span class="ss-body"><span class="ss-label">${label}</span><b>${title}</b><span class="ss-text">${text}</span>
        <span class="ss-meta">${hs.length} products · from ${rs(Math.min(...hs.map(([id]) => P(id).price)))}<span class="ss-shop">Shop this setup · ${rs(tot)}</span></span></span>
        <i class="ss-prog"><i></i></i></button>`; }).join('')}</div>
    <div class="ss-stage">
      <div class="ss-frame">${SC.map(([img, , title, , hs], k) => `<div class="ss-scene" data-k="${k}"><img src="images/ak/${img}.webp" alt="${title}" loading="lazy">
        ${hs.map(([id, x, y], j) => `<button class="hs" style="left:${x}%;top:${y}%" data-id="${id}" aria-label="${P(id).name}"><i></i><span>${j + 1}</span></button>`).join('')}</div>`).join('')}
        <div class="hs-pop" data-pop></div>
        <span class="ss-hint"><i></i>Tap a dot to see the product</span>
      </div>
      <div class="ss-items" data-items></div>
    </div>`;

  const tabs = $$('.ss-tab', root), scenes = $$('.ss-scene', root), pop = $('[data-pop]', root), items = $('[data-items]', root);
  let cur = -1, timer, auto = true;
  const DUR = 7000;
  function show(k, user) {
    if (user) { auto = false; root.classList.add('manual'); }
    cur = k; hidePop();
    tabs.forEach((t, i) => { t.classList.toggle('on', i === k); t.setAttribute('aria-selected', i === k); const bar = $('.ss-prog i', t); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; });
    scenes.forEach((s, i) => s.classList.toggle('on', i === k));
    const hs = SC[k][4];
    items.innerHTML = `<span class="ss-in">In this scene</span>${hs.map(([id], j) => { const p = P(id); return `<div class="ss-item"><span class="n">${j + 1}</span><img src="images/products/${p.img}.webp" alt="">
      <div><b>${p.name}</b><small>${rs(p.price)}</small></div><button class="ss-add" data-add="${id}" aria-label="Add ${p.name} to cart">+</button></div>`; }).join('')}`;
    clearTimeout(timer); if (auto) timer = setTimeout(() => show((cur + 1) % SC.length), DUR);
  }
  tabs.forEach((t) => t.addEventListener('click', () => show(+t.dataset.k, true)));

  // Hotspot popover
  function openPop(btn) {
    const p = P(+btn.dataset.id), f = $('.ss-frame', root).getBoundingClientRect(), b = btn.getBoundingClientRect();
    pop.innerHTML = `<img src="images/products/${p.img}.webp" alt=""><div><b>${p.name}</b><span class="rt">★ ${p.rating} (${p.n})</span>
      <span class="pr">${rs(p.price)}${p.was ? ` <s>${rs(p.was)}</s>` : ''}</span><button class="pill" data-add="${p.id}">Add to Cart</button></div>`;
    const x = b.left - f.left + b.width / 2, y = b.top - f.top + b.height / 2;
    const left = x > f.width - 300; const up = y > f.height - 150;
    const pw = pop.offsetWidth || 270; pop.style.left = Math.max(8, Math.min(f.width - pw - 8, left ? x - pw - 20 : x + 22)) + 'px'; pop.style.top = Math.max(10, Math.min(f.height - 140, up ? y - 120 : y - 30)) + 'px';
    pop.classList.add('show'); $$('.hs', root).forEach((h) => h.classList.toggle('act', h === btn));
    root.classList.add('manual'); auto = false; clearTimeout(timer);
  }
  function hidePop() { pop.classList.remove('show'); $$('.hs', root).forEach((h) => h.classList.remove('act')); }
  root.addEventListener('click', (e) => {
    const h = e.target.closest('.hs'); if (h) { h.classList.contains('act') ? hidePop() : openPop(h); return; }
    if (!e.target.closest('[data-pop]')) hidePop();
  });
  // Hovering an item in the strip highlights its dot
  items.addEventListener('mouseover', (e) => { const it = e.target.closest('.ss-item'); const k = it ? [...items.children].indexOf(it) - 1 : -1;
    $$('.hs', scenes[cur]).forEach((h, j) => h.classList.toggle('glow', j === k)); });
  items.addEventListener('mouseleave', () => $$('.hs', root).forEach((h) => h.classList.remove('glow')));

  // Start autoplay only when the section is on screen
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting && cur === -1) show(0);
    else if (!en.isIntersecting) clearTimeout(timer);
    else if (auto) { clearTimeout(timer); timer = setTimeout(() => show((cur + 1) % SC.length), DUR); }
  }), { threshold: 0.35 });
  io.observe(root);
  show(0); clearTimeout(timer);
})();
