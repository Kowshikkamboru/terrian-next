# Terrian Next

Next.js rebuild of the original [gemini/3.jsx](../3.jsx) concept, split into app-router pages, reusable components, and a client store for cart, theme, and wishlist state.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `app/` route-level pages and metadata
- `src/components/` reusable layout, shared, and view components
- `src/context/` client state provider
- `src/data/` product catalog source
- `src/lib/` small utilities
