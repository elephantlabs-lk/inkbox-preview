// InkBox home page preview: sample data + small interactions (hero carousel, tabs, cart drawer, ink finder, deal timer).
const P = 'images/products/';
const rs = (n) => 'Rs ' + n.toLocaleString('en-LK');

// Sample products (names, prices and ratings are placeholders for the design preview)
const PRODUCTS = [
  { id: 1, g: 'printers', cat: 'Ink tank printer', name: 'InkTank 3-in-1 Wi-Fi Printer', img: 'ink-tank-printer', price: 54900, was: 61900, rating: 4.8, reviews: 214, badge: 'Best seller' },
  { id: 2, g: 'printers', cat: 'Laser printer', name: 'Compact Mono Laser Printer', img: 'laser-printer', price: 42500, rating: 4.7, reviews: 128 },
  { id: 3, g: 'ink', cat: 'Ink bottles', name: 'Ink Refill Set · C, M, Y, K', img: 'ink-bottles', price: 6400, was: 7200, rating: 4.9, reviews: 532, badge: 'Sale' },
  { id: 4, g: 'ink', cat: 'Laser toner', name: 'High-Yield Black Toner', img: 'toner', price: 9800, rating: 4.6, reviews: 87 },
  { id: 5, g: 'stationery', cat: 'Paper', name: 'A4 Copy Paper 80gsm · 500 sheets', img: 'a4-paper', price: 2150, was: 2400, rating: 4.8, reviews: 960, badge: 'Sale' },
  { id: 6, g: 'stationery', cat: 'Pens & writing', name: 'Gel Pen & Highlighter Set · 24', img: 'gel-pens', price: 1850, rating: 4.7, reviews: 341, badge: 'New' },
  { id: 7, g: 'stationery', cat: 'Notebooks', name: 'Hardcover Notebook Trio · A5', img: 'notebooks', price: 2950, rating: 4.9, reviews: 176 },
  { id: 8, g: 'stationery', cat: 'Office supplies', name: 'Desk Essentials Kit', img: 'desk-set', price: 4750, was: 5600, rating: 4.6, reviews: 64, badge: 'Sale' },
  { id: 9, g: 'printers', cat: 'Colour laser printer', name: 'All-in-One Colour Laser', img: 'colour-laser', price: 118000, rating: 4.7, reviews: 41, badge: 'New' },
  { id: 10, g: 'stationery', cat: 'Photo paper', name: 'Glossy Photo Paper A4 · 50 sheets', img: 'photo-paper', price: 2650, rating: 4.8, reviews: 203, badge: 'New' },
  { id: 11, g: 'stationery', cat: 'School', name: 'Everyday School Backpack', img: 'backpack', price: 6900, rating: 4.7, reviews: 98, badge: 'New' },
  { id: 12, g: 'stationery', cat: 'Files & storage', name: 'Document Files & Folders Set', img: 'files', price: 1990, rating: 4.6, reviews: 57, badge: 'New' },
];
const CATS = [['Printers', 'ink-tank-printer'], ['Ink & toner', 'ink-bottles'], ['Laser & toner', 'toner'], ['Paper', 'a4-paper'],
  ['Pens & writing', 'gel-pens'], ['Notebooks', 'notebooks'], ['Office supplies', 'desk-set'], ['School', 'backpack']];
const NEEDS = [['Home', 'Print homework, photos and forms', 'need-home'], ['School', 'Everything on the school list', 'need-school'],
  ['Office', 'Fast, low-cost printing for teams', 'need-office'], ['Business', 'Bulk supplies, one monthly invoice', 'need-business']];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function card(p) {
  const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const cls = p.badge === 'Sale' ? 'sale' : p.badge === 'New' ? 'new' : '';
  return `<article class="card">
    <a class="ph" href="#">${p.badge ? `<span class="badge ${cls}">${p.badge === 'Sale' ? '−' + save + '%' : p.badge}</span>` : ''}
      <img src="${P}${p.img}.webp" alt="${p.name}" loading="lazy"></a>
    <div class="info"><span class="cat-l">${p.cat}</span><h3>${p.name}</h3>
      <div class="stars"><i>★★★★★</i>${p.rating} (${p.reviews})</div>
      <div class="price"><b>${rs(p.price)}</b>${p.was ? `<s>${rs(p.was)}</s><span class="save">Save ${rs(p.was - p.price)}</span>` : ''}</div>
      <button class="add" data-add="${p.id}">Add to cart</button></div></article>`;
}
function renderRail(name, list) { $(`[data-rail="${name}"]`).innerHTML = list.map(card).join(''); }

