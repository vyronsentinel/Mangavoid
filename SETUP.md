# MangaVoid — Self-Hosted Setup Guide

## What's Included

| Service | Port | Description |
|---------|------|-------------|
| **MangaVoid** (Next.js reader) | `3000` | Your manga reader app |
| **Consumet API** (scraper backend) | `3001` | Wraps MangaKakalot, MangaSee, MangaHere, MangaPark, MangaReader |

---

## Option A — Docker (Recommended, easiest)

### Requirements
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed

### Steps

```powershell
# 1. Navigate to your project folder
cd C:\Users\pc\Downloads\files\manga-reader

# 2. Start BOTH services with one command
docker-compose up -d

# 3. Open your browser
# Reader:  http://localhost:3000
# Consumet: http://localhost:3001
```

### Stop everything
```powershell
docker-compose down
```

### Update Consumet to latest
```powershell
docker-compose pull consumet
docker-compose up -d consumet
```

---

## Option B — Without Docker (run both manually)

### Terminal 1 — Start Consumet API
```powershell
# Clone Consumet
git clone https://github.com/consumet/api.consumet.org.git
cd api.consumet.org
npm install
npm start
# Consumet now running at http://localhost:3001
```

### Terminal 2 — Start MangaVoid
```powershell
cd C:\Users\pc\Downloads\files\manga-reader
npm install
npm run dev
# MangaVoid now running at http://localhost:3000
```

---

## Sources Available

### MangaDex (always available, no Consumet needed)
- 500,000+ titles
- 20+ languages
- Official API — no scraping

### Consumet Sources (requires Consumet running)
| Source | Best For |
|--------|----------|
| **MangaKakalot** | Solo Leveling, Tower of God, most popular manhwa |
| **MangaSee** | High quality Japanese manga scans |
| **MangaHere** | Large general catalog |
| **MangaPark** | Manhwa/manhua focused |
| **MangaReader** | Classic source, wide coverage |

---

## Browsing Sources

1. Go to **Browse** in the navbar
2. Click any source tab at the top
3. For **MangaDex** — browse without searching, or search by title
4. For **Consumet sources** — type a title and press Search

---

## Admin Panel

- URL: `http://localhost:3000/admin/login`
- Default password: `admin`
- Change it in `.env.local`: `NEXT_PUBLIC_ADMIN_PASSWORD=yourpassword`

---

## Troubleshooting

### "Consumet API is offline" warning
Consumet is not running. Start it:
```powershell
docker-compose up consumet -d
# or without Docker:
cd api.consumet.org && npm start
```

### MangaDex works but Consumet doesn't
Normal — MangaDex is a direct API and always works. Consumet needs the separate server running.

### Solo Leveling not on MangaDex
Search "Solo Leveling" on the **MangaKakalot** source tab — it's available there.

### Port conflict (something already on 3001)
Edit `docker-compose.yml`, change `"3001:3000"` to `"3002:3000"`, then update `.env.local`:
```
CONSUMET_URL=http://localhost:3002
```
