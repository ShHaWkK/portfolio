import type { L } from '../i18n/useL'

// Client projects shown in the Showcase section and the /realisations gallery.
export interface ClientProject {
  id: string
  number: string
  client: string
  subtitle: L
  description: L
  tags: L<string[]>
  images: string[]
  year: string
  href?: string
  confidential?: boolean
  accent: string
}

// ── Data ─────────────────────────────────────────────────────────

export const PROJECTS: ClientProject[] = [
  {
    id: 'givenchy',
    number: '01',
    client: 'Givenchy × Kenzo',
    subtitle: { fr: 'Plateforme événementielle', en: 'Event platform' },
    description: {
      fr: 'Plateforme événementielle sur mesure pour les équipes LVMH : authentification sécurisée, live streaming intégré, quiz interactif en temps réel et espace participants.',
      en: 'Bespoke event platform for LVMH teams: secure sign-in, built-in live streaming, real-time interactive quiz and a participant area.',
    },
    tags: { fr: ['Événementiel', 'Live Streaming', 'Auth', 'Quiz'], en: ['Events', 'Live streaming', 'Auth', 'Quiz'] },
    images: [
      '/images/showcase/givenchy/givenchy1.png',
      '/images/showcase/givenchy/givenchy2.png',
      '/images/showcase/givenchy/givenchy3.png',
      '/images/showcase/givenchy/givenchy4.png',
    ],
    year: '2024',
    confidential: true,
    accent: '#C9A96E',
  },
  {
    id: 'oreal',
    number: '02',
    client: "L'Oréal",
    subtitle: { fr: 'E-commerce beauté', en: 'Beauty e-commerce' },
    description: {
      fr: 'E-commerce beauté grand compte : vitrines multi-marques, catalogue produits, parcours achat optimisé, live shopping et espace client personnalisé.',
      en: 'Enterprise beauty e-commerce: multi-brand storefronts, product catalogue, optimised checkout, live shopping and a personalised customer area.',
    },
    tags: { fr: ['E-commerce', 'Live Shopping', 'Catalogue', 'Paiement'], en: ['E-commerce', 'Live shopping', 'Catalogue', 'Payment'] },
    images: [
      '/images/showcase/oreal/accueil_oreal.png',
      '/images/showcase/oreal/catalog.png',
      '/images/showcase/oreal/filter.png',
      '/images/showcase/oreal/newsletter.png',
      '/images/showcase/oreal/product.png',
    ],
    year: '2024',
    accent: '#FF2D55',
  },
  {
    id: 'rabanne',
    number: '03',
    client: 'Rabanne',
    subtitle: { fr: 'Expérience de marque immersive', en: 'Immersive brand experience' },
    description: {
      fr: 'Parcours immersif pour Rabanne : galeries média haute définition, mises en scène produits animées et storytelling interactif pour une expérience de marque distinctive.',
      en: 'Immersive journey for Rabanne: high-definition media galleries, animated product staging and interactive storytelling for a distinctive brand experience.',
    },
    tags: { fr: ['Expérience', 'Galerie', 'Animation', 'Immersif'], en: ['Experience', 'Gallery', 'Animation', 'Immersive'] },
    images: [
      '/images/showcase/rabanne/rabanne0.png',
      '/images/showcase/rabanne/rabanne1.png',
      '/images/showcase/rabanne/rabanne2.png',
      '/images/showcase/rabanne/rabanne3.png',
      '/images/showcase/rabanne/rabanne4.png',
    ],
    year: '2024',
    accent: '#F5A623',
  },
  {
    id: 'hermes',
    number: '04',
    client: 'Hermès',
    subtitle: { fr: 'Expérience digitale', en: 'Digital experience' },
    description: {
      fr: 'Interface digitale premium pour Hermès : parcours utilisateur épuré, quiz interactif et espace dédié aux équipes internes.',
      en: 'Premium digital interface for Hermès: clean user journey, interactive quiz and a dedicated area for internal teams.',
    },
    tags: { fr: ['Luxury', 'Quiz', 'Expérience'], en: ['Luxury', 'Quiz', 'Experience'] },
    images: [
      '/images/showcase/hermes/login.png',
      '/images/showcase/hermes/quizz.png',
    ],
    year: '2024',
    confidential: true,
    accent: '#E07B39',
  },
  {
    id: 'carolina',
    number: '05',
    client: 'Carolina Herrera',
    subtitle: { fr: 'Plateforme événementielle', en: 'Event platform' },
    description: {
      fr: 'Plateforme événementielle complète : authentification, espace live avec chat en temps réel, quiz interactif et gestion des participants.',
      en: 'Full event platform: authentication, live area with real-time chat, interactive quiz and participant management.',
    },
    tags: { fr: ['Événementiel', 'Live', 'Chat', 'Quiz'], en: ['Events', 'Live', 'Chat', 'Quiz'] },
    images: [
      '/images/showcase/carolina/accueil.png',
      '/images/showcase/carolina/login.png',
      '/images/showcase/carolina/chat_and_live.png',
      '/images/showcase/carolina/quizz.png',
      '/images/showcase/carolina/quizz2.png',
      '/images/showcase/carolina/answer_quiz.png',
    ],
    year: '2024',
    accent: '#DB2777',
  },
  {
    id: 'caudalie',
    number: '06',
    client: 'Caudalie',
    subtitle: { fr: 'Application iOS', en: 'iOS app' },
    description: {
      fr: 'Application iOS native pour Caudalie : interface événementielle, live streaming intégré et chat temps réel pour les équipes et participants.',
      en: 'Native iOS app for Caudalie: event interface, built-in live streaming and real-time chat for teams and participants.',
    },
    tags: { fr: ['iOS', 'Live', 'Chat temps réel'], en: ['iOS', 'Live', 'Real-time chat'] },
    images: [
      '/images/showcase/caudalie/accueil.png',
      '/images/showcase/caudalie/chat.png',
      '/images/showcase/caudalie/chat2.png',
    ],
    year: '2024',
    accent: '#7C3AED',
  },
  {
    id: 'issva',
    number: '07',
    client: 'ISSVA',
    subtitle: { fr: 'Plateforme conférences', en: 'Conference platform' },
    description: {
      fr: 'Plateforme de conférences en direct : chat temps réel, sessions interactives, modules d\'accès sécurisés et espace d\'administration complet.',
      en: 'Live conference platform: real-time chat, interactive sessions, secure access modules and a complete admin area.',
    },
    tags: { fr: ['Conférences', 'Chat', 'Admin', 'Live'], en: ['Conferences', 'Chat', 'Admin', 'Live'] },
    images: [
      '/images/showcase/issva/accueil.png',
      '/images/showcase/issva/live.png',
      '/images/showcase/issva/login.png',
      '/images/showcase/issva/sessions.png',
    ],
    year: '2023',
    accent: '#5E8EFF',
  },
  {
    id: 'atee',
    number: '08',
    client: 'ATEE',
    subtitle: { fr: 'Congrès digitaux', en: 'Digital congresses' },
    description: {
      fr: 'Application de congrès digitaux : accueil événementiel, gestion des replays et téléchargement de ressources PDF pour les participants.',
      en: 'Digital congress app: event home page, replay management and PDF resource downloads for participants.',
    },
    tags: { fr: ['Congrès', 'Replay', 'Documents'], en: ['Congress', 'Replay', 'Documents'] },
    images: [
      '/images/showcase/atee/accueil.png',
      '/images/showcase/atee/replay.png',
      '/images/showcase/atee/pdf.png',
    ],
    year: '2023',
    accent: '#0D9488',
  },
  {
    id: 'wallets',
    number: '09',
    client: 'Wallets',
    subtitle: { fr: 'SaaS cartes de fidélité digitales', en: 'Digital loyalty card SaaS' },
    description: {
      fr: 'SaaS de cartes de fidélité digitales compatibles Apple Wallet et Google Wallet, sans application mobile à installer : génération de carte par QR code, scanner intégré, dashboard multi-commerçant et statistiques en temps réel.',
      en: 'Digital loyalty card SaaS for Apple Wallet and Google Wallet, with no app to install: QR-code card issuing, built-in scanner, multi-merchant dashboard and real-time statistics.',
    },
    tags: { fr: ['SaaS', 'Apple Wallet', 'Google Wallet', 'Multi-tenant'], en: ['SaaS', 'Apple Wallet', 'Google Wallet', 'Multi-tenant'] },
    images: [
      '/images/showcase/wallets/accueil.png',
      '/images/showcase/wallets/besoin.png',
      '/images/showcase/wallets/dasboard-client.png',
      '/images/showcase/wallets/subscribe.png',
    ],
    year: '2026',
    href: 'https://wallet-poc-tau.vercel.app',
    accent: '#9A4DFF',
  },
  {
    id: 'first-conseil',
    number: '10',
    client: 'First Conseil',
    subtitle: { fr: 'Site vitrine ESN', en: 'IT consultancy website' },
    description: {
      fr: "Site vitrine pour First Conseil, ESN spécialisée en Assurance, Banque et Transformation digitale : présentation de l'entreprise, des métiers et expertises, offres d'emploi et candidature spontanée.",
      en: 'Corporate website for First Conseil, an IT consultancy specialised in insurance, banking and digital transformation: company presentation, business lines and expertise, job offers and open applications.',
    },
    tags: { fr: ['Site vitrine', 'ESN', 'Recrutement'], en: ['Corporate site', 'IT consulting', 'Recruitment'] },
    images: ['/images/showcase/firstconseil/accueil.webp', '/images/showcase/firstconseil/metiers.webp'],
    year: '2026',
    href: 'https://www.first-conseil.com',
    accent: '#E63312',
  },
  {
    id: 'prada',
    number: '11',
    client: 'Prada',
    subtitle: { fr: 'Plateforme galerie & upload', en: 'Gallery & upload platform' },
    description: {
      fr: 'Plateforme digitale pour les équipes Prada : galerie de visuels haute définition, espace d\'upload sécurisé et gestion de contenus pour les équipes internes et prestataires.',
      en: 'Digital platform for Prada teams: high-definition visual gallery, secure upload area and content management for internal teams and contractors.',
    },
    tags: { fr: ['Galerie', 'Upload', 'Gestion de contenus', 'Luxe'], en: ['Gallery', 'Upload', 'Content management', 'Luxury'] },
    images: [
      '/images/showcase/prada/home.png',
      '/images/showcase/prada/gallery.png',
      '/images/showcase/prada/upload.png',
    ],
    year: '2025',
    confidential: true,
    accent: '#C8B89A',
  },
  {
    id: 'valentino',
    number: '12',
    client: 'Valentino',
    subtitle: { fr: 'Plateforme événementielle', en: 'Event platform' },
    description: {
      fr: 'Billetterie événementielle type Ticketmaster pour les équipes Valentino : inscription, confirmation email, gestion du planning et espace participants. Architecture AWS production : WAF, reverse proxy, RDS PostgreSQL et déploiement haute disponibilité.',
      en: 'Ticketmaster-style event ticketing for Valentino teams: registration, email confirmation, schedule management and participant area. Production AWS architecture: WAF, reverse proxy, RDS PostgreSQL and high-availability deployment.',
    },
    tags: { fr: ['Billetterie', 'AWS', 'WAF', 'RDS', 'Événementiel', 'Luxe'], en: ['Ticketing', 'AWS', 'WAF', 'RDS', 'Events', 'Luxury'] },
    images: [
      '/images/showcase/valentino/accueil.png',
      '/images/showcase/valentino/register.png',
      '/images/showcase/valentino/planning.png',
      '/images/showcase/valentino/confrm.png',
      '/images/showcase/valentino/mail.png',
    ],
    year: '2025',
    confidential: true,
    accent: '#B5121B',
  },
  {
    id: 'jpg',
    number: '13',
    client: 'Jean Paul Gaultier',
    subtitle: { fr: 'Plateforme événementielle & live', en: 'Event & live platform' },
    description: {
      fr: 'Plateforme événementielle sur mesure pour les équipes Jean Paul Gaultier : accueil responsive desktop et mobile, live streaming intégré avec chat temps réel et gestion des participants.',
      en: 'Bespoke event platform for Jean Paul Gaultier teams: responsive desktop and mobile home, built-in live streaming with real-time chat and participant management.',
    },
    tags: { fr: ['Événementiel', 'Live', 'Chat temps réel', 'Mobile', 'Luxe'], en: ['Events', 'Live', 'Real-time chat', 'Mobile', 'Luxury'] },
    images: [
      '/images/showcase/jpg/home.png',
      '/images/showcase/jpg/home-mobile.png',
      '/images/showcase/jpg/live-chat.png',
      '/images/showcase/jpg/live_chat_mobile.png',
    ],
    year: '2025',
    confidential: true,
    accent: '#C8102E',
  },
  {
    id: 'thermomix',
    number: '14',
    client: 'Thermomix',
    subtitle: { fr: 'Plateforme de réservation événementielle', en: 'Event booking platform' },
    description: {
      fr: "Plateforme de réservation pour la Maison Thermomix (Vorwerk France) : masterclass de chefs, dîners et brunchs avec quotas par séance, liste d'attente, confirmation et rappels par email et SMS, billet QR code scanné à l'accueil, enregistrement sur place et exports Excel (tables, menus, allergies) pour les organisateurs.",
      en: 'Booking platform for the Maison Thermomix (Vorwerk France): chef masterclasses, dinners and brunches with per-session quotas, waiting list, email and SMS confirmations and reminders, QR-code ticket scanned at the door, on-site check-in and Excel exports (tables, menus, allergies) for the organisers.',
    },
    tags: { fr: ['Réservation', 'QR code', 'SMS', 'Stripe', 'Next.js', 'PostgreSQL'], en: ['Booking', 'QR code', 'SMS', 'Stripe', 'Next.js', 'PostgreSQL'] },
    images: [
      '/images/showcase/thermomix/accueil.webp',
      '/images/showcase/thermomix/reservation.webp',
      '/images/showcase/thermomix/mobile.webp',
      '/images/showcase/thermomix/dashboard.webp',
      '/images/showcase/thermomix/back-office.webp',
    ],
    year: '2026',
    accent: '#00A64F',
  },
  {
    id: 'comundi',
    number: '15',
    client: 'Comundi Compétences',
    subtitle: { fr: 'Plateforme live & replay', en: 'Live & replay platform' },
    description: {
      fr: 'Plateforme de diffusion en direct pour Comundi Compétences : player Amazon IVS et chat temps réel côte à côte, réactions rapides, modération (suppression et épinglage de messages), replay et administration des participants.',
      en: 'Live streaming platform for Comundi Compétences: Amazon IVS player and real-time chat side by side, quick reactions, moderation (message deletion and pinning), replay and participant administration.',
    },
    tags: { fr: ['Live', 'Amazon IVS', 'Chat temps réel', 'Replay', 'Next.js'], en: ['Live', 'Amazon IVS', 'Real-time chat', 'Replay', 'Next.js'] },
    images: [
      '/images/showcase/comundi/accueil.webp',
      '/images/showcase/comundi/live.webp',
      '/images/showcase/comundi/connexion.webp',
      '/images/showcase/comundi/admin.webp',
    ],
    year: '2026',
    accent: '#E5004F',
  },
  {
    id: 'hsbc',
    number: '16',
    client: 'HSBC',
    subtitle: { fr: 'Plateforme de webcasts sécurisés', en: 'Secure webcast platform' },
    description: {
      fr: "Plateforme de webcasts pour des sessions internes : pages d'événement protégées, salle d'attente avec compte à rebours, dashboard opérateur (sessions, membres, statistiques) et tests de charge pour tenir les pics de connexion.",
      en: 'Webcast platform for internal sessions: protected event pages, waiting room with countdown, operator dashboard (sessions, members, statistics) and load testing to handle connection peaks.',
    },
    tags: { fr: ['Webcast', 'Live', 'Sécurité', 'Tests de charge', 'Next.js'], en: ['Webcast', 'Live', 'Security', 'Load testing', 'Next.js'] },
    images: [
      '/images/showcase/hsbc/salle-attente.webp',
      '/images/showcase/hsbc/dashboard.webp',
      '/images/showcase/hsbc/acces.webp',
    ],
    year: '2026',
    confidential: true,
    accent: '#DB0011',
  },
  {
    id: 'bsrq-platform',
    number: '17',
    client: 'BSRQ Media',
    subtitle: { fr: 'Plateforme de streaming white-label', en: 'White-label streaming platform' },
    description: {
      fr: "Plateforme de streaming live en marque blanche utilisée pour les événements clients : API FastAPI, dashboard opérateur Next.js, pages player embarquables, deux chaînes de diffusion (CDN et AWS IVS), URLs signées et jetons de session à usage unique contre la réutilisation des flux.",
      en: 'White-label live streaming platform used for client events: FastAPI backend, Next.js operator dashboard, embeddable player pages, two delivery pipelines (CDN and AWS IVS), signed URLs and single-use session tokens to prevent stream re-use.',
    },
    tags: { fr: ['Streaming', 'White-label', 'FastAPI', 'AWS IVS', 'CDN'], en: ['Streaming', 'White-label', 'FastAPI', 'AWS IVS', 'CDN'] },
    images: [
      '/images/showcase/bsrq-platform/evenements.webp',
      '/images/showcase/bsrq-platform/recap.webp',
      '/images/showcase/bsrq-platform/configuration.webp',
    ],
    year: '2026',
    accent: '#5E8EFF',
  },
  {
    id: 'liveclipper',
    number: '18',
    client: 'BSRQ Media',
    subtitle: { fr: 'LiveClipper — clipping en direct', en: 'LiveClipper — live clipping' },
    description: {
      fr: "Outil de découpe de clips pendant un live : ingestion d'un flux HLS, mémoire tampon, timeline d'édition au clavier et export des extraits, pour publier les temps forts sans attendre la fin de la diffusion.",
      en: 'Tool for cutting clips during a live broadcast: HLS stream ingest, rolling buffer, keyboard-driven editing timeline and clip export, to publish highlights without waiting for the broadcast to end.',
    },
    tags: { fr: ['HLS', 'Vidéo', 'Python', 'React'], en: ['HLS', 'Video', 'Python', 'React'] },
    images: [
      '/images/showcase/liveclipper/clipping.webp',
      '/images/showcase/liveclipper/supervision.webp',
    ],
    year: '2026',
    accent: '#14B8A6',
  },
  {
    id: 'dpgplay',
    number: '19',
    client: "L'Oréal — DPGPlay",
    subtitle: { fr: 'Plateforme de contenus de marque', en: 'Branded content platform' },
    description: {
      fr: "Maquette fonctionnelle d'une plateforme de contenus pour les Produits Grand Public L'Oréal : profils, onboarding de préférences, recommandations personnalisées, rangées éditoriales, recherche et liste personnelle.",
      en: 'Working prototype of a content platform for L\'Oréal Consumer Products: profiles, preference onboarding, personalised recommendations, editorial rows, search and a personal watch list.',
    },
    tags: { fr: ['Streaming', 'Maquette', 'Next.js', 'TypeScript'], en: ['Streaming', 'Prototype', 'Next.js', 'TypeScript'] },
    images: [
      '/images/showcase/dpgplay/accueil.webp',
      '/images/showcase/dpgplay/onboarding.webp',
      '/images/showcase/dpgplay/mobile.webp',
      '/images/showcase/dpgplay/catalogue.webp',
    ],
    year: '2026',
    accent: '#E8002D',
  },
  {
    id: 'netcontrol',
    number: '20',
    client: 'NetControl',
    subtitle: { fr: 'Outil interne', en: 'Internal tool' },
    description: {
      fr: 'Outil interne réalisé avec BSRQ Media.',
      en: 'Internal tool built with BSRQ Media.',
    },
    tags: { fr: ['Outil interne'], en: ['Internal tool'] },
    images: [],
    year: '2026',
    confidential: true,
    accent: '#22C55E',
  },
]