renderRail('best', PRODUCTS.slice(0, 8));
renderRail('deals', PRODUCTS.filter((p) => p.was).map((p) => ({ ...p, badge: 'Sale' })));
renderRail('new', PRODUCTS.slice(8));
$('[data-cats]').innerHTML = CATS.map(([t, img]) => `<a class="cat" href="#"><div class="ph"><img src="${P}${img}.webp" alt="" loading="lazy"></div><b>${t}</b></a>`).join('');
$('[data-needs]').innerHTML = NEEDS.map(([t, d, img]) => `<a class="need" href="#"><img src="images/${img}.webp" alt="" loading="lazy"><div><h3>${t}</h3><p>${d}</p><span>Shop ${t.toLowerCase()}</span></div></a>`).join('');

// Tabs
$$('[data-tabs] button').forEach((b) => b.addEventListener('click', () => {
  $$('[data-tabs] button').forEach((x) => x.classList.toggle('on', x === b));
  const g = b.dataset.tab;
  renderRail('best', (g === 'all' ? PRODUCTS.slice(0, 8) : PRODUCTS.filter((p) => p.g === g)).slice(0, 8));
}));

// Hero carousel
(() => {
  const slides = $$('[data-hero] .slide'); const dots = $('[data-hero-dots]'); let i = 0, t;
  dots.innerHTML = slides.map((_, k) => `<button aria-label="Slide ${k + 1}"></button>`).join('');
  const go = (n) => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('on', k === i)); $$('button', dots).forEach((d, k) => d.classList.toggle('on', k === i)); clearTimeout(t); t = setTimeout(() => go(i + 1), 6500); };
  $$('button', dots).forEach((d, k) => d.addEventListener('click', () => go(k)));
  $('[data-hero-prev]').onclick = () => go(i - 1); $('[data-hero-next]').onclick = () => go(i + 1);
  go(0);
})();

// Promo bar rotator
(() => { const s = $$('[data-rotator] span'); let i = 0; setInterval(() => { s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 4000); })();

// Cart
const cart = new Map(); const FREE = 10000;
const drawer = $('[data-drawer]'), scrim = $('[data-scrim]');
const openCart = (o) => { drawer.classList.toggle('open', o); scrim.classList.toggle('on', o); };
$('[data-cart-open]').onclick = () => openCart(true);
$('[data-cart-close]').onclick = scrim.onclick = () => openCart(false);
function drawCart() {
  const lines = [...cart.entries()].map(([id, q]) => [PRODUCTS.find((p) => p.id === id), q]);
  const total = lines.reduce((a, [p, q]) => a + p.price * q, 0), count = lines.reduce((a, [, q]) => a + q, 0);
  $('[data-cart-items]').innerHTML = lines.length ? lines.map(([p, q]) => `<div class="line"><img src="${P}${p.img}.webp" alt=""><div><b>${p.name}</b><small>${rs(p.price)}</small></div><span class="qty">× ${q}</span></div>`).join('') : '<p class="empty">Your cart is empty.</p>';
  $('[data-cart-total]').textContent = rs(total);
  const left = FREE - total;
  $('[data-ship]').innerHTML = (left > 0 ? `Add <b>${rs(left)}</b> more for free delivery` : '<b>You get free island-wide delivery</b>') + `<div class="bar"><i style="width:${Math.min(100, (total / FREE) * 100)}%"></i></div>`;
  const c = $('[data-cart-count]'); c.textContent = count; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 250);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const id = +b.dataset.add; cart.set(id, (cart.get(id) || 0) + 1); drawCart();
  b.textContent = 'Added ✓'; b.classList.add('done'); setTimeout(() => { b.textContent = 'Add to cart'; b.classList.remove('done'); }, 1400);
  openCart(true);
});
drawCart();

// Ink finder (demo)
$('[data-finder]').addEventListener('submit', (e) => {
  e.preventDefault(); const v = $('input', e.target).value.trim();
  $('[data-finder-result]').textContent = v ? `Demo: on the live site, "${v}" shows the matching ink and toner here.` : 'Type your printer model first.';
});
// Newsletter (demo)
$('[data-news]').addEventListener('submit', (e) => { e.preventDefault(); e.target.innerHTML = '<p style="font:700 18px Jakarta">Thanks! Your 10% code is on its way.</p>'; });

// Deal countdown to next Sunday midnight
(() => {
  const el = $('[data-timer] b');
  const tick = () => { const now = new Date(), end = new Date(now); end.setDate(now.getDate() + ((7 - now.getDay()) % 7 || 7)); end.setHours(0, 0, 0, 0);
    let s = Math.floor((end - now) / 1000); const d = Math.floor(s / 86400); s %= 86400;
    el.textContent = `${d}d ${String(Math.floor(s / 3600)).padStart(2, '0')}h ${String(Math.floor(s / 60) % 60).padStart(2, '0')}m ${String(s % 60).padStart(2, '0')}s`; };
  tick(); setInterval(tick, 1000);
})();

// Mobile menu
$('[data-menu]').addEventListener('click', () => $('.hdr').classList.toggle('menu-open'));
$$('.nav a').forEach((a) => a.addEventListener('click', () => $('.hdr').classList.remove('menu-open')));
