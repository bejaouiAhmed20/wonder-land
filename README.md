# wonder_land — Café & Restaurant

Site vitrine premium pour le café-restaurant **wonder_land**, en français,
avec une identité visuelle noir et blanc. Construit avec React, TypeScript,
React Router et Tailwind CSS v4.

## Démarrer le projet

```bash
npm install
npm run dev       # serveur de développement
npm run build     # build de production dans dist/
npm run preview   # prévisualiser le build de production
```

Requiert Node.js 18+.

## Structure du projet

```
src/
  components/     Composants réutilisables (Header, Footer, MenuItemCard, …)
  sections/       Sections de la page d'accueil (Hero, About, Gallery, …)
  pages/          Pages / routes (Home, MenuPage, NotFound)
  data/           menuData.ts — la carte complète du restaurant
  constants/      colors.ts, constants.ts, navigation.ts, socialLinks.ts
  hooks/          useReveal, useScrollSpy, useScrolled, usePageSeo
  index.css       Thème Tailwind (couleurs, polices) + styles de base
```

## Personnaliser le site

- **Couleurs** : tout se trouve dans `src/constants/colors.ts` et dans le
  bloc `@theme` de `src/index.css` (les deux doivent rester cohérents).
- **Menu / carte** : ajoutez, modifiez ou supprimez un plat uniquement dans
  `src/data/menuData.ts`. Chaque item supporte nom, description, prix (DT),
  image et étiquettes (Populaire, Nouveau, Épicé, Végétarien, Signature).
- **Coordonnées / réseaux sociaux** : `src/constants/constants.ts` (téléphone,
  adresse, horaires) et `src/constants/socialLinks.ts` (Instagram, Facebook).
- **Navigation** : `src/constants/navigation.ts`.
- **SEO** : titres et meta descriptions par page dans `SEO` (`constants.ts`),
  appliqués via le hook `usePageSeo`. Les balises Open Graph de base et les
  données structurées Schema.org sont dans `index.html`.

## Pages

- `/` — Accueil : hero plein écran, à propos, sélection du menu, ambiance,
  galerie, horaires et localisation.
- `/menu` — Carte complète avec filtres de catégories collants, défilement
  fluide vers chaque section et mise en évidence automatique de la
  catégorie active pendant le défilement.

## Notes techniques

- Les images proviennent d'Unsplash (URLs distantes, chargement différé).
- Les animations respectent `prefers-reduced-motion`.
- Aucune donnée sensible : les seules actions de contact sont des liens
  (téléphone, carte, réseaux sociaux) — pas de formulaire de contact.
