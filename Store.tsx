import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Plus,
  Minus,
  Maximize2,
} from "lucide-react";
import { api } from "./api";
const FB =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=70";
const Img = (p: any) => (
  <img
    loading="lazy"
    {...p}
    onError={(e) => {
      e.currentTarget.onerror = null;
      e.currentTarget.src = FB;
    }}
  />
);

function Reel({ r, sound, setSound }: any) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = v.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (v.current) v.current.muted = sound !== r._id;
  }, [sound]);
  return (
    <div className="relative aspect-[9/16] w-60 shrink-0 snap-center overflow-hidden rounded-3xl bg-black shadow-2xl sm:w-64">
      <video
        ref={v}
        src={r.videoUrl}
        poster={r.poster}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 pt-16 text-white">
        <b>{r.title}</b>
        <p className="text-sm text-white/80">{r.caption}</p>
      </div>
      {/* <div className="absolute right-3 top-3 flex flex-col gap-2">
        {[
          [
            playing ? "Pause" : "Play",
            playing ? <Pause size={18} /> : <Play size={18} />,
            () => (playing ? v.current!.pause() : v.current!.play()),
          ],
          [
            sound === r._id ? "Mute" : "Unmute",
            sound === r._id ? <Volume2 size={18} /> : <VolumeX size={18} />,
            () => setSound(sound === r._id ? "" : r._id),
          ],
          [
            "Fullscreen",
            <Maximize2 size={18} />,
            () => v.current!.requestFullscreen?.(),
          ],
        ].map(([l, i, f]: any) => (
          <button
            key={l}
            aria-label={l}
            onClick={f}
            className="grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70"
          >
            {i}
          </button>
        ))}
      </div> */}
    </div>
  );
}

