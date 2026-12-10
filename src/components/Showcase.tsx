import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink, Lock } from 'lucide-react'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'

// ── Types ────────────────────────────────────────────────────────────────────

interface ClientProject {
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

const PROJECTS: ClientProject[] = [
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
    images: [],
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

// ── Lightbox ─────────────────────────────────────────────────────────────────

const Lightbox = ({
  project,
  startIndex,
  onClose,
}: {
  project: ClientProject
  startIndex: number
  onClose: () => void
}) => {
  const l = useL()
  const [idx, setIdx] = useState(startIndex)
  const images = project.images

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  setIdx(i => (i - 1 + images.length) % images.length)
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % images.length)
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [images.length, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Top accent */}
      <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: project.accent }} />

      {/* Header */}
      <div className="absolute top-0 inset-x-0 h-14 flex items-center justify-between px-6">
        <span className="font-code text-xs text-gray-500">
          <span style={{ color: project.accent }}>{project.client}</span>
          <span className="mx-2 opacity-30">/</span>
          {String(idx + 1).padStart(2, '0')} {l({ fr: 'sur', en: 'of' })} {String(images.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          aria-label={l({ fr: 'Fermer', en: 'Close' })}
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Prev */}
      <button
        type="button"
        aria-label={l({ fr: 'Précédent', en: 'Previous' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length) }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Next */}
      <button
        type="button"
        aria-label={l({ fr: 'Suivant', en: 'Next' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i + 1) % images.length) }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={images[idx]}
          alt={`${project.client} — ${l({ fr: 'capture', en: 'screenshot' })} ${idx + 1}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[86vw] max-h-[80vh] object-contain"
          onClick={e => e.stopPropagation()}
          onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }}
        />
      </AnimatePresence>

      {/* Thumb strip */}
      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 px-6 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Image ${i + 1}`}
            onClick={e => { e.stopPropagation(); setIdx(i) }}
            className="shrink-0 overflow-hidden transition-all duration-200"
            style={{
              width: 48,
              height: 32,
              opacity: i === idx ? 1 : 0.3,
              outline: i === idx ? `1.5px solid ${project.accent}` : '1.5px solid transparent',
            }}
          >
            <img src={img} alt="" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

// ── Image grid — shows ALL images, no carousel ────────────────────────────────

const NoScreenshotCard = ({ project }: { project: ClientProject }) => {
  const l = useL()
  return (
  <a
    href={project.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-3 py-20 border-y border-white/[0.06] hover:bg-white/[0.02] transition-colors group"
  >
    <span className="font-code text-sm" style={{ color: project.accent }}>
      {l({ fr: `Voir ${project.client} en ligne`, en: `View ${project.client} online` })}
    </span>
    <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: project.accent }} />
  </a>
  )
}

const ImageGrid = ({
  project,
  onOpen,
}: {
  project: ClientProject
  onOpen: (i: number) => void
}) => {
  const l = useL()
  const imgs = project.images
  const n = imgs.length

  if (n === 0) return project.href ? <NoScreenshotCard project={project} /> : null

  const imgCell = (src: string, i: number, extraClass = '') => (
    <div
      key={i}
      className={`overflow-hidden cursor-zoom-in group relative ${extraClass}`}
      onClick={() => onOpen(i)}
    >
      <img
        src={src}
        alt={`${project.client} — ${l({ fr: 'capture', en: 'screenshot' })} ${i + 1}`}
        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
        onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
    </div>
  )

  // 1 image
  if (n === 1) {
    return (
      <div className="w-full" style={{ height: 480 }}>
        {imgCell(imgs[0], 0, 'w-full h-full')}
      </div>
    )
  }

  // 2 images — side by side
  if (n === 2) {
    return (
      <div className="grid grid-cols-2 gap-[3px]" style={{ height: 400 }}>
        {imgs.map((src, i) => imgCell(src, i, 'h-full'))}
      </div>
    )
  }

  // 3 images — 1 large left + 2 stacked right
  if (n === 3) {
    return (
      <div className="grid grid-cols-2 gap-[3px]" style={{ height: 480 }}>
        {imgCell(imgs[0], 0, 'row-span-2 h-full')}
        {imgCell(imgs[1], 1, 'h-full')}
        {imgCell(imgs[2], 2, 'h-full')}
      </div>
    )
  }

  // 4 images — 2×2
  if (n === 4) {
    return (
      <div className="grid grid-cols-2 gap-[3px]">
        {imgs.map((src, i) => imgCell(src, i, 'h-[280px] md:h-[320px]'))}
      </div>
    )
  }

  // 5 images — 1 hero full width + 4 below
  if (n === 5) {
    return (
      <div className="flex flex-col gap-[3px]">
        <div style={{ height: 380 }}>
          {imgCell(imgs[0], 0, 'w-full h-full')}
        </div>
        <div className="grid grid-cols-4 gap-[3px]" style={{ height: 200 }}>
          {imgs.slice(1).map((src, i) => imgCell(src, i + 1, 'h-full'))}
        </div>
      </div>
    )
  }

  // 6+ images — 3 columns grid
  return (
    <div className="grid grid-cols-3 gap-[3px]">
      {imgs.map((src, i) => imgCell(src, i, 'h-[220px] md:h-[260px]'))}
    </div>
  )
}

