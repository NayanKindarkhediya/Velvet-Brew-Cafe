import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Tag,
  ClipboardList,
  Film,
  MessageSquare,
  Settings as Cog,
  Bell,
  Search,
  Menu as Burger,
  LogOut,
  Plus,
  Minus,
  Trash2,
  Wallet,
  Receipt,
  Coffee,
  TrendingUp,
  ShoppingBag,
  Globe,
} from "lucide-react";

export function Login() {
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const go = async (e: any) => {
    e.preventDefault();
    setErr("");
    try {
      await api("/admin/login", { method: "POST", body: f });
      nav("/admin");
    } catch (x: any) {
      setErr(x.message);
    }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-espresso p-5">
      <form
        onSubmit={go}
        className="w-full max-w-sm space-y-4 rounded-3xl bg-cream p-8"
      >
        <h1 className="font-serif text-3xl">Admin sign in</h1>
        <input
          aria-label="Email"
          type="email"
          required
          placeholder="Email"
          className="inp"
          value={f.email}
          onChange={(e) => setF({ ...f, email: e.target.value })}
        />
        <input
          aria-label="Password"
          type="password"
          required
          placeholder="Password"
          className="inp"
          value={f.password}
          onChange={(e) => setF({ ...f, password: e.target.value })}
        />
        {err && (
          <p role="alert" className="text-red-700">
            {err}
          </p>
        )}
        <button className="btn w-full bg-espresso text-cream">Sign in</button>
      </form>
    </main>
  );
}

type F = [string, string, ...any[]]; // [key, type, options?]
const FIELDS: Record<string, F[]> = {
  products: [
    ["name", "text"],
    ["description", "text"],
    ["price", "number"],
    ["category", "text"],
    ["image", "text"],
    ["available", "bool"],
  ],
  offers: [
    ["title", "text"],
    ["description", "text"],
    ["type", "select", ["percent", "fixed", "bogo"]],
    ["value", "number"],
    ["startsAt", "date"],
    ["endsAt", "date"],
    ["products", "products"],
    ["active", "bool"],
    ["demo", "bool"],
  ],
  reels: [
    ["title", "text"],
    ["caption", "text"],
    ["videoUrl", "text"],
    ["poster", "text"],
    ["order", "number"],
    ["active", "bool"],
  ],
};

