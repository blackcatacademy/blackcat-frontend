# Storybook

- konfigurace: `.storybook/main.ts` (React + Vite), `.storybook/preview.ts`.
- příběhy: `stories/*.stories.tsx`.
- default dekorátor nastavuje background + font, aby odpovídal identity UI.

## Scripts
- `npm run storybook` – lokální vývoj.
- `npm run storybook:build` – statický export pro `blackcat-marketplace` katalog screenshotů.

Výstup lze publikovat do `blackcat-site` jako dokumentaci komponent.
