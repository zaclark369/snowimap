# Snowimap (Prototype)

Safety-critical mapping web app prototype for backcountry navigation.

> ⚠️ **Important:** this project requires **Node.js 18 or later**. Use `nvm use 18` or upgrade your system Node.

## Quick start

1. **Backend**

```bash
cd backend
npm install      # installs express
npm start         # starts API on port 3000 by default
```

2. **Frontend**

```bash
cd frontend
npm install       # install React/Vite deps
npm run dev       # launches Vite dev server at http://localhost:5173
```

3. Open http://localhost:5173 in your browser. You can click on the map to fetch elevation/slope/aspect and use the checkboxes to toggle hillshade and a sample avalanche polygon overlay.

4. **Combined**: run both servers concurrently with a tool like `concurrently`:

```bash
npm install -g concurrently
cd ..
concurrently "cd backend && npm start" "cd frontend && npm run dev"
```

5. **Git setup** (one-time):

```bash
git init
git checkout -b main
# commit initial scaffolding
git add .
git commit -m "chore(scaffold): initial monorepo"
git checkout -b dev
```

## Features implemented so far

* Map display with geolocation control
* Elevation lookup via backend proxy (Open-Elevation API)
* Slope/aspect calculation from 3x3 DEM grid (Horn's method)
* Overlay toggles: hillshade (WMFLabs tiles) and a sample avalanche polygon
* Backend API endpoints: `/api/elevation` and `/api/elevation-grid`
* Unit tests for terrain math and integration tests hitting the real elevation service
* GitHub Actions CI workflow building & testing on push/PR
* Engines locked to Node >=18 with `.nvmrc`

## Run tests

- Backend: `cd backend && npm test`
- Frontend: requires Node 18, use `npm test` (Vitest) – tests execute in CI.

## Safety-critical requirements (awaiting input)

To make this application reliable in the backcountry, we need clear, measurable criteria. Please help define:

1. **Accuracy tolerances**: maximum allowed horizontal/vertical error for position and elevation.
2. **Terrain resolution**: required DEM resolution (e.g., 10 m, 30 m) for slope/aspect calculations.
3. **Performance/latency**: acceptable delay between user action (click, move) and updated data display.
4. **Offline needs**: should the app support downloaded regions? If yes, what typical area size and file format.
5. **Avalanche data**: source providers, formats (e.g. GeoJSON, CSV), update frequency, authentication.
6. **Failure modes**: expected UI behavior when data is missing, out-of-date, or service unreachable.

Defining these will drive our testing matrix and safety validation plan.

## Documentation and workflow

* `docs/` folder will hold architectural notes, runbooks, and security guidelines.
* Use conventional commits (`feat:`, `fix:`, etc.) and create feature branches `feat/<name>` or `fix/<name>`.
* Branch protection on `main` and `dev` through GitHub settings; PRs require CI pass and review.
* A `CHANGELOG.md` may be generated from commits for releases.

## Next steps

1. **Overlay enhancements** – dynamic slope/aspect coloring, distance tools.
2. **Avalanche feed integration** – parse real forecast data and style polygons accordingly.
3. **Offline map/elevation caching** – implement region download and local lookup.
4. **Security hardening** – input validation, rate limiting, OWASP checks.
5. **Continuous integration** – add linting, type checks, bundle analysis, dependency scanning.

---

Check `docs/` for further notes; contributions and feedback are welcome.

