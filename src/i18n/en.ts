import { MAIL } from '../site'
import type { Text } from './fr'

export const en: Text = {
  lang: 'en-CA',
  ogLocale: 'en_CA',
  home: '/en/',
  privacy: '/en/privacy/',
  other: { lang: 'fr', label: 'Français', home: '/', privacy: '/confidentialite/' },

  privacyLabel: 'Privacy',
  by: 'An app by',
  source: 'Source code',
  note: 'Not affiliated with École de technologie supérieure',
  ogAlt: "ÉTS+, your whole term at ÉTS in one app, with the app's home screen",

  title: 'ÉTS+ · Your ÉTS grades, schedule and mail',
  description: 'Your ÉTS grades, schedule and mail, all in one place. Free on iPhone and Android.',
  headline: 'Your whole term at <em>ÉTS</em>, in one app',
  lead: 'Your ÉTS grades, schedule and mail, all in one place. Free and ad-free, on iPhone and Android.',
  play: 'Get it on Google Play',
  appStore: 'Download on the App Store',
  appStoreSoon: 'App Store, coming soon',
  homeAlt: "ÉTS+'s home screen, with the term, the next evaluation, today's classes and the latest grades",

  parts: [
    {
      label: '01 Schedule',
      id: 'schedule',
      title: 'Your classes, your exams and the breaks you share',
      shot: 'ets-schedule',
      alt: "The week's schedule",
      points: [
        'Your classes by day, week or month, with the room and the kind of class',
        'Final exams added as soon as ÉTS posts their schedule',
        'Your own dates, added by holding the schedule',
        "Your schedule next to your friends', to find the breaks you share",
      ],
    },
    {
      label: '02 Grades',
      id: 'grades',
      title: "Every grade, as soon as it's posted",
      shot: 'ets-notes',
      alt: "The term's grades, by course",
      points: [
        'Every course and every evaluation, with the average, median and percentile rank',
        'A notification as soon as a new grade comes in',
        'The next evaluation and how far the term has gone, on the home screen',
      ],
    },
    {
      label: '03 Mail',
      id: 'mail',
      title: 'Your ÉTS mailbox, in a real mail app',
      shot: 'mail-home',
      alt: 'The ÉTS inbox',
      points: [
        'Folders, search, attachments and drafts',
        'Swipe to archive or delete, with undo',
        'A notification for every new email',
      ],
    },
  ],

  privacyPart: {
    label: '04 Privacy',
    title: 'Your data stays between you and ÉTS',
    figures: [
      ['0', 'data collected'],
      ['0', 'ads'],
      ['0', 'accounts to create'],
    ],
    text: "No server between you and the school. The app talks directly to ÉTS's and Microsoft's services with your own sign-in, and keeps your data on your phone.",
    link: 'Privacy policy',
  },

  faq: {
    label: '05 Questions',
    title: 'Questions',
    items: [
      ['Is this the official ÉTS app?', "No. ÉTS+ is made by Studio Synocti, in Montréal, and is not made or endorsed by ÉTS. It uses the school's services you already use, with your own account."],
      ['Is it free?', 'Yes, with no ads and no in-app purchases.'],
      ['Who can use it?', 'ÉTS students, with their school account.'],
      ['A problem or an idea?', `Write to us at <a href="mailto:${MAIL}">${MAIL}</a>.`],
    ],
  },

  legal: {
    title: 'Privacy policy',
    description: 'What information the ÉTS+ app uses, where it goes and how to erase it.',
    effective: 'Effective',
    questions: 'Questions',
  },
}
