# MANGAVOID — Persona 5/Akira Styled Manga Reader

A high-performance manga/manhwa reader web application with a Persona 5 and Akira-inspired aesthetic. Built with Next.js 14, Tailwind CSS, React Query, and Cheerio.

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--void` | `#0a0a0a` | App background |
| `--crimson` | `#ff003c` | Primary accent |
| `--ash` | `#1a1a1a` | Card/panel background |
| `--smoke` | `#2a2a2a` | Borders & dividers |
| `--ghost` | `#888888` | Muted text |
| `--bone` | `#f0f0f0` | Secondary text |

**Fonts:** Anton (display), Oswald (heading), Space Mono (body)

---

## 📁 Folder Structure

```
manga-reader/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout + React Query provider
│   │   ├── page.tsx                # Homepage / Library landing
│   │   ├── sources/
│   │   │   ├── page.tsx            # Source browser grid
│   │   │   └── [pkg]/page.tsx      # Individual source + manga list
│   │   ├── library/
│   │   │   └── page.tsx            # Bookmarks + Recently read
│   │   ├── reader/
│   │   │   └── page.tsx            # Reader demo page
│   │   └── api/
│   │       ├── proxy/route.ts      # Image proxy (bypasses 403)
│   │       ├── extensions/route.ts # Keiyoushi index fetcher
│   │       └── manga/route.ts      # Generic Cheerio scraper
│   ├── components/
│   │   ├── Navbar.tsx              # Sticky nav with active states
│   │   ├── MangaCard.tsx           # Grayscale→color hover card
│   │   ├── Reader.tsx              # Vertical long-strip reader
│   │   └── LoadingSpinner.tsx      # Sharingan-style loader
│   ├── hooks/
│   │   └── useLocalStorage.ts      # Bookmarks + progress hooks
│   └── styles/
│       └── globals.css             # Global CSS + animations
├── tailwind.config.js              # Custom anime color palette
├── next.config.mjs
└── package.json
```

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

---

## 🔧 API Routes

### `GET /api/proxy`
Proxies images to bypass hotlink protection.

```
GET /api/proxy?url=https://cdn.example.com/cover.jpg&referer=https://mangasite.com
```

- Sets proper `User-Agent`, `Referer`, and `Origin` headers
- Caches responses for 24 hours
- Returns the raw image bytes

---

### `GET /api/extensions`
Fetches and filters the Keiyoushi extension index.

```
GET /api/extensions?lang=en&nsfw=false&search=mangadex
```

| Param | Default | Description |
|-------|---------|-------------|
| `lang` | `en` | Language code or `all` |
| `nsfw` | `false` | Include 18+ sources |
| `search` | `""` | Filter by name |

Returns:
```json
{
  "total": 42,
  "extensions": [{ "name": "...", "pkg": "...", "sources": [...] }]
}
```

---

### `GET /api/manga`
Generic Cheerio scraper targeting a source's `baseUrl`.

```
GET /api/manga?baseUrl=https://manganelo.com&page=1
```

Tries multiple common paths (`/manga`, `/comics`, `/latest`, etc.) and returns extracted titles, covers, and chapter info.

---

## 📦 Key Components

### `<MangaCard />`
- Grayscale → full color on hover
- Comic book offset shadow (`6px 6px 0 #ff003c`)
- Bookmark toggle (saves to localStorage)
- Proxies cover images through `/api/proxy`

### `<Reader />`
- Vertical long-strip layout for manhwa
- `IntersectionObserver` for lazy loading
- Zoom modes: Fit / Wide / Original
- Auto-saves read progress to localStorage
- Auto-hides controls after 3 seconds
- Failed page retry mechanism

### `<LoadingSpinner />`
- Nested triple-ring Sharingan animation
- CSS-only, no dependencies

---

## 🗃️ localStorage Keys

| Key | Type | Description |
|-----|------|-------------|
| `mangavoid_bookmarks` | `MangaItem[]` | Bookmarked manga (max 100) |
| `mangavoid_recent` | `MangaItem[]` | Recently read (max 20) |
| `mangavoid_progress` | `Record<id, progress>` | Chapter + page progress |

---

## ⚠️ Important Notes

**Scraping Limitations**: The generic scraper (`/api/manga`) works on many sources but not all. Sources with heavy JavaScript rendering, Cloudflare protection, or login walls will fail gracefully with a message to visit the site directly.

**Image Proxy**: The proxy is essential for displaying cover images. Without it, most manga CDNs return 403 errors due to hotlink protection.

**Keiyoushi Extensions**: These are Tachiyomi/Mihon Android APK extensions. This app uses their metadata (name, baseUrl, language) to discover sources, but does not parse or run the APKs themselves.

---

## 🎨 Aesthetic Details

- **Background**: `#0a0a0a` with CSS grid lines overlay
- **Borders**: 2-4px solid white/smoke with crimson accent tops
- **Cards**: Skewed labels, grayscale covers, comic offset shadows
- **Buttons**: Uppercase, 3px offset box-shadow, instant translate on click
- **Headers**: Glitch text animation (CSS `clip-path` technique)
- **Loading**: Multi-ring Sharingan with counter-rotation
- **Halftone**: CSS `radial-gradient` dot pattern overlay
- **Speed lines**: `repeating-conic-gradient` on hero background
