# System Prompt — EquiPerformance

Ce document est la "mémoire" de ton projet. L'IA le lit à chaque session pour comprendre le contexte et garder une cohérence dans ses réponses.

---

## Project Overview

> Décris ton projet comme si tu l'expliquais à quelqu'un qui n'y connaît rien. Sois clair et concis.

### Description du projet

EquiPerformance est une application web qui centralise les données des courses hippiques françaises. Elle permet de consulter les performances détaillées des chevaux de course, l'historique des courses pattern (Groupe 1/2/3, Listed), et d'analyser les résultats avec des filtres avancés.

### Pour qui ?

- **Analystes / Data scientists** : exploitent les données pour modélisation et analyse statistique
- **Propriétaires / Éleveurs** : suivent les performances de leurs chevaux et analysent les lignées
- **Parieurs avancés** : consultent rapidement les historiques et profils des chevaux

### Fonctionnalités principales

- Recherche de chevaux par nom avec autocomplétion
- Fiche cheval complète : identité, pedigree (père, mère, père de mère), entraîneur, propriétaire
- Historique des résultats filtrable (année, terrain, distance, niveau de course)
- Recherche de courses pattern par pays et grade (G1/G2/G3/Listed)
- Fiche course avec palmarès historique (10 dernières éditions)
- Export CSV des résultats d'un cheval
- Interface admin pour import de données CSV

### Ce qu'on ne fait PAS (pour l'instant)

- Pas d'authentification utilisateur (prévu v2)
- Pas de données temps réel (cotes live, résultats instantanés)
- Pas d'application mobile native
- Pas de dashboards/statistiques avancées
- Pas de courses hors France
- Pas de fonctionnalités FEI (sports équestres)

---

## Tech Stack

> Liste les technologies choisies. Ça aide l'IA à générer du code compatible avec ton projet.

| Quoi ? | Technologie choisie |
|--------|---------------------|
| Base de données | Supabase (PostgreSQL) |
| Backend / API | Node.js avec Fastify |
| ORM | Prisma |
| Validation | Zod |
| Frontend | React 18 avec TypeScript |
| Styling | TailwindCSS |
| Routing frontend | React Router v6 |
| State management | TanStack Query (React Query) |
| Graphiques | Recharts |
| Hébergement frontend | Vercel |
| Hébergement backend | Railway ou Render |

---

## Architecture et Workflow

> Explique comment ton projet est organisé. Où sont les fichiers ? Comment tu travailles ?

### Organisation des dossiers

Le projet est divisé en deux applications principales :

```
equiperformance/
├── apps/
│   ├── api/                      # Backend Node.js + Fastify
│   │   ├── src/
│   │   │   ├── index.ts          # Point d'entrée Fastify
│   │   │   ├── config/           # Configuration (env, database)
│   │   │   ├── modules/          # Modules métier
│   │   │   │   ├── horses/       # Recherche et fiches chevaux
│   │   │   │   ├── races/        # Recherche et fiches courses
│   │   │   │   ├── search/       # Recherche globale
│   │   │   │   └── admin/        # Import CSV
│   │   │   ├── middleware/       # Error handler, rate limit, logger
│   │   │   ├── utils/            # Pagination, CSV parser
│   │   │   └── types/            # Types TypeScript partagés
│   │   ├── prisma/
│   │   │   ├── schema.prisma     # Schéma base de données
│   │   │   ├── migrations/       # Migrations SQL
│   │   │   └── seed.ts           # Données de test
│   │   └── scripts/              # Scripts d'import CSV
│   │
│   └── web/                      # Frontend React
│       ├── src/
│       │   ├── components/       # Composants React
│       │   │   ├── ui/           # Composants génériques (Button, Input, Card...)
│       │   │   ├── horse/        # Composants liés aux chevaux
│       │   │   └── race/         # Composants liés aux courses
│       │   ├── pages/            # Pages de l'application
│       │   ├── hooks/            # Custom hooks (useHorse, useRaces...)
│       │   ├── services/         # Appels API
│       │   ├── types/            # Types TypeScript
│       │   └── lib/              # Utilitaires (formatters, helpers)
│       └── public/               # Assets statiques
│
└── data/                         # Fichiers CSV de test
```

### Structure d'un module backend

Chaque module (horses, races, etc.) suit la même structure :

```
modules/horses/
├── horses.routes.ts      # Définition des endpoints
├── horses.service.ts     # Logique métier
├── horses.schema.ts      # Schémas Zod (validation)
└── horses.types.ts       # Types spécifiques au module
```

