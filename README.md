# Optic Ammar — Site statique (GitHub Pages)

Un site vitrine prêt à déployer pour **Optic Ammar** (opticien à Casablanca).

## Déploiement sur GitHub Pages

1. Créez un dépôt **public** nommé `optic-ammar` sur votre compte GitHub.
2. Décompressez ce ZIP et uploadez tous les fichiers à la racine du dépôt.
3. Dans les **Settings** > **Pages** : Source = `Deploy from a branch`, Branch = `main` (ou `master`) / `/root`.
4. Votre site sera disponible à l'adresse :  
   `https://<votre-utilisateur>.github.io/optic-ammar/`

## Personnalisation rapide

- **Numéro WhatsApp** : déjà configuré pour `+212 773 39 71 93` (lien cliquable).  
- **Horaires** : gérés dans `assets/js/main.js` (table `CONFIG.hours`).  
- **Bandeau promo** : modifiez `CONFIG.banner` dans `assets/js/main.js`.  
- **Carte** : iframe Google Maps dans `CONFIG.mapEmbed`.  
- **SEO** : mettez votre domaine dans `sitemap.xml` et la balise JSON‑LD (`index.html`).

## Développement

Pas de build. Tailwind est chargé via CDN. Le site est **100% statique**.

## Licence

MIT.
