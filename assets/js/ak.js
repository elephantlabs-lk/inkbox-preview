// InkBox home (big-tech-store layout): sample data + interactions.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rs = (n) => 'Rs ' + n.toLocaleString('en-LK');
const AK = 'images/ak/', P = 'images/products/';

// ---------- Sample data (names, prices, ratings are placeholders) ----------
const PRODUCTS = [
  { id: 1, name: 'InkTank 3-in-1 Wi-Fi Printer', img: 'ink-tank-printer', price: 54900, was: 61900, rating: 4.8, n: 214 },
  { id: 2, name: 'Ink Refill Set · C, M, Y, K', img: 'ink-bottles', price: 6400, was: 7200, rating: 4.9, n: 532 },
  { id: 3, name: 'A4 Copy Paper 80gsm · 500 sheets', img: 'a4-paper', price: 2150, was: 2400, rating: 4.8, n: 960 },
  { id: 4, name: 'Desk Essentials Kit', img: 'desk-set', price: 4750, was: 5600, rating: 4.6, n: 64 },
  { id: 5, name: 'Compact Mono Laser Printer', img: 'laser-printer', price: 39900, was: 42500, rating: 4.7, n: 128 },
  { id: 6, name: 'Gel Pen & Highlighter Set · 24', img: 'gel-pens', price: 1590, was: 1850, rating: 4.7, n: 341 },
  { id: 7, name: 'Hardcover Notebook Trio · A5', img: 'notebooks', price: 2490, was: 2950, rating: 4.9, n: 176 },
  { id: 8, name: 'Everyday School Backpack', img: 'backpack', price: 5900, was: 6900, rating: 4.7, n: 98 },
];
const CATS = [['Ink Tank Printers', 'ink-tank-printer'], ['Laser Printers', 'laser-printer'], ['Colour All-in-One', 'colour-laser'], ['Ink Bottles', 'ink-bottles'],
  ['Toner', 'toner'], ['Copy Paper', 'a4-paper'], ['Photo Paper', 'photo-paper'], ['Pens & Writing', 'gel-pens'], ['Notebooks', 'notebooks'], ['School Bags', 'backpack'], ['Files & Folders', 'files'], ['Desk Supplies', 'desk-set']];
const SERIES = {
  printers: [['g-wireless', 'InkTank 3-in-1 Wi-Fi Printer', 'Print from your phone, anywhere in the house'], ['g-laser', 'Compact Mono Laser', 'Fast, sharp pages for busy offices'], ['g-refill', 'InkTank Pro Series', 'Spill-free bottles that click into place']],
  ink: [['g-refill', 'Ink Bottle Sets', 'Thousands of pages from one set'], ['f-ink', 'Genuine Ink & Toner', 'Find the exact match for your printer'], ['f-laser', 'High-Yield Toner', 'More pages, fewer changes']],
  paper: [['f-photo', 'Glossy Photo Paper', 'Lab-quality prints at home'], ['f-office', 'A4 Copy Paper', 'Smooth, jam-free 80gsm paper by the box'], ['g-notebook', 'Premium Notebooks', 'Hardcover, lay-flat, made to last']],
  stationery: [['g-notebook', 'Writing Essentials', 'Gel pens, highlighters and more'], ['f-school', 'Back to School Sets', 'Ready-made lists for every grade'], ['f-office', 'Office Supplies', 'Everything for the desk, delivered']],
};
const SCENES = [['s-home', 'Homework, sorted.', 'One printer for school sheets, forms and family photos.', 'See the Home Setup'],
  ['s-study', 'Your desk. Your best term.', 'Notebooks, pens and a desk that keeps up.', 'See the Study Setup'],
  ['s-office', 'The office that never runs out.', 'Laser speed and paper on a monthly plan.', 'See the Office Setup'],
  ['s-business', 'Stock room, under control.', 'Bulk supplies with one invoice a month.', 'See Business Supplies']];