export default function Store() {
  const [products, setProducts] = useState<any[]>([]);
  const [offers, setOffers] = useState<any[]>([]);
  const [reels, setReels] = useState<any[]>([]);
  const [s, setS] = useState<any>({});
  const [state, setState] = useState<"load" | "ok" | "err">("load");
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem("vb_cart") || "{}");
    } catch {
      return {};
    }
  });
  const [t, setT] = useState<any>({
    lines: [],
    subtotal: 0,
    discount: 0,
    total: 0,
  });
  const [sound, setSound] = useState("");
  const [co, setCo] = useState<any>({
    name: "",
    phone: "",
    mode: "pickup",
    notes: "",
  });
  const [msg, setMsg] = useState<any>({
    name: "",
    contact: "",
    message: "",
    website: "",
  });
  const [note, setNote] = useState("");
  const [done, setDone] = useState<any>(null);
  const [sent, setSent] = useState("");
  useEffect(() => {
    Promise.all([
      api("/products"),
      api("/offers"),
      api("/reels"),
      api("/settings"),
    ])
      .then(([p, o, r, st]) => {
        setProducts(p);
        setOffers(o);
        setReels(r);
        setS(st);
        document.title = `${st.name} | Specialty Coffee`;
        setState("ok");
      })
      .catch(() => setState("err"));
  }, []);
  useEffect(() => {
    localStorage.setItem("vb_cart", JSON.stringify(cart));
    const items = Object.entries(cart)
      .filter(([, n]) => n > 0)
      .map(([id, qty]) => ({ id, qty }));
    if (!items.length)
      return setT({ lines: [], subtotal: 0, discount: 0, total: 0 });
    api("/quote", { method: "POST", body: { items } })
      .then((x) => {
        setT(x);
        setNote("");
      })
      .catch((e) => setNote(e.message));
  }, [cart]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const cur = s.currency || "₹";
  const set = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] || 0) + d),
        x = { ...c };
      n ? (x[id] = Math.min(20, n)) : delete x[id];
      return x;
    });
  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const shown = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (p.name + p.description).toLowerCase().includes(q.toLowerCase()),
  );
  const order = async (e: any) => {
    e.preventDefault();
    setNote("");
    try {
      setDone(
        await api("/orders", {
          method: "POST",
          body: {
            ...co,
            items: Object.entries(cart).map(([id, qty]) => ({ id, qty })),
          },
        }),
      );
      setCart({});
    } catch (er: any) {
      setNote(er.message);
    }
  };
  const contact = async (e: any) => {
    e.preventDefault();
    setSent("");
    try {
      await api("/contact", { method: "POST", body: msg });
      setSent("ok");
      setMsg({ name: "", contact: "", message: "", website: "" });
    } catch (er: any) {
      setSent(er.message);
    }
  };
  const links = ["Menu", "Offers", "About", "Contact"];
  if (state === "load")
    return <p className="grid min-h-screen place-items-center">Brewing…</p>;
  if (state === "err")
    return (
      <p className="grid min-h-screen place-items-center text-center">
        We couldn't load the cafe. Check that the API is running, then refresh.
      </p>
    );
  return (
    <div>
      <header className="sticky top-0 z-40 border-b border-coffee/10 bg-cream/90 backdrop-blur">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4"
          aria-label="Main"
        >
          <a href="#top" className="font-serif text-2xl font-bold">
            {s.logo && <img src={s.logo} alt="" className="mr-2 inline h-8" />}
            {s.name}
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l}
                href={"#" + l.toLowerCase()}
                className="hover:text-coffee"
              >
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label={`Cart, ${count} items`}
              onClick={() => setCartOpen(true)}
              className="relative p-2"
            >
              <ShoppingBag />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-gold text-xs font-bold">
                  {count}
                </span>
              )}
            </button>
            <button
              className="btn hidden bg-espresso text-cream md:inline-flex"
              onClick={() => setCartOpen(true)}
            >
              Order Now
            </button>
            <button
              className="p-2 md:hidden"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        {menu && (
          <div className="flex flex-col gap-4 border-t border-coffee/10 px-5 py-4 md:hidden">
            {links.map((l) => (
              <a
                key={l}
                onClick={() => setMenu(false)}
                href={"#" + l.toLowerCase()}
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      <section
        id="top"
        className="relative flex min-h-[85vh] items-center overflow-hidden bg-espresso text-cream"
      >
        <Img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=70"
          alt="Latte served in a ceramic cup on a wooden table"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative mx-auto w-full max-w-7xl px-5">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl font-serif text-5xl leading-[1.05] sm:text-7xl"
          >
            {s.heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 max-w-xl text-lg text-cream/85"
          >
            {s.heroSub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#menu" className="btn bg-gold text-espresso">
              Explore Our Menu
            </a>
            <a href="#about" className="btn border border-cream/60">
              Discover Our Cafe
            </a>
          </motion.div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="font-serif text-4xl">Our Menu</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3.5" />
            <input
              aria-label="Search menu"
              placeholder="Search the menu"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="inp pl-9"
            />
          </div>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full px-4 py-2 text-sm ${cat === c ? "bg-espresso text-cream" : "bg-white"}`}
            >
              {c}
            </button>
          ))}
        </div>
        {!shown.length ? (
          <p className="mt-10">
            No items match. Try another search or category.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((p, i) => (
              <motion.article
                key={p._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.07 }}
                className="overflow-hidden rounded-3xl bg-white shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Img
                    src={p.image || FB}
                    alt={`${p.name}, ${p.category}`}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs text-coffee">{p.category}</span>
                  <h3 className="font-serif text-xl">{p.name}</h3>
                  <p className="mt-1 min-h-[3rem] text-sm text-espresso/70">
                    {p.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <b>
                      {cur}
                      {p.price}
                    </b>
                    {p.available ? (
                      <button
                        className="btn bg-espresso px-4 py-2 text-sm text-cream"
                        onClick={() => set(p._id, 1)}
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <span className="text-sm text-red-700">Unavailable</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {offers.length > 0 && (
        <section id="offers" className="bg-coffee py-20 text-cream">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="font-serif text-4xl">Special Offers</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {offers.map((o) => (
                <motion.div
                  key={o._id}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-gold/40 bg-espresso/40 p-6"
                >
                  <h3 className="font-serif text-2xl text-gold">{o.title}</h3>
                  <p className="mt-2 text-cream/85">{o.description}</p>
                  {o.demo && <p className="mt-3 text-xs">Demo offer</p>}
                  <p className="mt-2 text-xs">
                    Valid until {new Date(o.endsAt).toLocaleDateString()}.
                    Applied automatically in your cart.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2"
      >
        <Img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=70"
          alt="Barista pouring latte art"
          className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl"
        />
        <div>
          <h2 className="font-serif text-4xl">About Our Cafe</h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed">{s.about}</p>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:grid-cols-2"
      >
        <div>
          <h2 className="font-serif text-4xl">Visit or Message Us</h2>
          <ul className="mt-5 space-y-2">
            <li>{s.address}</li>
            <li>
              <a
                className="underline"
                href={`tel:${(s.phone || "").replace(/[^+\d]/g, "")}`}
              >
                {s.phone}
              </a>
            </li>
            <li>{s.email}</li>
            <li>{s.hours}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="btn bg-espresso text-cream"
              href={s.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps
            </a>
            <a
              className="btn bg-[#25D366] text-espresso"
              href={s.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <form onSubmit={contact} className="space-y-3">
          <input
            aria-label="Name"
            required
            placeholder="Your name"
            className="inp"
            value={msg.name}
            onChange={(e) => setMsg({ ...msg, name: e.target.value })}
          />
          <input
            aria-label="Email or phone"
            required
            placeholder="Email or phone"
            className="inp"
            value={msg.contact}
            onChange={(e) => setMsg({ ...msg, contact: e.target.value })}
          />
          <textarea
            aria-label="Message"
            required
            minLength={5}
            placeholder="How can we help?"
            rows={4}
            className="inp"
            value={msg.message}
            onChange={(e) => setMsg({ ...msg, message: e.target.value })}
          />
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
            name="website"
            value={msg.website}
            onChange={(e) => setMsg({ ...msg, website: e.target.value })}
          />
          <button className="btn bg-espresso text-cream">Send message</button>
          {sent && (
            <p
              role="status"
              className={sent === "ok" ? "text-green-800" : "text-red-700"}
            >
              {sent === "ok" ? "Thanks! We will get back to you soon." : sent}
            </p>
          )}
        </form>
      </section>

      {reels.length > 0 && (
        <section className="bg-espresso py-20 text-cream">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="font-serif text-4xl">Inside Our Cafe 🎬</h2>
            <p className="mt-2 text-cream/80">
              Good coffee. Good people. Good vibes.
            </p>
            <div className="noscroll mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
              {reels.map((r) => (
                <Reel key={r._id} r={r} sound={sound} setSound={setSound} />
              ))}
            </div>
            <a
              href={s.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn mt-6 bg-gold text-espresso"
            >
              Follow Us on Instagram
            </a>
          </div>
        </section>
      )}

      <footer className="bg-[#140e0a] px-5 py-14 text-cream/80">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div>
            <b className="font-serif text-xl text-cream">{s.name}</b>
            <p className="mt-2 text-sm">
              Fresh coffee, warm bakes, good company.
            </p>
          </div>
          <div>
            <b className="text-cream">Explore</b>
            <ul className="mt-2 space-y-1 text-sm">
              {links.map((l) => (
                <li key={l}>
                  <a href={"#" + l.toLowerCase()}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <b className="text-cream">Contact</b>
            <p className="mt-2 text-sm">
              {s.address}
              <br />
              {s.phone}
              <br />
              {s.email}
            </p>
          </div>
          <div>
            <b className="text-cream">Hours</b>
            <p className="mt-2 text-sm">{s.hours}</p>
            <a
              href={s.instagram}
              className="mt-2 inline-block text-sm underline"
            >
              Instagram
            </a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-sm">
          © {new Date().getFullYear()} {s.name}.{" "}
          <a href="/admin/login" className="opacity-50">
            Staff
          </a>
        </p>
      </footer>

      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-label="Your cart"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-cream p-6"
          >
            <div className="flex justify-between">
              <h2 className="font-serif text-2xl">Your Cart</h2>
              <button
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
              >
                <X />
              </button>
            </div>
            {done ? (
              <div className="mt-10 text-center">
                <h3 className="font-serif text-2xl">Order placed!</h3>
                <p className="mt-2">
                  Your order number is <b>{done.orderNo}</b>. Total {cur}
                  {done.total}. Pay at the counter — online payment isn't
                  available.
                </p>
                <button
                  className="btn mt-6 bg-espresso text-cream"
                  onClick={() => {
                    setDone(null);
                    setCartOpen(false);
                  }}
                >
                  Done
                </button>
              </div>
            ) : !count ? (
              <p className="mt-10">
                Your cart is empty. Add something from the menu.
              </p>
            ) : (
              <>
                <ul className="mt-4 divide-y divide-coffee/15">
                  {Object.entries(cart).map(([id, n]) => {
                    const p = products.find((x) => x._id === id);
                    return (
                      p && (
                        <li
                          key={id}
                          className="flex items-center justify-between py-3"
                        >
                          <span>
                            {p.name}
                            <br />
                            <small>
                              {cur}
                              {p.price}
                            </small>
                          </span>
                          <span className="flex items-center gap-2">
                            <button
                              aria-label={`Decrease ${p.name}`}
                              onClick={() => set(id, -1)}
                            >
                              <Minus size={16} />
                            </button>
                            {n}
                            <button
                              aria-label={`Increase ${p.name}`}
                              onClick={() => set(id, 1)}
                            >
                              <Plus size={16} />
                            </button>
                            <button
                              className="ml-2 text-sm underline"
                              onClick={() => set(id, -n)}
                            >
                              Remove
                            </button>
                          </span>
                        </li>
                      )
                    );
                  })}
                </ul>
                <dl className="mt-4 space-y-1">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd>
                      {cur}
                      {t.subtotal}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Offer discount</dt>
                    <dd>
                      -{cur}
                      {t.discount}
                    </dd>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <dt>Total</dt>
                    <dd>
                      {cur}
                      {t.total}
                    </dd>
                  </div>
                </dl>
                <form onSubmit={order} className="mt-6 space-y-3">
                  <input
                    aria-label="Name"
                    required
                    placeholder="Your name"
                    className="inp"
                    value={co.name}
                    onChange={(e) => setCo({ ...co, name: e.target.value })}
                  />
                  <input
                    aria-label="Phone"
                    required
                    type="tel"
                    placeholder="Phone number"
                    className="inp"
                    value={co.phone}
                    onChange={(e) => setCo({ ...co, phone: e.target.value })}
                  />
                  <select
                    aria-label="Order type"
                    className="inp"
                    value={co.mode}
                    onChange={(e) => setCo({ ...co, mode: e.target.value })}
                  >
                    {s.pickup && <option value="pickup">Pickup</option>}
                    {s.dineIn && <option value="dine-in">Dine-in</option>}
                  </select>
                  <textarea
                    aria-label="Special instructions"
                    placeholder="Special instructions (optional)"
                    className="inp"
                    value={co.notes}
                    onChange={(e) => setCo({ ...co, notes: e.target.value })}
                  />
                  {note && (
                    <p role="alert" className="text-red-700">
                      {note}
                    </p>
                  )}
                  <button className="btn w-full bg-espresso text-cream">
                    Place order
                  </button>
                </form>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </div>
  );
}
