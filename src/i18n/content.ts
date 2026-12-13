// Tous les textes du site, en français et en anglais.
// Pour modifier le contenu, éditez uniquement ce fichier (et src/profile.ts).

export type Lang = 'fr' | 'en'

export interface Service {
  icon: string
  title: string
  description: string
  points: string[]
  featured?: boolean
}

export interface Project {
  title: string
  type: string
  description: string
  highlights: string[]
  stack: string[]
  cover: string
  icon: string
  link?: string
  // Captures d'écran du site (chemins dans public/), affichées en tête de carte
  images?: { src: string; alt: string }[]
}

export interface Experience {
  period: string
  role: string
  company: string
  description: string
}

export interface Pillar {
  icon: string
  title: string
  description: string
}

export interface PriceOffer {
  icon: string
  title: string
  // Clé du prix « à partir de » dans profile.prices ; absent = sur devis
  price?: 'small' | 'showcase' | 'shop'
  description: string
  points: string[]
  featured?: boolean
}

export interface Content {
  nav: { approach: string; services: string; ai: string; pricing: string; projects: string; experience: string; contact: string; cta: string; call: string; write: string; backToTop: string; swipeHint: string; menu: string }
  hero: { hello: string; badge: string; title: string; highlight: string; subtitle: string; points: string[]; flash: string; ctaPrimary: string; ctaSecondary: string; stats: { value: string; label: string }[] }
  approach: { title: string; intro: string[]; items: Pillar[]; processTitle: string; processSubtitle: string; process: { step: string; detail: string }[] }
  services: { title: string; subtitle: string; audienceTitle: string; audience: Pillar[]; items: Service[] }
  projects: { title: string; subtitle: string; items: Project[]; viewProject: string; shotLabel: string }
  experience: { title: string; subtitle: string; skillsTitle: string; items: Experience[] }
  contact: { title: string; subtitle: string; emailLabel: string; phoneLabel: string; cta: string; call: string; area: string; mailSubject: string; mailBody: string }
  ai: {
    title: string
    subtitle: string
    items: Pillar[]
    pipelineTitle: string
    pipeline: { step: string; detail: string }[]
    cta: string
  }
  pricing: {
    title: string
    subtitle: string
    from: string
    onQuote: string
    popular: string
    flash: { badge: string; title: string; text: string; was: string; quote: string }
    offers: PriceOffer[]
    maintenance: { label: string; title: string; text: string; then: string; perMonth: string; points: string[] }
    factorsTitle: string
    factors: string[]
    includedTitle: string
    included: string[]
    vat: string
  }
  footer: { rights: string; tagline: string; navTitle: string; followTitle: string; legal: string; privacy: string; back: string }
}

