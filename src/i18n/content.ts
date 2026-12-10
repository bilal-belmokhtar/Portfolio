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
    highlight: 'fiables, rapides et sur mesure.',
    subtitle:
      "Développeur depuis 6 ans, j'accompagne entreprises et indépendants de l'idée à la mise en production : applications web, mobile et desktop, sites vitrines, conseil et expertise technique.",
    ctaPrimary: 'Discutons de votre projet',
    ctaSecondary: 'Voir mes réalisations',
    stats: [
      { value: '6+', label: "années d'expérience" },
      { value: '4', label: 'types de plateformes' },
      { value: '100 %', label: 'sur mesure' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'Une offre complète pour donner vie à vos projets numériques.',
    items: [
      {
        icon: '🌐',
        title: 'Applications web',
        description: 'Applications métier, SaaS, tableaux de bord et API performantes.',
        points: ['React / Next.js', 'Back-end & API', 'Responsive & accessible'],
      },
      {
        icon: '📱',
        title: 'Applications mobiles',
        description: 'Applications iOS et Android multiplateformes, du prototype à la publication.',
        points: ['React Native / Flutter', 'Publication sur les stores', 'Mode hors-ligne'],
      },
      {
        icon: '🖥️',
        title: 'Applications desktop',
        description: 'Logiciels Windows, macOS et Linux modernes, connectés à vos outils.',
        points: ['Electron / Tauri / .NET', 'Intégration système', 'Mises à jour automatiques'],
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
        description: "Audit de code, choix d'architecture, accompagnement d'équipes techniques.",
        points: ['Audit & recommandations', 'Architecture logicielle', 'Revue de code & mentorat'],
      },
    ],
  },
  projects: {
    title: 'Réalisations',
    subtitle: 'Quelques projets représentatifs de mon travail.',
    viewProject: 'Voir le projet',
    // TODO : remplacez ces exemples par vos vrais projets.
    items: [
      {
        title: 'Plateforme de gestion interne',
        type: 'Application web',
        description: "Exemple — Application métier pour digitaliser les processus d'une PME : suivi des commandes, tableaux de bord, gestion des droits.",
        stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      },
      {
        title: 'Application de réservation',
        type: 'Application mobile',
        description: 'Exemple — Application iOS/Android de prise de rendez-vous avec notifications et paiement en ligne.',
        stack: ['React Native', 'Firebase', 'Stripe'],
      },
      {
        title: 'Outil de production',
        type: 'Application desktop',
        description: "Exemple — Logiciel desktop connecté à des équipements industriels pour le suivi qualité en temps réel.",
        stack: ['.NET', 'WPF', 'SQL Server'],
      },
    ],
  },
  experience: {
    title: 'Parcours',
    subtitle: "6 ans d'expérience dans le développement logiciel.",
    skillsTitle: 'Compétences',
    // TODO : renseignez votre véritable parcours.
    items: [
      {
        period: '2026 — aujourd\'hui',
        role: 'Développeur freelance',
        company: 'Indépendant',
        description: 'Création d\'applications web, mobile et desktop, sites vitrines, conseil et expertise.',
      },
      {
        period: '2020 — 2026',
        role: 'Développeur logiciel',
        company: 'Entreprise (à compléter)',
        description: 'Conception et développement d\'applications, participation aux choix d\'architecture, encadrement technique.',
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
    highlight: 'reliable, fast and tailor-made.',
    subtitle:
      'A developer for 6 years, I help companies and independents go from idea to production: web, mobile and desktop applications, showcase websites, consulting and technical expertise.',
    ctaPrimary: "Let's talk about your project",
    ctaSecondary: 'See my work',
    stats: [
      { value: '6+', label: 'years of experience' },
      { value: '4', label: 'platform types' },
      { value: '100%', label: 'tailor-made' },
    ],
  },
  services: {
    title: 'Services',
    subtitle: 'A complete offer to bring your digital projects to life.',
    items: [
      {
        icon: '🌐',
        title: 'Web applications',
        description: 'Business apps, SaaS, dashboards and high-performance APIs.',
        points: ['React / Next.js', 'Back-end & APIs', 'Responsive & accessible'],
      },
      {
        icon: '📱',
        title: 'Mobile applications',
        description: 'Cross-platform iOS and Android apps, from prototype to store release.',
        points: ['React Native / Flutter', 'App Store & Play Store', 'Offline support'],
      },
      {
        icon: '🖥️',
        title: 'Desktop applications',
        description: 'Modern Windows, macOS and Linux software, connected to your tools.',
        points: ['Electron / Tauri / .NET', 'System integration', 'Auto-updates'],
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
        description: 'Code audits, architecture choices, support for technical teams.',
        points: ['Audit & recommendations', 'Software architecture', 'Code review & mentoring'],
      },
    ],
  },
  projects: {
    title: 'Selected work',
    subtitle: 'A few projects representative of my work.',
    viewProject: 'View project',
    items: [
      {
        title: 'Internal management platform',
        type: 'Web application',
        description: "Example — Business application digitizing an SME's processes: order tracking, dashboards, access management.",
        stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      },
      {
        title: 'Booking app',
        type: 'Mobile application',
        description: 'Example — iOS/Android appointment booking app with notifications and online payment.',
        stack: ['React Native', 'Firebase', 'Stripe'],
      },
      {
        title: 'Production tool',
        type: 'Desktop application',
        description: 'Example — Desktop software connected to industrial equipment for real-time quality monitoring.',
        stack: ['.NET', 'WPF', 'SQL Server'],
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