### Comment on travaille

- On crée une branche par fonctionnalité (ex: `feature/horse-search`)
- On teste avant de fusionner dans la branche `main`
- On nomme les commits clairement (ex: "Ajout de la recherche cheval avec autocomplétion")
- On lance les migrations Prisma avant de déployer

---

## Design

> Définis ton identité visuelle. L'IA pourra ainsi créer des écrans cohérents avec ton style.

### Couleurs principales

| Usage | Couleur | Code |
|-------|---------|------|
| Couleur principale | Vert racing | `#1B4D3E` |
| Couleur secondaire | Or | `#C9A227` |
| Succès / Victoire | Vert vif | `#10B981` |
| Erreur / Alerte | Rouge | `#EF4444` |
| Fond principal | Blanc cassé | `#FAFAF9` |
| Texte principal | Gris foncé | `#1C1917` |
| Texte secondaire | Gris | `#78716C` |

### Style général

- **Desktop first** : On conçoit pour l'ordinateur, l'app est pensée pour consultation sur grand écran
- **Clean et pro** : Interface épurée, données lisibles, tableaux bien structurés
- **Typographie claire** : Police sans-serif, hiérarchie visuelle forte
- **Feedback visuel** : États de chargement, messages d'erreur explicites
- **Data-dense** : Afficher beaucoup d'informations sans surcharger visuellement

### Composants UI récurrents

- **SearchInput** : Champ de recherche avec autocomplétion
- **DataTable** : Tableau paginé avec tri et filtres
- **HorseCard** : Carte résumé d'un cheval (nom, âge, entraîneur)
- **RaceCard** : Carte résumé d'une course (nom, grade, hippodrome)
- **FilterPanel** : Panneau de filtres latéral ou dropdown
- **Pagination** : Navigation entre pages de résultats
- **Badge** : Indicateur de grade (G1, G2, G3, Listed)
- **Skeleton** : Placeholder pendant le chargement

---

## Conventions

> Tes règles de nommage et bonnes pratiques. L'IA les suivra pour garder un code propre et cohérent.

### Nommage des fichiers

| Type de fichier | Comment on le nomme | Exemple |
|-----------------|---------------------|---------|
| Composant React | PascalCase | `HorseCard.tsx` |
| Page React | PascalCase | `HorsePage.tsx` |
| Hook | camelCase avec "use" | `useHorseSearch.ts` |
| Service API | camelCase | `horsesService.ts` |
| Route backend | kebab-case + .routes | `horses.routes.ts` |
| Service backend | kebab-case + .service | `horses.service.ts` |
| Schéma Zod | kebab-case + .schema | `horses.schema.ts` |
| Type/Interface | PascalCase | `Horse.ts` |
| Utilitaire | camelCase | `formatDate.ts` |
| Table Supabase | snake_case pluriel | `horses`, `race_instances` |

### Conventions de code

**TypeScript**
- Toujours typer les fonctions (paramètres et retour)
- Utiliser `interface` pour les objets, `type` pour les unions/aliases
- Éviter `any`, préférer `unknown` si nécessaire

**React**
- Un composant = un fichier
- Props typées avec interface `ComponentNameProps`
- Utiliser les hooks TanStack Query pour les appels API
- Pas de `useEffect` pour fetch de données (utiliser React Query)

**Backend**
- Séparation routes / services / schemas
- Validation Zod sur tous les inputs
- Gestion d'erreurs centralisée
- Pagination obligatoire sur les listes

**Base de données**
- Noms de tables en snake_case pluriel
- Noms de colonnes en snake_case
- Toujours `created_at` et `updated_at`
- UUIDs pour les clés primaires

### Langue

- Code et commentaires : **anglais**
- Interface utilisateur : **français**
- Messages d'erreur utilisateur : **français**

---

## Modèle de Données

> Les entités principales de la base de données.

### Entités principales

