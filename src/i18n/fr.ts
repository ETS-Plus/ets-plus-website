import { MAIL } from '../site'

// Every word of the French site outside the privacy policy. en.ts has the same shape, checked by
// its type, so both languages keep the same parts in the same order.
export const fr = {
  lang: 'fr-CA',
  ogLocale: 'fr_CA',
  home: '/',
  privacy: '/confidentialite/',
  other: { lang: 'en', label: 'English', home: '/en/', privacy: '/en/privacy/' },

  privacyLabel: 'Confidentialité',
  by: 'Une app de',
  source: 'Code source',
  note: "Non affiliée à l'École de technologie supérieure",
  ogAlt: "ÉTS+, toute votre session à l'ÉTS dans une app, avec l'écran d'accueil de l'app",

  title: "ÉTS+ · Notes, horaire et courriel de l'ÉTS",
  description: "Vos notes, votre horaire et votre courriel de l'ÉTS, au même endroit. Gratuit sur iPhone et Android.",
  headline: "Toute votre session à l'<em>ÉTS</em>, dans une app",
  lead: "Vos notes, votre horaire et votre courriel de l'ÉTS, au même endroit. Gratuit et sans publicité, sur iPhone et Android.",
  play: 'Télécharger sur Google Play',
  appStore: "Télécharger sur l'App Store",
  appStoreSoon: 'App Store, bientôt',
  homeAlt: "L'accueil d'ÉTS+, avec la session, la prochaine évaluation, l'horaire du jour et les dernières notes",

  parts: [
    {
      label: '01 Horaire',
      id: 'horaire',
      title: 'Vos cours, vos examens et vos pauses en commun',
      shot: 'ets-schedule',
      alt: "L'horaire de la semaine",
      points: [
        "Vos cours par jour, semaine ou mois, avec le local et le type d'activité",
        "Les examens finaux ajoutés dès que l'ÉTS publie leur horaire",
        "Vos propres dates, ajoutées d'un maintien sur l'horaire",
        'Votre horaire comparé à celui de vos amis, pour trouver vos pauses communes',
      ],
    },
    {
      label: '02 Notes',
      id: 'notes',
      title: "Chaque note, dès qu'elle est publiée",
      shot: 'ets-notes',
      alt: 'Les notes de la session, par cours',
      points: [
        'Chaque cours et chaque évaluation, avec la moyenne, la médiane et le rang centile',
        "Une notification dès qu'une nouvelle note arrive",
        "La prochaine évaluation et l'avancement de la session sur l'accueil",
      ],
    },
    {
      label: '03 Courriel',
      id: 'courriel',
      title: "La boîte de l'ÉTS, dans une vraie app de courriel",
      shot: 'mail-home',
      alt: "La boîte de réception de l'ÉTS",
      points: [
        'Les dossiers, la recherche, les pièces jointes et les brouillons',
        'Glisser pour archiver ou supprimer, avec annulation',
        'Une notification à chaque nouveau courriel',
      ],
    },
  ],

  privacyPart: {
    label: '04 Confidentialité',
    title: "Vos données restent entre vous et l'ÉTS",
    figures: [
      ['0', 'donnée collectée'],
      ['0', 'publicité'],
      ['0', 'compte à créer'],
    ],
    text: "Aucun serveur entre vous et l'école. L'app parle directement aux services de l'ÉTS et de Microsoft avec votre propre connexion, et garde vos données sur votre téléphone.",
    link: 'Politique de confidentialité',
  },

  faq: {
    label: '05 Questions',
    title: 'Questions',
    // The answers are HTML, for the mail link.
    items: [
      ["Est-ce l'app officielle de l'ÉTS?", "Non. ÉTS+ est faite par Studio Synocti, à Montréal, et n'est ni conçue ni approuvée par l'ÉTS. Elle utilise les services de l'école que vous utilisez déjà, avec votre compte."],
      ['Est-ce gratuit?', 'Oui, sans publicité ni achat intégré.'],
      ["Qui peut l'utiliser?", "Les étudiantes et étudiants de l'ÉTS, avec leur compte de l'école."],
      ['Un problème ou une idée?', `Écrivez-nous à <a href="mailto:${MAIL}">${MAIL}</a>.`],
    ],
  },

  legal: {
    title: 'Politique de confidentialité',
    description: "Quelles informations l'application ÉTS+ utilise, où elles vont et comment les effacer.",
    effective: 'En vigueur le',
    questions: 'Questions',
  },
}

export type Text = typeof fr
