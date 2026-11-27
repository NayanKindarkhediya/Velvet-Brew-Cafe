// Standalone demo "backend": same API shape as the real server, but data lives in this browser (localStorage).
// To use the real Express API later, replace this file with a fetch-based api() that calls '/api' + path.
const K = "vb_db",
  day = 864e5,
  now = Date.now();
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;
const uid = () =>
  Math.random().toString(16).slice(2, 14) + Date.now().toString(16);
const DEFAULTS = {
  name: "Velvet Brew Cafe",
  logo: "",
  phone: "+91 00000 00000 (demo)",
  email: "hello@example.com (demo)",
  address: "12 Demo Street, Surat, Gujarat (demo)",
  mapUrl: "https://maps.google.com/?q=Surat",
  hours: "Mon–Sun: 8:00 AM – 11:00 PM",
  instagram: "https://instagram.com/",
  whatsapp: "https://wa.me/910000000000",
  heroTitle: "Good Coffee. Great Moments.",
  heroSub: "Your everyday escape, brewed with love.",
  about:
    "Small-batch beans, fresh bakes and a seat that feels like home. Our baristas pull every shot to order.",
  currency: "₹",
  pickup: true,
  dineIn: true,
};
const DEMO_ADMIN = { email: "admin@demo.com", password: "admin123" }; // demo only

function seed() {
  const P = (
    [
      [
        "Cappuccino",
        "Double espresso, silky steamed milk, thick foam.",
        180,
        "Coffee",
        "photo-1509042239860-f550ce710b93",
      ],
      [
        "Spanish Latte",
        "Espresso with sweet condensed milk and steamed milk.",
        220,
        "Coffee",
        "photo-1495474472287-4d71bcdd2085",
      ],
      [
        "Cold Coffee",
        "Slow-brewed, blended with ice and cream.",
        200,
        "Coffee",
        "photo-1461023058943-07fcbe16d735",
      ],
      [
        "Caramel Macchiato",
        "Vanilla milk, espresso, caramel drizzle.",
        240,
        "Coffee",
        "photo-1442512595331-e89e73853f31",
      ],
      [
        "Chocolate Brownie",
        "Warm fudgy brownie with dark chocolate.",
        150,
        "Desserts",
        "photo-1578985545062-69928b1d9587",
      ],
      [
        "Cheesecake",
        "Baked New York style with berry compote.",
        260,
        "Desserts",
        "photo-1578985545062-69928b1d9587",
      ],
      [
        "Croissant",
        "Butter croissant baked every morning.",
        120,
        "Bakery",
        "photo-1555507036-ab1f4038808a",
      ],
      [
        "Club Sandwich",
        "Grilled chicken, egg, lettuce, toasted bread.",
        280,
        "Savory",
        "photo-1528735602780-2552fd46c7af",
      ],
    ] as any[]
  ).map(([name, description, price, category, i]) => ({
    _id: uid(),
    name,
    description,
    price,
    category,
    image: img(i),
    available: true,
  }));
  const by = (c: string) => P.filter((p) => p.category === c).map((p) => p._id);
  const w = {
    startsAt: new Date(now - day).toISOString(),
    endsAt: new Date(now + 90 * day).toISOString(),
    active: true,
    demo: true,
  };
  return {
    products: P,
    settings: DEFAULTS,
    orders: [] as any[],
    messages: [] as any[],
    offers: [
      {
        _id: uid(),
        ...w,
        title: "Buy 1 Get 1 on Coffees",
        description: "Demo offer: every second coffee is free.",
        type: "bogo",
        value: 0,
        products: by("Coffee"),
      },
      {
        _id: uid(),
        ...w,
        title: "Coffee + Croissant Combo",
        description: "Demo offer: ₹40 off each croissant.",
        type: "fixed",
        value: 40,
        products: by("Bakery"),
      },
      {
        _id: uid(),
        ...w,
        title: "20% Off Desserts",
        description: "Demo offer: 20% off selected desserts.",
        type: "percent",
        value: 20,
        products: by("Desserts"),
      },
    ],
    reels: [1, 2, 3].map((n) => ({
      _id: uid(),
      title: `Demo reel ${n}`,
      caption: "Demo clip. Replace with your own cafe video in Admin > Reels.",
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      poster: img("photo-1509042239860-f550ce710b93"),
      order: n,
      active: true,
    })),
  };
}
const load = (): any => {
  try {
    const d = JSON.parse(localStorage.getItem(K)!);
    if (d) return d;
  } catch {}
  const d = seed();
  save(d);
  return d;
};
const save = (d: any) => localStorage.setItem(K, JSON.stringify(d));
const live = (o: any) =>
  o.active &&
  Date.parse(o.startsAt) <= Date.now() &&
  Date.parse(o.endsAt) >= Date.now();
const fail = (m: string): never => {
  throw new Error(m);
};

function quote(d: any, items: any[]) {
  if (!items?.length) fail("Your cart is empty");
  let subtotal = 0,
    discount = 0;
  const lines: any[] = [];
  for (const i of items) {
    const p = d.products.find((x: any) => x._id === i.id);
    if (!p || !p.available) fail(`${p ? p.name : "An item"} is unavailable`);
    const gross = p.price * i.qty;
    let best = 0;
    for (const o of d.offers.filter(live)) {
      if (o.products?.length && !o.products.includes(p._id)) continue;
      best = Math.max(
        best,
        o.type === "percent"
          ? (gross * o.value) / 100
          : o.type === "fixed"
            ? Math.min(gross, o.value * i.qty)
            : Math.floor(i.qty / 2) * p.price,
      );
    }
    subtotal += gross;
    discount += best;
    lines.push({ name: p.name, price: p.price, qty: i.qty });
  }
  discount = Math.round(discount);
  return { lines, subtotal, discount, total: subtotal - discount };
}