// ── Project row ───────────────────────────────────────────────────────────────

const ProjectRow = ({ project }: { project: ClientProject; index?: number }) => {
  const l = useL()
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <>
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            project={project}
            startIndex={lightbox}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="border-t border-white/[0.06]"
      >
        {/* Project header */}
        <div className="px-6 md:px-12 pt-10 pb-6 flex items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            {/* Number */}
            <span
              className="font-code text-[11px] tracking-[0.25em] mt-1.5 shrink-0 tabular-nums"
              style={{ color: project.accent }}
            >
              {project.number}
            </span>

            {/* Client info */}
            <div>
              <h3
                className="font-black text-white tracking-tight leading-none mb-1"
                style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}
              >
                {project.client}
              </h3>
              <p className="font-code text-xs text-gray-500 tracking-widest uppercase">
                {l(project.subtitle)}
              </p>
            </div>
          </div>

          {/* Right — year + confidential */}
          <div className="text-right shrink-0 pt-1 flex flex-col items-end gap-2">
            <span className="font-code text-[11px] text-gray-600">{project.year}</span>
            {project.confidential && (
              <span className="inline-flex items-center gap-1 font-code text-[9px] text-gray-600 border border-gray-800/80 px-2 py-0.5">
                <Lock className="w-2.5 h-2.5" />
                NDA
              </span>
            )}
          </div>
        </div>

        {/* Images — full width, no padding */}
        <div className="px-0">
          <ImageGrid project={project} onOpen={i => setLightbox(i)} />
        </div>

        {/* Project footer */}
        <div className="px-6 md:px-12 py-6 flex flex-wrap items-start justify-between gap-5">
          {/* Description + tags */}
          <div className="flex-1 min-w-0">
            <p className="text-gray-400 text-sm leading-relaxed max-w-2xl mb-4">
              {l(project.description)}
            </p>
            <div className="flex flex-wrap gap-2">
              {l(project.tags).map(tag => (
                <span
                  key={tag}
                  className="font-code text-[9px] uppercase tracking-widest px-2.5 py-1 border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}28`,
                    background: `${project.accent}0a`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="shrink-0">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-code text-sm hover:opacity-70 transition-opacity"
                style={{ color: project.accent }}
              >
                {l({ fr: 'Voir le site', en: 'Visit site' })} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-code text-xs text-gray-700">
                {project.confidential
                  ? <><Lock className="w-3 h-3" /> {l({ fr: 'Sous NDA', en: 'Under NDA' })}</>
                  : l({ fr: 'Sur demande', en: 'On request' })}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </>
  )
}

// ── Client ticker ────────────────────────────────────────────────────────────

const TICKER_CLIENTS: { name: string; accent: string; logo?: string; darkLogo?: boolean }[] = [
  { name: 'Givenchy',         accent: '#C9A96E', logo: '/images/logos/givenchy.svg' },
  { name: "L'Oréal",          accent: '#FF2D55', logo: '/images/logos/loreal.svg' },
  { name: 'Rabanne',          accent: '#F5A623', logo: '/images/logos/rabanne.svg' },
  { name: 'Hermès',           accent: '#E07B39', logo: '/images/logos/hermes.svg' },
  { name: 'Carolina Herrera', accent: '#DB2777', logo: '/images/logos/carolina-herrera.svg' },
  { name: 'Caudalie',         accent: '#7C3AED', logo: '/images/logos/caudalie.svg' },
  { name: 'ISSVA',            accent: '#5E8EFF' },
  { name: 'ATEE',             accent: '#0D9488' },
  { name: 'DPGPlay',          accent: '#E8002D' },
  { name: 'Wallets',          accent: '#9A4DFF' },
  { name: 'First Conseil',    accent: '#E63312' },
  { name: 'Prada',            accent: '#C8B89A', logo: '/images/logos/prada.svg' },
  { name: 'Valentino',        accent: '#B5121B', logo: '/images/logos/valentino.svg' },
  { name: 'Jean Paul Gaultier', accent: '#C8102E', logo: '/images/showcase/jpg/logo.png', darkLogo: true },
  { name: 'Thermomix',        accent: '#00A64F' },
  { name: 'Comundi',          accent: '#E5004F' },
  { name: 'HSBC',             accent: '#DB0011' },
]

const ClientTicker = () => {
  const doubled = [...TICKER_CLIENTS, ...TICKER_CLIENTS]
  return (
    <div className="relative overflow-hidden border-y border-white/[0.04] py-5 bg-[#07090D]">
      <motion.div
        className="flex items-center gap-14 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((c, i) => (
          <span key={i} className="inline-flex items-center gap-14 shrink-0">
            {c.logo
              ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  className="h-6 w-auto object-contain opacity-40 hover:opacity-90 transition-opacity duration-300"
                  style={c.darkLogo ? { filter: 'invert(1)' } : undefined}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
              )
              : (
                <span
                  className="font-black tracking-[0.18em] text-[11px] uppercase opacity-40 hover:opacity-80 transition-opacity duration-300"
                  style={{ color: c.accent, letterSpacing: '0.2em' }}
                >
                  {c.name}
                </span>
              )
            }
            <span className="text-white/10 text-xs">·</span>
          </span>
        ))}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#07090D] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#07090D] to-transparent pointer-events-none" />
    </div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

