(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const money = (n) => "€" + Number(n || 0).toFixed(2);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "veyro.store.v1";

  const ICONS = {
    laptop: `<rect x="18" y="28" width="64" height="40" rx="4" fill="#1e3a8a"/><rect x="22" y="32" width="56" height="30" rx="2" fill="#60a5fa"/><rect x="12" y="68" width="76" height="8" rx="3" fill="#1e293b"/>`,
    phone: `<rect x="34" y="16" width="32" height="68" rx="6" fill="#1e3a8a"/><rect x="38" y="22" width="24" height="50" rx="2" fill="#60a5fa"/>`,
    headphones: `<path d="M28 52c0-14 10-24 22-24s22 10 22 24" fill="none" stroke="#1e3a8a" stroke-width="8" stroke-linecap="round"/><rect x="20" y="48" width="14" height="24" rx="6" fill="#2563eb"/><rect x="66" y="48" width="14" height="24" rx="6" fill="#2563eb"/>`,
    speaker: `<rect x="32" y="22" width="36" height="56" rx="10" fill="#1e3a8a"/><circle cx="50" cy="50" r="12" fill="#60a5fa"/>`,
    earbuds: `<circle cx="36" cy="42" r="10" fill="#2563eb"/><circle cx="64" cy="42" r="10" fill="#2563eb"/><rect x="32" y="50" width="8" height="22" rx="4" fill="#1e3a8a"/><rect x="60" y="50" width="8" height="22" rx="4" fill="#1e3a8a"/>`,
    watch: `<rect x="38" y="14" width="24" height="16" rx="4" fill="#1e293b"/><rect x="38" y="70" width="24" height="16" rx="4" fill="#1e293b"/><rect x="30" y="28" width="40" height="44" rx="12" fill="#1e3a8a"/><circle cx="50" cy="50" r="12" fill="#93c5fd"/>`,
    hub: `<rect x="22" y="34" width="56" height="32" rx="8" fill="#1e3a8a"/><rect x="30" y="42" width="10" height="8" rx="2" fill="#93c5fd"/><rect x="46" y="42" width="10" height="8" rx="2" fill="#93c5fd"/><rect x="62" y="42" width="10" height="8" rx="2" fill="#93c5fd"/>`,
    espresso: `<rect x="30" y="22" width="40" height="50" rx="8" fill="#0f172a"/><rect x="36" y="30" width="28" height="10" rx="2" fill="#334155"/><circle cx="60" cy="35" r="3" fill="#f59e0b"/><rect x="40" y="52" width="20" height="16" rx="3" fill="#e2e8f0"/><rect x="28" y="70" width="44" height="8" rx="3" fill="#2563eb"/>`,
    airfryer: `<rect x="28" y="24" width="44" height="52" rx="12" fill="#1e3a8a"/><rect x="36" y="34" width="28" height="18" rx="4" fill="#93c5fd"/>`,
    pan: `<ellipse cx="46" cy="52" rx="24" ry="16" fill="#1e3a8a"/><rect x="68" y="48" width="20" height="8" rx="4" fill="#334155"/>`,
    kettle: `<path d="M32 40h32l-4 32H36L32 40Z" fill="#1e3a8a"/><path d="M64 46c10 0 12 10 4 16" fill="none" stroke="#1e3a8a" stroke-width="5"/>`,
    lamp: `<rect x="46" y="28" width="8" height="40" fill="#334155"/><path d="M30 28h40l-8 16H38L30 28Z" fill="#2563eb"/><rect x="36" y="68" width="28" height="8" rx="3" fill="#1e293b"/>`,
    throw: `<rect x="22" y="30" width="56" height="40" rx="8" fill="#d6b48a"/>`,
    shoe: `<path d="M22 58c8-18 20-22 34-18 8 2 16 8 22 8v12H22V58Z" fill="#2563eb"/><path d="M30 46c6-8 16-10 24-6" fill="none" stroke="#93c5fd" stroke-width="4"/>`,
    shirt: `<path d="M30 28l12-8h16l12 8 10 8-10 8v32H30V44l-10-8 10-8Z" fill="#2563eb"/>`,
    pants: `<path d="M34 22h32l4 56H54l-4-28-4 28H30L34 22Z" fill="#1e3a8a"/>`,
    jacket: `<path d="M28 30l14-10h16l14 10v46H28V30Z" fill="#1d4ed8"/><path d="M50 20v56" stroke="#93c5fd" stroke-width="3"/>`,
    backpack: `<rect x="30" y="28" width="40" height="50" rx="10" fill="#1e3a8a"/><rect x="38" y="20" width="24" height="14" rx="6" fill="#2563eb"/><rect x="40" y="46" width="20" height="16" rx="4" fill="#60a5fa"/>`,
    scarf: `<path d="M28 30c20 8 24 8 44 0v16c-20 8-24 8-44 0V30Z" fill="#2563eb"/><path d="M36 46v28" stroke="#1e3a8a" stroke-width="8"/>`,
    serum: `<rect x="40" y="28" width="20" height="46" rx="8" fill="#2563eb"/><rect x="44" y="18" width="12" height="12" rx="3" fill="#1e3a8a"/>`,
    cream: `<rect x="30" y="36" width="40" height="36" rx="8" fill="#f59e0b"/><rect x="36" y="26" width="28" height="12" rx="4" fill="#1e3a8a"/>`,
    trimmer: `<rect x="42" y="18" width="16" height="50" rx="6" fill="#1e3a8a"/><rect x="38" y="64" width="24" height="14" rx="4" fill="#2563eb"/>`,
    yoga: `<rect x="22" y="40" width="56" height="20" rx="10" fill="#2563eb"/>`,
    bottle: `<rect x="38" y="24" width="24" height="54" rx="10" fill="#2563eb"/><rect x="42" y="16" width="16" height="12" rx="4" fill="#1e3a8a"/>`,
    bands: `<ellipse cx="50" cy="50" rx="26" ry="16" fill="none" stroke="#2563eb" stroke-width="8"/>`,
    dumbbell: `<rect x="18" y="42" width="12" height="16" rx="3" fill="#1e3a8a"/><rect x="70" y="42" width="12" height="16" rx="3" fill="#1e3a8a"/><rect x="30" y="46" width="40" height="8" rx="3" fill="#2563eb"/>`,
    book: `<rect x="28" y="22" width="44" height="56" rx="4" fill="#1e3a8a"/><rect x="34" y="28" width="32" height="6" fill="#93c5fd"/>`,
    game: `<rect x="24" y="30" width="52" height="40" rx="8" fill="#2563eb"/><circle cx="40" cy="50" r="5" fill="#fff"/><circle cx="60" cy="50" r="5" fill="#fff"/>`,
    puzzle: `<path d="M28 28h20c0-8 12-8 12 0h12v20c8 0 8 12 0 12v12H28V28Z" fill="#2563eb"/>`,
    blocks: `<rect x="24" y="48" width="22" height="22" rx="3" fill="#2563eb"/><rect x="50" y="48" width="22" height="22" rx="3" fill="#1e3a8a"/><rect x="37" y="24" width="22" height="22" rx="3" fill="#60a5fa"/>`,
    desk: `<rect x="16" y="36" width="68" height="10" rx="3" fill="#1e3a8a"/><rect x="24" y="46" width="8" height="28" fill="#334155"/><rect x="68" y="46" width="8" height="28" fill="#334155"/>`,
    stand: `<path d="M30 70h40L58 30H42L30 70Z" fill="#1e3a8a"/>`,
    keyboard: `<rect x="16" y="36" width="68" height="32" rx="6" fill="#1e3a8a"/><rect x="22" y="42" width="8" height="6" fill="#93c5fd"/><rect x="34" y="42" width="8" height="6" fill="#93c5fd"/><rect x="46" y="42" width="8" height="6" fill="#93c5fd"/><rect x="58" y="42" width="8" height="6" fill="#93c5fd"/><rect x="70" y="42" width="8" height="6" fill="#93c5fd"/>`,
    chair: `<rect x="34" y="22" width="32" height="28" rx="8" fill="#2563eb"/><rect x="30" y="50" width="40" height="10" rx="4" fill="#1e3a8a"/><rect x="46" y="60" width="8" height="16" fill="#334155"/>`,
    mat: `<rect x="16" y="38" width="68" height="24" rx="6" fill="#94a3b8"/>`,
    cpu: `<rect x="30" y="30" width="40" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="4"/><rect x="42" y="42" width="16" height="16" fill="currentColor"/>`,
    home: `<path d="M20 50 50 24l30 26v28H20V50Z" fill="none" stroke="currentColor" stroke-width="4"/>`,
    sparkle: `<path d="M50 18l6 20 20 6-20 6-6 20-6-20-20-6 20-6 6-20Z" fill="currentColor"/>`,
    activity: `<path d="M18 54h16l8-20 12 36 8-16h20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
    puzzleIcon: `<path d="M28 28h20c0-8 12-8 12 0h12v20c8 0 8 12 0 12v12H28V28Z" fill="none" stroke="currentColor" stroke-width="4"/>`,
    briefcase: `<rect x="22" y="36" width="56" height="36" rx="6" fill="none" stroke="currentColor" stroke-width="4"/><path d="M40 36v-8h20v8" fill="none" stroke="currentColor" stroke-width="4"/>`,
  };

  function art(product, cls = "art-svg") {
    const inner = ICONS[product?.icon] || ICONS.book;
    const fallback = `<svg class="${cls} prod-fallback" viewBox="0 0 100 100" aria-hidden="true" style="display:none;background:${product?.bg || "#eef3fb"}">${inner}</svg>`;
    if (product && product.image) {
      return `<img class="${cls} prod-img" src="${esc(product.image)}" alt="${esc(product.name || "")}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">${fallback}`;
    }
    return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" style="background:${product?.bg || "#eef3fb"}">${inner}</svg>`;
  }
  function catIcon(name) {
    const map = { cpu: ICONS.cpu, home: ICONS.home, shirt: ICONS.shirt, sparkle: ICONS.sparkle, activity: ICONS.activity, book: ICONS.book, puzzle: ICONS.puzzleIcon, briefcase: ICONS.briefcase };
    return `<svg viewBox="0 0 100 100" width="28" height="28" aria-hidden="true">${map[name] || ICONS.cpu}</svg>`;
  }

  function defaultState() {
    return {
      cart: [],
      wishlist: [],
      recent: [],
      coupon: "",
      shipping: "standard",
      session: { role: "customer", id: "mia", name: "Mia Novak", email: "mia.novak.video@veyro.test" },
      products: JSON.parse(JSON.stringify(VEYRO.PRODUCTS)),
      orders: JSON.parse(JSON.stringify(VEYRO.SEED_ORDERS)),
      audit: JSON.parse(JSON.stringify(VEYRO.AUDIT)),
      reviews: [],
      addresses: [{ id: "a1", name: "Mia Novak", line1: "Friedrichstraße 120", city: "Berlin", postal: "10117", country: "Germany", phone: "+49 151 2345 6789", isDefault: true }],
      notifications: [
        { id: "n1", text: "Order VR-261029-3RYPNK received", at: "Oct 29, 13:58", read: false },
        { id: "n2", text: "Welcome to Veyro", at: "Oct 29, 13:55", read: false },
      ],
      chat: [{ from: "bot", text: "Hi, I’m Ask Veyro. Ask about products, shipping or WELCOME10." }],
      profile: { name: "Mia Novak", email: "mia.novak.video@veyro.test", phone: "+49 151 2345 6789" },
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const loaded = Object.assign(defaultState(), JSON.parse(raw));
      if (Array.isArray(loaded.products)) {
        loaded.products.forEach((p) => { if (!p.image) p.image = "assets/products/" + p.id + ".jpg"; });
        const have = new Set(loaded.products.map((p) => p.id));
        VEYRO.PRODUCTS.forEach((p) => {
          if (!have.has(p.id)) loaded.products.push(JSON.parse(JSON.stringify(p)));
        });
      }
      return loaded;
    } catch {
      return defaultState();
    }
  }
  let state = load();
  const ui = { mega: null, suggest: false, query: "", chat: false, drawer: false, filters: false, adminNav: false, page: 1, shop: defaultShop(), pdpQty: 1, pdpThumb: 0, toastQ: [] };

  function defaultShop() {
    return { q: "", cat: "", sub: "", min: "", max: "", stock: false, sale: false, rating: 0, brand: "", sort: "popular", deals: false };
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function toast(msg) {
    const box = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }
  function activeProducts() { return state.products.filter((p) => p.status === "active"); }
  function productById(id) { return state.products.find((p) => p.id === id); }
  function catById(id) { return VEYRO.CATEGORIES.find((c) => c.id === id); }
  function stars(rating, count) {
    const full = Math.round(rating || 0);
    return `<div class="stars">${"★★★★★".slice(0, full)}${"☆☆☆☆☆".slice(0, 5 - full)}<span>${rating ? rating.toFixed(1) : "No reviews"}${count ? ` (${count})` : ""}</span></div>`;
  }
  function parseHash() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    return { path: path || "/", params };
  }
  function go(hash) { location.hash = hash; }

  function cartCount() { return state.cart.reduce((n, i) => n + i.qty, 0); }
  function cartLines() {
    return state.cart.map((item) => {
      const p = productById(item.id);
      return p ? { ...item, product: p, line: p.current * item.qty, compareLine: (p.compare || p.current) * item.qty } : null;
    }).filter(Boolean);
  }
  function totals() {
    const lines = cartLines();
    const subtotal = lines.reduce((n, l) => n + l.line, 0);
    const compare = lines.reduce((n, l) => n + l.compareLine, 0);
    const saleSavings = Math.max(0, compare - subtotal);
    let discount = 0;
    let freeShipCoupon = false;
    const coupon = VEYRO.COUPONS[state.coupon];
    if (coupon) {
      if (coupon.type === "percent") discount = Math.min(coupon.max || Infinity, subtotal * coupon.value / 100);
      if (coupon.type === "fixed" && subtotal >= (coupon.min || 0)) discount = coupon.value;
      if (coupon.type === "free_shipping" && subtotal >= (coupon.min || 0)) freeShipCoupon = true;
    }
    const method = VEYRO.SHIPPING.find((s) => s.id === state.shipping) || VEYRO.SHIPPING[0];
    let shipping = method.cost;
    if (method.freeOver && subtotal - discount >= method.freeOver) shipping = 0;
    if (freeShipCoupon) shipping = 0;
    const total = Math.max(0, subtotal - discount + shipping);
    return { lines, subtotal, saleSavings, discount, shipping, total, method, coupon, compare };
  }

  function addToCart(id, qty = 1) {
    const p = productById(id);
    if (!p || p.stock <= 0) return toast("This product is sold out.");
    const row = state.cart.find((i) => i.id === id);
    const next = (row ? row.qty : 0) + qty;
    if (next > p.stock) return toast("Not enough stock.");
    if (row) row.qty = next; else state.cart.push({ id, qty });
    save(); render(); toast("Added to cart.");
  }
  function setQty(id, qty) {
    const p = productById(id);
    const row = state.cart.find((i) => i.id === id);
    if (!row) return;
    if (qty <= 0) state.cart = state.cart.filter((i) => i.id !== id);
    else row.qty = Math.min(qty, p.stock);
    save(); render();
  }
  function toggleWish(id) {
    if (state.wishlist.includes(id)) state.wishlist = state.wishlist.filter((x) => x !== id);
    else state.wishlist.push(id);
    save(); render();
    toast(state.wishlist.includes(id) ? "Saved to your wishlist." : "Removed from wishlist.");
  }

  function searchProducts(q) {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return activeProducts().filter((p) => {
      const cat = catById(p.cat);
      const hay = [p.name, p.brand, p.sku, p.short, cat?.name, ...(p.tags || [])].join(" ").toLowerCase();
      return hay.includes(s);
    });
  }

  function filteredShop() {
    const f = ui.shop;
    let list = activeProducts();
    if (f.q) list = searchProducts(f.q);
    if (f.deals) list = list.filter((p) => p.discount > 0);
    if (f.cat) list = list.filter((p) => p.cat === f.cat);
    if (f.sub) list = list.filter((p) => p.sub === f.sub);
    if (f.min !== "") list = list.filter((p) => p.current >= Number(f.min));
    if (f.max !== "") list = list.filter((p) => p.current <= Number(f.max));
    if (f.stock) list = list.filter((p) => p.stock > 0);
    if (f.sale) list = list.filter((p) => p.discount > 0);
    if (f.rating) list = list.filter((p) => p.rating >= Number(f.rating));
    if (f.brand) list = list.filter((p) => p.brand === f.brand);
    const sorters = {
      popular: (a, b) => b.sold - a.sold,
      newest: (a, b) => Number(b.isNew) - Number(a.isNew),
      rating: (a, b) => b.rating - a.rating,
      "price-asc": (a, b) => a.current - b.current,
      "price-desc": (a, b) => b.current - a.current,
      discount: (a, b) => b.discount - a.discount,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    list = [...list].sort(sorters[f.sort] || sorters.popular);
    return list;
  }

  function productCard(p) {
    const wished = state.wishlist.includes(p.id);
    return `<article class="product-card">
      <a class="media" href="#/product/${p.id}">${art(p)}
        ${p.discount ? `<span class="chip">-${p.discount}%</span>` : ""}
        ${p.isNew ? `<span class="chip new">New</span>` : ""}
      </a>
      <button class="wish ${wished ? "on" : ""}" data-wish="${p.id}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
      <div class="body">
        <div class="brand">${esc(p.brand).toUpperCase()}</div>
        <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
        ${stars(p.rating, p.reviewCount)}
        ${p.stock > 0 && p.stock <= 5 ? `<div class="stock-note">Only ${p.stock} left</div>` : ""}
        ${p.stock <= 0 ? `<div class="stock-note">Sold out</div>` : ""}
        <div class="price-row">
          <div><span class="price ${p.discount ? "sale" : ""}">${money(p.current)}</span>${p.compare ? `<span class="was">${money(p.compare)}</span>` : ""}</div>
          <button class="add-btn" data-add="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>Add</button>
        </div>
      </div>
    </article>`;
  }

  function header() {
    const q = ui.query;
    const suggestions = q.trim().length ? searchProducts(q).slice(0, 6) : [];
    const mega = ui.mega ? catById(ui.mega) : null;
    return `
    <div class="announce"><div class="container">🚚 ${esc(VEYRO.STORE.announcement)}</div></div>
    <header class="site-header">
      <div class="container header-main">
        <button class="icon-btn nav-toggle" data-drawer="1" aria-label="Menu">☰</button>
        <a class="logo" href="#/"><img src="assets/logo.svg" alt=""><strong>Veyro</strong></a>
        <div class="header-search ${q ? "has-value" : ""}">
          <span class="search-ico">⌕</span>
          <input id="search" value="${esc(q)}" placeholder="Search products, brands and categories" autocomplete="off">
          <button class="clear-search" data-clear-search="1" aria-label="Clear">✕</button>
          ${ui.suggest && q.trim() ? `<div class="suggest">
            <h4>PRODUCTS</h4>
            ${suggestions.map((p) => `<a class="row" href="#/product/${p.id}"><div class="thumb">${art(p)}</div><div class="meta"><small>${esc(p.brand).toUpperCase()}</small>${esc(p.name)}</div><strong>${money(p.current)}</strong></a>`).join("") || `<p style="padding:8px 10px;color:#6b7280">No matches</p>`}
            <a class="see-all" href="#/shop?q=${encodeURIComponent(q)}">See all results for “${esc(q)}”</a>
          </div>` : ""}
        </div>
        <div class="header-actions">
          <a class="icon-btn" href="#/account" aria-label="Account">👤</a>
          <a class="icon-btn" href="#/account/wishlist" aria-label="Wishlist">♡${state.wishlist.length ? `<span class="badge">${state.wishlist.length}</span>` : ""}</a>
          <a class="icon-btn" href="#/cart" aria-label="Cart">🛍${cartCount() ? `<span class="badge">${cartCount()}</span>` : ""}</a>
        </div>
      </div>
      <nav class="cat-nav"><div class="container">
        <a href="#/shop">▦ All products</a>
        ${VEYRO.CATEGORIES.map((c) => `<button class="cat-link ${ui.mega === c.id ? "is-open" : ""}" data-mega="${c.id}">${esc(c.name)}</button>`).join("")}
        <a class="deals" href="#/deals">🏷 Deals</a>
      </div></nav>
      ${mega ? `<div class="mega"><div class="container">
        <div><h3>${esc(mega.name)}</h3><p>${esc(mega.desc)}</p><a class="btn btn-primary" href="#/shop?cat=${mega.id}">Shop ${esc(mega.name)}</a></div>
        <div class="mega-grid">${mega.children.map((ch) => `<a href="#/shop?cat=${mega.id}&sub=${ch.id}">${esc(ch.name)}</a>`).join("")}</div>
      </div></div>` : ""}
    </header>
    <div class="drawer-bg ${ui.drawer ? "open" : ""}" data-drawer="0"></div>
    <aside class="mobile-drawer ${ui.drawer ? "open" : ""}">
      <a class="logo" href="#/"><img src="assets/logo.svg" alt=""><strong>Veyro</strong></a>
      <form data-mobile-search="1" style="margin:12px 0"><input name="q" placeholder="Search" style="width:100%;min-height:42px;border:1px solid #e6e8ef;border-radius:10px;padding:0 10px"></form>
      <a href="#/shop">All products</a>
      ${VEYRO.CATEGORIES.map((c) => `<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`).join("")}
      <a href="#/deals">Deals</a>
      <a href="#/account">Account</a>
      <a href="#/admin">Admin</a>
    </aside>`;
  }

  function footer() {
    return `
    <section class="perks-bar"><div class="container">
      <div class="perk-card"><div class="perk-ico" aria-hidden="true">🚚</div><div><strong>Fast delivery</strong><span>Free standard shipping over €75.00</span></div></div>
      <div class="perk-card"><div class="perk-ico" aria-hidden="true">🔄</div><div><strong>30-day returns</strong><span>Changed your mind? Send it back for free.</span></div></div>
      <div class="perk-card"><div class="perk-ico" aria-hidden="true">🔒</div><div><strong>Secure checkout</strong><span>Cash on delivery available on every order.</span></div></div>
      <div class="perk-card"><div class="perk-ico" aria-hidden="true">💬</div><div><strong>Real support</strong><span>Mon–Fri 9:00–18:00 CET</span></div></div>
    </div></section>
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="#/" style="color:#fff"><img src="assets/logo.svg" alt=""><strong>Veyro</strong></a>
          <p>${esc(VEYRO.STORE.tagline)}</p>
        </div>
        <div><h4>Shop</h4>${VEYRO.CATEGORIES.slice(0, 6).map((c) => `<a href="#/shop?cat=${c.id}">${esc(c.name)}</a>`).join("")}</div>
        <div><h4>Help</h4><a href="#/page/contact">Contact us</a><a href="#/page/shipping">Shipping</a><a href="#/page/returns">Returns</a><a href="#/page/faq">FAQ</a></div>
        <div><h4>Company</h4><a href="#/page/about">About Veyro</a><a href="#/page/privacy">Privacy policy</a><a href="#/page/terms">Terms of service</a><a href="#/account">My account</a><a href="#/admin">Admin</a></div>
        <div><h4>Stay in the loop</h4><p>New arrivals and member-only deals. No spam, unsubscribe anytime.</p>
          <form class="news-form" data-news="1"><input name="email" placeholder="you@example.com" required><button class="btn btn-primary">Subscribe</button></form>
          <p>${esc(VEYRO.STORE.email)}<br>${esc(VEYRO.STORE.phone)}</p>
        </div>
      </div>
      <div class="footer-bottom">© 2026 Veyro. Demo storefront — no real payments.</div>
    </div></footer>`;
  }

  function chatWidget() {
    return `
    <button class="fab" data-chat="1">💬 Ask Veyro</button>
    <div class="chat ${ui.chat ? "open" : ""}">
      <header>Ask Veyro</header>
      <div class="msgs">${state.chat.map((m) => `<div class="bubble ${m.from === "me" ? "me" : ""}">${esc(m.text)}</div>`).join("")}</div>
      <form data-chat-form="1"><input name="msg" placeholder="Ask about a product…" autocomplete="off"><button class="btn btn-primary btn-sm">Send</button></form>
    </div>`;
  }

  function pageHome() {
    const trending = activeProducts().filter((p) => p.trending);
    const best = activeProducts().filter((p) => p.bestseller);
    const offers = activeProducts().filter((p) => p.discount).sort((a, b) => b.discount - a.discount).slice(0, 4);
    const newest = activeProducts().filter((p) => p.isNew);
    const top = [...activeProducts()].filter((p) => p.rating >= 4.5).slice(0, 4);
    return `
    <section class="hero"><div class="container hero-inner">
      <div>
        <div class="pill">✦ ${activeProducts().length} products · new arrivals weekly</div>
        <h1>Shop smarter.<span>Live better.</span></h1>
        <p class="lead">Tech, home and style picked for quality and value. Fast delivery, free returns, and Ask Veyro to help you choose.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/shop">Start shopping →</a>
          <a class="btn btn-ghost" href="#/deals">View deals</a>
        </div>
        <div class="perks-inline"><span>Free shipping over €75.00</span><span>30-day returns</span><span>Pay on delivery</span></div>
      </div>
      <div class="hero-art">
        <div class="blob"></div>
        <a class="float-card float-a" href="#/product/cloudrun"><div class="mini">${art(productById("cloudrun"))}</div><div><strong>Stride Cloudrun Running Shoes</strong><span>€119.00</span></div></a>
        <a class="float-card float-b" href="#/product/yoga"><div class="mini">${art(productById("yoga"))}</div><div><strong>Peakform Non-Slip Yoga Mat 6 mm</strong><span>€34.90</span></div></a>
        <a class="float-card float-c" href="#/product/pragmatic"><div class="mini">${art(productById("pragmatic"))}</div><div><strong>The Pragmatic Web Developer…</strong><span>€39.90</span></div></a>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Shop by category</h2><p>Find exactly what you need, faster.</p></div><a class="link-arrow" href="#/shop">All products →</a></div>
      <div class="cat-grid">${VEYRO.CATEGORIES.map((c) => { const n = activeProducts().filter((p) => p.cat === c.id).length; return `<a class="cat-tile" href="#/shop?cat=${c.id}"><div class="cat-ico">${catIcon(c.icon)}</div><strong>${esc(c.name)}</strong><span>${n} product${n === 1 ? "" : "s"}</span></a>`; }).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Trending now</h2><p>What shoppers are looking at this week.</p></div><a class="link-arrow" href="#/shop">Shop all →</a></div>
      <div class="product-row">${trending.map(productCard).join("")}</div>
    </div></section>
    <section class="section"><div class="container promo-grid">
      <div class="promo dark"><div><h3>Home office week</h3><p>Standing desks, ergonomic chairs and keyboards — up to 18% off.</p><a class="btn btn-ghost" href="#/shop?cat=office-desk">Upgrade your desk →</a></div><div class="art">${art(productById("standing-desk"))}</div></div>
      <div class="promo blue"><div><h3>Sound, uninterrupted</h3><p>Aurion Pulse ANC headphones now €149. Limited stock.</p><a class="btn btn-ghost" href="#/product/pulse-anc">Shop audio →</a></div><div class="art">${art(productById("pulse-anc"))}</div></div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Best sellers</h2><p>Our most-ordered products of all time.</p></div><a class="link-arrow" href="#/shop">See all →</a></div>
      <div class="product-row">${best.map(productCard).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Special offers</h2><p>Biggest discounts first, while stock lasts.</p></div><a class="link-arrow" href="#/deals">All deals →</a></div>
      <div class="product-row">${offers.map(productCard).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>New arrivals</h2><p>Just landed in the catalog.</p></div></div>
      <div class="product-row">${newest.map(productCard).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Top-rated picks</h2><p>Loved by customers.</p></div></div>
      <div class="product-row">${top.map(productCard).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>What customers say</h2><p>Approved reviews from verified orders.</p></div></div>
      <div class="quotes">${VEYRO.TESTIMONIALS.map((t) => `<article class="quote"><div class="stars">★★★★★</div><p>“${esc(t.quote)}”</p><div class="who"><div class="avatar">${t.initial}</div><div><strong>${esc(t.name)}</strong><div class="brand">${esc(t.product)}</div></div></div></article>`).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="newsletter"><div><h2>Stay in the loop</h2><p>New arrivals, member-only deals and the occasional buying guide. New here? Use code WELCOME10 for 10% off your first order.</p></div>
      <form class="news-form" data-news="1"><input name="email" placeholder="you@example.com" required><button class="btn btn-primary">Subscribe</button></form></div>
    </div></section>`;
  }

  function pageShop(params, deals) {
    if (params) {
      ui.shop.q = params.get("q") || ui.shop.q;
      if (params.get("cat")) ui.shop.cat = params.get("cat");
      if (params.get("sub")) ui.shop.sub = params.get("sub");
    }
    if (deals) ui.shop.deals = true;
    const list = filteredShop();
    const per = 12;
    const pages = Math.max(1, Math.ceil(list.length / per));
    ui.page = Math.min(ui.page, pages);
    const slice = list.slice((ui.page - 1) * per, ui.page * per);
    const brands = [...new Set(activeProducts().map((p) => p.brand))].sort();
    const title = ui.shop.q ? `Results for “${ui.shop.q}”` : ui.shop.deals ? "Deals & offers" : ui.shop.cat ? catById(ui.shop.cat)?.name || "Shop" : "All products";
    const sub = ui.shop.deals ? "Current discounts across the store, while stock lasts." : ui.shop.q ? `${list.length} products match your search.` : "Explore everything in the Veyro catalog";
    const pills = [];
    if (ui.shop.sale || ui.shop.deals) pills.push(`<button class="pill-x" data-clear="sale">On sale ×</button>`);
    if (ui.shop.stock) pills.push(`<button class="pill-x" data-clear="stock">In stock ×</button>`);
    if (ui.shop.cat) pills.push(`<button class="pill-x" data-clear="cat">${esc(catById(ui.shop.cat)?.name || ui.shop.cat)} ×</button>`);
    if (ui.shop.brand) pills.push(`<button class="pill-x" data-clear="brand">${esc(ui.shop.brand)} ×</button>`);
    if (ui.shop.q) pills.push(`<button class="pill-x" data-clear="q">${esc(ui.shop.q)} ×</button>`);
    return `
    <div class="container page-head"><div class="crumbs"><a href="#/">Home</a> / Shop</div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>
    <div class="container shop-layout">
      <aside class="filters ${ui.filters ? "open" : ""}">
        <h3>Filters</h3>
        <h4>Category</h4>
        ${VEYRO.CATEGORIES.map((c) => `<a class="cat-filter ${ui.shop.cat === c.id ? "active" : ""}" href="#/shop?cat=${c.id}">${esc(c.name)} <span>›</span></a>`).join("")}
        <h4>Price</h4>
        <div class="price-fields"><input data-filter="min" placeholder="€15.00" value="${esc(ui.shop.min)}"><input data-filter="max" placeholder="€999.00" value="${esc(ui.shop.max)}"></div>
        <h4>Availability</h4>
        <label><span>In stock only</span><input type="checkbox" data-filter="stock" ${ui.shop.stock ? "checked" : ""}></label>
        <label><span>On sale</span><input type="checkbox" data-filter="sale" ${ui.shop.sale ? "checked" : ""}></label>
        <h4>Customer rating</h4>
        ${[4, 3, 2].map((n) => `<label><span>${"★".repeat(n)} & up</span><input type="radio" name="rating" data-filter="rating" value="${n}" ${Number(ui.shop.rating) === n ? "checked" : ""}></label>`).join("")}
        <h4>Brand</h4>
        ${brands.map((b) => `<label><span>${esc(b)}</span><input type="checkbox" data-brand="${esc(b)}" ${ui.shop.brand === b ? "checked" : ""}></label>`).join("")}
      </aside>
      <div>
        <div class="shop-toolbar">
          <button class="btn btn-ghost filter-toggle" data-filters="1">Filters</button>
          <div>Showing ${list.length ? (ui.page - 1) * per + 1 : 0}–${Math.min(ui.page * per, list.length)} of ${list.length} products</div>
          <label>Sort by <select data-filter="sort">
            ${[["popular","Most popular"],["newest","Newest"],["rating","Top rated"],["price-asc","Price: low to high"],["price-desc","Price: high to low"],["discount","Biggest discount"],["name","Name"]].map(([v, l]) => `<option value="${v}" ${ui.shop.sort === v ? "selected" : ""}>${l}</option>`).join("")}
          </select></label>
        </div>
        <div class="pills">${pills.join("")}</div>
        ${slice.length ? `<div class="product-row">${slice.map(productCard).join("")}</div>` : `<div class="empty">No products match these filters.</div>`}
        <div class="pager">${Array.from({ length: pages }, (_, i) => `<button data-page="${i + 1}" class="${ui.page === i + 1 ? "active" : ""}">${i + 1}</button>`).join("")}</div>
      </div>
    </div>`;
  }

  function pageProduct(id) {
    const p = productById(id);
    if (!p || p.status !== "active") return `<div class="container section"><div class="empty">Product not found.</div></div>`;
    if (!state.recent.includes(id)) { state.recent = [id, ...state.recent].slice(0, 8); save(); }
    const cat = catById(p.cat);
    const sub = cat?.children.find((c) => c.id === p.sub);
    const reviews = [...(p.reviews || []), ...state.reviews.filter((r) => r.productId === id)];
    const counts = [5, 4, 3, 2, 1].map((n) => reviews.filter((r) => r.rating === n).length);
    const wished = state.wishlist.includes(id);
    return `
    <div class="container">
      <div class="crumbs" style="padding-top:18px"><a href="#/">Home</a> / <a href="#/shop?cat=${p.cat}">${esc(cat?.name || "")}</a> / <a href="#/shop?cat=${p.cat}&sub=${p.sub}">${esc(sub?.name || "")}</a> / ${esc(p.name)}</div>
      <div class="pdp">
        <div>
          <div class="gallery-main" style="background:${p.bg}">${p.discount ? `<span class="chip">-${p.discount}%</span>` : ""}${art(p)}</div>
          <div class="thumbs">${[0, 1, 2].map((i) => `<button class="${ui.pdpThumb === i ? "active" : ""}" data-thumb="${i}">${art(p)}</button>`).join("")}</div>
        </div>
        <div>
          <div class="brand">${esc(p.brand).toUpperCase()}</div>
          <h1>${esc(p.name)}</h1>
          ${stars(p.rating, p.reviewCount)} <span class="brand">SKU ${esc(p.sku)}</span>
          <div class="pdp-price">${money(p.current)} ${p.compare ? `<span class="was">${money(p.compare)}</span>` : ""} ${p.compare ? `<span class="vat">You save ${money(p.compare - p.current)}</span>` : ""}</div>
          <div class="vat">Incl. VAT. Shipping calculated at checkout</div>
          <p>${esc(p.short)}</p>
          <div class="${p.stock > 0 ? "stock-ok" : "stock-note"}">${p.stock > 0 ? "● In stock — ready to ship" : "Sold out"}</div>
          <div class="buy-row">
            <div class="qty"><button data-pdp-qty="-1">−</button><span>${ui.pdpQty}</span><button data-pdp-qty="1">+</button></div>
            <button class="btn btn-primary" data-add="${p.id}" data-qty="${ui.pdpQty}" ${p.stock <= 0 ? "disabled" : ""}>Add to cart</button>
          </div>
          <button class="btn btn-ghost wish-wide" data-wish="${p.id}">${wished ? "♥ Saved to wishlist" : "♡ Save to wishlist"}</button>
          <div class="info-list">
            <div>Free standard shipping on orders over €75.00</div>
            <div>30-day free returns on unused items</div>
            <div>Pay on delivery — cash on delivery available</div>
          </div>
        </div>
      </div>
      <div class="split">
        <div><h2>About this product</h2>${esc(p.desc).split("\n").map((para) => `<p>${para}</p>`).join("")}</div>
        <div><h2>Specifications</h2><table class="spec-table">${(p.specs || []).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table></div>
      </div>
      <div class="split">
        <div>
          <h2>Customer reviews</h2>
          <div class="bars">${[5, 4, 3, 2, 1].map((n, i) => `<div class="bar"><span>${n}★</span><i><b style="width:${reviews.length ? (counts[i] / reviews.length) * 100 : 0}%"></b></i><span>${counts[i]}</span></div>`).join("")}</div>
          ${reviews.map((r) => `<article class="review"><strong>${esc(r.name)}</strong> ${stars(r.rating, 0)}<div>${esc(r.title)}</div><p>${esc(r.body)}</p><small>${esc(r.date)}${r.verified ? " · Verified purchase" : ""}</small></article>`).join("") || `<p>No reviews yet.</p>`}
        </div>
        <form class="review-form" data-review="${p.id}">
          <h3>Write a review</h3>
          <div class="field"><label>Rating</label><select name="rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
          <div class="field"><label>Title</label><input name="title" required></div>
          <div class="field"><label>Review</label><textarea name="body" rows="4" required></textarea></div>
          <button class="btn btn-primary" style="margin-top:10px">Submit review</button>
        </form>
      </div>
    </div>`;
  }

  function summaryCard(opts = {}) {
    const t = totals();
    return `<aside class="panel">
      <h3>Order summary</h3>
      ${opts.checkout ? t.lines.map((l) => `<div class="summary-row"><span style="display:flex;align-items:center;gap:8px"><span class="thumb" style="width:36px;height:36px;border-radius:6px;overflow:hidden;flex:none">${art(l.product)}</span><span>${esc(l.product.name)} × ${l.qty}</span></span><strong>${money(l.line)}</strong></div>`).join("") : `
        ${t.coupon ? `<div class="coupon-ok"><div><strong>${esc(t.coupon.code)}</strong><div>${esc(t.coupon.label)}</div></div><button class="btn btn-ghost btn-sm" data-remove-coupon="1">Remove</button></div>` : `
        <div class="field"><label>Discount code</label><div class="coupon-box"><input id="coupon" placeholder="E.G. WELCOME10"><button class="btn btn-ghost" data-apply-coupon="1">Apply</button></div></div>`}
        <h4>Delivery</h4>
        ${VEYRO.SHIPPING.map((s) => {
          const cost = s.id === "standard" && t.subtotal - t.discount >= 75 ? 0 : s.cost;
          return `<label class="ship-opt ${state.shipping === s.id ? "active" : ""}"><span><input type="radio" name="ship" data-ship="${s.id}" ${state.shipping === s.id ? "checked" : ""}> <strong>${esc(s.name)}</strong><div class="vat">${esc(s.cartDetail)}</div></span><strong>${cost ? money(cost) : "Free"}</strong></label>`;
        }).join("")}`}
      <div class="summary-row"><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div>
      ${t.saleSavings ? `<div class="summary-row"><span>Sale savings</span><strong>-${money(t.saleSavings)}</strong></div>` : ""}
      ${t.discount ? `<div class="summary-row"><span>Discount (${esc(state.coupon)})</span><strong>-${money(t.discount)}</strong></div>` : ""}
      <div class="summary-row"><span>Shipping</span><strong>${t.shipping ? money(t.shipping) : "Free"}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>${money(t.total)}</strong></div>
      <div class="save-note">You’re saving ${money(t.saleSavings + t.discount)} on this order</div>
      ${opts.checkout ? `
        <label class="terms"><input type="checkbox" id="terms"> <span>I agree to the <a href="#/page/terms">terms of service</a> and understand this is a demo store.</span></label>
        <button class="btn btn-primary btn-block" data-place="1">Place order · ${money(t.total)}</button>
        <p class="vat">Stock and prices are checked again when you place your order.</p>` : `
        <a class="btn btn-primary btn-block" href="#/checkout">Proceed to checkout</a>
        <p class="vat">Cash on delivery available · Prices include VAT</p>`}
    </aside>`;
  }

  function pageCart() {
    const t = totals();
    if (!t.lines.length) return `<div class="container section"><h1>Your cart</h1><div class="empty">Your cart is empty. <a href="#/shop">Continue shopping</a></div></div>`;
    return `<div class="container page-head"><h1>Your cart</h1><p>${cartCount()} items</p></div>
    <div class="container cart-layout">
      <div class="panel">
        ${t.subtotal >= 75 ? `<div class="free-ship">You’ve unlocked free shipping</div>` : `<div class="free-ship">Add ${money(75 - t.subtotal)} more for free standard shipping</div>`}
        ${t.lines.map((l) => `<div class="cart-item">
          <a class="thumb" href="#/product/${l.id}">${art(l.product)}</a>
          <div><div class="brand">${esc(l.product.brand).toUpperCase()}</div><a href="#/product/${l.id}"><strong>${esc(l.product.name)}</strong></a><div class="vat">${money(l.product.current)}${l.product.compare ? ` each · was ${money(l.product.compare)}` : ""}</div></div>
          <div class="qty"><button data-qty="${l.id}" data-d="-1">−</button><span>${l.qty}</span><button data-qty="${l.id}" data-d="1">+</button></div>
          <strong>${money(l.line)}</strong>
          <button class="icon-btn" data-remove="${l.id}" aria-label="Remove">🗑</button>
        </div>`).join("")}
        <div class="shop-toolbar"><a href="#/shop">‹ Continue shopping</a><button class="btn btn-ghost btn-sm" data-empty="1">Empty cart</button></div>
      </div>
      ${summaryCard()}
    </div>`;
  }

  function pageCheckout() {
    const t = totals();
    if (!t.lines.length) return `<div class="container section"><div class="empty">Your cart is empty.</div></div>`;
    const a = state.addresses[0] || {};
    return `<div class="container">
      <div class="steps"><span class="done">✓ Cart</span><span>→</span><span class="now">2 Details & payment</span><span>→</span><span>3 Confirmation</span></div>
      <h1>Checkout</h1>
      <form class="check-layout" data-checkout="1">
        <div>
          <section class="panel"><h3>1 Contact</h3>
            <div class="form-grid">
              <div class="field"><label>Email</label><input name="email" type="email" required value="${esc(state.profile.email)}"></div>
              <div class="field"><label>Phone</label><input name="phone" required value="${esc(state.profile.phone)}"><small class="vat">For delivery updates from the courier</small></div>
            </div>
          </section>
          <section class="panel" style="margin-top:12px"><h3>2 Shipping address</h3>
            <div class="form-grid">
              <div class="field full"><label>Full name</label><input name="name" required value="${esc(a.name || state.profile.name)}"></div>
              <div class="field full"><label>Street address</label><input name="line1" required value="${esc(a.line1 || "")}"></div>
              <div class="field full"><label>Apartment, suite, etc. (optional)</label><input name="line2"></div>
              <div class="field"><label>Postal code</label><input name="postal" required value="${esc(a.postal || "")}"></div>
              <div class="field"><label>City</label><input name="city" required value="${esc(a.city || "")}"></div>
              <div class="field"><label>Country</label><input name="country" required value="${esc(a.country || "Germany")}"></div>
            </div>
            <label style="display:flex;gap:8px;margin-top:10px"><input type="checkbox" name="saveAddr" checked> Save this address to my account</label>
          </section>
          <section class="panel" style="margin-top:12px"><h3>3 Delivery</h3>
            ${VEYRO.SHIPPING.map((s) => `<label class="ship-opt ${state.shipping === s.id ? "active" : ""}"><span><input type="radio" name="ship" data-ship="${s.id}" ${state.shipping === s.id ? "checked" : ""}> <strong>${esc(s.name)}</strong><div class="vat">${esc(s.detail)}</div></span><strong>${(s.id === "standard" && t.subtotal - t.discount >= 75) || s.cost === 0 ? "Free" : money(s.cost)}</strong></label>`).join("")}
          </section>
          <section class="panel" style="margin-top:12px"><h3>4 Payment</h3>
            <label class="ship-opt"><span><input type="radio" name="pay" value="Cash on delivery"> <strong>Cash on delivery</strong><div class="vat">Pay the courier in cash when your order arrives.</div></span></label>
            <label class="ship-opt active"><span><input type="radio" name="pay" value="Demo payment" checked> <strong>Demo payment</strong><div class="vat">Simulated instant payment for this portfolio demo. No money is charged.</div></span></label>
            <div class="note">Veyro is a demo storefront. No real payment is taken and nothing will be shipped.</div>
            <div class="field" style="margin-top:12px"><label>Order notes (optional)</label><textarea name="notes" rows="3" placeholder="Delivery instructions, e.g. leave with the neighbour"></textarea></div>
          </section>
        </div>
        ${summaryCard({ checkout: true })}
      </form>
    </div>`;
  }

  function pageOrder(id) {
    const order = state.orders.find((o) => o.id === id);
    if (!order) return `<div class="container section"><div class="empty">Order not found.</div></div>`;
    const lines = order.lines || [];
    return `<div class="container">
      <div class="steps"><span class="done">✓ Cart</span><span>→</span><span class="done">✓ Details & payment</span><span>→</span><span class="now">3 Confirmation</span></div>
      <div class="confirm">
        <div class="check-circle">✓</div>
        <h1>Thank you for your order!</h1>
        <p>We’ve received order <strong>${esc(order.id)}</strong> and sent a confirmation to ${esc(order.email)}.</p>
        <p class="vat">Your demo payment was successful — the order is confirmed.</p>
        <div class="hero-actions" style="justify-content:center"><a class="btn btn-primary" href="#/account/order/${order.id}">Track your order</a><a class="btn btn-ghost" href="#/shop">Continue shopping</a></div>
      </div>
      <div class="confirm-grid">
        <div class="panel"><h3>Items</h3>
          ${lines.map((l) => `<div class="summary-row"><span>${esc(l.name)} × ${l.qty}</span><strong>${money(l.price * l.qty)}</strong></div>`).join("")}
          <div class="summary-row"><span>Subtotal</span><strong>${money(order.subtotal || order.total)}</strong></div>
          ${order.discount ? `<div class="summary-row"><span>Discount (${esc(order.coupon || "")})</span><strong>-${money(order.discount)}</strong></div>` : ""}
          <div class="summary-row"><span>Shipping (${esc(order.shipMethod || "")})</span><strong>${order.shipping ? money(order.shipping) : "Free"}</strong></div>
          <div class="summary-row total"><span>Total</span><strong>${money(order.total)}</strong></div>
        </div>
        <div class="panel"><h3>Delivery</h3>
          <p>${esc(order.address?.name || order.customer)}<br>${esc(order.address?.line1 || "")}<br>${esc(order.address?.postal || "")} ${esc(order.address?.city || "")}<br>${esc(order.address?.country || "")}<br>${esc(order.address?.phone || "")}</p>
          <div class="summary-row"><span>Method</span><strong>${esc(order.shipMethod || "Express")}</strong></div>
          <div class="summary-row"><span>Payment</span><strong>${esc(order.payment)}</strong></div>
          <div class="summary-row"><span>Status</span><span class="tag blue">${esc(order.status)}</span></div>
        </div>
      </div>
    </div>`;
  }

  function accountNav(active) {
    const items = [["/account","Overview"],["/account/orders","Orders"],["/account/wishlist","Wishlist"],["/account/addresses","Addresses"],["/account/reviews","My reviews"],["/account/notifications","Notifications"],["/account/profile","Profile"],["/account/settings","Settings & security"]];
    return `<aside class="side">
      <div class="who" style="margin-bottom:12px"><div class="avatar">M</div><div><strong>${esc(state.profile.name)}</strong><div class="vat">Member since Oct 2026</div></div></div>
      ${items.map(([href, label]) => `<a class="${active === href ? "active" : ""}" href="#${href}">${label}${href.endsWith("notifications") && state.notifications.some((n) => !n.read) ? ` <span class="badge" style="position:static">${state.notifications.filter((n) => !n.read).length}</span>` : ""}</a>`).join("")}
      <button class="linkish" data-logout="1">Log out</button>
    </aside>`;
  }

  function pageAccount(path) {
    if (!state.session) return pageLogin();
    const myOrders = state.orders.filter((o) => o.email === state.profile.email || o.customer === state.profile.name);
    if (path === "/account") {
      const recent = state.recent.map(productById).filter(Boolean)[0];
      return `<div class="container account-layout">${accountNav("/account")}<div>
        <h1>Welcome back, Mia</h1><p class="vat">Here’s what’s happening with your orders and account.</p>
        <div class="stats">
          <div class="stat"><strong>${myOrders.length}</strong>Orders placed</div>
          <div class="stat"><strong>${myOrders.filter((o) => !["Delivered", "Cancelled"].includes(o.status)).length}</strong>In progress</div>
          <div class="stat"><strong>${state.wishlist.length}</strong>Saved items</div>
          <div class="stat"><strong>${state.reviews.length}</strong>Reviews written</div>
        </div>
        <div class="panel" style="margin-top:16px"><div class="shop-toolbar"><h3>Recent orders</h3><a href="#/account/orders">All orders</a></div>
          ${myOrders.slice(0, 3).map((o) => `<div class="summary-row"><span><strong>${esc(o.id)}</strong><div class="vat">${esc(o.placed)} · ${o.items} items</div></span><span class="tag blue">${esc(o.status)}</span><strong>${money(o.total)}</strong><a class="btn btn-ghost btn-sm" href="#/account/order/${o.id}">View</a></div>`).join("") || `<p>No orders yet.</p>`}
        </div>
        <div class="split" style="padding-top:16px">
          <div class="panel"><div class="shop-toolbar"><h3>Default address</h3><a href="#/account/addresses">Manage</a></div>
            <p>${esc(state.addresses[0]?.name || "")}<br>${esc(state.addresses[0]?.line1 || "")}<br>${esc(state.addresses[0]?.postal || "")} ${esc(state.addresses[0]?.city || "")}, ${esc(state.addresses[0]?.country || "")}<br>${esc(state.addresses[0]?.phone || "")}</p></div>
          <div class="panel"><div class="shop-toolbar"><h3>Latest updates</h3><a href="#/account/notifications">View all</a></div>
            ${state.notifications.map((n) => `<p><strong>${esc(n.text)}</strong><br><small>${esc(n.at)}</small></p>`).join("")}</div>
        </div>
        ${recent ? `<h3>Recently viewed</h3><div class="product-row">${productCard(recent)}</div>` : ""}
      </div></div>`;
    }
    if (path === "/account/orders") {
      return `<div class="container account-layout">${accountNav("/account/orders")}<div class="panel"><h1>Orders</h1>
        <table class="data"><thead><tr><th>Order</th><th>Placed</th><th>Status</th><th>Total</th><th></th></tr></thead>
        <tbody>${myOrders.map((o) => `<tr><td>${esc(o.id)}</td><td>${esc(o.placed)}</td><td><span class="tag blue">${esc(o.status)}</span></td><td>${money(o.total)}</td><td><a href="#/account/order/${o.id}">View</a></td></tr>`).join("")}</tbody></table>
      </div></div>`;
    }
    if (path.startsWith("/account/order/")) {
      const order = state.orders.find((o) => o.id === path.split("/").pop());
      if (!order) return `<div class="container section"><div class="empty">Order not found.</div></div>`;
      const steps = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered"];
      const idx = Math.max(0, steps.indexOf(order.status));
      return `<div class="container account-layout">${accountNav("/account/orders")}<div>
        <div class="crumbs"><a href="#/account/orders">‹ All orders</a></div>
        <div class="shop-toolbar"><div><h1>Order ${esc(order.id)}</h1><p class="vat">Placed on ${esc(order.placed)} at 13:58 · <span class="tag blue">${esc(order.status)}</span></p></div>
          <div style="display:flex;gap:8px"><button class="btn btn-ghost" data-rebuy="${order.id}">Buy again</button>${["Pending", "Confirmed"].includes(order.status) ? `<button class="btn btn-danger" data-cancel="${order.id}">Cancel order</button>` : ""}</div></div>
        <div class="panel timeline">${steps.map((s, i) => `<div class="${i <= idx ? "on" : ""}"><div class="dot">${i <= idx ? "✓" : i + 1}</div>${s}</div>`).join("")}</div>
        <div class="split">
          <div class="panel"><h3>Items</h3>${(order.lines || []).map((l) => `<div class="summary-row"><span style="display:flex;align-items:center;gap:10px"><span class="thumb" style="width:42px;height:42px;border-radius:8px;overflow:hidden;flex:none">${art(productById(l.id) || l)}</span><span>${esc(l.name)}<div class="vat">SKU ${esc(l.sku)} · ${l.qty} × ${money(l.price)}</div></span></span><strong>${money(l.price * l.qty)}</strong></div>`).join("")}
            <div class="summary-row"><span>Subtotal</span><strong>${money(order.subtotal || order.total)}</strong></div>
            ${order.discount ? `<div class="summary-row"><span>Discount (${esc(order.coupon)})</span><strong>-${money(order.discount)}</strong></div>` : ""}
            <div class="summary-row"><span>Shipping (${esc(order.shipMethod || "")})</span><strong>${money(order.shipping || 0)}</strong></div>
            <div class="summary-row total"><span>Total</span><strong>${money(order.total)}</strong></div></div>
          <div>
            <div class="panel"><h3>Delivery address</h3><p>${esc(order.address?.name || order.customer)}<br>${esc(order.address?.line1 || "")}<br>${esc(order.address?.postal || "")} ${esc(order.address?.city || "")}<br>${esc(order.address?.country || "")}<br>${esc(order.address?.phone || "")}<br>${esc(order.email)}</p></div>
            <div class="panel" style="margin-top:12px"><h3>Payment</h3>
              <div class="summary-row"><span>Method</span><strong>${esc(order.payment)}</strong></div>
              <div class="summary-row"><span>Status</span><strong>${esc(order.payStatus)}</strong></div>
              <div class="summary-row"><span>Reference</span><strong>DEMO-${esc(order.id.slice(-6))}</strong></div>
            </div>
          </div>
        </div>
      </div></div>`;
    }
    if (path === "/account/wishlist") {
      const items = state.wishlist.map(productById).filter(Boolean);
      return `<div class="container account-layout">${accountNav("/account/wishlist")}<div><h1>Wishlist</h1>${items.length ? `<div class="product-row">${items.map(productCard).join("")}</div>` : `<div class="empty">No saved items yet.</div>`}</div></div>`;
    }
    if (path === "/account/addresses") {
      return `<div class="container account-layout">${accountNav("/account/addresses")}<div class="panel"><h1>Addresses</h1>
        ${state.addresses.map((a) => `<p><strong>${esc(a.name)}</strong><br>${esc(a.line1)}<br>${esc(a.postal)} ${esc(a.city)}, ${esc(a.country)}</p>`).join("")}
        <form data-address="1" class="form-grid"><div class="field full"><label>Street</label><input name="line1" required></div><div class="field"><label>City</label><input name="city" required></div><div class="field"><label>Postal code</label><input name="postal" required></div><button class="btn btn-primary">Save address</button></form>
      </div></div>`;
    }
    if (path === "/account/reviews") {
      return `<div class="container account-layout">${accountNav("/account/reviews")}<div class="panel"><h1>My reviews</h1>${state.reviews.map((r) => `<article class="review"><strong>${esc(r.title)}</strong><p>${esc(r.body)}</p></article>`).join("") || `<p>You haven’t written a review yet.</p>`}</div></div>`;
    }
    if (path === "/account/notifications") {
      state.notifications.forEach((n) => n.read = true); save();
      return `<div class="container account-layout">${accountNav("/account/notifications")}<div class="panel"><h1>Notifications</h1>${state.notifications.map((n) => `<p><strong>${esc(n.text)}</strong><br><small>${esc(n.at)}</small></p>`).join("")}</div></div>`;
    }
    if (path === "/account/profile" || path === "/account/settings") {
      return `<div class="container account-layout">${accountNav(path)}<div class="panel"><h1>${path.endsWith("settings") ? "Settings & security" : "Profile"}</h1>
        <form data-profile="1" class="form-grid">
          <div class="field"><label>Name</label><input name="name" value="${esc(state.profile.name)}"></div>
          <div class="field"><label>Email</label><input name="email" value="${esc(state.profile.email)}"></div>
          <div class="field"><label>Phone</label><input name="phone" value="${esc(state.profile.phone)}"></div>
          <button class="btn btn-primary">Save</button>
        </form>
        ${path.endsWith("settings") ? `<p class="vat">Demo login stays on this device. Use Log out to switch to the admin demo.</p>` : ""}
      </div></div>`;
    }
    return pageAccount("/account");
  }

  function pageLogin() {
    return `<div class="container section" style="max-width:480px">
      <div class="panel"><h1>Sign in</h1><p class="vat">Demo accounts stay in this browser.</p>
        <form data-login="1" class="form-grid">
          <div class="field full"><label>Email</label><input name="email" value="mia.novak.video@veyro.test"></div>
          <div class="field full"><label>Password</label><input name="password" type="password" value="demo"></div>
          <button class="btn btn-primary">Sign in as Mia</button>
        </form>
        <p style="margin-top:12px"><button class="btn btn-ghost" data-login-admin="1">Open admin as Ledion Imeri</button></p>
      </div>
    </div>`;
  }

  function adminNav(active) {
    const groups = [
      ["OVERVIEW", [["/admin", "Dashboard"], ["/admin/reports", "Sales reports"]]],
      ["CATALOG", [["/admin/products", "Products"], ["/admin/categories", "Categories"], ["/admin/inventory", "Inventory"], ["/admin/reviews", "Reviews"]]],
      ["SALES", [["/admin/orders", "Orders"], ["/admin/customers", "Customers"], ["/admin/coupons", "Coupons"], ["/admin/shipping", "Shipping"]]],
      ["CONTENT", [["/admin/banners", "Banners"], ["/admin/messages", "Messages"]]],
      ["SYSTEM", [["/admin/settings", "Store settings"], ["/admin/users", "Users & roles"], ["/admin/audit", "Audit log"]]],
    ];
    return `<aside class="admin-side ${ui.adminNav ? "open" : ""}">
      <a class="logo" href="#/admin"><img src="assets/logo.svg" alt=""><strong>Veyro</strong> <span class="tag blue">ADMIN</span></a>
      ${groups.map(([g, links]) => `<small>${g}</small>${links.map(([href, label]) => `<a class="${active === href ? "active" : ""}" href="#${href}">${label}</a>`).join("")}`).join("")}
    </aside>`;
  }

  function adminShell(active, title, body) {
    return `<div class="admin">${adminNav(active)}<div class="admin-main">
      <div class="admin-top"><div><button class="btn btn-ghost btn-sm filter-toggle" data-admin-nav="1">Menu</button> <strong>${esc(title)}</strong></div>
        <div style="display:flex;gap:10px;align-items:center"><a href="#/">View store</a><div class="who"><div class="avatar">L</div><div><strong>Ledion Imeri</strong><div class="vat">Administrator</div></div></div></div></div>
      ${body}
    </div></div>`;
  }

  function pageAdmin(path) {
    const products = state.products;
    const active = products.filter((p) => p.status === "active");
    const low = products.filter((p) => p.status === "active" && p.stock <= p.stockAlert);
    if (path === "/admin") {
      const max = Math.max(...VEYRO.SALES_DAYS.map((d) => d[1]));
      return adminShell("/admin", "Dashboard", `
        <h1>Good to see you, Ledion</h1>
        <p class="vat">Store performance at a glance. Revenue excludes cancelled orders.</p>
        <div class="alert-row"><span class="alert-chip">11 pending orders to confirm</span><span class="alert-chip">1 review awaiting moderation</span><span class="alert-chip">${low.length} products low on stock</span></div>
        <div class="kpis">
          <div class="kpi">Total revenue<strong>€24,640.49</strong><span class="vat">Last 14 days · €13,972.38 ▲ 45%</span></div>
          <div class="kpi">Total orders<strong>77</strong><span class="vat">Last 14 days 42 ▲ 35%</span></div>
          <div class="kpi">Customers<strong>11</strong><span class="vat">Avg. order value €367.69</span></div>
          <div class="kpi">Active products<strong>${active.length}</strong><span class="vat">${low.length} low on stock</span></div>
        </div>
        <div class="admin-grid">
          <div class="panel"><div class="shop-toolbar"><h3>Sales overview</h3><span class="vat">Revenue per day, last 14 days</span></div>
            <div class="chart">${VEYRO.SALES_DAYS.map(([d, v]) => `<span title="${d} ${money(v)}" style="height:${(v / max) * 100}%"></span>`).join("")}</div>
            <div class="vat">${VEYRO.SALES_DAYS.filter((_, i) => i % 2 === 0).map((d) => d[0]).join(" · ")}</div>
          </div>
          <div class="panel"><h3>Orders by status</h3>
            ${[["Pending", 11, "#f59e0b"], ["Confirmed", 3, "#2563eb"], ["Processing", 5, "#2563eb"], ["Shipped", 2, "#2563eb"], ["Delivered", 51, "#16a34a"], ["Cancelled", 5, "#e11d48"]].map(([l, n, c]) => `<div class="status-row"><span>${l}</span><i><b style="width:${(n / 51) * 100}%;background:${c}"></b></i><span>${n}</span></div>`).join("")}
          </div>
        </div>
        <div class="admin-grid">
          <div class="panel"><div class="shop-toolbar"><h3>Recent orders</h3><a href="#/admin/orders">View all</a></div>
            <table class="data"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
            <tbody>${state.orders.slice(0, 7).map((o) => `<tr><td><a href="#/admin/order/${o.id}">${esc(o.id)}</a></td><td>${esc(o.customer)}</td><td>${esc(o.placed)}</td><td><span class="tag ${o.status === "Processing" ? "blue" : ""}">${esc(o.status)}</span></td><td>${money(o.total)}</td></tr>`).join("")}</tbody></table>
          </div>
          <div class="panel"><h3>Best-selling products</h3>
            ${[["crew-tee", 700], ["pulse-anc", 642], ["bottle", 610], ["buds-pro", 520], ["serum", 510]].map(([id, n], i) => `<div class="summary-row"><span style="display:flex;align-items:center;gap:8px"><span class="thumb" style="width:32px;height:32px;border-radius:6px;overflow:hidden;flex:none">${art(productById(id))}</span><span>${i + 1}. ${esc(productById(id)?.name || id)}</span></span><strong>${n} sold</strong></div>`).join("")}
          </div>
        </div>
        <div class="panel" style="margin-top:12px"><div class="shop-toolbar"><h3>Low stock</h3><a href="#/admin/inventory">Manage inventory</a></div>
          <table class="data"><thead><tr><th>Product</th><th>SKU</th><th>In stock</th><th>Alert at</th></tr></thead>
          <tbody>${low.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.sku)}</td><td>${p.stock}</td><td>${p.stockAlert}</td></tr>`).join("")}</tbody></table>
        </div>`);
    }
    if (path === "/admin/products") {
      return adminShell("/admin/products", "Products", `<div class="shop-toolbar"><h1>Products</h1><a class="btn btn-primary" href="#/admin/product/barista">Add product</a></div>
        <div class="panel"><table class="data"><thead><tr><th>Product</th><th>SKU</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead>
        <tbody>${products.map((p) => `<tr><td><span class="thumb" style="width:32px;height:32px;border-radius:6px;overflow:hidden;display:inline-block;vertical-align:middle;margin-right:8px">${art(p)}</span>${esc(p.name)}</td><td>${esc(p.sku)}</td><td>${money(p.current)}</td><td>${p.stock}</td><td><span class="tag ${p.status === "active" ? "green" : ""}">${esc(p.status)}</span></td><td><a href="#/admin/product/${p.id}">Edit</a></td></tr>`).join("")}</tbody></table></div>`);
    }
    if (path.startsWith("/admin/product/")) {
      const p = productById(path.split("/").pop()) || products[0];
      return adminShell("/admin/products", "Edit product", `<form class="edit-grid" data-edit-product="${p.id}">
        <div class="panel"><h3>Details</h3>
          <div class="media" style="width:120px;height:110px;border-radius:12px;overflow:hidden;margin-bottom:12px">${art(p)}</div>
          <div class="field"><label>Product name</label><input name="name" value="${esc(p.name)}"></div>
          <div class="form-grid"><div class="field"><label>URL slug</label><input name="id" value="${esc(p.id)}"></div><div class="field"><label>SKU</label><input name="sku" value="${esc(p.sku)}"></div></div>
          <div class="field"><label>Short description</label><input name="short" value="${esc(p.short)}"></div>
          <div class="field"><label>Full description</label><textarea name="desc" rows="8">${esc(p.desc)}</textarea></div>
        </div>
        <div>
          <div class="panel"><h3>Publishing</h3>
            <div class="field"><label>Status</label><select name="status"><option ${p.status === "active" ? "selected" : ""}>active</option><option ${p.status === "draft" ? "selected" : ""}>draft</option></select></div>
            <label><input type="checkbox" name="featured" ${p.featured ? "checked" : ""}> Featured product</label>
            <button class="btn btn-primary btn-block" style="margin-top:12px">Save changes</button>
          </div>
          <div class="panel" style="margin-top:12px"><h3>Pricing</h3>
            <div class="field"><label>Price (€)</label><input name="price" value="${p.compare || p.price}"></div>
            <div class="field"><label>Sale price (optional)</label><input name="sale" value="${p.compare ? p.current : ""}"></div>
          </div>
          <div class="panel" style="margin-top:12px"><h3>Inventory</h3>
            <div class="field"><label>Stock</label><input name="stock" value="${p.stock}"></div>
          </div>
        </div>
      </form>`);
    }
    if (path === "/admin/orders") {
      return adminShell("/admin/orders", "Orders", `<h1>Orders</h1><p class="vat">${state.orders.length} demo orders shown · catalog reports 77 total</p>
        <div class="tabs">${["All", "Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => `<button data-order-filter="${s}" class="${(ui.orderFilter || "All") === s ? "active" : ""}">${s}</button>`).join("")}</div>
        <div class="panel"><input data-order-q="1" placeholder="Order number, name or email" value="${esc(ui.orderQ || "")}" style="width:100%;min-height:40px;margin-bottom:10px;border:1px solid #e6e8ef;border-radius:10px;padding:0 10px">
        <table class="data"><thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Payment</th><th>Status</th><th>Items</th><th>Total</th></tr></thead>
        <tbody>${state.orders.filter((o) => (!ui.orderFilter || ui.orderFilter === "All" || o.status === ui.orderFilter) && (!ui.orderQ || `${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(ui.orderQ.toLowerCase()))).map((o) => `<tr><td><a href="#/admin/order/${o.id}">${esc(o.id)}</a></td><td>${esc(o.customer)}<div class="vat">${esc(o.email)}</div></td><td>${esc(o.placed)}</td><td>${esc(o.payment)}<div class="vat">${esc(o.payStatus)}</div></td><td><span class="tag">${esc(o.status)}</span></td><td>${o.items}</td><td>${money(o.total)}</td></tr>`).join("")}</tbody></table></div>`);
    }
    if (path.startsWith("/admin/order/")) {
      const o = state.orders.find((x) => x.id === path.split("/").pop());
      if (!o) return adminShell("/admin/orders", "Order", `<div class="empty">Order not found.</div>`);
      const next = { Pending: ["Confirmed", "Cancelled"], Confirmed: ["Processing", "Cancelled"], Processing: ["Shipped", "Cancelled"], Shipped: ["Delivered"], Delivered: [], Cancelled: [] }[o.status] || [];
      return adminShell("/admin/orders", "Order " + o.id, `
        <div class="crumbs"><a href="#/admin/orders">‹ Orders</a></div>
        <h1>Order ${esc(o.id)} <span class="tag">${esc(o.status)}</span></h1>
        <p class="vat">Placed ${esc(o.placed)} · ${esc(o.payment)} (${esc(o.payStatus)})</p>
        <div class="edit-grid">
          <div>
            <div class="panel"><table class="data"><thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
              <tbody>${(o.lines || [{ name: "Demo items", sku: "", qty: o.items, price: o.total / o.items }]).map((l) => `<tr><td><span style="display:flex;align-items:center;gap:8px"><span class="thumb" style="width:32px;height:32px;border-radius:6px;overflow:hidden;flex:none">${art(productById(l.id) || l)}</span><span>${esc(l.name)}<div class="vat">${esc(l.sku || "")}</div></span></span></td><td>${money(l.price)}</td><td>${l.qty}</td><td>${money(l.price * l.qty)}</td></tr>`).join("")}</tbody></table>
              <div class="summary-row total"><span>Total</span><strong>${money(o.total)}</strong></div>
            </div>
            <div class="panel" style="margin-top:12px"><h3>History</h3>${(o.history || [{ status: o.status, note: "Imported demo order", at: o.placed, by: "System" }]).map((h) => `<p><span class="tag blue">${esc(h.status)}</span> ${esc(h.note)}<br><small>${esc(h.at)} · ${esc(h.by)}</small></p>`).join("")}</div>
          </div>
          <div>
            <form class="panel" data-order-status="${o.id}"><h3>Update status</h3>
              ${next.map((s, i) => `<label class="ship-opt ${i === 0 ? "active" : ""}"><span><input type="radio" name="status" value="${s}" ${i === 0 ? "checked" : ""}> <strong>${s}</strong></span></label>`).join("") || `<p>No further transitions.</p>`}
              <div class="field"><label>Note (shown in history)</label><input name="note" placeholder="e.g. Tracking number DHL 00340..."></div>
              <button class="btn btn-primary btn-block" ${next.length ? "" : "disabled"}>Update order</button>
            </form>
            <div class="panel" style="margin-top:12px"><h3>Customer</h3><p>${esc(o.customer)}<br>${esc(o.email)}</p></div>
          </div>
        </div>`);
    }
    if (path === "/admin/reports") {
      const max = Math.max(...VEYRO.REPORT_DAYS.map((d) => d[1]));
      return adminShell("/admin/reports", "Sales reports", `
        <div class="shop-toolbar"><div><h1>Sales reports</h1><p class="vat">Sep 30, 2026 – Oct 29, 2026 · revenue excludes cancelled orders</p></div>
        <button class="btn btn-ghost" data-csv="1">Export orders (CSV)</button></div>
        <div class="tabs"><button>7 days</button><button class="active">30 days</button><button>90 days</button></div>
        <div class="kpis">
          <div class="kpi">Revenue<strong>€24,640.49</strong><span class="vat">€30.00 in discounts</span></div>
          <div class="kpi">Orders<strong>72</strong><span class="vat">5 cancelled</span></div>
          <div class="kpi">Average order value<strong>€342.23</strong><span class="vat">10 customers</span></div>
          <div class="kpi">Items sold<strong>169</strong><span class="vat">across all orders</span></div>
        </div>
        <div class="panel" style="margin-top:12px"><h3>Revenue by day</h3><div class="chart">${VEYRO.REPORT_DAYS.map(([d, v]) => `<span title="${d}" style="height:${(v / max) * 100}%"></span>`).join("")}</div></div>
        <div class="admin-grid">
          <div class="panel"><h3>Top products</h3><table class="data"><thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
            <tbody><tr><td>Stride Cloudrun Running Shoes</td><td>10</td><td>€1,190.00</td></tr><tr><td>Aurion Pulse ANC Wireless Headphones</td><td>9</td><td>€1,341.00</td></tr><tr><td>Urbanline Commuter Backpack 20 L</td><td>9</td><td>€621.00</td></tr></tbody></table></div>
          <div class="panel"><h3>By category</h3>
            ${[["Electronics", 12903.95], ["Home & Kitchen", 3394.6], ["Office & Desk", 2779.8], ["Fashion", 2539.5], ["Sports & Outdoors", 1711], ["Beauty & Care", 586.8], ["Books & Media", 538.3]].map(([n, v]) => `<div class="status-row"><span>${n}</span><i><b style="width:${(v / 12903.95) * 100}%"></b></i><span>${money(v)}</span></div>`).join("")}
          </div>
        </div>`);
    }
    if (path === "/admin/audit") {
      return adminShell("/admin/audit", "Audit log", `<h1>Audit log</h1><div class="panel"><table class="data"><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Details</th></tr></thead>
        <tbody>${state.audit.map((a) => `<tr><td>${esc(a.when)}</td><td>${esc(a.who)}</td><td>${esc(a.action)}</td><td>${esc(a.details)}</td></tr>`).join("")}</tbody></table></div>`);
    }
    if (path === "/admin/inventory") {
      return adminShell("/admin/inventory", "Inventory", `<h1>Inventory</h1><div class="panel"><table class="data"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th></tr></thead>
        <tbody>${products.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.sku)}</td><td><input data-stock="${p.id}" value="${p.stock}" style="width:80px"></td></tr>`).join("")}</tbody></table></div>`);
    }
    if (path === "/admin/customers") {
      return adminShell("/admin/customers", "Customers", `<h1>Customers</h1><div class="panel"><table class="data"><thead><tr><th>Name</th><th>Email</th><th>Since</th></tr></thead>
        <tbody>${VEYRO.CUSTOMERS.filter((c) => c.role === "customer").map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.email)}</td><td>${esc(c.since)}</td></tr>`).join("")}</tbody></table></div>`);
    }
    const simple = {
      "/admin/categories": ["Categories", VEYRO.CATEGORIES.map((c) => `<p><strong>${esc(c.name)}</strong> — ${c.children.map((ch) => ch.name).join(", ")}</p>`).join("")],
      "/admin/reviews": ["Reviews", `<p>1 review awaiting moderation.</p><div class="review"><strong>Jonas W.</strong><p>Café quality at home</p><button class="btn btn-primary btn-sm" data-approve="1">Approve</button></div>`],
      "/admin/coupons": ["Coupons", Object.values(VEYRO.COUPONS).map((c) => `<p><strong>${c.code}</strong> — ${esc(c.label)}</p>`).join("")],
      "/admin/shipping": ["Shipping", VEYRO.SHIPPING.map((s) => `<p><strong>${esc(s.name)}</strong> — ${esc(s.detail)} · ${s.cost ? money(s.cost) : "Free"}</p>`).join("")],
      "/admin/banners": ["Banners", `<p>Home office week and Sound, uninterrupted are live on the homepage.</p>`],
      "/admin/messages": ["Messages", `<p>No unread customer messages in this demo.</p>`],
      "/admin/settings": ["Store settings", `<p>${esc(VEYRO.STORE.name)} · ${esc(VEYRO.STORE.email)} · ${esc(VEYRO.STORE.address)}</p>`],
      "/admin/users": ["Users & roles", `<p>Ledion Imeri — Administrator</p><p>Store Manager — Staff</p><p>Mia Novak — Customer</p>`],
    }[path];
    if (simple) return adminShell(path, simple[0], `<h1>${simple[0]}</h1><div class="panel">${simple[1]}</div>`);
    return pageAdmin("/admin");
  }

  function pageContent(slug) {
    const pages = {
      about: ["About Veyro", "Veyro is a demo storefront for everyday tech, home and style. This recreation uses client-side demo data only."],
      contact: ["Contact us", `${VEYRO.STORE.email} · ${VEYRO.STORE.phone} · ${VEYRO.STORE.address}`],
      shipping: ["Shipping", "Standard delivery is free over €75. Express is €12.99. Click & Collect is free from the Berlin showroom."],
      returns: ["Returns", "Unused items can be returned within 30 days."],
      faq: ["FAQ", "Use WELCOME10 for 10% off, up to €50. Checkout is a demo — no money is charged."],
      privacy: ["Privacy policy", "This demo stores cart, wishlist and orders in your browser only."],
      terms: ["Terms of service", "This is a demonstration store. No real payment is taken and nothing is shipped."],
    };
    const [title, body] = pages[slug] || ["Page", "Not found."];
    return `<div class="container section"><h1>${title}</h1><p>${body}</p></div>`;
  }

  function render() {
    const { path, params } = parseHash();
    const app = $("#app");
    let main = "";
    const isAdmin = path.startsWith("/admin");
    if (path === "/") main = pageHome();
    else if (path === "/shop") { if (params.get("q") != null) ui.shop.q = params.get("q"); if (params.get("cat")) ui.shop.cat = params.get("cat"); if (params.get("sub")) ui.shop.sub = params.get("sub") || ""; main = pageShop(params, false); }
    else if (path === "/deals") { ui.shop = Object.assign(defaultShop(), { deals: true, sale: true, sort: "price-desc" }); main = pageShop(null, true); }
    else if (path.startsWith("/product/")) main = pageProduct(path.split("/")[2]);
    else if (path === "/cart") main = pageCart();
    else if (path === "/checkout") main = pageCheckout();
    else if (path.startsWith("/order/")) main = pageOrder(path.split("/")[2]);
    else if (path.startsWith("/account")) main = pageAccount(path);
    else if (path === "/login") main = pageLogin();
    else if (isAdmin) main = pageAdmin(path);
    else if (path.startsWith("/page/")) main = pageContent(path.split("/")[2]);
    else main = `<div class="container section"><div class="empty">Page not found.</div></div>`;

    app.innerHTML = isAdmin ? main + chatWidget() : header() + `<main>${main}</main>` + footer() + chatWidget();
    document.title = isAdmin ? "Veyro Admin" : "Veyro — Shop smarter. Live better.";
    motion();
  }

  let motionObserver;
  let lastMotionPath = "";
  function motion() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.toggle("motion-ok", !reduce);
    if (motionObserver) motionObserver.disconnect();
    const path = parseHash().path;
    const replay = path !== lastMotionPath;
    lastMotionPath = path;
    const nodes = $$("main > *, .perks-bar, .site-footer, .admin-main > *");
    if (reduce || !replay) {
      nodes.forEach((n) => n.classList.add("in-view"));
      return;
    }
    motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        motionObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    nodes.forEach((n, i) => {
      n.style.setProperty("--reveal-delay", Math.min(i, 6) * 45 + "ms");
      motionObserver.observe(n);
    });
  }

  function answerChat(msg) {
    const q = msg.toLowerCase();
    if (q.includes("welcome") || q.includes("code") || q.includes("discount")) return "Use WELCOME10 at checkout for 10% off, up to €50.";
    if (q.includes("ship")) return "Standard shipping is free over €75. Express is €12.99.";
    const hits = searchProducts(msg).slice(0, 3);
    if (hits.length) return "I found: " + hits.map((p) => `${p.name} (${money(p.current)})`).join("; ");
    if (q.includes("headphone")) return "Aurion Pulse ANC Wireless Headphones are €149.00 right now.";
    return "I can help you find products, shipping info or the WELCOME10 code. Try “headphones under €150”.";
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-wish],[data-mega],[data-drawer],[data-clear-search],[data-qty],[data-remove],[data-empty],[data-apply-coupon],[data-remove-coupon],[data-ship],[data-page],[data-filters],[data-clear],[data-pdp-qty],[data-thumb],[data-place],[data-chat],[data-logout],[data-login-admin],[data-cancel],[data-rebuy],[data-csv],[data-admin-nav],[data-order-filter],[data-approve],[data-stock]");
    if (!t) {
      if (!e.target.closest(".header-search") && !e.target.closest(".mega") && !e.target.closest("[data-mega]")) {
        if (ui.suggest || ui.mega) { ui.suggest = false; ui.mega = null; render(); }
      }
      return;
    }
    if (t.dataset.add) { addToCart(t.dataset.add, Number(t.dataset.qty || 1)); return; }
    if (t.dataset.wish) { toggleWish(t.dataset.wish); return; }
    if (t.dataset.mega) { ui.mega = ui.mega === t.dataset.mega ? null : t.dataset.mega; render(); return; }
    if (t.dataset.drawer != null) { ui.drawer = t.dataset.drawer === "1"; render(); return; }
    if (t.dataset.clearSearch) { ui.query = ""; ui.suggest = false; render(); return; }
    if (t.dataset.qty) { const row = state.cart.find((i) => i.id === t.dataset.qty); setQty(t.dataset.qty, (row?.qty || 0) + Number(t.dataset.d)); return; }
    if (t.dataset.remove) { state.cart = state.cart.filter((i) => i.id !== t.dataset.remove); save(); render(); return; }
    if (t.dataset.empty) { state.cart = []; save(); render(); return; }
    if (t.dataset.applyCoupon) {
      const code = ($("#coupon")?.value || "").trim().toUpperCase();
      if (!VEYRO.COUPONS[code]) return toast("That code is not valid.");
      state.coupon = code; save(); render(); toast("Discount applied."); return;
    }
    if (t.dataset.removeCoupon) { state.coupon = ""; save(); render(); return; }
    if (t.dataset.ship) { state.shipping = t.dataset.ship; save(); render(); return; }
    if (t.dataset.page) { ui.page = Number(t.dataset.page); render(); return; }
    if (t.dataset.filters) { ui.filters = !ui.filters; render(); return; }
    if (t.dataset.clear) { ui.shop[t.dataset.clear] = t.dataset.clear === "sale" || t.dataset.clear === "stock" ? false : ""; if (t.dataset.clear === "sale") ui.shop.deals = false; render(); return; }
    if (t.dataset.pdpQty) { ui.pdpQty = Math.max(1, ui.pdpQty + Number(t.dataset.pdpQty)); render(); return; }
    if (t.dataset.thumb) { ui.pdpThumb = Number(t.dataset.thumb); render(); return; }
    if (t.dataset.chat) { ui.chat = !ui.chat; render(); return; }
    if (t.dataset.logout) { state.session = null; save(); go("/login"); return; }
    if (t.dataset.loginAdmin) { state.session = { role: "admin", name: "Ledion Imeri" }; save(); go("/admin"); return; }
    if (t.dataset.adminNav) { ui.adminNav = !ui.adminNav; render(); return; }
    if (t.dataset.orderFilter) { ui.orderFilter = t.dataset.orderFilter; render(); return; }
    if (t.dataset.approve) { toast("Review approved."); return; }
    if (t.dataset.cancel) {
      const o = state.orders.find((x) => x.id === t.dataset.cancel);
      if (o) { o.status = "Cancelled"; o.history = [{ status: "Cancelled", note: "Cancelled by customer", at: "Just now", by: state.profile.name }, ...(o.history || [])]; save(); render(); toast("Order cancelled."); }
      return;
    }
    if (t.dataset.rebuy) {
      const o = state.orders.find((x) => x.id === t.dataset.rebuy);
      (o?.lines || []).forEach((l) => addToCart(l.id, l.qty));
      go("/cart"); return;
    }
    if (t.dataset.csv) {
      const rows = [["order", "customer", "total", "status"], ...state.orders.map((o) => [o.id, o.customer, o.total, o.status])];
      const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "veyro-orders.csv"; a.click();
      toast("CSV exported."); return;
    }
    if (t.dataset.place) {
      e.preventDefault();
      const form = t.closest("form");
      if (!$("#terms")?.checked) return toast("Please agree to the terms of service.");
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const tot = totals();
      const id = "VR-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const order = {
        id, customer: data.name, email: data.email, placed: "Just now", payment: data.pay, payStatus: data.pay === "Demo payment" ? "Paid" : "Unpaid",
        status: data.pay === "Demo payment" ? "Confirmed" : "Pending", items: cartCount(), total: tot.total,
        lines: tot.lines.map((l) => ({ id: l.id, name: l.product.name, sku: l.product.sku, qty: l.qty, price: l.product.current })),
        subtotal: tot.subtotal, discount: tot.discount, coupon: state.coupon, shipping: tot.shipping, shipMethod: tot.method.name,
        address: { name: data.name, line1: data.line1, city: data.city, postal: data.postal, country: data.country, phone: data.phone },
        history: [{ status: data.pay === "Demo payment" ? "Confirmed" : "Pending", note: data.pay === "Demo payment" ? "Demo payment received" : "Order placed", at: "Just now", by: data.name }],
      };
      tot.lines.forEach((l) => { const p = productById(l.id); if (p) p.stock = Math.max(0, p.stock - l.qty); });
      state.orders.unshift(order);
      state.notifications.unshift({ id: "n" + Date.now(), text: `Order ${id} received`, at: "Just now", read: false });
      state.audit.unshift({ when: "Just now", who: data.name, action: "order.placed", details: `${id} · ${money(tot.total)}` });
      if (data.saveAddr) state.addresses = [{ id: "a" + Date.now(), name: data.name, line1: data.line1, city: data.city, postal: data.postal, country: data.country, phone: data.phone, isDefault: true }];
      state.cart = []; state.coupon = "";
      save(); go("/order/" + id);
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "search") { ui.query = e.target.value; ui.suggest = true; ui.mega = null; render(); $("#search")?.focus(); const el = $("#search"); if (el) { el.setSelectionRange(el.value.length, el.value.length); } }
    if (e.target.dataset.orderQ != null) { ui.orderQ = e.target.value; render(); }
    if (e.target.dataset.stock) { const p = productById(e.target.dataset.stock); if (p) { p.stock = Number(e.target.value) || 0; save(); } }
  });
  document.addEventListener("change", (e) => {
    const f = e.target.dataset.filter;
    if (f) {
      if (e.target.type === "checkbox") ui.shop[f] = e.target.checked;
      else ui.shop[f] = e.target.value;
      ui.page = 1; render();
    }
    if (e.target.dataset.brand) { ui.shop.brand = e.target.checked ? e.target.dataset.brand : ""; ui.page = 1; render(); }
    if (e.target.dataset.ship) { state.shipping = e.target.dataset.ship; save(); render(); }
  });
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (form.dataset.news) { e.preventDefault(); toast("You’re subscribed. Use WELCOME10 on your first order."); form.reset(); }
    if (form.dataset.mobileSearch) { e.preventDefault(); const q = new FormData(form).get("q"); ui.drawer = false; go("/shop?q=" + encodeURIComponent(q)); }
    if (form.dataset.chatForm) {
      e.preventDefault();
      const msg = new FormData(form).get("msg").trim();
      if (!msg) return;
      state.chat.push({ from: "me", text: msg }, { from: "bot", text: answerChat(msg) });
      save(); render();
    }
    if (form.dataset.review) {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.reviews.unshift({ productId: form.dataset.review, name: state.profile.name, rating: Number(data.rating), title: data.title, body: data.body, date: "Today", verified: true });
      save(); render(); toast("Thanks for your review.");
    }
    if (form.dataset.login) {
      e.preventDefault();
      state.session = { role: "customer", id: "mia", name: "Mia Novak", email: "mia.novak.video@veyro.test" };
      save(); go("/account");
    }
    if (form.dataset.profile) {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.profile = { ...state.profile, ...data }; save(); toast("Profile saved.");
    }
    if (form.dataset.address) {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.addresses.push({ id: "a" + Date.now(), name: state.profile.name, country: "Germany", phone: state.profile.phone, ...data });
      save(); render(); toast("Address saved.");
    }
    if (form.dataset.editProduct) {
      e.preventDefault();
      const p = productById(form.dataset.editProduct);
      const data = Object.fromEntries(new FormData(form).entries());
      p.name = data.name; p.sku = data.sku; p.short = data.short; p.desc = data.desc; p.status = data.status;
      p.featured = !!form.featured.checked; p.stock = Number(data.stock);
      const price = Number(data.price); const sale = data.sale === "" ? null : Number(data.sale);
      p.price = price; p.current = sale != null ? sale : price; p.compare = sale != null ? price : null;
      p.discount = p.compare ? Math.round((1 - p.current / p.compare) * 100) : 0;
      state.audit.unshift({ when: "Just now", who: "Ledion Imeri", action: "product.updated", details: p.name });
      save(); toast("Product saved."); render();
    }
    if (form.dataset.orderStatus) {
      e.preventDefault();
      const o = state.orders.find((x) => x.id === form.dataset.orderStatus);
      const data = Object.fromEntries(new FormData(form).entries());
      o.status = data.status;
      o.history = [{ status: data.status, note: data.note || "Status updated", at: "Just now", by: "Store Manager (admin)" }, ...(o.history || [])];
      state.audit.unshift({ when: "Just now", who: "Store Manager", action: "order.status", details: `${o.id} → ${data.status}` });
      save(); render(); toast(`Order ${o.id} marked as ${data.status}.`);
    }
    if (form.dataset.checkout) e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.id === "search") { ui.suggest = false; go("/shop?q=" + encodeURIComponent(ui.query)); }
  });

  window.addEventListener("hashchange", () => {
    ui.mega = null; ui.suggest = false; ui.drawer = false; ui.pdpQty = 1; ui.pdpThumb = 0;
    const { path, params } = parseHash();
    if (path === "/shop") {
      ui.shop.q = params.get("q") || "";
      ui.shop.cat = params.get("cat") || "";
      ui.shop.sub = params.get("sub") || "";
      ui.page = 1;
    }
    render();
    window.scrollTo(0, 0);
  });

  if (!location.hash) location.hash = "#/";
  render();
})();