const TECH = [['hero-printer', 'Ink Tank System', 'Refillable tanks print thousands of pages before you buy ink again.'], ['g-wireless', 'Print From Your Phone', 'Wi-Fi printing from any phone, tablet or laptop in the house.'],
  ['f-laser', 'Auto Two-Sided Printing', 'Save paper on every long document, automatically.'], ['f-ink', 'Smart Ink Finder', 'Type your printer model and see only the ink that fits.'],
  ['f-inktank', 'Free Setup Help', 'We help you set up every printer over WhatsApp.'], ['f-office', 'Island-Wide Delivery', 'Fast delivery to all 25 districts, free over Rs 10,000.']];
const RECS = [['c-1', 'Tech reviewer', 'Unboxing video', '"Set up in ten minutes, printing from my phone straight away. The ink tank is a game changer."'],
  ['c-2', 'Study creator', 'Back-to-school haul', '"Everything on my list arrived in one box, two days before school started."']];

// ---------- Render ----------
$('[data-cats]').innerHTML = CATS.map(([t, i]) => `<a class="cat" href="#"><img src="${P}${i}.webp" alt="" loading="lazy"><b>${t}</b></a>`).join('');
const series = (k) => { $('[data-series]').innerHTML = SERIES[k].map(([i, t, d]) => `<a class="sc" href="#"><img src="${AK}${i}.webp" alt="" loading="lazy"><div><h3>${t}</h3><p>${d}</p><span class="pill w">Shop Now</span></div></a>`).join(''); };
series('printers');
$$('[data-tabs] button').forEach((b) => b.onclick = () => { $$('[data-tabs] button').forEach((x) => x.classList.toggle('on', x === b)); series(b.dataset.t); });
$('[data-prods]').innerHTML = PRODUCTS.map((p) => `<div class="pc"><div class="im"><span class="off">-${Math.round((1 - p.price / p.was) * 100)}%</span><img src="${P}${p.img}.webp" alt="${p.name}" loading="lazy"></div>
  <h3>${p.name}</h3><div class="rt"><i>★★★★★</i> ${p.rating} (${p.n})</div><div class="pr"><b>${rs(p.price)}</b><s>${rs(p.was)}</s></div><button class="add" data-add="${p.id}">Add to Cart</button></div>`).join('');
$('[data-scenes]').innerHTML = SCENES.map(([i, t, d, c], k) => `<div class="scn${k === 0 ? ' on' : ''}"><img src="${AK}${i}.webp" alt="" loading="lazy"><div><div><h3>${t}</h3><p>${d}</p></div><a class="pill w" href="#">${c}</a></div></div>`).join('');
$$('.scn').forEach((s) => s.addEventListener('click', () => $$('.scn').forEach((x) => x.classList.toggle('on', x === s))));
$('[data-tech]').innerHTML = TECH.map(([i, t, d]) => `<div class="tc"><div class="ti"><img src="${AK}${i}.webp" alt="" loading="lazy"></div><h3>${t}</h3><p>${d}</p></div>`).join('');
$('[data-recs]').innerHTML = RECS.map(([i, who, what, q]) => `<div class="rc"><div class="ri"><img src="${AK}${i}.webp" alt="" loading="lazy"><span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>
  <div class="rt"><small>${who}</small><u>${what}</u><blockquote>${q}</blockquote></div></div>`).join('');

