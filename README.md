# Zerodha Clone — Landing Page

A pixel-inspired front-end clone of [Zerodha](https://zerodha.com), India's largest stock broker. This project recreates the marketing/landing experience (Home, About, Products, Pricing, Support, Signup) using **React 19**, **React Router v7**, and **Bootstrap 5**.

> Built as a learning project to practice component-driven UI design, routing, and responsive layouts. Not affiliated with Zerodha Broking Ltd.

---

## Table of Contents

- [Demo Pages](#demo-pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Routing Map](#routing-map)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Disclaimer](#disclaimer)
- [License](#license)

---

## Demo Pages

| Page | Path | Purpose |
|------|------|---------|
| Home | `/` | Hero, Awards, Stats, Education, Pricing teaser, "Open Account" CTA |
| Signup | `/signup` | Account creation form |
| About | `/about` | Company hero + Team section |
| Products | `/product` | Trading platforms (Kite, Console, Coin, Varsity, etc.) — alternating Left/Right sections + Universe |
| Pricing | `/pricing` | Pricing hero + Brokerage breakdown |
| Support | `/support` | Support hero + Create Ticket form |
| 404 | `/*` | Not Found fallback |

---

## Tech Stack

**Core**
- [React 19](https://react.dev/) — UI library
- [React Router DOM 7](https://reactrouter.com/) — client-side routing
- [Create React App 5](https://create-react-app.dev/) — build tooling (react-scripts)

**Styling**
- [Bootstrap 5](https://getbootstrap.com/) — grid, navbar, utility classes (loaded via `public/index.html`)
- [Font Awesome](https://fontawesome.com/) — icons (bundled in `public/font-awesome/`)
- Inline styles for small visual tweaks

**Testing**
- [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/)
- [@testing-library/jest-dom](https://github.com/testing-library/jest-dom)
- [@testing-library/user-event](https://testing-library.com/docs/user-event/intro)

**Performance**
- [web-vitals](https://github.com/GoogleChrome/web-vitals) — Core Web Vitals reporting

---

## Project Structure

```
Zerodha-Clone-main/
├── public/
│   ├── index.html              # CRA shell (Bootstrap CDN goes here)
│   ├── font-awesome/           # Bundled Font Awesome assets
│   └── media/images/           # Logos, hero images, product screenshots
├── src/
│   ├── index.js                # App entry — sets up <BrowserRouter> + routes
│   ├── index.css               # Global styles
│   ├── NotFound.js             # 404 page
│   ├── landing_page/
│   │   ├── NavBar.js           # Top navigation (shared across pages)
│   │   ├── Footer.js           # Footer with company / support / account links
│   │   ├── OpenAccount.js      # Reusable CTA banner
│   │   ├── home/
│   │   │   ├── HomePage.js     # Composes Hero + Awards + Stats + Education + Pricing
│   │   │   ├── Hero.js
│   │   │   ├── Awards.js
│   │   │   ├── Stats.js
│   │   │   ├── Education.js
│   │   │   └── Pricing.js
│   │   ├── about/              # AboutPage + Hero + Team
│   │   ├── products/           # ProductPage + Hero + LeftSection + RightSection + Universe
│   │   ├── pricing/            # PricingPage + Hero + Brokerage
│   │   ├── support/            # SupportPage + Hero + CreateTicket
│   │   └── signup/Signup.js
│   └── test/Hero.test.js       # Sample component test
├── package.json
└── README.md
```

### Architectural conventions

- **Page = Composition.** Each route renders a `*Page.js` component that simply composes smaller section components (`Hero`, `Stats`, `Team`, …). This keeps sections reusable and easy to reorder.
- **Shared chrome.** `NavBar` and `Footer` are mounted **outside** `<Routes>` in `src/index.js`, so they appear on every page automatically.
- **Reusable CTA.** `OpenAccount.js` is a marketing call-to-action that can be dropped into any page.
- **Static assets.** All images/logos live under `public/media/images/` and are referenced by relative URL (`media/images/logo.svg`).

---

## How It Works

1. **Bootstrap.** `src/index.js` creates a React 19 root and mounts the app inside `<BrowserRouter>`.
2. **Layout.** `<NavBar/>` renders on top, `<Footer/>` on the bottom, and `<Routes>` swaps the page in the middle based on the URL.
3. **Pages.** Each page is a thin composition of section components — no global state, no data fetching. Everything is presentational.
4. **Styling.** Bootstrap classes drive layout (`container`, `row`, `col`, `navbar`, …). Local visual tweaks use inline `style={{...}}` props.
5. **404.** Any unmatched route falls through to `NotFound.js`.

---

## Routing Map

```js
// src/index.js
<BrowserRouter>
  <NavBar />
  <Routes>
    <Route path="/"         element={<HomePage />} />
    <Route path="/signup"   element={<Signup />} />
    <Route path="/about"    element={<AboutPage />} />
    <Route path="/product"  element={<ProductPage />} />
    <Route path="/pricing"  element={<PricingPage />} />
    <Route path="/support"  element={<SupportPage />} />
    <Route path="/*"        element={<NotFound />} />
  </Routes>
  <Footer />
</BrowserRouter>
```

---

## Getting Started

### Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+** (or yarn / pnpm)

### Installation

```bash
# 1. Clone
git clone https://github.com/<your-username>/Zerodha-Clone.git
cd Zerodha-Clone-main

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

The app opens at **[http://localhost:3000](http://localhost:3000)** with hot reload.

> **Note:** This project uses React 19 with `react-scripts@5`. If `npm install` fails on peer dependency resolution, retry with:
> ```bash
> npm install --legacy-peer-deps
> ```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run dev server at `localhost:3000` with hot reload |
| `npm run build` | Build optimized production bundle to `build/` |
| `npm test` | Launch Jest in interactive watch mode |
| `npm run eject` | Eject CRA config (one-way, irreversible) |

---

## Testing

Tests live alongside the source under `src/test/`. A starter test for the home `Hero` component is included.

```bash
npm test
```

Add new tests as `*.test.js` files; CRA picks them up automatically.

---

## Deployment

The production build in `build/` is fully static and can be hosted anywhere:

- **Vercel** — `vercel deploy`
- **Netlify** — drag-and-drop `build/`, or `netlify deploy --prod --dir=build`
- **GitHub Pages** — `npm install --save-dev gh-pages` and add a `deploy` script
- **Any static host** — Nginx, S3 + CloudFront, Cloudflare Pages, Firebase Hosting

Because the app uses client-side routing, configure your host to **rewrite all unknown paths to `/index.html`** so deep links (e.g. `/pricing`) work after refresh.

---

## Roadmap

Ideas for extending the project:

- [ ] Migrate from Create React App to **Vite** for faster builds
- [ ] Add a working **dashboard** (charts, holdings, orders) à la Kite
- [ ] Hook the Signup form to a real **backend** (Node + Express + MongoDB)
- [ ] Add **authentication** (JWT or OAuth)
- [ ] Convert to **TypeScript**
- [ ] Replace inline styles with **CSS Modules** or **Tailwind**
- [ ] Add **dark mode**
- [ ] Improve **accessibility** (ARIA labels, semantic landmarks)
- [ ] Add **CI** with GitHub Actions (lint + test on PR)

---

## Disclaimer

This is an **educational clone** built for learning purposes only. It is **not affiliated with, endorsed by, or representative of Zerodha Broking Ltd.** All trademarks, logos, and brand names are the property of their respective owners. Do not use this project to impersonate Zerodha or any financial service provider.

---

## License

Released for educational use. Add a `LICENSE` file (MIT recommended) before publishing under your name.

---

### Author

Made with ❤️ while learning React.