export const api = async (p: string, o: any = {}): Promise<any> => {
  const d = load(),
    [path, qs] = p.split("?"),
    m = o.method || "GET",
    b = o.body || {};
  if (path === "/products")
    return d.products
      .slice()
      .sort(
        (a: any, c: any) =>
          a.category.localeCompare(c.category) || a.name.localeCompare(c.name),
      );
  if (path === "/offers") return d.offers.filter(live);
  if (path === "/reels")
    return d.reels
      .filter((r: any) => r.active)
      .sort((a: any, c: any) => a.order - c.order);
  if (path === "/settings") return { ...DEFAULTS, ...d.settings };
  if (path === "/quote") return quote(d, b.items);
  if (path === "/orders") {
    if (!b.name || b.name.trim().length < 2) fail("Please enter your name");
    if (!/^[+\d][\d\s-]{7,15}$/.test((b.phone || "").trim()))
      fail("Please enter a valid phone number");
    const s = { ...DEFAULTS, ...d.settings };
    if (
      (b.mode === "pickup" && !s.pickup) ||
      (b.mode === "dine-in" && !s.dineIn)
    )
      fail(`${b.mode} is not available right now`);
    const t = quote(d, b.items);
    const ord = {
      _id: uid(),
      orderNo: "VB-" + Math.random().toString(16).slice(2, 8).toUpperCase(),
      name: b.name.trim(),
      phone: b.phone.trim(),
      mode: b.mode,
      notes: b.notes,
      items: t.lines,
      subtotal: t.subtotal,
      discount: t.discount,
      total: t.total,
      status: "new",
      createdAt: new Date().toISOString(),
    };
    d.orders.unshift(ord);
    save(d);
    return { orderNo: ord.orderNo, total: ord.total };
  }
  if (path === "/contact") {
    if (
      !b.name ||
      b.name.length < 2 ||
      !b.contact ||
      (b.message || "").length < 5
    )
      fail("Please fill in all fields");
    if (!b.website) {
      d.messages.unshift({
        _id: uid(),
        name: b.name,
        contact: b.contact,
        message: b.message,
        read: false,
        createdAt: new Date().toISOString(),
      });
      save(d);
    }
    return { ok: true };
  }
  if (path === "/admin/login") {
    if (
      b.email?.toLowerCase() !== DEMO_ADMIN.email ||
      b.password !== DEMO_ADMIN.password
    )
      fail("Incorrect email or password");
    sessionStorage.setItem("vb_admin", "1");
    return { email: b.email };
  }
  if (path === "/admin/logout") {
    sessionStorage.removeItem("vb_admin");
    return { ok: true };
  }
  if (!path.startsWith("/admin/")) fail("Not found");
  if (!sessionStorage.getItem("vb_admin")) fail("Please sign in");
  if (path === "/admin/me") return { ok: true };
  if (path === "/admin/stats") {
    const t0 = new Date().setHours(0, 0, 0, 0);
    return {
      orders: d.orders.length,
      today: d.orders.filter((x: any) => Date.parse(x.createdAt) >= t0).length,
      products: d.products.length,
      offers: d.offers.filter(live).length,
      recent: d.orders.slice(0, 5),
      sales: d.orders
        .filter((x: any) => x.status !== "cancelled")
        .reduce((a: number, x: any) => a + x.total, 0),
    };
  }
  if (path === "/admin/settings" && m === "PUT") {
    d.settings = { ...DEFAULTS, ...d.settings, ...b };
    save(d);
    return d.settings;
  }
  if (path === "/admin/orders" && m === "GET") {
    const f = new URLSearchParams(qs),
      q = (f.get("q") || "").toLowerCase(),
      st = f.get("status"),
      dt = f.get("date");
    return d.orders.filter(
      (x: any) =>
        (!st || x.status === st) &&
        (!q || (x.orderNo + x.name).toLowerCase().includes(q)) &&
        (!dt || x.createdAt.slice(0, 10) === dt),
    );
  }
  const om = path.match(/^\/admin\/orders\/(\w+)$/);
  if (om && m === "PATCH") {
    const x = d.orders.find((r: any) => r._id === om[1]);
    if (!x) fail("Order not found");
    x.status = b.status;
    save(d);
    return x;
  }
  const cm = path.match(
    /^\/admin\/(products|offers|reels|messages)(?:\/(\w+))?$/,
  );
  if (cm) {
    const list = d[cm[1]],
      id = cm[2];
    if (m === "GET")
      return list
        .slice()
        .sort((a: any, c: any) =>
          cm[1] === "reels"
            ? a.order - c.order
            : (a.name || a.title || "").localeCompare(c.name || c.title || ""),
        );
    if (m === "POST") {
      const x = { ...b, _id: uid(), createdAt: new Date().toISOString() };
      list.unshift(x);
      save(d);
      return x;
    }
    const i = list.findIndex((x: any) => x._id === id);
    if (i < 0) fail("Not found");
    if (m === "PUT") list[i] = { ...list[i], ...b };
    if (m === "PATCH") list[i].read = true;
    if (m === "DELETE") list.splice(i, 1);
    save(d);
    return { ok: true };
  }
  return fail("Not found");
};