| Entité | Description | Relations clés |
|--------|-------------|----------------|
| `Horse` | Cheval de course | → Père, Mère, Entraîneur, Propriétaire, Éleveur |
| `Person` | Jockey, entraîneur, propriétaire, éleveur | → Chevaux, Résultats |
| `Racecourse` | Hippodrome | → Réunions |
| `Meeting` | Réunion (journée de courses) | → Hippodrome, Courses |
| `RaceDefinition` | Type de course (ex: Prix de l'Arc) | → Instances |
| `RaceInstance` | Édition spécifique d'une course | → Course type, Réunion, Résultats |
| `Result` | Résultat d'un cheval dans une course | → Cheval, Course, Jockey |

### Enums importants

```
Sex: MALE, FEMALE, GELDING
Discipline: FLAT (plat), JUMP (obstacle), TROT
RaceGrade: G1, G2, G3, LISTED, HANDICAP, CLAIMER, MAIDEN, OTHER
Surface: TURF, AW (all-weather), DIRT, PSF
GoingCode: FIRM, GOOD_TO_FIRM, GOOD, GOOD_TO_SOFT, SOFT, HEAVY, STANDARD
ResultStatus: FINISHED, FELL, PULLED_UP, UNSEATED, DISQUALIFIED, NON_RUNNER
PersonRole: JOCKEY, TRAINER, OWNER, BREEDER
```

---

## API Endpoints

> Les routes principales de l'API REST.

### Chevaux

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/horses` | Liste paginée avec recherche |
| GET | `/api/v1/horses/:id` | Fiche complète d'un cheval |
| GET | `/api/v1/horses/:id/results` | Historique des résultats (filtrable) |
| GET | `/api/v1/horses/:id/results/export` | Export CSV des résultats |

### Courses

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/races` | Liste des courses pattern |
| GET | `/api/v1/races/:id` | Fiche d'une course |
| GET | `/api/v1/races/:id/history` | Palmarès historique |

### Recherche

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/search` | Recherche globale (chevaux + courses) |

### Admin

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/admin/import/horses` | Import CSV chevaux |
| POST | `/api/v1/admin/import/results` | Import CSV résultats |

---

## Décisions prises

> Note ici les choix importants que tu as faits. Ça évite de te reposer la question plus tard !

| Décision | Pourquoi ? |
|----------|------------|
| **Supabase** pour la BDD | PostgreSQL managé, bon free tier, extensions utiles (full-text search) |
| **Fastify** plutôt que NestJS | Plus léger, plus rapide, parfait pour un MVP |
| **Prisma** comme ORM | Type-safety excellent, migrations faciles, bonne DX |
| **Zod** pour validation | Intégration TypeScript native, schémas réutilisables |
| **TanStack Query** côté frontend | Cache intelligent, gestion états loading/error |
| **Pas de monorepo** | Simplicité pour démarrer, on peut évoluer plus tard |
| **Desktop first** | Utilisateurs principaux travaillent sur ordinateur |
| **Courses hippiques FR uniquement** | Scope clair pour le MVP, extension possible v2 |
| **Pas d'auth en v1** | Réduire la complexité initiale, ajout prévu v2 |

---

## Règles de Génération de Code

> Instructions spécifiques pour l'IA lors de la génération de code.

### Backend (Node.js / Fastify)

```typescript
// Structure type d'une route
app.get('/endpoint', {
  schema: zodSchema,  // Toujours valider avec Zod
  handler: async (request, reply) => {
    // Logique déléguée au service
    const result = await service.method(params);
    return result;
  }
});
```

### Frontend (React)

```typescript
// Structure type d'un composant
interface ComponentProps {
  // Props typées
}

export function Component({ prop }: ComponentProps) {
  // Hooks en premier
  const { data, isLoading } = useQuery(...);
  
  // Early returns pour loading/error
  if (isLoading) return <Skeleton />;
  
  // Render principal
  return <div>...</div>;
}
```

### Prisma

- Utiliser `@map()` pour les noms de tables/colonnes en snake_case
- Toujours inclure les timestamps
- Relations explicites avec `@relation()`

---

## Glossaire Métier

> Termes spécifiques aux courses hippiques.

| Terme | Définition |
|-------|------------|
| **Groupe 1/2/3** | Niveaux de courses les plus prestigieuses |
| **Listed** | Course juste en dessous des Groupes |
| **Pattern race** | Course de Groupe ou Listed |
| **Going / Terrain** | État du sol (bon, souple, lourd...) |
| **Draw / Corde** | Position de départ dans les stalles |
| **Beaten distance** | Écart avec le cheval précédent (longueurs) |
| **SP (Starting Price)** | Cote au moment du départ |
| **Sire** | Père du cheval |
| **Dam** | Mère du cheval |
| **Dam sire** | Père de la mère |
| **Gelding** | Cheval hongre (castré) |
| **Flat** | Course de plat (sans obstacles) |
| **Jump** | Course d'obstacles (haies, steeple) |

---

**Mets à jour ce document à chaque décision importante !**