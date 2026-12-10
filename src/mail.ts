import { profile } from './profile'

// Lien « mailto: » qui ouvre directement un nouveau message prérempli (objet et début du texte).
export function mailHref(subject: string, body: string) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
