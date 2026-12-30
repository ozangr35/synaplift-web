# SynapLift marketing site

Source for [synaplift.com](https://synaplift.com). Deployed via `ozangr35/synaplift-web` (GitHub Pages).

```bash
cd web/frontend && npm run dev
# → http://localhost:3000
```

## Sync to live site

```bash
./scripts/sync_synaplift_website.sh --push
```

## Assets

All static files live under `public/assets/` (branding, screenshots, badges). Paths are defined in `lib/assets.ts`. Copy new icons from `assets/branding/` or `store/app_store/` in the Flutter monorepo into `public/assets/branding/` before syncing.

### New app screenshots

1. Replace the 473×948 PNGs in `public/assets/screenshots/`, keeping the file names.
2. Bump `SCREENSHOT_VERSION` in `lib/assets.ts` (the only `?v=` value for screenshots and the share card).
3. Run `npm run og` to redraw `public/og.png` from `feature-coach.png`.

## Pages

Home (features + pricing), Product, **Pricing**, FAQ, About, Contact, Privacy, Terms.
