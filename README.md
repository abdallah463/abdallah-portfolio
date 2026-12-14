# Abdallah Kally Barkaï — Portfolio

Portfolio professionnel bilingue (FR/EN), responsive, avec thème sombre/clair, construit avec React, TypeScript et Vite.

## Prérequis
- Node.js 20 ou plus récent
- npm

## Installation locale
```bash
npm install
npm run dev
```

## Vérifier la version de production
```bash
npm run build
npm run preview
```
Le site compilé est généré dans `dist/`.

## Publication gratuite sur GitHub Pages
1. Créer un dépôt GitHub nommé `abdallah-portfolio` (ou un autre nom).
2. Envoyer le contenu de ce dossier sur la branche `main`.
3. Dans GitHub : **Settings → Pages → Build and deployment → Source**, choisir **GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` construit et publie automatiquement le site à chaque push sur `main`.
5. L'adresse sera de la forme `https://abdallah463.github.io/abdallah-portfolio/` si le dépôt porte ce nom.

La navigation utilise `HashRouter` pour que les pages profondes fonctionnent sur GitHub Pages sans configuration serveur.

## Personnalisation
- Ajouter le CV PDF dans `public/documents/cv.pdf`, puis créer le lien de téléchargement lorsqu'il sera disponible.
- Remplacer le monogramme graphique par une photo professionnelle dans `src/pages/Home.tsx` et `src/pages/About.tsx` lorsqu'elle sera fournie.
- Mettre à jour les contenus centralisés dans `src/data/content.ts`.
- Ajouter les dépôts et démonstrations réels des projets uniquement lorsqu'ils existent.

## Formulaire de contact
Le formulaire prépare un message dans l'application e-mail de la personne qui visite le site via `mailto:`. Pour un envoi direct sans client e-mail, connecter ultérieurement un service de formulaire ou une fonction serveur. Aucune clé privée n'est incluse dans le frontend.

## Statuts des projets
Les projets sont affichés avec leurs statuts déclarés : TEMPO (en conception), ChadMarket (concept), Africa Geo & Market Intelligence (projet éditorial et analytique), AI Data Assistant (concept / étude de cas).
