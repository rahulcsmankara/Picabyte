# PICABYTE — React Website

A full React + Vite website for PICABYTE with individual service pages, dark/light theme, and smooth animations.

## Project Structure

```
picabyte-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # App entry point
    ├── App.jsx           # Router setup
    ├── index.css         # All global styles
    ├── data/
    │   └── services.js   # All service content — edit this to update pages
    ├── components/
    │   ├── Cursor.jsx    # Custom cursor + scanline
    │   ├── Navbar.jsx    # Navigation bar with theme toggle
    │   ├── Footer.jsx    # Footer with service links
    │   └── useReveal.js  # Scroll reveal hook
    └── pages/
        ├── HomePage.jsx  # Main landing page
        └── ServicePage.jsx # Dynamic service detail page
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

### 3. Build for production
```bash
npm run build
```

Output goes to the `dist/` folder — upload that to your web host.

## Routes

| Route | Page |
|---|---|
| `/` | Home page |
| `/services/always-online` | Keep Your Business Always Online |
| `/services/protection` | Protect From Hackers & Scams |
| `/services/website-app` | Build Your App or Website |
| `/services/internet-connections` | Fast, Reliable Internet |
| `/services/it-support` | IT Support |
| `/services/business-reports` | Business Reports |

## Customising Content

All service content lives in **`src/data/services.js`**. Each service has:
- `title`, `tagline`, `heroDesc` — the main text
- `sections` — array of content blocks (either a `body` paragraph or `points` list)
- `cta` — the call-to-action button text

To add a new service, add a new object to the array — it automatically appears on the home page and gets its own route.

## Updating Contact Info

Search for `tel:+1234567890` and `hello@picabyte.com` in the source files and replace with your real details.
