# ☕ Velvet Brew Cafe

A modern, responsive cafe website with a full **customer storefront** and an **admin dashboard**, built with React, TypeScript, Vite and Tailwind CSS.

The project runs **100% in the browser, with no backend required**. A built-in mock API stores everything (menu, offers, orders, messages, settings) in `localStorage`, so you can clone it and try it in under a minute.

> **Good Coffee. Great Moments.**

---

## ✨ Features

### Customer Storefront
- 🏠 Hero section, About and Contact sections, all editable from the admin panel
- 📖 Menu with category filters and live search
- 🛒 Cart drawer with quantity controls (cart persists across reloads)
- 🎁 Special offers applied automatically at checkout: **percentage off**, **fixed amount off** and **Buy 1 Get 1**
- 🧾 Order placement for **pickup** or **dine-in**, with name and phone validation and an order number (e.g. `VB-A1B2C3`)
- 🎬 "Inside Our Cafe" reels section with video clips
- 💬 Contact form with a honeypot spam trap
- 📱 Fully responsive, with accessible labels and reduced-motion support

### Admin Dashboard (`/admin`)
- 📊 **Overview**: total orders, today's orders, total sales, active offers and recent orders
- 🍽️ **Menu**: add, edit, delete items and toggle availability
- 🏷️ **Offers**: create offers with start and end dates, and attach them to specific products
- 📋 **Orders**: search, filter by status or date, and update order status
- 🎥 **Reels**: manage the video clips shown on the site
- ✉️ **Messages**: read customer messages from the contact form
- ⚙️ **Settings**: cafe name, logo, phone, email, address, hours, social links, hero text, currency, and pickup/dine-in switches

Changes made in Admin show up on the customer site instantly.

---

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Data | `localStorage` mock API (`src/api.ts`) |

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/velvet-brew-frontend.git
cd velvet-brew-frontend/fe

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Other scripts

```bash
npm run build     # type-check and create a production build
npm run preview   # preview the production build locally
```

---

## 🔐 Admin Access (Demo)

Go to **http://localhost:5173/admin/login** and sign in with:

| Email | Password |
| --- | --- |
| `admin@demo.com` | `admin123` |

> ⚠️ These are demo credentials stored in the client code. They are **not secure**. Replace them with real authentication before using this in production.

---

## 📁 Project Structure

```
fe/
├── public/
│   └── robots.txt
├── src/
│   ├── Store.tsx      # Customer storefront (menu, cart, offers, checkout, contact)
│   ├── Admin.tsx      # Admin login + dashboard (all management tabs)
│   ├── api.ts         # localStorage mock API with the same shape as a real server
│   ├── main.tsx       # App entry point and routes
│   └── index.css      # Tailwind setup + theme variables
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🎨 Customization

- **Brand colors:** edit `espresso`, `coffee`, `cream` and `gold` in `tailwind.config.js`.
- **Admin theme:** change the `--side`, `--ac` and `--soft` CSS variables in `src/index.css`.
- **Cafe details and content:** use **Admin → Settings** (no code needed).
- **Reset all data:** clear the site's data in your browser (DevTools → Application → Clear site data).

---

## 🔌 Connecting a Real Backend

The mock API in `src/api.ts` mirrors the shape of a real REST API (`/products`, `/offers`, `/orders`, `/admin/...`). To move to a real server:

1. Replace `src/api.ts` with a `fetch`-based `api()` function that calls `/api` + path.
2. Run your backend on `http://localhost:5000`. The Vite dev server already proxies `/api` there (see `vite.config.ts`).
3. Replace the demo admin login with real authentication.

---

## 📝 Notes

- Orders, messages and settings live only in the visitor's own browser, so they are **not shared between devices**.
- Demo contact details, images (Unsplash) and reel videos are placeholders. Replace them from the Admin panel.

---

## 🤝 Contributing

Suggestions and pull requests are welcome. Fork the repo, create a feature branch and open a PR.

## 📄 License

Add your preferred license here (for example, MIT).

