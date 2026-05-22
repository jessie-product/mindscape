# Mindscape

A lightweight React + TypeScript + Vite frontend project with a styled landing page, quick counter interaction, and curated documentation/community links.

## Tech Stack

- React 19
- TypeScript 6
- Vite 8
- ESLint 10

## Project Structure

```text
mindscape/
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ assets/
│  ├─ data/
│  │  └─ links.ts
│  ├─ App.tsx
│  ├─ App.css
│  ├─ index.css
│  └─ main.tsx
├─ index.html
└─ package.json
```

## Scripts

- `npm run dev`: Start local development server.
- `npm run build`: Type-check and build production assets into `dist/`.
- `npm run preview`: Preview the production build locally.
- `npm run lint`: Run ESLint.

## Notes

- External links open with `rel="noopener noreferrer"` for safer `target="_blank"` usage.
- Docs and social links are maintained in `src/data/links.ts` to keep UI rendering data-driven and easier to extend.
