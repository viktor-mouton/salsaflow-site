# Plan: Google Reviews Integration (Build-time Snapshot)

## Context
Display real Google Reviews from Salsaflow's Google Business Profile on the site. Since this is a static Vite/React SPA, we use a **build-time snapshot** approach: a Node.js script fetches reviews from the Google Places API before each deploy and writes them to a static JSON file that the React app imports.

This keeps the API key server-side only (never bundled), works on any static host, and requires no backend.

## Prerequisite (teacher must do once)
1. Ensure Google Business Profile exists for Salsaflow Oslo
2. In Google Cloud Console: create a project, enable **Places API**, generate an API key (restrict it to Places API)
3. Find the **Place ID** via [Google's Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)
4. Add to `.env` (gitignored): `GOOGLE_PLACES_API_KEY=...` and `GOOGLE_PLACE_ID=...`

## Files to Create or Modify

### 1. `scripts/fetch-reviews.mjs` (new)
Node.js ESM script that:
- Reads `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` from `process.env` (loaded via `dotenv`)
- Calls `https://maps.googleapis.com/maps/api/place/details/json?place_id=...&fields=reviews,rating,user_ratings_total&key=...`
- Filters reviews to only include those with rating >= 4 (optional quality filter)
- Writes result to `src/data/reviews.json`
- On any error: logs a warning and writes an empty-reviews fallback so the build never breaks

### 2. `src/data/reviews.json` (new, generated file)
Placeholder committed to git with empty reviews array so the first build without an API key doesn't fail:
```json
{ "reviews": [], "rating": 0, "user_ratings_total": 0 }
```

### 3. `package.json` (modify)
- Add `"fetch-reviews": "node scripts/fetch-reviews.mjs"` script
- Add `"prebuild": "node scripts/fetch-reviews.mjs"` so reviews are always refreshed on `npm run build`
- Add `dotenv` as a dev dependency (for loading `.env` in the script)

### 4. `src/components/Testimonials.jsx` (modify)
Add a **Google Reviews grid** section between the featured quote and the audience grid:
- Import `reviews.json`
- If `reviews.length > 0`, render review cards
- Each card: gold star row (⭐ rating), reviewer name + avatar initials, relative time, truncated review text
- Show overall rating badge (e.g. "4.9 ★ on Google") in the section header
- Keep all existing content (featured quote, audience grid) unchanged

### 5. `src/i18n/en.js` and `src/i18n/no.js` (modify)
Add keys under `testimonials`:
- `googleTitle` — "What our students say on Google"
- `googleBadge` — "★ on Google"
- `readMore` — "Read more"

### 6. `.env.example` (new)
```
GOOGLE_PLACES_API_KEY=your_places_api_key_here
GOOGLE_PLACE_ID=your_place_id_here
```

### 7. `.gitignore` (modify if not present)
Ensure `.env` is ignored. Keep `src/data/reviews.json` tracked so deploys without API key don't fail.

## API Details
- **Endpoint:** `GET https://maps.googleapis.com/maps/api/place/details/json`
- **Query params:** `place_id`, `fields=reviews,rating,user_ratings_total`, `key`, `language=no`
- **Response:** Up to 5 most relevant reviews (Google's free tier limit)
- **Node fetch:** Built-in `fetch` (Node 18+) — no extra HTTP dependency needed

## Verification
1. Get the Place ID for Salsaflow Oslo
2. Run `npm run fetch-reviews` — check `src/data/reviews.json` is populated
3. Run `npm run dev` — confirm review cards render in the Testimonials section
4. Run `npm run build` — confirm `prebuild` runs automatically and build succeeds
5. Graceful fallback: set invalid API key, run script — build should not break