# ☕ Velvet Brew Cafe

A modern, responsive cafe website with a full **customer storefront** and an **admin dashboard**, built with React, TypeScript, Vite and Tailwind CSS.

The project runs **100% in the browser, with no backend required**. A built-in mock API stores everything (menu, offers, orders, messages, settings) in `localStorage`, so you can clone it and try it in under a minute.

> **Good Coffee. Great Moments.**

---

## ✨ Features

### Customer Storefront
- 🏠 Hero section, About and Contact sections, all editable from the admin panel
- 📖 Menu with category filters and live search
- 🛒 Cart drawer with quantity controls (cart persists across reloads)
- 🎁 Special offers applied automatically at checkout: **percentage off**, **fixed amount off** and **Buy 1 Get 1**
- 🧾 Order placement for **pickup** or **dine-in**, with name and phone validation and an order number (e.g. `VB-A1B2C3`)
- 🎬 "Inside Our Cafe" reels section with video clips
- 💬 Contact form with a honeypot spam trap
- 📱 Fully responsive, with accessible labels and reduced-motion support

### Admin Dashboard (`/admin`)
- 📊 **Overview**: total orders, today's orders, total sales, active offers and recent orders
- 🍽️ **Menu**: add, edit, delete items and toggle availability
- 🏷️ **Offers**: create offers with start and end dates, and attach them to specific products
- 📋 **Orders**: search, filter by status or date, and update order status
- 🎥 **Reels**: manage the video clips shown on the site
- ✉️ **Messages**: read customer messages from the contact form
- ⚙️ **Settings**: cafe name, logo, phone, email, address, hours, social links, hero text, currency, and pickup/dine-in switches

Changes made in Admin show up on the customer site instantly.

---

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Data | `localStorage` mock API (`src/api.ts`) |

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/velvet-brew-frontend.git
cd velvet-brew-frontend/fe

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Other scripts

```bash
npm run build     # type-check and create a production build
npm run preview   # preview the production build locally
```

---

## 🔐 Admin Access (Demo)

Go to **http://localhost:5173/admin/login** and sign in with:

| Email | Password |
| --- | --- |
| `admin@demo.com` | `admin123` |

> ⚠️ These are demo credentials stored in the client code. They are **not secure**. Replace them with real authentication before using this in production.

---

## 📁 Project Structure

```
fe/
├── public/
│   └── robots.txt
├── src/
│   ├── Store.tsx      # Customer storefront (menu, cart, offers, checkout, contact)
│   ├── Admin.tsx      # Admin login + dashboard (all management tabs)
│   ├── api.ts         # localStorage mock API with the same shape as a real server
│   ├── main.tsx       # App entry point and routes
│   └── index.css      # Tailwind setup + theme variables
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🎨 Customization

- **Brand colors:** edit `espresso`, `coffee`, `cream` and `gold` in `tailwind.config.js`.
- **Admin theme:** change the `--side`, `--ac` and `--soft` CSS variables in `src/index.css`.
- **Cafe details and content:** use **Admin → Settings** (no code needed).
- **Reset all data:** clear the site's data in your browser (DevTools → Application → Clear site data).

---

## 🔌 Connecting a Real Backend

The mock API in `src/api.ts` mirrors the shape of a real REST API (`/products`, `/offers`, `/orders`, `/admin/...`). To move to a real server:

1. Replace `src/api.ts` with a `fetch`-based `api()` function that calls `/api` + path.
2. Run your backend on `http://localhost:5000`. The Vite dev server already proxies `/api` there (see `vite.config.ts`).
3. Replace the demo admin login with real authentication.

---

## 📝 Notes

- Orders, messages and settings live only in the visitor's own browser, so they are **not shared between devices**.
- Demo contact details, images (Unsplash) and reel videos are placeholders. Replace them from the Admin panel.

---

## 🤝 Contributing

Suggestions and pull requests are welcome. Fork the repo, create a feature branch and open a PR.

## 📄 License

Add your preferred license here (for example, MIT).

