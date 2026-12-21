// Textes des pages « Mentions légales » et « Politique de confidentialité ».
// Les informations de l'entreprise (SIRET, adresse…) se règlent dans src/profile.ts.
// Une valeur `null` dans un tableau s'affiche « à compléter ».

import { profile } from '../profile'
import type { Lang } from './content'

export type LegalPageId = 'mentions-legales' | 'confidentialite'

export interface LegalSection {
  title: string
  rows?: [string, string | null][]
  paragraphs?: string[]
  list?: string[]
}

export interface LegalPage {
  title: string
  updated: string
  intro?: string
  sections: LegalSection[]
}

const v = (value: string) => value || null
const { legal, name, email } = profile

const GITHUB_HOST = 'GitHub, Inc. — 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — https://github.com'
const GITHUB_HOST_EN = 'GitHub, Inc. — 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States — https://github.com'
const GITHUB_PRIVACY = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'
const APPLE_PRIVACY = 'https://www.apple.com/legal/privacy/'

const fr: Record<LegalPageId, LegalPage> = {
  'mentions-legales': {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour : 21 décembre 2026',
    sections: [
      {
        title: 'Éditeur du site',
        rows: [
          ['Nom', `${name} EI`],
          ['Statut', legal.status],
          [legal.siret ? 'SIRET' : 'SIREN', legal.siret || legal.siren || 'En cours d\'immatriculation'],
          ['Adresse', v(legal.address)],
          ['Téléphone', v(legal.phone)],
          ['Email', email],
          ['TVA', 'TVA non applicable, art. 293 B du CGI'],
        ],
      },
      {
        title: 'Directeur de la publication',
        paragraphs: [name],
      },
      {
        title: 'Hébergement',
        paragraphs: [`Le site est hébergé par GitHub Pages : ${GITHUB_HOST}`],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          `L'ensemble des contenus de ce site (textes, éléments graphiques, logo, code) est la propriété de ${name}, sauf mention contraire. Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.`,
          'Les polices de caractères utilisées (Shippori Mincho, Manrope, IBM Plex Mono) sont distribuées sous licence SIL Open Font License ; les icônes proviennent de la bibliothèque Lucide (licence ISC).',
        ],
      },
      {
        title: 'Clientèle professionnelle',
        paragraphs: [
          'Les prestations présentées sur ce site sont réservées aux professionnels : entreprises, indépendants, commerçants, artisans, professions libérales et associations, pour les besoins de leur activité. Elles ne sont pas proposées aux consommateurs ; le dispositif de médiation de la consommation (articles L. 611-1 et suivants du Code de la consommation) ne s\'applique donc pas.',
        ],
      },
      {
        title: 'Données personnelles',
        paragraphs: ['Le traitement de vos données est détaillé dans la politique de confidentialité.'],
      },
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 10 décembre 2026',
    intro:
      'Ce site a été conçu pour collecter le moins de données possible : pas de cookies, pas d\'outil de mesure d\'audience, pas de publicité, pas de formulaire. Voici en détail ce qu\'il en est.',
    sections: [
      {
        title: 'Responsable du traitement',
        paragraphs: [`${name} EI — ${email}`],
      },
      {
        title: 'Données collectées',
        list: [
          'Lorsque vous m\'écrivez par email : votre nom, votre adresse email et les informations que vous choisissez de partager sur votre projet.',
          'Lors de votre visite : l\'hébergeur GitHub peut enregistrer des données techniques (adresse IP, navigateur) dans ses journaux de sécurité. Je n\'y ai pas accès.',
        ],
      },
      {
        title: 'Ce que le site ne fait pas',
        list: [
          'Aucun cookie, aucun stockage dans votre navigateur, aucun traceur, aucun outil d\'analyse d\'audience.',
          'Aucun appel à des services tiers : les polices de caractères sont hébergées sur le site lui-même.',
          'Aucune revente ni cession de données.',
        ],
      },
      {
        title: 'Finalités et bases légales',
        list: [
          'Répondre à vos demandes et établir un devis : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).',
          'Exécuter et suivre une prestation : exécution du contrat (art. 6.1.b du RGPD).',
          'Tenir la comptabilité et conserver les factures : obligation légale (art. 6.1.c du RGPD).',
        ],
      },
      {
        title: 'Durées de conservation',
        list: [
          'Demandes sans suite : 3 ans maximum après le dernier échange.',
          'Clients : pendant la durée de la prestation, puis 5 ans (prescription des actions civiles).',
          'Factures et pièces comptables : 10 ans (obligation légale).',
        ],
      },
      {
        title: 'Destinataires et transferts',
        paragraphs: [
          'Vos données ne sont accessibles qu\'à moi et à mes prestataires techniques strictement nécessaires (messagerie, hébergement).',
          `GitHub, Inc. est situé aux États-Unis et adhère au Data Privacy Framework UE–États-Unis, qui encadre ces transferts. Sa politique de confidentialité : ${GITHUB_PRIVACY}`,
          `Messagerie : les emails sont reçus et stockés par Mail iCloud d'Apple (Apple Distribution International Ltd., Cork, Irlande ; groupe Apple Inc., qui adhère aussi au Data Privacy Framework). Sa politique de confidentialité : ${APPLE_PRIVACY}`,
        ],
      },
      {
        title: 'Vos droits',
        paragraphs: [
          `Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité sur vos données. Pour l'exercer, écrivez-moi à ${email} : je vous réponds dans un délai d'un mois maximum.`,
          'Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL : https://www.cnil.fr',
        ],
      },
    ],
  },
}

