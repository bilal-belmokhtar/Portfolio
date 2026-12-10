// Tous les textes du site, en français et en anglais.
// Pour modifier le contenu, éditez uniquement ce fichier (et src/profile.ts).

export type Lang = 'fr' | 'en'

export interface Service {
  icon: string
  title: string
  description: string
  points: string[]
}

export interface Project {
  title: string
  type: string
  description: string
  highlights: string[]
  stack: string[]
  link?: string
}

export interface Experience {
  period: string
  role: string
  company: string
  description: string
}

export interface Content {
  nav: { services: string; projects: string; experience: string; contact: string }
  hero: { badge: string; title: string; highlight: string; subtitle: string; ctaPrimary: string; ctaSecondary: string; stats: { value: string; label: string }[] }
  services: { title: string; subtitle: string; items: Service[] }
  projects: { title: string; subtitle: string; items: Project[]; viewProject: string }
  experience: { title: string; subtitle: string; skillsTitle: string; items: Experience[] }
  contact: { title: string; subtitle: string; emailLabel: string; cta: string }
  footer: { rights: string }
}

const fr: Content = {
  nav: { services: 'Services', projects: 'Réalisations', experience: 'Parcours', contact: 'Contact' },
  hero: {
    badge: 'Disponible pour de nouvelles missions',
    title: 'Je conçois des applications',
    highlight: 'fiables, testées et sur mesure.',
    subtitle:
      "Développeur full-stack depuis 6 ans, j'accompagne entreprises et indépendants de l'idée à la mise en production : applications web, mobile et desktop, sites vitrines, conseil et expertise technique.",
    ctaPrimary: 'Discutons de votre projet',
    ctaSecondary: 'Voir mes réalisations',
    stats: [
      { value: '6+', label: "années d'expérience" },
      { value: '80 %', label: 'de couverture de tests minimum' },
      { value: '3', label: 'OS livrés : Windows, macOS, Linux' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'Une offre complète pour donner vie à vos projets numériques.',
    items: [
      {
        icon: '🌐',
        title: 'Applications web',
        description: 'Applications métier, plateformes communautaires, tableaux de bord et API REST robustes.',
        points: ['Vue.js / React', 'Spring Boot, FastAPI, Node.js', 'Authentification & sécurité'],
      },
      {
        icon: '📱',
        title: 'Applications mobiles',
        description: 'Applications installables sur smartphone, utilisables hors-ligne, sans passer par les stores.',
        points: ['Progressive Web Apps (PWA)', 'Interface responsive', 'Mode hors-ligne'],
      },
      {
        icon: '🖥️',
        title: 'Applications desktop',
        description: 'Logiciels Windows, macOS et Linux livrés en un exécutable : rien à installer pour vos utilisateurs.',
        points: ['Java embarqué (jpackage)', 'Python (NiceGUI / pywebview)', 'Données conservées sur le poste'],
      },
      {
        icon: '✨',
        title: 'Sites vitrines',
        description: 'Des sites rapides et bien référencés pour présenter votre activité.',
        points: ['Design soigné', 'SEO optimisé', 'Hébergement à coût réduit'],
      },
      {
        icon: '🧭',
        title: 'Conseil & expertise',
        description: "Architecture, qualité logicielle, industrialisation des projets et intégration de l'IA.",
        points: ['Architecture & audit de code', 'Tests, CI/CD, Docker, Kubernetes', 'Agents IA & automatisation'],
      },
    ],
  },
  projects: {
    title: 'Réalisations',
    subtitle: 'Une sélection de projets personnels, conçus avec les mêmes exigences que pour un client.',
    viewProject: 'Voir le projet',
    items: [
      {
        title: 'Groot',
        type: 'Application desktop',
        description:
          "Outil de prospection pour l'immobilier commercial : il produit un annuaire Excel d'enseignes qualifiées (identité légale, interlocuteur, coordonnées), à partir de sources publiques gratuites.",
        highlights: [
          'Livré en exécutable autonome pour Windows, macOS et Linux',
          'Migration progressive d\'une première version Python',
          'Conformité RGPD : sources tracées, liste d\'opposition',
        ],
        stack: ['Java 21', 'Spring Boot 4', 'Vue 3', 'Vuetify', 'jpackage', 'Python'],
      },
      {
        title: 'CheckPoint',
        type: 'Application web',
        description:
          'Plateforme communautaire de critiques de jeux vidéo : notes, backlog, abonnements entre joueurs, forum, articles et calendrier des sorties.',
        highlights: ["Intégration de l'API IGDB", 'API REST entièrement documentée', 'Couverture de tests ≥ 80 %, 0 code smell'],
        stack: ['Spring Boot', 'PostgreSQL', 'Vue 3', 'Pinia', 'Docker', 'Kubernetes'],
      },
      {
        title: 'Picsou',
        type: 'Application web',
        description:
          'Gestion budgétaire personnelle : revenus, charges fixes et variables, projection du reste à vivre sur les mois à venir.',
        highlights: ['Déploiement GitOps sur Kubernetes (ArgoCD)', 'Tests de bout en bout Playwright', 'Seuils de couverture bloquants en CI'],
        stack: ['Spring Boot 4', 'Java 21', 'PostgreSQL', 'Vue 3', 'Vuetify', 'ArgoCD'],
      },
      {
        title: "Socle d'applications",
        type: 'Industrialisation',
        description:
          "Squelette prêt pour la production à partir duquel je démarre chaque projet : en une commande, on obtient une application qui compile, testée, documentée et déployable.",
        highlights: [
          'Authentification JWT, rôles, sécurité testée',
          '200+ tests automatisés, CI/CD et analyse Sonar',
          'Kubernetes dev/prod, secrets scellés',
        ],
        stack: ['Spring Boot', 'Vue 3', 'GitHub Actions', 'Kustomize', 'ArgoCD', 'SonarQube'],
      },
      {
        title: 'AI Dev Team',
        type: 'Intelligence artificielle',
        description:
          "Équipe de développement virtuelle : un orchestrateur pilote des agents IA spécialisés (architecte, back-end, front-end, tests, sécurité, DevOps, revue de code) pour transformer un besoin en application.",
        highlights: ['Architecture multi-agents', 'Outils Git, GitHub et shell pour les agents', 'Organisation en sprints'],
        stack: ['Python', 'Claude API', 'Pydantic', 'GitHub API'],
      },
    ],
  },
  experience: {
    title: 'Parcours',
    subtitle: "6 ans d'expérience dans le développement logiciel.",
    skillsTitle: 'Compétences',
    // TODO : renseignez votre véritable parcours (à partir de votre CV).
    items: [
      {
        period: "2026 — aujourd'hui",
        role: 'Développeur freelance',
        company: 'Indépendant',
        description: "Création d'applications web, mobile et desktop, sites vitrines, conseil et expertise.",
      },
      {
        period: '2020 — 2026',
        role: 'Développeur logiciel',
        company: 'Entreprise (à compléter)',
        description: "Conception et développement d'applications, participation aux choix d'architecture, encadrement technique.",
      },
    ],
  },
  contact: {
    title: 'Un projet en tête ?',
    subtitle: 'Parlez-moi de votre besoin : je vous réponds sous 48 h avec une première estimation, sans engagement.',
    emailLabel: 'Écrivez-moi :',
    cta: 'Envoyer un email',
  },
  footer: { rights: 'Tous droits réservés.' },
}

const en: Content = {
  nav: { services: 'Services', projects: 'Work', experience: 'Background', contact: 'Contact' },
  hero: {
    badge: 'Available for new projects',
    title: 'I build applications that are',
    highlight: 'reliable, tested and tailor-made.',
    subtitle:
      'A full-stack developer for 6 years, I help companies and independents go from idea to production: web, mobile and desktop applications, showcase websites, consulting and technical expertise.',
    ctaPrimary: "Let's talk about your project",
    ctaSecondary: 'See my work',
    stats: [
      { value: '6+', label: 'years of experience' },
      { value: '80%', label: 'minimum test coverage' },
      { value: '3', label: 'OSes shipped: Windows, macOS, Linux' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'A complete offer to bring your digital projects to life.',
    items: [
      {
        icon: '🌐',
        title: 'Web applications',
        description: 'Business apps, community platforms, dashboards and robust REST APIs.',
        points: ['Vue.js / React', 'Spring Boot, FastAPI, Node.js', 'Authentication & security'],
      },
      {
        icon: '📱',
        title: 'Mobile applications',
        description: 'Apps your users install on their phone and use offline, without going through the stores.',
        points: ['Progressive Web Apps (PWA)', 'Responsive interface', 'Offline support'],
      },
      {
        icon: '🖥️',
        title: 'Desktop applications',
        description: 'Windows, macOS and Linux software shipped as a single executable: nothing for your users to install.',
        points: ['Bundled Java runtime (jpackage)', 'Python (NiceGUI / pywebview)', 'Data stays on the machine'],
      },
      {
        icon: '✨',
        title: 'Showcase websites',
        description: 'Fast, well-ranked websites to present your business.',
        points: ['Polished design', 'SEO-optimized', 'Low-cost hosting'],
      },
      {
        icon: '🧭',
        title: 'Consulting & expertise',
        description: 'Architecture, software quality, project industrialization and AI integration.',
        points: ['Architecture & code audits', 'Testing, CI/CD, Docker, Kubernetes', 'AI agents & automation'],
      },
    ],
  },
  projects: {
    title: 'Selected work',
    subtitle: 'A selection of personal projects, built to the same standards as client work.',
    viewProject: 'View project',
    items: [
      {
        title: 'Groot',
        type: 'Desktop application',
        description:
          'Prospecting tool for commercial real estate: it produces an Excel directory of qualified retail brands (legal identity, contact person, contact details) from free public data sources.',
        highlights: [
          'Shipped as a standalone executable for Windows, macOS and Linux',
          'Progressive migration from a first Python version',
          'GDPR compliance: traced sources, opt-out list',
        ],
        stack: ['Java 21', 'Spring Boot 4', 'Vue 3', 'Vuetify', 'jpackage', 'Python'],
      },
      {
        title: 'CheckPoint',
        type: 'Web application',
        description:
          'Community platform for video game reviews: ratings, backlog, following other players, forum, editorial articles and release calendar.',
        highlights: ['IGDB API integration', 'Fully documented REST API', 'Test coverage ≥ 80%, zero code smells'],
        stack: ['Spring Boot', 'PostgreSQL', 'Vue 3', 'Pinia', 'Docker', 'Kubernetes'],
      },
      {
        title: 'Picsou',
        type: 'Web application',
        description:
          'Personal budgeting: income, fixed and variable expenses, and a projection of the remaining budget over the coming months.',
        highlights: ['GitOps deployment on Kubernetes (ArgoCD)', 'Playwright end-to-end tests', 'Blocking coverage thresholds in CI'],
        stack: ['Spring Boot 4', 'Java 21', 'PostgreSQL', 'Vue 3', 'Vuetify', 'ArgoCD'],
      },
      {
        title: 'Application foundation',
        type: 'Industrialization',
        description:
          'A production-ready skeleton I start every project from: one command gives an application that compiles, is tested, documented and deployable.',
        highlights: [
          'JWT authentication, roles, tested security',
          '200+ automated tests, CI/CD and Sonar analysis',
          'Kubernetes dev/prod, sealed secrets',
        ],
        stack: ['Spring Boot', 'Vue 3', 'GitHub Actions', 'Kustomize', 'ArgoCD', 'SonarQube'],
      },
      {
        title: 'AI Dev Team',
        type: 'Artificial intelligence',
        description:
          'A virtual development team: an orchestrator drives specialized AI agents (architect, back-end, front-end, testing, security, DevOps, code review) to turn a request into an application.',
        highlights: ['Multi-agent architecture', 'Git, GitHub and shell tools for agents', 'Sprint-based organization'],
        stack: ['Python', 'Claude API', 'Pydantic', 'GitHub API'],
      },
    ],
  },
  experience: {
    title: 'Background',
    subtitle: '6 years of experience in software development.',
    skillsTitle: 'Skills',
    items: [
      {
        period: '2026 — present',
        role: 'Freelance developer',
        company: 'Self-employed',
        description: 'Building web, mobile and desktop applications and showcase websites; consulting and expertise.',
      },
      {
        period: '2020 — 2026',
        role: 'Software developer',
        company: 'Company (to be completed)',
        description: 'Designed and developed applications, contributed to architecture decisions, technical leadership.',
      },
    ],
  },
  contact: {
    title: 'Have a project in mind?',
    subtitle: "Tell me about your needs: I'll get back to you within 48 hours with a first estimate, no strings attached.",
    emailLabel: 'Write to me:',
    cta: 'Send an email',
  },
  footer: { rights: 'All rights reserved.' },
}

export const content: Record<Lang, Content> = { fr, en }
