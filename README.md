<div align="center">
# Velvet Brew Cafe
 
**Good Coffee. Great Moments.**

[**Live Demo**](https://velvet-brew-cafee.netlify.app/)
 
A modern cafe website with online ordering and a full admin dashboard. It runs entirely in the browser, no backend needed.
 
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?logo=framer&logoColor=white)
 
</div>
---
 
## About
 
Velvet Brew Cafe is a frontend project for a specialty coffee shop. Customers can browse the menu, see live offers, watch reels and place a pickup or dine-in order. The cafe owner gets an admin dashboard to manage everything, and changes appear on the customer site instantly.
 
> **Note:** This is a standalone demo. All data (menu, offers, orders, messages, settings) is saved in the browser's `localStorage`, so there is no server or database. All phone numbers, emails and addresses in the sample data are placeholders.
 
## Features
 
### Customer Site
- Hero section, about section, contact section and an animated, responsive layout
- **Menu** with category tabs (Coffee, Desserts, Bakery, Savory) and product cards
- **Cart** that is saved across refreshes
- **Pickup or dine-in ordering** with name and phone validation, and an order number (`VB-XXXXXX`) on success
- **Smart offers** applied automatically: Buy 1 Get 1, fixed amount off, and percentage off, with start and end dates
- **Video reels** section with sound toggle
- **Contact form** with a spam-trap field
- WhatsApp, Instagram and Google Maps links, all editable from admin
- Respects `prefers-reduced-motion`
### Admin Dashboard
- **Overview** with stats: total orders, today's orders, products, live offers and total sales, plus recent orders
- **Products**: add, edit, delete and mark items available or unavailable
- **Offers**: create and schedule offers with a type, value and applicable products
- **Orders**: search by name or order number, filter by status or date, and update status
- **Reels**: manage videos, captions, order and active state
- **Messages**: read customer enquiries
- **Settings**: cafe name, logo, contact details, opening hours, hero text, currency, and turn pickup or dine-in on or off
- Easy re-theming: change 3 CSS variables in `src/index.css` to recolour the whole dashboard
## Tech Stack
 
| Tool | Use |
| --- | --- |
| React 18 + TypeScript | UI and type safety |
| Vite 5 | Dev server and build tool |
| Tailwind CSS 3 | Styling (custom `espresso`, `coffee`, `cream`, `gold` colours) |
| React Router 6 | Customer and admin routes |
| Framer Motion 11 | Animations |
| Lucide React | Icons |
| localStorage | Demo database |
 
## Project Structure
 
```
fe/
├── public/
│   └── robots.txt
├── src/
│   ├── Store.tsx        # Customer site (menu, cart, offers, reels, contact)
│   ├── Admin.tsx        # Admin login + dashboard
│   ├── api.ts           # Demo "backend" using localStorage
│   ├── main.tsx         # Routes
│   └── index.css        # Tailwind + admin theme variables
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```
 
## Getting Started
 
**Requirements:** [Node.js](https://nodejs.org) (LTS version)
 
```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/velvet-brew-frontend.git
cd velvet-brew-frontend/fe
 
# 2. Install dependencies
npm install
 
# 3. Start the dev server
npm run dev
```
 
Open `http://localhost:5173`.
 
## Admin Access
 
| Page | URL |
| --- | --- |
| Login | `http://localhost:5173/admin/login` |
| Dashboard | `http://localhost:5173/admin` |
 
**Demo credentials:** `admin@demo.com` / `admin123`
 
These credentials are for the demo only. To reset all data, clear the site data in your browser.
 
## Scripts
 
| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |
 
## Using a Real Backend
 
`src/api.ts` is built with the same API shape as a real server. To connect an Express API later, replace that file with a `fetch`-based `api()` function that calls `/api` + path. The Vite dev server already proxies `/api` to `http://localhost:5000`.
 
## Deployment
 
```bash
npm run build
```
 
Upload the `dist/` folder to **Netlify** or **Vercel**.
 
| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
 
Because the app uses React Router, add a `public/_redirects` file for Netlify so links like `/admin/login` do not show a 404:
 
```
/*    /index.html   200
```
 
## Credits
 
- Sample menu photos are from [Unsplash](https://unsplash.com) and the demo reel video is from MDN. Replace them with your own before going live.
- Designed and developed by **Nayan** at [Autocraft Web](https://instagram.com/Autocraft.web), Surat.
<div align="center">
If you like this project, give it a star.
 
</div>
 
