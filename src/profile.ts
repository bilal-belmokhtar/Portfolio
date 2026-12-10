// Informations personnelles, communes aux deux langues.
// TODO : remplacez les valeurs ci-dessous par les vôtres.
export const profile = {
  name: 'Bilal Belmokhtar',
  initials: 'BB',
  email: 'contact@example.com', // TODO : votre adresse pro
  location: 'France',
  links: {
    github: 'https://github.com/bilal-belmokhtar',
    linkedin: 'https://www.linkedin.com/in/', // TODO
    malt: '', // TODO (laisser vide pour masquer)
  },
  // Compétences, regroupées par catégorie (affichées telles quelles).
  skills: {
    Frontend: ['React', 'TypeScript', 'Next.js', 'HTML / CSS', 'Tailwind'],
    Mobile: ['React Native', 'Flutter'],
    Desktop: ['Electron', 'Tauri', '.NET / WPF'],
    Backend: ['Node.js', 'C# / ASP.NET', 'Python', 'REST / GraphQL'],
    'Data & DevOps': ['PostgreSQL', 'MongoDB', 'Docker', 'CI/CD', 'Cloud (Azure / AWS)'],
  } as Record<string, string[]>,
}