const fr: Content = {
  nav: { approach: 'Approche', services: 'Services', ai: 'IA', pricing: 'Tarifs', projects: 'Réalisations', experience: 'Parcours', contact: 'Contact', cta: 'Me contacter', call: "M'appeler", write: "M'écrire", backToTop: 'Revenir en haut', swipeHint: 'Faites glisser pour voir la suite →', menu: 'Menu' },
  hero: {
    hello: 'Bonjour, je suis Bilal, développeur freelance',
    badge: 'Disponible partout en France, à distance ou sur site',
    title: 'Votre site professionnel,',
    highlight: 'clé en main, dès\u00a0{price}.',
    subtitle:
      "Site vitrine, boutique en ligne ou application : je m'occupe de tout, de la maquette à la mise en ligne. Pour les indépendants, TPE et PME, partout en France.",
    points: ['Devis gratuit sous 24 h', 'Prix fixe, annoncé avant de commencer', 'Adapté au mobile et visible sur Google', 'Un seul interlocuteur, du début à la fin'],
    flash: 'Offre flash : −{n}\u00a0% pour mes premiers clients',
    ctaPrimary: 'Demander mon devis gratuit',
    ctaSecondary: 'Voir mes réalisations',
    stats: [
      { value: '6+', label: "années d'expérience" },
      { value: '24 h', label: 'pour vous répondre, au maximum' },
      { value: '−{n}\u00a0%', label: 'pour mes premiers clients' },
    ],
  },
  approach: {
    title: 'Pourquoi travailler avec moi',
    intro: [
      "Avec l'IA, créer soi-même son site ou ses outils n'a jamais semblé aussi accessible. Pourtant, beaucoup se retrouvent bloqués à une étape clé, ou obtiennent un résultat générique qui ne reflète ni leur métier ni leur savoir-faire. Et un système qui fonctionne aujourd'hui peut se mettre à casser dès la première modification.",
      "Mon rôle : prendre le relais avec l'expertise d'un développeur expérimenté, pour construire des outils qui vous ressemblent, qui mettent en valeur votre cœur d'activité et qui restent solides dans le temps.",
    ],
    items: [
      {
        icon: 'palette',
        title: 'Une identité qui vous ressemble',
        description:
          "Agencement, design et palette de couleurs pensés pour votre métier : l'essentiel se voit en un coup d'œil, et l'image reflète la nature de vos prestations.",
      },
      {
        icon: 'search',
        title: 'Visible sur Google',
        description:
          'Référencement naturel intégré dès la conception (structure, performances, contenus) pour que vos futurs clients vous trouvent.',
      },
      {
        icon: 'blocks',
        title: 'Solide et évolutif',
        description:
          'Un code structuré, testé et documenté : votre site et vos outils évoluent avec votre activité, sans tout casser à chaque modification.',
      },
      {
        icon: 'shield',
        title: 'Sécurisé et conforme',
        description:
          'Bonnes pratiques de sécurité et protection des données. Je vous accompagne sur les obligations du web : RGPD, mentions légales, cookies.',
      },
      {
        icon: 'zap',
        title: 'Rapide, du simple au complexe',
        description:
          "Du site vitrine à l'application métier sur mesure, des délais de réalisation courts grâce à des méthodes et des outils éprouvés.",
      },
      {
        icon: 'handshake',
        title: 'Un accompagnement de proximité',
        description:
          'Un interlocuteur unique et réactif, avec une réponse sous 24 h, qui prend le temps de comprendre votre activité et vous accompagne dans la durée.',
      },
    ],
    processTitle: 'Un accompagnement complet, de la maquette à la livraison',
    processSubtitle: "Vous n'avez rien à gérer seul : je vous guide à chaque étape, avec un seul interlocuteur du premier appel à la mise en ligne, et après.",
    process: [
      { step: 'Échange', detail: 'Un premier appel gratuit pour comprendre votre activité, vos clients et vos objectifs.' },
      { step: 'Maquette', detail: 'Une maquette de votre site à valider ensemble avant la moindre ligne de code.' },
      { step: 'Réalisation', detail: 'Développement avec des points réguliers : vous voyez votre site avancer.' },
      { step: 'Mise en ligne', detail: 'Nom de domaine, hébergement, référencement Google : je m\'occupe de tout.' },
      { step: 'Suivi', detail: 'Prise en main, ajustements et conseils après la livraison.' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'Du premier site vitrine aux outils sur mesure : une offre pensée pour les indépendants, TPE et PME.',
    audienceTitle: 'Pour qui ?',
    audience: [
      {
        icon: 'user',
        title: 'Auto-entrepreneurs & indépendants',
        description: 'Lancer votre activité avec un site professionnel, rapide à mettre en ligne et facile à faire évoluer.',
      },
      {
        icon: 'store',
        title: 'TPE : artisans, commerçants, restaurants',
        description: 'Être trouvé par les clients près de chez vous, présenter vos prestations, vendre en ligne.',
      },
      {
        icon: 'building',
        title: 'PME',
        description: 'Moderniser vos outils, automatiser vos tâches répétitives et gagner du temps au quotidien.',
      },
    ],
    items: [
      {
        icon: 'sparkles',
        title: 'Sites vitrines',
        description:
          'Un site professionnel qui présente votre activité, rassure vos clients et vous fait trouver sur Google.',
        points: ['Design à votre image', 'Référencement local et SEO', 'Adapté au mobile', 'Hébergement à coût réduit'],
      },
      {
        icon: 'cart',
        title: 'Boutiques en ligne (e‑commerce)',
        description:
          'Vendez vos produits ou réservez vos prestations en ligne : catalogue, paiement sécurisé et gestion simple des commandes.',
        points: ['Paiement sécurisé (Stripe, PayPal…)', 'Gestion des produits et des stocks', 'Click & collect, réservation en ligne'],
      },
      {
        icon: 'globe',
        title: 'Applications web',
        description: 'Outils de gestion, espaces clients, tableaux de bord et API robustes, adaptés à votre façon de travailler.',
        points: ['Vue.js / React', 'Spring Boot, FastAPI, Node.js', 'Authentification & sécurité'],
      },
      {
        icon: 'smartphone',
        title: 'Applications mobiles & desktop',
        description:
          'Applications installables sur smartphone, utilisables hors-ligne, et logiciels Windows, macOS et Linux livrés en un seul fichier.',
        points: ['Progressive Web Apps (PWA)', 'Mode hors-ligne', 'Logiciels prêts à l\'emploi'],
      },
      {
        icon: 'bot',
        title: 'Agents IA & automatisation',
        description:
          "Mise en place d'agents IA intégrés à vos outils et automatisation de vos processus de bout en bout : des réponses pertinentes, rapides et maîtrisées en coût.",
        points: [
          "Conception d'agents IA sur mesure",
          'Optimisation des tokens et des coûts',
          'Pertinence et rapidité des réponses',
          'Automatisation des systèmes de bout en bout',
        ],
        featured: true,
      },
      {
        icon: 'compass',
        title: 'Conseil & expertise',
        description: "Architecture, qualité logicielle et industrialisation de vos projets.",
        points: ['Architecture & audit de code', 'Tests, CI/CD, Docker, Kubernetes', 'Revue de code & mentorat'],
      },
    ],
  },
  projects: {
    title: 'Réalisations',
    subtitle: 'Un site réalisé pour une professionnelle, et une sélection de projets personnels conçus avec les mêmes exigences.',
    viewProject: 'Voir le site',
    shotLabel: 'Afficher la capture',
    items: [
      {
        title: 'Pauline Charlot, réflexologue',
        cover: '#C9D3C6',
        icon: 'globe',
        type: 'Site vitrine',
        images: [
          { src: 'realisations/pauline-charlot.webp', alt: "Page d'accueil du site de Pauline Charlot" },
          { src: 'realisations/pauline-charlot-tarifs.webp', alt: 'Section des soins et tarifs du site de Pauline Charlot' },
        ],
        link: 'https://pauline-charlot-reflexologue.fr/',
        description:
          "Site vitrine d'une réflexologue installée à Périgny, près de La Rochelle : présentation de la pratique, des séances et des tarifs, avec réservation en ligne.",
        highlights: [
          'Design sur mesure, sobre et apaisant, adapté au mobile',
          'Réservation en ligne et appel en un clic',
          'Référencement local (Périgny, La Rochelle), domaine et hébergement au nom de la cliente',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'SEO local', 'Données structurées'],
      },
      {
        title: 'Groot',
        cover: '#CDD3C4',
        icon: 'trees',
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
        cover: '#D2B48F',
        icon: 'gamepad',
        type: 'Application web',
        description:
          'Plateforme communautaire de critiques de jeux vidéo : notes, backlog, abonnements entre joueurs, forum, articles et calendrier des sorties.',
        highlights: ["Intégration de l'API IGDB", 'API REST entièrement documentée', 'Couverture de tests ≥ 80 %, 0 code smell'],
        stack: ['Spring Boot', 'PostgreSQL', 'Vue 3', 'Pinia', 'Docker', 'Kubernetes'],
      },
      {
        title: 'Picsou',
        cover: '#E6D5BF',
        icon: 'piggy',
        type: 'Application web',
        description:
          'Gestion budgétaire personnelle : revenus, charges fixes et variables, projection du reste à vivre sur les mois à venir.',
        highlights: ['Déploiement GitOps sur Kubernetes (ArgoCD)', 'Tests de bout en bout Playwright', 'Seuils de couverture bloquants en CI'],
        stack: ['Spring Boot 4', 'Java 21', 'PostgreSQL', 'Vue 3', 'Vuetify', 'ArgoCD'],
      },
      {
        title: "Socle d'applications",
        cover: '#B98A5E',
        icon: 'layers',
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
        period: "2020 — aujourd'hui",
        role: 'Développeur logiciel',
        company: 'Entreprise (à compléter)',
        description: "Conception et développement d'applications, participation aux choix d'architecture, encadrement technique.",
      },
    ],
  },
  contact: {
    title: 'Un projet en tête ?',
    subtitle: 'Parlez-moi de votre besoin, par téléphone ou par email : je vous réponds sous 24 h avec une première estimation, sans engagement.',
    emailLabel: 'Écrivez-moi :',
    phoneLabel: 'Appelez-moi :',
    cta: 'Envoyer un email',
    call: "M'appeler",
    mailSubject: 'Demande de devis',
    mailBody: 'Bonjour Bilal,\n\nVoici mon projet :\n\n',
    area: "J'interviens partout en France, à distance ou sur site. Basé en Charente-Maritime, je me déplace aussi chez vous à La Rochelle, Périgny, Aytré, Angoulins, Châtelaillon-Plage, Rochefort et alentours.",
  },
  ai: {
    title: 'Agents IA & automatisation',
    subtitle:
      "L'IA est utile quand elle est fiable, rapide et maîtrisée en coût. Je conçois des agents et des automatisations qui s'intègrent à vos outils et travaillent pour vous, de bout en bout.",
    items: [
      {
        icon: 'bot',
        title: 'Agents IA sur mesure',
        description:
          "Des assistants capables de comprendre une demande, d'utiliser vos outils (API, bases de données, emails, documents) et d'agir. Un seul agent ou plusieurs qui collaborent, selon le besoin.",
      },
      {
        icon: 'coins',
        title: 'Optimisation des tokens',
        description:
          "Moins de tokens consommés, c'est une facture plus légère et des réponses plus rapides : le bon modèle pour chaque tâche, mise en cache des prompts, contexte réduit à l'essentiel, traitements par lots.",
      },
      {
        icon: 'target',
        title: 'Des réponses pertinentes',
        description:
          'Des réponses fondées sur vos propres documents (RAG), des consignes précises, des garde-fous et des jeux de tests pour mesurer la qualité avant la mise en production.',
      },
      {
        icon: 'workflow',
        title: 'Automatisation de bout en bout',
        description:
          'Les tâches répétitives disparaissent : traitement de documents, synchronisation entre vos outils, rapports, notifications. Des systèmes surveillés, documentés et faciles à faire évoluer.',
      },
    ],
    pipelineTitle: 'Exemple : un agent qui traite vos demandes',
    pipeline: [
      { step: 'comprendre', detail: 'modèle léger, rapide et économique' },
      { step: 'rechercher', detail: 'dans vos documents (RAG)' },
      { step: 'agir', detail: 'API, email, base de données' },
      { step: 'vérifier', detail: 'garde-fous et tests' },
    ],
    cta: 'Parlons de votre projet IA',
  },
  pricing: {
    title: 'Tarifs',
    subtitle: 'Des tarifs clairs, adaptés aux petites structures : un prix global pour l\'ensemble de la prestation, de la maquette à la mise en ligne, toujours annoncé avant de commencer.',
    from: 'À partir de',
    onQuote: 'Sur devis',
    popular: 'Le plus demandé',
    flash: {
      badge: 'Offre flash',
      title: '−{n}\u00a0% sur toutes les offres pour mes premiers clients',
      text: 'Pour lancer mon activité, je réserve une remise de {n}\u00a0% à mes premiers clients, sur chacune des quatre offres ci-dessous, devis sur mesure compris.',
      was: 'au lieu de',
      quote: '−{n}\u00a0% sur le devis',
    },
    offers: [
      {
        icon: 'zap',
        title: 'Intervention ponctuelle / conseil',
        price: 'small',
        description: 'Une correction, une évolution ou un conseil sur votre site, vos outils ou votre projet numérique.',
        points: ['Correction de bug', 'Mise à jour de contenu ou de design', 'Conseil et avis technique'],
      },
      {
        icon: 'sparkles',
        title: 'Site vitrine',
        price: 'showcase',
        description: 'Un site professionnel pour présenter votre activité et être trouvé sur Google.',
        points: ["Jusqu'à 5 pages", 'Maquette validée avec vous', 'Design à votre image, adapté au mobile', 'Référencement local et SEO', 'Formulaire de contact et mentions légales', 'Mise en place du nom de domaine et de l\'hébergement', 'En ligne en 1 semaine environ'],
        featured: true,
      },
      {
        icon: 'cart',
        title: 'Boutique en ligne',
        price: 'shop',
        description: 'Vendre vos produits ou prendre des réservations en ligne, simplement.',
        points: ['Catalogue produits', 'Paiement sécurisé', 'Gestion des commandes et des stocks', 'Click & collect ou réservation', 'Mise en place du nom de domaine et de l\'hébergement', 'En ligne en 2 à 3 semaines'],
      },
      {
        icon: 'bot',
        title: 'Application, agent IA & automatisation',
        description: 'Un outil sur mesure, une application web ou mobile, ou un agent IA intégré à vos outils.',
        points: ['Étude de votre besoin', 'Chiffrage détaillé et gratuit', 'Livraison par étapes'],
      },
    ],
    maintenance: {
      label: 'Après la mise en ligne',
      title: 'Maintenance et formation offertes pendant {m} mois',
      text: 'Je vous forme à la gestion de votre site et je veille à son bon fonctionnement. Ensuite, si vous le souhaitez, je continue de m\'en occuper pour vous.',
      then: 'puis, si vous le souhaitez',
      perMonth: '/ mois',
      points: ['Formation à la prise en main de votre site', 'Mises à jour et sécurité', 'Sauvegardes et surveillance', 'Petites modifications de contenu', 'Renouvellement du domaine et de l\'hébergement suivi pour vous', 'Sans engagement, résiliable à tout moment'],
    },
    factorsTitle: 'Ce qui fait varier le prix',
    factors: [
      'L\'ampleur et la complexité technique du projet',
      'Le niveau d\'expertise requis (architecture, sécurité, agents IA…)',
      'Les délais souhaités',
      'Le suivi et la maintenance après livraison',
    ],
    includedTitle: 'Dans tous les cas',
    included: [
      'Accompagnement complet, de la maquette à la mise en ligne',
      'Devis gratuit et détaillé sous 24 h',
      'Prix validé ensemble avant le moindre travail',
      'Un prix global et fixe : pas de facturation à l\'heure',
      'Nom de domaine et hébergement à votre nom : je m\'occupe de toute la mise en place',
      'Paiement en 3, 4 ou 12 fois, ou comptant avec seulement 10\u00a0% d\'acompte',
      'Rédaction de vos textes possible, et photos libres de droits sélectionnées si besoin',
      'Pas de frais cachés',
    ],
    vat: 'TVA non applicable, art. 293 B du CGI.',
  },
  footer: { rights: 'Tous droits réservés.', tagline: 'Construisons ensemble votre projet.', navTitle: 'Navigation', followTitle: 'Me suivre', legal: 'Mentions légales', privacy: 'Confidentialité', back: 'Retour à l\'accueil' },
}

const en: Content = {
  nav: { approach: 'Approach', services: 'Services', ai: 'AI', pricing: 'Pricing', projects: 'Work', experience: 'Background', contact: 'Contact', cta: 'Contact me', call: 'Call me', write: 'Email me', backToTop: 'Back to top', swipeHint: 'Swipe to see more →', menu: 'Menu' },
  hero: {
    hello: "Hello, I'm Bilal, freelance developer",
    badge: 'Available across France, remotely or on site',
    title: 'Your professional website,',
    highlight: 'done for you, from\u00a0{price}.',
    subtitle:
      'Showcase website, online store or app: I handle everything, from mockup to launch. For freelancers and small businesses, anywhere in France.',
    points: ['Free quote within 24 hours', 'Fixed price, agreed before any work', 'Mobile-friendly and found on Google', 'One point of contact, start to finish'],
    flash: 'Flash offer: {n}% off for my first clients',
    ctaPrimary: 'Get my free quote',
    ctaSecondary: 'See my work',
    stats: [
      { value: '6+', label: 'years of experience' },
      { value: '24 h', label: 'to get back to you, at most' },
      { value: '-{n}%', label: 'for my first clients' },
    ],
  },
  approach: {
    title: 'Why work with me',
    intro: [
      'With AI, building your own website or tools has never seemed so accessible. Yet many people get stuck at a key step, or end up with a generic result that reflects neither their trade nor their expertise. And a system that works today can start breaking at the very first change.',
      'My role: take over with the expertise of an experienced developer, to build tools that look like you, showcase your core business and stay solid over time.',
    ],
    items: [
      {
        icon: 'palette',
        title: 'An identity that fits you',
        description:
          'Layout, design and color palette tailored to your trade: the essentials are visible at a glance, and the look reflects the nature of your services.',
      },
      {
        icon: 'search',
        title: 'Found on Google',
        description:
          'SEO built in from the start (structure, performance, content) so your future clients can find you.',
      },
      {
        icon: 'blocks',
        title: 'Solid and scalable',
        description:
          'Structured, tested and documented code: your website and tools grow with your business without breaking at every change.',
      },
      {
        icon: 'shield',
        title: 'Secure and compliant',
        description:
          'Security best practices and data protection. I guide you through web obligations: GDPR, legal notices, cookies.',
      },
      {
        icon: 'zap',
        title: 'Fast, from simple to complex',
        description:
          'From a showcase website to a custom business application, short delivery times thanks to proven methods and tools.',
      },
      {
        icon: 'handshake',
        title: 'Close, personal support',
        description:
          'A single, responsive point of contact, with a reply within 24 hours, who takes the time to understand your business and supports you over time.',
      },
    ],
    processTitle: 'End-to-end support, from mockup to delivery',
    processSubtitle: 'You never have to figure it out alone: I guide you through every step, as your single point of contact from the first call to launch, and beyond.',
    process: [
      { step: 'Discovery', detail: 'A free first call to understand your business, your customers and your goals.' },
      { step: 'Mockup', detail: 'A mockup of your website to approve together before any code is written.' },
      { step: 'Build', detail: 'Development with regular check-ins: you see your website take shape.' },
      { step: 'Launch', detail: 'Domain name, hosting, Google listing: I take care of everything.' },
      { step: 'Follow-up', detail: 'Hand-over, adjustments and advice after delivery.' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'From a first showcase website to custom tools: an offer designed for freelancers and small businesses.',
    audienceTitle: 'Who is it for?',
    audience: [
      {
        icon: 'user',
        title: 'Freelancers & sole traders',
        description: 'Launch your business with a professional website, quick to put online and easy to grow.',
      },
      {
        icon: 'store',
        title: 'Small businesses: crafts, shops, restaurants',
        description: 'Get found by local customers, present your services, sell online.',
      },
      {
        icon: 'building',
        title: 'SMEs',
        description: 'Modernize your tools, automate repetitive tasks and save time every day.',
      },
    ],
    items: [
      {
        icon: 'sparkles',
        title: 'Showcase websites',
        description: 'A professional website that presents your business, reassures your customers and gets you found on Google.',
        points: ['Design that reflects you', 'Local SEO', 'Mobile-friendly', 'Low-cost hosting'],
      },
      {
        icon: 'cart',
        title: 'Online stores (e‑commerce)',
        description: 'Sell your products or take bookings online: catalog, secure payment and simple order management.',
        points: ['Secure payment (Stripe, PayPal…)', 'Product and stock management', 'Click & collect, online booking'],
      },
      {
        icon: 'globe',
        title: 'Web applications',
        description: 'Management tools, customer portals, dashboards and robust APIs, built around the way you work.',
        points: ['Vue.js / React', 'Spring Boot, FastAPI, Node.js', 'Authentication & security'],
      },
      {
        icon: 'smartphone',
        title: 'Mobile & desktop applications',
        description: 'Apps installed on smartphones that work offline, and Windows, macOS and Linux software shipped as a single file.',
        points: ['Progressive Web Apps (PWA)', 'Offline support', 'Ready-to-use software'],
      },
      {
        icon: 'bot',
        title: 'AI agents & automation',
        description:
          'AI agents built into your tools and end-to-end automation of your processes: relevant, fast and cost-controlled answers.',
        points: [
          'Custom AI agent design',
          'Token and cost optimization',
          'Answer relevance and speed',
          'End-to-end system automation',
        ],
        featured: true,
      },
      {
        icon: 'compass',
        title: 'Consulting & expertise',
        description: 'Architecture, software quality and project industrialization.',
        points: ['Architecture & code audits', 'Testing, CI/CD, Docker, Kubernetes', 'Code review & mentoring'],
      },
    ],
  },
  projects: {
    title: 'Selected work',
    subtitle: 'A website built for a local practitioner, and a selection of personal projects built to the same standards.',
    viewProject: 'Visit the site',
    shotLabel: 'Show screenshot',
    items: [
      {
        title: 'Pauline Charlot, reflexologist',
        cover: '#C9D3C6',
        icon: 'globe',
        type: 'Showcase website',
        images: [
          { src: 'realisations/pauline-charlot.webp', alt: "Home page of Pauline Charlot's website" },
          { src: 'realisations/pauline-charlot-tarifs.webp', alt: "Treatments and prices section of Pauline Charlot's website" },
        ],
        link: 'https://pauline-charlot-reflexologue.fr/',
        description:
          'Showcase website for a reflexologist based in Périgny, near La Rochelle: her practice, sessions and prices, with online booking.',
        highlights: [
          'Custom, calm design, mobile-friendly',
          'Online booking and one-tap calling',
          'Local SEO (Périgny, La Rochelle), domain and hosting in her own name',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Local SEO', 'Structured data'],
      },
      {
        title: 'Groot',
        cover: '#CDD3C4',
        icon: 'trees',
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
        cover: '#D2B48F',
        icon: 'gamepad',
        type: 'Web application',
        description:
          'Community platform for video game reviews: ratings, backlog, following other players, forum, editorial articles and release calendar.',
        highlights: ['IGDB API integration', 'Fully documented REST API', 'Test coverage ≥ 80%, zero code smells'],
        stack: ['Spring Boot', 'PostgreSQL', 'Vue 3', 'Pinia', 'Docker', 'Kubernetes'],
      },
      {
        title: 'Picsou',
        cover: '#E6D5BF',
        icon: 'piggy',
        type: 'Web application',
        description:
          'Personal budgeting: income, fixed and variable expenses, and a projection of the remaining budget over the coming months.',
        highlights: ['GitOps deployment on Kubernetes (ArgoCD)', 'Playwright end-to-end tests', 'Blocking coverage thresholds in CI'],
        stack: ['Spring Boot 4', 'Java 21', 'PostgreSQL', 'Vue 3', 'Vuetify', 'ArgoCD'],
      },
      {
        title: 'Application foundation',
        cover: '#B98A5E',
        icon: 'layers',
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
        period: '2020 — present',
        role: 'Software developer',
        company: 'Company (to be completed)',
        description: 'Designed and developed applications, contributed to architecture decisions, technical leadership.',
      },
    ],
  },
  contact: {
    title: 'Have a project in mind?',
    subtitle: "Tell me about your needs, by phone or email: I'll get back to you within 24 hours with a first estimate, no strings attached.",
    emailLabel: 'Write to me:',
    phoneLabel: 'Call me:',
    cta: 'Send an email',
    call: 'Call me',
    mailSubject: 'Quote request',
    mailBody: 'Hello Bilal,\n\nHere is my project:\n\n',
    area: 'I work with clients anywhere in France and abroad, remotely or on site. Based in Charente-Maritime, I can also meet you in person in La Rochelle, Périgny, Aytré, Angoulins, Châtelaillon-Plage, Rochefort and nearby.',
  },
  ai: {
    title: 'AI agents & automation',
    subtitle:
      'AI is useful when it is reliable, fast and cost-controlled. I build agents and automations that plug into your tools and work for you, end to end.',
    items: [
      {
        icon: 'bot',
        title: 'Custom AI agents',
        description:
          'Assistants that understand a request, use your tools (APIs, databases, email, documents) and take action. A single agent or several working together, depending on the need.',
      },
      {
        icon: 'coins',
        title: 'Token optimization',
        description:
          'Fewer tokens means a lighter bill and faster answers: the right model for each task, prompt caching, context trimmed to what matters, batch processing.',
      },
      {
        icon: 'target',
        title: 'Relevant answers',
        description:
          'Answers grounded in your own documents (RAG), precise instructions, guardrails and test sets to measure quality before going to production.',
      },
      {
        icon: 'workflow',
        title: 'End-to-end automation',
        description:
          'Repetitive tasks disappear: document processing, syncing your tools, reports, notifications. Systems that are monitored, documented and easy to evolve.',
      },
    ],
    pipelineTitle: 'Example: an agent that handles your requests',
    pipeline: [
      { step: 'understand', detail: 'light, fast, low-cost model' },
      { step: 'search', detail: 'in your documents (RAG)' },
      { step: 'act', detail: 'API, email, database' },
      { step: 'check', detail: 'guardrails and tests' },
    ],
    cta: "Let's talk about your AI project",
  },
  pricing: {
    title: 'Pricing',
    subtitle: 'Clear prices suited to small businesses: one all-in price for the whole job, from mockup to launch, always agreed before any work starts.',
    from: 'From',
    onQuote: 'Custom quote',
    popular: 'Most popular',
    flash: {
      badge: 'Flash offer',
      title: '{n}% off every offer for my first clients',
      text: 'To launch my business, my first clients get {n}% off each of the four offers below, custom quotes included.',
      was: 'instead of',
      quote: '{n}% off the quote',
    },
    offers: [
      {
        icon: 'zap',
        title: 'One-off job / advice',
        price: 'small',
        description: 'A fix, an improvement or advice on your website, your tools or your digital project.',
        points: ['Bug fix', 'Content or design update', 'Technical advice and review'],
      },
      {
        icon: 'sparkles',
        title: 'Showcase website',
        price: 'showcase',
        description: 'A professional website to present your business and get found on Google.',
        points: ['Up to 5 pages', 'Mockup approved with you', 'Design that reflects you, mobile-friendly', 'Local SEO', 'Contact form and legal notice', 'Domain name and hosting setup', 'Live in about 1 week'],
        featured: true,
      },
      {
        icon: 'cart',
        title: 'Online store',
        price: 'shop',
        description: 'Sell your products or take bookings online, simply.',
        points: ['Product catalog', 'Secure payment', 'Order and stock management', 'Click & collect or booking', 'Domain name and hosting setup', 'Live in 2 to 3 weeks'],
      },
      {
        icon: 'bot',
        title: 'Application, AI agent & automation',
        description: 'A custom tool, a web or mobile app, or an AI agent built into your tools.',
        points: ['Needs analysis', 'Free, detailed estimate', 'Delivered in stages'],
      },
    ],
    maintenance: {
      label: 'After launch',
      title: 'Maintenance and training free for {m} months',
      text: 'I train you to manage your website and make sure it keeps running smoothly. After that, if you wish, I keep looking after it for you.',
      then: 'then, if you wish',
      perMonth: '/ month',
      points: ['Training to manage your website', 'Updates and security', 'Backups and monitoring', 'Small content changes', 'Domain and hosting renewals tracked for you', 'No commitment, cancel anytime'],
    },
    factorsTitle: 'What the price depends on',
    factors: [
      'The scope and technical complexity of the project',
      'The expertise required (architecture, security, AI agents…)',
      'Your deadlines',
      'Follow-up and maintenance after delivery',
    ],
    includedTitle: 'Always included',
    included: [
      'End-to-end support, from mockup to launch',
      'Free, detailed quote within 24 hours',
      'Price agreed together before any work starts',
      'One fixed, all-in price: no hourly billing',
      'Domain name and hosting in your name: I handle the whole setup',
      'Pay in 3, 4 or 12 instalments, or upfront with only a 10\u00a0% deposit',
      'I can write your copy, and pick royalty-free photos if needed',
      'No hidden fees',
    ],
    vat: 'VAT not applicable, article 293 B of the French tax code.',
  },
  footer: { rights: 'All rights reserved.', tagline: "Let's build your project together.", navTitle: 'Navigation', followTitle: 'Follow me', legal: 'Legal notice', privacy: 'Privacy', back: 'Back to home' },
}

export const content: Record<Lang, Content> = { fr, en }
