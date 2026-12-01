// InkBox — smart tools: Printer Finder quiz, Ink Finder (+ header search), Savings calculator, instalment prices.
// All models, prices and running costs are SAMPLE data for the design preview.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-LK');
  const IMG = (p) => `images/products/${p.img}.webp`;
  [{ id: 12, name: 'Colour Toner Set · C, M, Y, K', img: 'toner', price: 38500, rating: 4.7, n: 22 },
   { id: 13, name: 'Photo Ink Set · 6 colours', img: 'ink-bottles', price: 9600, rating: 4.8, n: 63 },
   { id: 14, name: 'Glossy Photo Paper A4 · 50 sheets', img: 'photo-paper', price: 2650, rating: 4.8, n: 203 },
   { id: 15, name: 'InkTank Photo 6-Colour Printer', img: 'ink-tank-printer', price: 79900, rating: 4.8, n: 37 },
   { id: 16, name: 'Mono Laser Pro · Duplex + Wi-Fi', img: 'laser-printer', price: 64900, rating: 4.7, n: 29 }]
    .forEach((p) => { if (!PRODUCTS.find((x) => x.id === p.id)) PRODUCTS.push(p); });
  const P = (id) => PRODUCTS.find((p) => p.id === id);

  // ---------- 4. Instalments ----------
  const inst = (price) => price >= 10000 ? `<span class="inst">or 3 × <b>${rs(Math.ceil(price / 3 / 10) * 10)}</b> interest-free <i>KOKO</i><i>Mintpay</i></span>` : '';
  window.ibInst = inst;
  const decorate = (root = document) => $$('.pc', root).forEach((c) => {
    if (c.querySelector('.inst')) return;
    const id = +$('[data-add]', c).dataset.add; const h = inst(P(id).price); if (h) $('.pr', c).insertAdjacentHTML('afterend', h);
  });
  decorate();
  const pop = $('[data-pop]');
  if (pop) new MutationObserver(() => { if (!pop.querySelector('.inst')) { const b = pop.querySelector('[data-add]'); if (b) { const h = inst(P(+b.dataset.add).price); if (h) $('.pr', pop).insertAdjacentHTML('afterend', h); } } }).observe(pop, { childList: true });

  // ---------- Printer models (sample) ----------
  const MODELS = [
    { code: 'IT-310', name: 'InkTank 3-in-1 Wi-Fi', product: 1, kind: 'Ink tank · colour', fits: [2, 3, 14], yield: '7,500 black / 6,000 colour pages per set' },
    { code: 'IT-110', name: 'InkTank Lite', product: null, kind: 'Ink tank · colour', fits: [2, 3], yield: '4,500 black / 7,500 colour pages per set' },
    { code: 'PT-610', name: 'InkTank Photo 6-Colour', product: 15, kind: 'Photo ink tank', fits: [13, 14, 3], yield: 'about 2,000 6×4 photos per set' },
    { code: 'ML-210', name: 'Compact Mono Laser', product: 5, kind: 'Laser · black', fits: [10, 3, 11], yield: '3,000 pages per toner' },
    { code: 'ML-400', name: 'Mono Laser Pro', product: 16, kind: 'Laser · black', fits: [10, 3, 11], yield: '3,000 pages per toner' },
    { code: 'CL-450', name: 'All-in-One Colour Laser', product: 9, kind: 'Laser · colour', fits: [12, 10, 3], yield: '2,300 colour / 3,000 black pages' },
  ];
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const findModels = (q) => { const n = norm(q); if (!n) return []; return MODELS.filter((m) => norm(m.code + m.name).includes(n) || norm(m.code).startsWith(n)); };

  // ---------- 2. Ink Finder ----------
  const inp = $('[data-if-input]'), sugg = $('[data-if-sugg]'), res = $('[data-if-res]');
  const mini = (p, tag) => `<div class="if-p"><img src="${IMG(p)}" alt=""><div><span class="fit">✓ ${tag}</span><b>${p.name}</b><span class="if-pr">${rs(p.price)}</span></div><button class="ss-add" data-add="${p.id}" aria-label="Add ${p.name}">+</button></div>`;
  function showModel(m) {
    inp.value = `${m.code} · ${m.name}`; sugg.innerHTML = ''; sugg.classList.remove('show');
    const [first, ...rest] = m.fits;
    res.innerHTML = `<div class="if-head"><div><small>${m.kind}</small><b>${m.code} · ${m.name}</b></div><span class="yield">${m.yield}</span></div>
      <div class="if-list">${mini(P(first), 'Exact match')}${rest.map((id) => mini(P(id), 'Works with it')).join('')}</div>
      <button class="pill if-all" data-add-all="${m.fits.join(',')}">Add all ${m.fits.length} to cart · ${rs(m.fits.reduce((a, id) => a + P(id).price, 0))}</button>`;
    res.classList.add('show');
  }
  function suggest() {
    const list = findModels(inp.value);
    sugg.innerHTML = list.length ? list.map((m) => `<button data-code="${m.code}"><b>${m.code}</b> ${m.name}<span>${m.kind}</span></button>`).join('')
      : (inp.value.trim().length > 1 ? `<p class="none">No match yet. <a href="#">Ask us on WhatsApp</a> and we'll find it.</p>` : '');
    sugg.classList.toggle('show', !!sugg.innerHTML);
  }
  inp.addEventListener('input', () => { res.classList.remove('show'); suggest(); });
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const m = findModels(inp.value)[0]; if (m) showModel(m); } });
  sugg.addEventListener('click', (e) => { const b = e.target.closest('[data-code]'); if (b) showModel(MODELS.find((m) => m.code === b.dataset.code)); });
  $$('[data-model]').forEach((b) => b.addEventListener('click', () => showModel(MODELS.find((m) => m.code === b.dataset.model))));
  $('[data-if-clear]').onclick = () => { inp.value = ''; res.classList.remove('show'); sugg.classList.remove('show'); inp.focus(); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add-all]'); if (!b) return;
    const ids = b.dataset.addAll.split(',').map(Number);
    ids.forEach((id, k) => setTimeout(() => { const t = document.createElement('button'); t.dataset.add = id; t.hidden = true; b.parentNode.appendChild(t); t.click(); t.remove(); }, k * 180));
  });

  // ---------- Header search overlay ----------
  const srch = $('[data-srch]'), sIn = $('[data-srch-input]'), sRes = $('[data-srch-res]');
  const openS = () => { srch.classList.add('open'); srch.setAttribute('aria-hidden', 'false'); setTimeout(() => sIn.focus(), 60); renderS(); };
  const closeS = () => { srch.classList.remove('open'); srch.setAttribute('aria-hidden', 'true'); };
  $('[data-search-open]').onclick = openS; $('[data-srch-close]').onclick = closeS;
  srch.addEventListener('click', (e) => { if (e.target === srch) closeS(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeS(); if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openS(); } });
  function renderS() {
    const q = norm(sIn.value), models = q ? findModels(sIn.value) : MODELS.slice(0, 3);
    const prods = (q ? PRODUCTS.filter((p) => norm(p.name).includes(q)) : PRODUCTS.slice(0, 4)).slice(0, 6);
    sRes.innerHTML = (models.length ? `<h4>${q ? 'Printers' : 'Popular printers'} · find ink</h4>${models.map((m) => `<button class="sr-m" data-go-model="${m.code}"><b>${m.code}</b> ${m.name}<span>Show ink that fits →</span></button>`).join('')}` : '')
      + (prods.length ? `<h4>${q ? 'Products' : 'Trending'}</h4><div class="sr-p">${prods.map((p) => `<div class="sr-i"><img src="${IMG(p)}" alt=""><div><b>${p.name}</b><span>${rs(p.price)}</span></div><button class="ss-add" data-add="${p.id}" aria-label="Add">+</button></div>`).join('')}</div>` : '')
      || '<p class="none">Nothing found. Try a printer model like IT-310.</p>';
  }
  sIn.addEventListener('input', renderS);
  sRes.addEventListener('click', (e) => { const b = e.target.closest('[data-go-model]'); if (!b) return; closeS(); showModel(MODELS.find((m) => m.code === b.dataset.goModel)); $('#ink-finder').scrollIntoView({ behavior: 'smooth', block: 'center' }); });

  // ---------- 1. Printer Finder quiz ----------
  const Q = [
    ['Where will you use it?', [['home', 'Home & school', 'Homework, forms, family photos'], ['small', 'Small office', 'A few people, everyday printing'], ['busy', 'Busy office', 'Lots of people, lots of pages']]],
    ['How much do you print a month?', [['low', 'Under 100 pages', 'Now and then'], ['mid', '100 – 500 pages', 'Most days'], ['high', '500+ pages', 'Every day, all day']]],
    ['What do you print most?', [['black', 'Documents', 'Mostly black text'], ['colour', 'Colour pages', 'School projects, charts, flyers'], ['photo', 'Photos', 'Prints you want to keep']]],
  ];
  const ANS = [];
  const main = $('[data-pf-main]'), dots = $$('[data-pf-steps] i');
  function pick() {
    const [where, vol, what] = ANS;
    if (what === 'photo') return [15, ['Six inks for lab-quality photos', 'Prints 6×4 photos for a few rupees each', 'Also great for colour school work']];
    if (where === 'busy' || vol === 'high') return what === 'black' ? [16, ['Fast laser pages that never smudge', 'Prints both sides automatically', 'Thousands of pages per toner']] : [9, ['Sharp colour for reports and flyers', 'Scan, copy and fax in one machine', 'Built for a busy team']];
    if (where === 'small' && what === 'black') return [5, ['Quick, crisp black pages', 'Small enough for any desk', 'Low cost per page']];
    return [1, ['Refill ink in seconds, no cartridges', 'Thousands of pages from one set of bottles', 'Print from your phone over Wi-Fi']];
  }
  function step(i) {
    dots.forEach((d, k) => { d.classList.toggle('on', k <= i); });
    if (i < Q.length) {
      const [q, opts] = Q[i];
      main.innerHTML = `<div class="pf-q"><span class="pf-n">Question ${i + 1} of 3</span><h3>${q}</h3>
        <div class="pf-opts">${opts.map(([v, t, d]) => `<button class="pf-o${ANS[i] === v ? ' sel' : ''}" data-v="${v}"><b>${t}</b><span>${d}</span><i></i></button>`).join('')}</div>
        ${i ? '<button class="pf-back" data-back>← Back</button>' : ''}</div>`;
      $$('.pf-o', main).forEach((b) => b.onclick = () => { ANS[i] = b.dataset.v; b.classList.add('sel'); setTimeout(() => step(i + 1), 260); });
      const bk = $('[data-back]', main); if (bk) bk.onclick = () => step(i - 1);
      return;
    }
    const [id, why] = pick(), p = P(id);
    const m = MODELS.find((x) => x.product === id), ink = m ? P(m.fits[0]) : null;
    main.innerHTML = `<div class="pf-r"><div class="pf-img"><img src="${IMG(p)}" alt=""><span class="pf-badge">Best match</span></div>
      <div class="pf-info"><span class="pf-n">Your printer</span><h3>${p.name}</h3>
        <ul>${why.map((w) => `<li>${w}</li>`).join('')}</ul>
        <div class="pf-price"><b>${rs(p.price)}</b>${inst(p.price)}</div>
        ${ink ? `<p class="pf-ink">Ink that fits: <b>${ink.name}</b> · ${rs(ink.price)}</p>` : ''}
        <div class="pf-btns"><button class="pill" data-add="${id}">Add to Cart</button>${ink ? `<button class="pill w ghost" data-add-all="${id},${ink.id}">Add printer + ink · ${rs(p.price + ink.price)}</button>` : ''}</div>
        <button class="pf-back" data-restart>↺ Start again</button></div></div>`;
    $('[data-restart]', main).onclick = () => { ANS.length = 0; step(0); };
  }
  step(0);

  // ---------- 3. Savings calculator ----------
  const range = $('[data-sv-range]'); let mix = 0;
  const CART = [9, 14, 20], TANK = [0.45, 0.8, 1.2], EXTRA = 30000; // sample Rs per page; ink tank costs ~Rs 30,000 more up front
  const set = (sel, v) => ($(sel).textContent = v);
  function calc() {
    const pg = +range.value, c = pg * 12 * CART[mix], t = pg * 12 * TANK[mix], save = c - t, months = EXTRA / (save / 12);
    set('[data-sv-pages]', pg.toLocaleString('en-LK')); set('[data-sv-c]', rs(c) + ' / yr'); set('[data-sv-t]', rs(t) + ' / yr');
    set('[data-sv-save]', rs(save)); set('[data-sv-pay]', months < 1 ? 'under a month' : months > 36 ? 'over 3 years' : `${Math.ceil(months)} month${Math.ceil(months) > 1 ? 's' : ''}`);
    $('[data-sv-bar="c"]').style.transform = 'scaleX(1)'; $('[data-sv-bar="t"]').style.transform = `scaleX(${Math.max(0.02, t / c)})`;
    range.style.setProperty('--p', ((pg - 20) / (1500 - 20)) * 100 + '%');
  }
  range.addEventListener('input', calc);
  $$('[data-sv-mix] button').forEach((b) => b.onclick = () => { mix = +b.dataset.mix; $$('[data-sv-mix] button').forEach((x) => x.classList.toggle('on', x === b)); calc(); });
  calc();
  if (typeof draw === 'function') draw(); // re-draw the saved cart now that all products are known
})();