// ---------- Hero ----------
(() => {
  const hero = $('[data-hero]'), sl = $$('.sl', hero), dots = $('[data-dots]'); let i = 0, t, paused = false;
  dots.innerHTML = sl.map((_, k) => `<button aria-label="Slide ${k + 1}"></button>`).join('');
  const go = (n) => { i = (n + sl.length) % sl.length; sl.forEach((s, k) => s.classList.toggle('on', k === i));
    $$('button', dots).forEach((d, k) => { d.classList.remove('on'); if (k === i) { void d.offsetWidth; d.classList.add('on'); } }); clearTimeout(t); if (!paused) t = setTimeout(() => go(i + 1), 6500); };
  $$('button', dots).forEach((d, k) => d.onclick = () => go(k));
  $('[data-pause]').onclick = () => { paused = !paused; hero.classList.toggle('paused', paused); $('[data-pause]').innerHTML = paused ? '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'; paused ? clearTimeout(t) : go(i); };
  go(0);
})();
// Top bar rotator
(() => { const s = $$('[data-rotator] b'); let i = 0; setInterval(() => { s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 4000); })();
// Tech carousel
(() => {
  const tr = $('[data-tech]'), n = TECH.length, bars = $('[data-bars]'); let i = 0;
  bars.innerHTML = TECH.map(() => '<i></i>').join('');
  const go = (k) => { i = Math.max(0, Math.min(n - 1, k)); const c = tr.children[i]; tr.style.transform = `translateX(${-(c.offsetLeft - tr.children[0].offsetLeft)}px)`; $$('i', bars).forEach((b, j) => b.classList.toggle('on', j === i)); };
  $('[data-tprev]').onclick = () => go(i - 1); $('[data-tnext]').onclick = () => go(i + 1); go(0);
  addEventListener('resize', () => go(i));
})();
// Header shadow + mobile menu
addEventListener('scroll', () => $('.hd').classList.toggle('shadow', scrollY > 10), { passive: true });
$('[data-menu]').onclick = () => $('.hd').classList.toggle('open');
// Reveal on scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
$$('.fc, .sec, .band-in, .tech .wrap, .news').forEach((el) => { el.classList.add('rv'); io.observe(el); });

// ---------- Cart ----------
const cart = new Map(), FREE = 10000, drawer = $('[data-drawer]'), scrim = $('[data-scrim]');
const open = (o) => { drawer.classList.toggle('open', o); scrim.classList.toggle('on', o); };
$('[data-cart-open]').onclick = () => open(true); $('[data-cart-close]').onclick = scrim.onclick = () => open(false);
function draw() {
  const ls = [...cart].map(([id, q]) => [PRODUCTS.find((p) => p.id === id), q]);
  const tot = ls.reduce((a, [p, q]) => a + p.price * q, 0), cnt = ls.reduce((a, [, q]) => a + q, 0);
  $('[data-cart-items]').innerHTML = ls.length ? ls.map(([p, q]) => `<div class="ln"><img src="${P}${p.img}.webp" alt=""><div><b>${p.name}</b><small>${rs(p.price)}</small></div><b>× ${q}</b></div>`).join('') : '<p class="empty">Your cart is empty.</p>';
  $('[data-cart-total]').textContent = rs(tot); $('[data-cart-count]').textContent = cnt;
  const left = FREE - tot; $('[data-ship]').innerHTML = (left > 0 ? `Add <b>${rs(left)}</b> more for free delivery` : '<b>Free island-wide delivery unlocked</b>') + `<div class="bar"><i style="width:${Math.min(100, tot / FREE * 100)}%"></i></div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (!b) return; const id = +b.dataset.add; cart.set(id, (cart.get(id) || 0) + 1); draw();
  b.textContent = 'Added ✓'; b.classList.add('done'); setTimeout(() => { b.textContent = 'Add to Cart'; b.classList.remove('done'); }, 1400); document.dispatchEvent(new CustomEvent('cart:add', { detail: { btn: b, product: PRODUCTS.find((p) => p.id === id) } })); });
draw();
$('[data-news]').addEventListener('submit', (e) => { e.preventDefault(); e.target.outerHTML = '<p style="font-weight:600">Thanks! Your 10% code is on its way.</p>'; });
// Deal countdown (to next Sunday midnight)
(() => { const el = $('[data-timer] b'); const tick = () => { const now = new Date(), end = new Date(now); end.setDate(now.getDate() + ((7 - now.getDay()) % 7 || 7)); end.setHours(0, 0, 0, 0);
  let s = Math.floor((end - now) / 1000); const d = Math.floor(s / 86400); s %= 86400; el.textContent = `${d}d ${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }; tick(); setInterval(tick, 1000); })();
