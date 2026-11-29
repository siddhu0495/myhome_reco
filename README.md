# MyHome — UX Portfolio (STAR, impact-first)

React + Vite. All copy and metrics live in `src/data/content.json`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Replace placeholders
1. Put images in `public/images/`.
2. Set each `images[].src` in `src/data/content.json` (e.g. `/images/savings-new.png`).
3. Replace every item with `"draft": true` with verified text, then remove the flag.

## Export data
```bash
npm run export     # writes exports/content.json, metrics.csv, star_case_studies.csv, testimonials.csv
```