function Manager({ kind }: { kind: string }) {
  const [rows, setRows] = useState<any[]>([]);
  const [prods, setProds] = useState<any[]>([]);
  const [e, setE] = useState<any>(null);
  const [err, setErr] = useState("");
  const load = () =>
    api("/admin/" + kind)
      .then(setRows)
      .catch((x) => setErr(x.message));
  useEffect(() => {
    load();
    if (kind === "offers") api("/admin/products").then(setProds);
    setE(null);
  }, [kind]);
  const save = async (ev: any) => {
    ev.preventDefault();
    setErr("");
    try {
      await api(`/admin/${kind}${e._id ? "/" + e._id : ""}`, {
        method: e._id ? "PUT" : "POST",
        body: e,
      });
      setE(null);
      load();
    } catch (x: any) {
      setErr(x.message);
    }
  };
  const del = async (r: any) => {
    if (confirm("Delete this item? This cannot be undone.")) {
      await api(`/admin/${kind}/${r._id}`, { method: "DELETE" });
      load();
    }
  };
  const val = (k: string, t: string) =>
    t === "date" && e[k] ? String(e[k]).slice(0, 10) : (e[k] ?? "");
  return (
    <div>
      <div className="flex justify-between">
        <h2 className="font-serif text-3xl capitalize">{kind}</h2>
        <button
          className="btn bg-espresso text-cream"
          onClick={() => setE({ available: true, active: true, demo: true })}
        >
          Add new
        </button>
      </div>
      {err && (
        <p role="alert" className="mt-2 text-red-700">
          {err}
        </p>
      )}
      {e && (
        <form
          onSubmit={save}
          className="mt-4 grid gap-3 rounded-2xl bg-white p-5 sm:grid-cols-2"
        >
          {FIELDS[kind].map(([k, t, o]) => (
            <label key={k} className="text-sm">
              {k}
              {t === "bool" ? (
                <input
                  type="checkbox"
                  className="ml-2"
                  checked={!!e[k]}
                  onChange={(x) => setE({ ...e, [k]: x.target.checked })}
                />
              ) : t === "select" ? (
                <select
                  className="inp"
                  value={e[k] || ""}
                  required
                  onChange={(x) => setE({ ...e, [k]: x.target.value })}
                >
                  <option value="">Choose…</option>
                  {o.map((v: string) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              ) : t === "products" ? (
                <select
                  multiple
                  className="inp h-28"
                  value={e[k] || []}
                  onChange={(x) =>
                    setE({
                      ...e,
                      [k]: Array.from(x.target.selectedOptions, (z) => z.value),
                    })
                  }
                >
                  {prods.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="inp"
                  type={t}
                  required={[
                    "name",
                    "title",
                    "videoUrl",
                    "price",
                    "startsAt",
                    "endsAt",
                  ].includes(k)}
                  value={val(k, t)}
                  onChange={(x) =>
                    setE({
                      ...e,
                      [k]:
                        t === "number"
                          ? Number(x.target.value)
                          : x.target.value,
                    })
                  }
                />
              )}
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <button className="btn bg-espresso text-cream">Save</button>
            <button
              type="button"
              className="btn bg-cream"
              onClick={() => setE(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {!rows.length ? (
        <p className="mt-6">Nothing here yet. Use "Add new".</p>
      ) : (
        <ul className="mt-4 divide-y divide-coffee/15 rounded-2xl bg-white">
          {rows.map((r) => (
            <li key={r._id} className="flex items-center justify-between p-4">
              <span>
                {r.name || r.title}
                {kind === "products" && ` · ₹${r.price}`}
                {(r.available === false || r.active === false) && (
                  <em className="ml-2 text-sm text-red-700">off</em>
                )}
              </span>
              <span className="flex gap-3 text-sm underline">
                <button onClick={() => setE(r)}>Edit</button>
                <button onClick={() => del(r)}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Orders() {
  const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ q: "", status: "", date: "" });
  const load = () =>
    api("/admin/orders?" + new URLSearchParams(f as any)).then(setRows);
  useEffect(() => {
    load();
  }, [f]);
  return (
    <div>
      <h2 className="font-serif text-3xl">Orders</h2>
      <div className="my-4 flex flex-wrap gap-2">
        <input
          aria-label="Search"
          placeholder="Order no. or customer"
          className="inp max-w-xs"
          value={f.q}
          onChange={(e) => setF({ ...f, q: e.target.value })}
        />
        <input
          aria-label="Date"
          type="date"
          className="inp max-w-[11rem]"
          value={f.date}
          onChange={(e) => setF({ ...f, date: e.target.value })}
        />
        <select
          aria-label="Status"
          className="inp max-w-[11rem]"
          value={f.status}
          onChange={(e) => setF({ ...f, status: e.target.value })}
        >
          <option value="">All statuses</option>
          {["new", "preparing", "ready", "completed", "cancelled"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      {!rows.length ? (
        <p>No orders match.</p>
      ) : (
        rows.map((o) => (
          <div key={o._id} className="mb-3 rounded-2xl bg-white p-4">
            <div className="flex flex-wrap justify-between gap-2">
              <b>
                {o.orderNo} · {o.name} · {o.phone}
              </b>
              <select
                aria-label="Order status"
                value={o.status}
                onChange={async (e) => {
                  await api("/admin/orders/" + o._id, {
                    method: "PATCH",
                    body: { status: e.target.value },
                  });
                  load();
                }}
              >
                {["new", "preparing", "ready", "completed", "cancelled"].map(
                  (x) => (
                    <option key={x}>{x}</option>
                  ),
                )}
              </select>
            </div>
            <p className="text-sm">
              {o.mode} · {new Date(o.createdAt).toLocaleString()} ·{" "}
              {o.items.map((i: any) => `${i.qty}× ${i.name}`).join(", ")}
              {o.notes && ` · Note: ${o.notes}`}
            </p>
            <p>
              Total ₹{o.total} (discount ₹{o.discount})
            </p>
          </div>
        ))
      )}
    </div>
  );
}

function Messages() {
  const [rows, setRows] = useState<any[]>([]);
  const load = () => api("/admin/messages").then(setRows);
  useEffect(() => {
    load();
  }, []);
  return (
    <div>
      <h2 className="font-serif text-3xl">Messages</h2>
      {!rows.length ? (
        <p className="mt-4">No messages yet.</p>
      ) : (
        rows.map((m) => (
          <div
            key={m._id}
            className={`mt-3 rounded-2xl p-4 ${m.read ? "bg-white/60" : "bg-white shadow"}`}
          >
            <b>{m.name}</b> · {m.contact}
            <p>{m.message}</p>
            <div className="mt-2 flex gap-3 text-sm underline">
              {!m.read && (
                <button
                  onClick={async () => {
                    await api("/admin/messages/" + m._id, { method: "PATCH" });
                    load();
                  }}
                >
                  Mark as read
                </button>
              )}
              <button
                onClick={async () => {
                  if (confirm("Delete this message?")) {
                    await api("/admin/messages/" + m._id, { method: "DELETE" });
                    load();
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function Settings() {
  const [s, setS] = useState<any>(null);
  const [ok, setOk] = useState("");
  useEffect(() => {
    api("/settings").then(setS);
  }, []);
  if (!s) return <p>Loading…</p>;
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setOk("");
        try {
          await api("/admin/settings", { method: "PUT", body: s });
          setOk("Saved");
        } catch (x: any) {
          setOk(x.message);
        }
      }}
      className="space-y-3"
    >
      <h2 className="font-serif text-3xl">Cafe settings</h2>
      {Object.entries(s).map(([k, v]: any) =>
        typeof v === "boolean" ? (
          <label key={k} className="block text-sm">
            {k}
            <input
              type="checkbox"
              className="ml-2"
              checked={v}
              onChange={(e) => setS({ ...s, [k]: e.target.checked })}
            />
          </label>
        ) : (
          <label key={k} className="block text-sm">
            {k}
            <input
              className="inp"
              value={v}
              onChange={(e) => setS({ ...s, [k]: e.target.value })}
            />
          </label>
        ),
      )}
      <button className="btn bg-espresso text-cream">Save settings</button>
      {ok && <p role="status">{ok}</p>}
    </form>
  );
}

const money = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const IMG =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=70";
const Pic = (p: any) => (
  <img
    loading="lazy"
    {...p}
    onError={(e: any) => {
      e.currentTarget.onerror = null;
      e.currentTarget.src = IMG;
    }}
  />
);
const Stat = ({ icon: I, label, value, sub }: any) => (
  <div className="rounded-2xl bg-white p-5 shadow-sm">
    <div className="flex items-center gap-3">
      <span className="soft act grid h-10 w-10 place-items-center rounded-full">
        <I size={18} />
      </span>
      <span className="text-sm text-black/60">{label}</span>
    </div>
    <p className="mt-3 text-3xl font-semibold">{value}</p>
    <p className="mt-1 text-xs text-black/50">{sub}</p>
  </div>
);

function Overview({ stats: d, query, refresh }: any) {
  const [prods, setProds] = useState<any[]>([]);
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [t, setT] = useState<any>({ subtotal: 0, discount: 0, total: 0 });
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api("/admin/products").then(setProds);
  }, []);
  useEffect(() => {
    const items = Object.entries(cart).map(([id, qty]) => ({ id, qty }));
    if (!items.length) return setT({ subtotal: 0, discount: 0, total: 0 });
    api("/quote", { method: "POST", body: { items } })
      .then(setT)
      .catch((e) => setMsg(e.message));
  }, [cart]);
  const bump = (id: string, n: number) => {
    setMsg("");
    setCart((c) => {
      const v = Math.max(0, (c[id] || 0) + n),
        x = { ...c };
      v ? (x[id] = Math.min(20, v)) : delete x[id];
      return x;
    });
  };
  const place = async () => {
    setMsg("");
    try {
      const r = await api("/orders", {
        method: "POST",
        body: {
          name: name || "Walk-in",
          phone: "0000000000",
          mode: "dine-in",
          notes: note,
          items: Object.entries(cart).map(([id, qty]) => ({ id, qty })),
        },
      });
      setCart({});
      setName("");
      setNote("");
      setShowNote(false);
      setMsg(`Order ${r.orderNo} placed · ${money(r.total)}`);
      refresh();
    } catch (e: any) {
      setMsg(e.message);
    }
  };
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const cats = ["All", ...Array.from(new Set(prods.map((p) => p.category)))];
  const shown = prods.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (p.name + p.category).toLowerCase().includes(query.toLowerCase()),
  );
  if (!d) return <p>Loading…</p>;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat
          icon={Wallet}
          label="Total Sales"
          value={money(d.sales)}
          sub="Excludes cancelled orders"
        />
        <Stat
          icon={Receipt}
          label="Orders"
          value={d.orders}
          sub={`${d.today} today`}
        />
        <Stat
          icon={Coffee}
          label="Menu Items"
          value={d.products}
          sub={`${d.offers} active offers`}
        />
        <Stat
          icon={TrendingUp}
          label="Avg. Order Value"
          value={money(d.orders ? d.sales / d.orders : 0)}
          sub="Per order"
        />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section
          aria-label="Current sale"
          className="rounded-2xl bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-semibold">Current Sale</h2>
          {!count ? (
            <p className="py-10 text-center text-black/50">
              No items yet. Tap + on a product to start a sale.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-black/5">
              {Object.entries(cart).map(([id, n]) => {
                const p = prods.find((x) => x._id === id);
                return (
                  p && (
                    <li key={id} className="flex items-center gap-3 py-3">
                      <Pic
                        src={p.image || IMG}
                        alt=""
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm">
                        {p.name}
                        <br />
                        <small className="text-black/50">
                          {money(p.price)}
                        </small>
                      </span>
                      <span className="flex items-center gap-2 rounded-lg border border-black/10 px-2 py-1">
                        <button
                          aria-label={`Decrease ${p.name}`}
                          onClick={() => bump(id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <b className="w-4 text-center text-sm">{n}</b>
                        <button
                          aria-label={`Increase ${p.name}`}
                          onClick={() => bump(id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </span>
                      <span className="w-16 text-right text-sm font-medium">
                        {money(p.price * n)}
                      </span>
                      <button
                        aria-label={`Remove ${p.name}`}
                        onClick={() => bump(id, -n)}
                        className="text-black/40 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  )
                );
              })}
            </ul>
          )}
          <button
            onClick={() => setShowNote(!showNote)}
            className="mt-3 rounded-lg bg-black/5 px-3 py-1.5 text-sm"
          >
            + Add Note
          </button>
          {showNote && (
            <textarea
              aria-label="Order note"
              placeholder="Note for the kitchen"
              className="inp mt-2"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          )}
          <input
            aria-label="Customer name"
            placeholder="Customer name (optional)"
            className="inp mt-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <dl className="mt-4 space-y-1 border-t border-black/5 pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(t.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Offer discount</dt>
              <dd>-{money(t.discount)}</dd>
            </div>
            <div className="flex justify-between text-2xl font-semibold">
              <dt>Total</dt>
              <dd>{money(t.total)}</dd>
            </div>
          </dl>
          <div className="mt-4 flex gap-3">
            <button
              className="btn flex-none bg-black/5"
              disabled={!count}
              onClick={() => setCart({})}
            >
              Clear Cart
            </button>
            <button className="btn ac flex-1" disabled={!count} onClick={place}>
              Place order {money(t.total)}
            </button>
          </div>
          {msg && (
            <p role="status" className="mt-3 text-sm">
              {msg}
            </p>
          )}
        </section>
        <section
          aria-label="Products"
          className="rounded-2xl bg-white p-5 shadow-sm"
        >
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-lg px-4 py-1.5 text-sm ${cat === c ? "ac" : "bg-black/5"}`}
              >
                {c}
              </button>
            ))}
          </div>
          {!shown.length ? (
            <p className="py-10 text-center text-black/50">
              No products match your search.
            </p>
          ) : (
            <div className="mt-4 grid max-h-[560px] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 2xl:grid-cols-4">
              {shown.map((p) => (
                <div
                  key={p._id}
                  className="rounded-2xl border border-black/5 p-2"
                >
                  <Pic
                    src={p.image || IMG}
                    alt={p.name}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                  <p className="mt-2 truncate text-sm font-medium">{p.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{money(p.price)}</span>
                    <button
                      aria-label={`Add ${p.name}`}
                      disabled={!p.available}
                      onClick={() => bump(p._id, 1)}
                      className="ac grid h-7 w-7 place-items-center rounded-lg disabled:opacity-40"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Recent orders</h2>
        {!d.recent.length ? (
          <p className="mt-2 text-black/50">No orders yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-black/5 text-sm">
            {d.recent.map((o: any) => (
              <li key={o._id} className="flex justify-between gap-3 py-2">
                <span>
                  {o.orderNo} · {o.name}
                </span>
                <span>
                  {money(o.total)}{" "}
                  <em className="soft act ml-2 rounded-full px-2 py-0.5 not-italic">
                    {o.status}
                  </em>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const NAV: [string, any][] = [
  ["Overview", LayoutDashboard],
  ["Menu", UtensilsCrossed],
  ["Offers", Tag],
  ["Orders", ClipboardList],
  ["Reels", Film],
  ["Messages", MessageSquare],
  ["Settings", Cog],
];
export function Dashboard() {
  const nav = useNavigate();
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("Overview");
  const [open, setOpen] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [fresh, setFresh] = useState(0);
  const [q, setQ] = useState("");
  const refresh = () => {
    api("/admin/stats").then(setStats);
    api("/admin/orders?status=new").then((r) => setFresh(r.length));
  };
  useEffect(() => {
    api("/admin/me")
      .then(() => {
        setOk(true);
        refresh();
      })
      .catch(() => nav("/admin/login"));
  }, []);
  useEffect(() => {
    if (ok) refresh();
  }, [tab]);
  if (!ok) return null;
  const body: Record<string, JSX.Element> = {
    Overview: <Overview stats={stats} query={q} refresh={refresh} />,
    Menu: <Manager kind="products" />,
    Offers: <Manager kind="offers" />,
    Orders: <Orders />,
    Reels: <Manager kind="reels" />,
    Messages: <Messages />,
    Settings: <Settings />,
  };
  return (
    <div className="flex min-h-screen bg-[#F8F5F0]">
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`side fixed inset-y-0 left-0 z-40 flex w-64 flex-col p-4 text-white transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-2 px-2 py-3 font-serif text-xl font-bold">
          <ShoppingBag size={22} />
          Velvet Brew
        </div>
        <nav aria-label="Admin" className="mt-4 flex flex-1 flex-col gap-1">
          {NAV.map(([n, I]) => (
            <button
              key={n}
              aria-current={tab === n}
              onClick={() => {
                setTab(n);
                setOpen(false);
              }}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left ${tab === n ? "act bg-white font-medium" : "hover:bg-white/10"}`}
            >
              <I size={18} />
              {n === "Overview" ? "Dashboard" : n}
            </button>
          ))}
        </nav>
        <a
          href="/"
          target="_blank"
          className="mb-3 flex items-center gap-2 rounded-xl bg-white/10 p-3 text-sm"
        >
          <Globe size={18} />
          View website
        </a>
        <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-semibold text-coffee">
            A
          </span>
          <span className="flex-1 text-sm">
            <b>Admin</b>
            <br />
            <small className="opacity-80">Owner</small>
          </span>
          <button
            aria-label="Log out"
            onClick={async () => {
              await api("/admin/logout", { method: "POST" });
              nav("/admin/login");
            }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center gap-4 p-5 pb-2">
          <button
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Burger />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Welcome back, Admin 👋</h1>
            <p className="text-sm text-black/60">
              Here's what's happening at the cafe today.
            </p>
          </div>
          <div className="relative hidden sm:block">
            <Search
              size={16}
              className="absolute left-3 top-3.5 text-black/40"
            />
            <input
              aria-label="Search menu items"
              placeholder="Search menu items"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setTab("Overview");
              }}
              className="w-72 rounded-xl border border-black/10 bg-white py-2.5 pl-9 pr-3"
            />
          </div>
          <button
            aria-label={`${fresh} new orders`}
            onClick={() => setTab("Orders")}
            className="relative rounded-xl bg-white p-2.5 shadow-sm"
          >
            <Bell size={18} />
            {fresh > 0 && (
              <span className="ac absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full text-xs">
                {fresh}
              </span>
            )}
          </button>
        </header>
        <main className="p-5 pt-3">{body[tab]}</main>
      </div>
    </div>
  );
}