const en: Record<LegalPageId, LegalPage> = {
  'mentions-legales': {
    title: 'Legal notice',
    updated: 'Last updated: December 21, 2026',
    intro: 'The French version of this page is the legally binding one.',
    sections: [
      {
        title: 'Publisher',
        rows: [
          ['Name', `${name} EI`],
          ['Status', legal.statusEn],
          [legal.siret ? 'SIRET' : 'SIREN', legal.siret || legal.siren || 'Registration in progress'],
          ['Address', v(legal.address)],
          ['Phone', v(legal.phone)],
          ['Email', email],
          ['VAT', 'VAT not applicable, article 293 B of the French tax code'],
        ],
      },
      {
        title: 'Publication director',
        paragraphs: [name],
      },
      {
        title: 'Hosting',
        paragraphs: [`This website is hosted by GitHub Pages: ${GITHUB_HOST_EN}`],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          `All content on this website (text, graphics, logo, code) belongs to ${name} unless stated otherwise. Any full or partial reproduction or reuse without prior written consent is prohibited.`,
          'The fonts used (Shippori Mincho, Manrope, IBM Plex Mono) are distributed under the SIL Open Font License; icons come from the Lucide library (ISC license).',
        ],
      },
      {
        title: 'Business clients only',
        paragraphs: [
          'The services presented on this site are reserved for professionals: companies, freelancers, shops, craftspeople, independent practitioners and associations, for the needs of their business. They are not offered to consumers, so the French consumer mediation scheme (articles L. 611-1 et seq. of the French Consumer Code) does not apply.',
        ],
      },
      {
        title: 'Personal data',
        paragraphs: ['How your data is handled is described in the privacy policy.'],
      },
    ],
  },
  confidentialite: {
    title: 'Privacy policy',
    updated: 'Last updated: December 10, 2026',
    intro:
      'This website was designed to collect as little data as possible: no cookies, no analytics, no ads, no forms. Here are the details.',
    sections: [
      {
        title: 'Data controller',
        paragraphs: [`${name} EI — ${email}`],
      },
      {
        title: 'Data collected',
        list: [
          'When you email me: your name, your email address and whatever you choose to share about your project.',
          'When you visit: the host, GitHub, may record technical data (IP address, browser) in its security logs. I have no access to them.',
        ],
      },
      {
        title: 'What this website does not do',
        list: [
          'No cookies, no browser storage, no trackers, no analytics.',
          'No calls to third-party services: fonts are hosted on the site itself.',
          'No selling or sharing of data.',
        ],
      },
      {
        title: 'Purposes and legal bases',
        list: [
          'Answering your requests and preparing a quote: pre-contractual steps taken at your request (GDPR art. 6.1.b).',
          'Delivering and following up on a project: performance of a contract (GDPR art. 6.1.b).',
          'Bookkeeping and keeping invoices: legal obligation (GDPR art. 6.1.c).',
        ],
      },
      {
        title: 'Retention periods',
        list: [
          'Requests that do not lead to a project: up to 3 years after our last exchange.',
          'Clients: for the duration of the project, then 5 years (civil limitation period).',
          'Invoices and accounting records: 10 years (legal obligation).',
        ],
      },
      {
        title: 'Recipients and transfers',
        paragraphs: [
          'Your data is only accessible to me and to the technical providers strictly required (email, hosting).',
          `GitHub, Inc. is based in the United States and participates in the EU–US Data Privacy Framework, which governs these transfers. Its privacy statement: ${GITHUB_PRIVACY}`,
          `Email: messages are received and stored by Apple's iCloud Mail (Apple Distribution International Ltd., Cork, Ireland; part of Apple Inc., which also participates in the Data Privacy Framework). Its privacy policy: ${APPLE_PRIVACY}`,
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          `You have the right to access, rectify, erase, restrict, object to and port your data. To exercise these rights, email me at ${email}: I will reply within one month at most.`,
          'If you believe your rights are not respected, you can lodge a complaint with the CNIL, the French data protection authority: https://www.cnil.fr',
        ],
      },
    ],
  },
}

export const legalContent: Record<Lang, Record<LegalPageId, LegalPage>> = { fr, en }
export const todoLabel: Record<Lang, string> = { fr: 'à compléter', en: 'to be completed' }
