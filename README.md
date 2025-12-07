# Futa - Frontend

Application React pour la gestion digitale des salaires en République Centrafricaine.

## Technologies

- **React 18** + **TypeScript**
- **TanStack Router** - Routing type-safe
- **TanStack Query** - State management serveur
- **Tailwind CSS** - Styling
- **shadcn/ui** - Composants UI
- **Zod** - Validation de schémas
- **Vite** - Build tool

## Structure du projet

```
src/
├── types/          # Types TypeScript (séparation stricte)
├── lib/            # Utilitaires
├── api/            # Client API et services
├── hooks/          # Hooks React réutilisables
├── components/     # Composants UI
├── routes/         # Pages/Routes
├── router.tsx      # Configuration du routeur
└── main.tsx        # Point d'entrée
```

## Installation

```bash
# Installer les dépendances
bun install

# Copier le fichier d'environnement
cp .env.example .env
```

## Configuration

Éditer le fichier `.env` :

```env
VITE_API_BASE_URL=http://localhost:3001
```

## Lancement

```bash
# Mode développement
bun run dev

# Build production
bun run build

# Prévisualiser le build
bun run preview
```

L'application sera accessible sur `http://localhost:3000`

## Conventions de code

### Types TypeScript

Tous les types sont définis dans `src/types/` et organisés par domaine :
- `user.types.ts` - Utilisateurs et authentification
- `wallet.types.ts` - Wallets et transactions
- `transfer.types.ts` - Transferts Mobile Money
- `payroll.types.ts` - Gestion de la paie
- `employer.types.ts` - Employeurs

### Séparation des responsabilités

- **Types** : Définitions TypeScript pures
- **API** : Logique de communication serveur
- **Hooks** : Logique métier et state management
- **Components** : UI pure (présentation)
- **Routes** : Pages et composition de composants

### Imports

Utiliser les path aliases :
```typescript
import { User, Wallet } from '@/types'
import { apiClient } from '@/api/client'
import { cn } from '@/lib/utils'
```

## Styling

Le projet utilise Tailwind CSS avec shadcn/ui.

Pour ajouter des composants shadcn :
```bash
bunx shadcn-ui@latest add button
bunx shadcn-ui@latest add card
bunx shadcn-ui@latest add form
```

## Prochaines étapes (Étape 1.2)

- [ ] Pages de routing (login, dashboard, etc.)
- [ ] Layout avec navigation
- [ ] Composants UI shadcn
- [ ] Hooks TanStack Query