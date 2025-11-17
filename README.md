# BlackCat Frontend Core

Tento repo reprezentuje budoucí organizaci front-end modulů (React, Vue, native). Obsahuje základní komponentový systém, design tokens a build tooling. Cílem je mít společné základy pro všechny UI produkty (identity UI, governance console, installer wizard…).

## Co zde bude
- Design tokens, theming, CSS vars
- Component library (Button, Card, DataGrid, ConsentForm, Wizard, etc.)
- Storybook + visual regression tests
- Build pipelines (Vite, Next.js starters)
- Integration se `@blackcat/auth` SDK + governance/analytics APIs

## Aktuální stav
- Design tokens (`colors`, `space`, `typography`, `radii`, `shadows`) exportované přes `tokens`.
- Komponenty: `Button`, `Badge`, `Card`, `FormField`, `TextInput`.
- Storybook konfigurace (`.storybook`) + ukázkové stories (`stories/*.stories.tsx`).

## Použití
```bash
# instalace dependencí (npm/yarn/pnpm dle preferencí)
npm install

# spuštění storybooku
npm run storybook
```

Komponenty lze používat přímo:

```tsx
import { Card, Button, FormField, TextInput } from '@blackcat/frontend-core';

export function ConsentCard() {
  return (
    <Card title="Consent preferences" description="Spravujte práva a povolení.">
      <FormField label="Email" required>
        <TextInput placeholder="alice@example.com" />
      </FormField>
      <Button>Uložit</Button>
    </Card>
  );
}
```
