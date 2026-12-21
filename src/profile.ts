// Informations personnelles, communes aux deux langues.
// TODO : remplacez les valeurs ci-dessous par les vôtres.
export const profile = {
  name: 'Bilal Belmokhtar',
  initials: 'BB',
  email: 'contact@bilal-belmokhtar.fr',
  // Téléphone : affiché tel quel, et au format international pour les liens « tel: »
  phone: '06 51 82 61 79',
  phoneIntl: '+33651826179',
  location: 'Charente-Maritime, France',
  // Zone d'intervention (référencement local)
  region: 'Charente-Maritime',
  cities: ['La Rochelle', 'Périgny', 'Aytré', 'Angoulins', 'Châtelaillon-Plage', 'Rochefort'],
  // Adresse publique du site (sans le chemin de base) : sert aux liens canoniques,
  // au sitemap et aux aperçus sur les réseaux sociaux.
  siteOrigin: 'https://bilal-belmokhtar.fr',
  // Code de vérification Google Search Console (balise meta « google-site-verification »).
  googleSiteVerification: '', // TODO : à coller depuis Search Console
  // Informations légales de l'entreprise (mentions légales).
  // Laissez une valeur vide tant qu'elle n'est pas connue : elle s'affichera « à compléter ».
  legal: {
    status: 'Entrepreneur individuel (EI), régime de la micro-entreprise',
    statusEn: 'Sole proprietorship (French "micro-entreprise" scheme)',
    siren: '134 191 337',
    siret: '', // TODO : n° SIRET (SIREN + 5 chiffres), sur l'avis de situation Sirene de l'INSEE
    address: '', // TODO : adresse professionnelle (ou de domiciliation)
    phone: '06 51 82 61 79',
    mediator: '', // TODO : nom et site du médiateur de la consommation choisi
  },
  // Prix de lancement « à partir de » d'une prestation complète (en euros, TVA non applicable)
  prices: { small: 150, showcase: 400, shop: 1250 },
  // Offre flash de lancement : remise en % appliquée aux premiers clients, sur toutes les offres
  flashDiscount: 20,
  // Maintenance + formation : offertes les premiers mois, puis abonnement mensuel facultatif
  maintenance: { freeMonths: 3, monthly: 15 },
  links: {
    github: 'https://github.com/bilal-belmokhtar',
    linkedin: 'https://www.linkedin.com/in/', // TODO
    malt: '', // TODO (laisser vide pour masquer)
  },
  // Compétences, regroupées par catégorie (affichées telles quelles).
  skills: {
    Backend: ['Java 21', 'Spring Boot', 'Python', 'FastAPI', 'Node.js', 'REST / OpenAPI'],
    Frontend: ['Vue 3', 'Vuetify', 'Pinia', 'React', 'TypeScript', 'Vite', 'PWA'],
    Desktop: ['jpackage / jlink', 'NiceGUI', 'pywebview'],
    Data: ['PostgreSQL', 'Flyway', 'Excel / openpyxl'],
    DevOps: ['Docker', 'Kubernetes (K3s)', 'ArgoCD / GitOps', 'GitHub Actions', 'SonarQube'],
    Tests: ['JUnit', 'Vitest', 'Playwright', 'pytest'],
    'IA / AI': ['LLM agents', 'Multi-agents', 'RAG', 'Prompt caching', 'Tool use', 'Claude API', 'Workflows'],
  } as Record<string, string[]>,
}