const Showcase = () => {
  const l = useL()
  return (
  <section id="showcase" className="bg-[#07090D]">

    {/* Section header */}
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 md:px-12 pt-20 pb-12 border-b border-white/[0.06] flex items-end justify-between gap-8"
    >
      <div>
        <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4 font-medium">
          {l({ fr: 'Réalisations clients', en: 'Client work' })}
        </p>
        <h2
          className="font-black text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(42px, 7vw, 88px)' }}
        >
          {l({ fr: 'Réalisations', en: 'Selected work' })}
        </h2>
        <p className="text-gray-500 mt-4 text-sm max-w-lg leading-relaxed">
          {l({
            fr: 'Plateformes web sur mesure pour les plus grandes maisons de luxe et entreprises françaises. Chaque projet conçu et développé via',
            en: 'Bespoke web platforms for leading luxury houses and French companies. Every project designed and built through',
          })}{' '}
          <a
            href="https://ajmtech.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-300 hover:text-indigo-200 transition-colors"
          >
            ajmtech.fr
          </a>
          .
        </p>
      </div>

      <div className="hidden md:flex flex-col items-end gap-1 shrink-0">
        <span className="font-code text-[11px] text-gray-600">{PROJECTS.length} {l({ fr: 'clients', en: 'clients' })}</span>
        <span className="font-code text-[11px] text-gray-700">
          {PROJECTS.reduce((acc, p) => acc + p.images.length, 0)} {l({ fr: 'captures', en: 'screenshots' })}
        </span>
      </div>
    </motion.div>

    {/* Client ticker */}
    <ClientTicker />

    {/* Projects */}
    <div>
      {PROJECTS.map((p, i) => (
        <ProjectRow key={p.id} project={p} index={i} />
      ))}
    </div>

    {/* Footer */}
    <div className="px-6 md:px-12 py-8 border-t border-white/[0.06] flex items-center justify-between gap-4">
      <a
        href="https://ajmtech.fr"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-code text-xs text-indigo-300 hover:opacity-70 transition-opacity"
      >
        {l({ fr: 'Voir toutes les réalisations sur ajmtech.fr', en: 'See all projects on ajmtech.fr' })}
        <ExternalLink className="w-3 h-3" />
      </a>
      <span className="font-code text-[10px] text-gray-700">{PROJECTS.length} {l({ fr: 'projets clients', en: 'client projects' })}</span>
    </div>
  </section>
  )
}

export default Showcase
