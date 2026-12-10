# Portfolio — Bilal Belmokhtar

Site portfolio bilingue (FR / EN) de développeur freelance, construit avec **React + TypeScript + Vite** et hébergé gratuitement sur **GitHub Pages**.

## Démarrer en local

```bash
npm install
npm run dev       # serveur de développement : http://localhost:5173
npm run build     # build de production dans dist/
npm run preview   # prévisualiser le build
```

## Modifier le contenu

Tout le contenu est centralisé, inutile de toucher aux composants :

| Fichier | Contenu |
| --- | --- |
| `src/profile.ts` | Nom, email, liens (LinkedIn, GitHub, Malt), compétences |
| `src/i18n/content.ts` | Tous les textes FR et EN : accroche, services, projets, parcours, contact |

Les éléments à compléter sont marqués `TODO` (email, LinkedIn, vrais projets, parcours).

## Structure

```
src/
├── components/     # Sections du site (Header, Hero, Services, Projects, Experience, Contact, Footer)
├── i18n/           # Textes FR/EN et gestion de la langue (détection auto + bouton FR/EN)
├── styles/         # CSS global (thème clair/sombre automatique, responsive)
├── profile.ts      # Informations personnelles
└── App.tsx
```

## Déploiement sur GitHub Pages (gratuit)

1. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
2. Chaque push sur `main` déclenche le workflow `.github/workflows/deploy.yml` qui build et publie le site.
3. Le site est disponible sur `https://bilal-belmokhtar.github.io/Portfolio/`.

### Nom de domaine personnalisé (optionnel)

Ajoutez un fichier `public/CNAME` contenant votre domaine (ex. `www.mondomaine.fr`), puis configurez le DNS chez votre registrar (enregistrement `CNAME` vers `bilal-belmokhtar.github.io`). Seul le domaine est payant (~10 €/an).
