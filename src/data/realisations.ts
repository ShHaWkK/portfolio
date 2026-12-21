import type { L } from '../i18n/useL'
import { PROJECTS } from './clientProjects'

// Every piece of work shown in the /realisations gallery and exported
// to the codeur.com pack (scripts/build-codeur-pack.mjs).
export type Kind = 'client' | 'perso' | 'concept'

export interface Realisation {
  id: string
  kind: Kind
  title: string
  subtitle: L
  description: L
  tags: L<string[]>
  images: string[]
  year: string
  href?: string
  confidential?: boolean
  accent: string
}

// Internal products listed under the same client get their own name.
const PRODUCT_NAMES: Record<string, string> = { 'bsrq-platform': 'BSRQ Platform', liveclipper: 'LiveClipper' }

const CLIENTS: Realisation[] = PROJECTS.filter(p => p.images.length > 0).map(p => ({
  id: p.id,
  kind: 'client',
  title: PRODUCT_NAMES[p.id] ?? p.client,
  subtitle: p.subtitle,
  description: p.description,
  tags: p.tags,
  images: p.images,
  year: p.year,
  href: p.href,
  confidential: p.confidential,
  accent: p.accent,
}))

// Personal web projects (filled from the captured projects).
export const PERSO: Realisation[] = [
  {
    id: 'ajmtech',
    kind: 'perso',
    title: 'AJM Tech',
    subtitle: { fr: 'Studio web & cybersécurité', en: 'Web & cybersecurity studio' },
    description: {
      fr: "Site de mon studio freelance : services, tarifs, FAQ, demande de devis et prise de rendez-vous. Il propose aussi un espace client avec connexion et un audit express de site.",
      en: 'Website of my freelance studio: services, pricing, FAQ, quote requests and appointment booking. It also offers a client area with sign-in and an express website audit.',
    },
    tags: { fr: ['Next.js', 'TypeScript', 'Tailwind', 'Espace client', 'SEO'], en: ['Next.js', 'TypeScript', 'Tailwind', 'Client area', 'SEO'] },
    images: ['/images/showcase/perso/ajmtech-1.webp', '/images/showcase/perso/ajmtech-2.webp'],
    year: '2025',
    href: 'https://ajmtech.fr',
    accent: '#2563EB',
  },
  {
    id: 'ateliernova',
    kind: 'perso',
    title: 'Atelier Nova',
    subtitle: { fr: 'Plateforme agence web + back-office', en: 'Web agency platform + back office' },
    description: {
      fr: "Site public premium d'une agence web (services, réalisations, tarifs, blog, devis en ligne et prise de rendez-vous) avec un back-office complet pour gérer leads, devis, rendez-vous, projets et témoignages.",
      en: 'Premium public site for a web agency (services, projects, pricing, blog, online quotes and booking) with a full back office to manage leads, quotes, appointments, projects and testimonials.',
    },
    tags: { fr: ['Next.js 15', 'Prisma', 'NextAuth', 'Tailwind', 'Back-office'], en: ['Next.js 15', 'Prisma', 'NextAuth', 'Tailwind', 'Back office'] },
    images: ['/images/showcase/perso/ateliernova-1.webp', '/images/showcase/perso/ateliernova-2.webp', '/images/showcase/perso/ateliernova-3.webp', '/images/showcase/perso/ateliernova-4.webp'],
    year: '2026',
    accent: '#6D5BF5',
  },
  {
    id: 'candipilot',
    kind: 'perso',
    title: 'CandiPilot',
    subtitle: { fr: 'Application de suivi de candidatures', en: 'Job application tracking app' },
    description: {
      fr: "Application pour piloter sa recherche d'emploi : candidatures par étape (entretien, test, offre), relances, documents et échéances administratives, avec une analyse de CV assistée par IA.",
      en: 'App to run a job search: applications by stage (interview, test, offer), follow-ups, documents and administrative deadlines, with AI-assisted CV analysis.',
    },
    tags: { fr: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'IA'], en: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI'] },
    images: ['/images/showcase/perso/candipilot-1.webp', '/images/showcase/perso/candipilot-2.webp', '/images/showcase/perso/candipilot-3.webp'],
    year: '2026',
    accent: '#2563EB',
  },
  {
    id: 'viewerhub',
    kind: 'perso',
    title: 'ViewerHub',
    subtitle: { fr: "Suivi d'audience live en temps réel", en: 'Real-time live audience tracking' },
    description: {
      fr: "Suivi en temps réel des spectateurs simultanés de plusieurs flux YouTube pendant un événement, avec historique, graphiques et exports CSV, un espace admin et un dashboard client.",
      en: 'Real-time tracking of concurrent viewers across several YouTube streams during an event, with history, charts and CSV exports, an admin area and a client dashboard.',
    },
    tags: { fr: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Temps réel'], en: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Real time'] },
    images: ['/images/showcase/perso/viewerhub-1.webp', '/images/showcase/perso/viewerhub-2.webp'],
    year: '2025',
    accent: '#3B82F6',
  },
]

// Concept mock-ups: fictional brands, presented as concepts, not as clients.
export const CONCEPTS: Realisation[] = [
  {
    id: 'concept-saas',
    kind: 'concept',
    title: 'Pulse',
    subtitle: { fr: "SaaS d'analytics e-commerce : landing + application", en: 'E-commerce analytics SaaS: landing page + app' },
    description: {
      fr: "Landing page et interface applicative d'un SaaS qui analyse les ventes des boutiques en ligne : indicateurs en temps réel, graphiques, alertes et tarification. Le tableau de bord complet (KPI, graphiques, tableaux) montre la conception d'interfaces d'application, pas seulement de sites vitrines.",
      en: 'Landing page and app interface for a SaaS that analyses online store sales: real-time KPIs, charts, alerts and pricing. The full dashboard (KPIs, charts, tables) shows application UI design, not just showcase sites.',
    },
    tags: { fr: ['SaaS', 'Dashboard', 'Data visualisation', 'UI/UX', 'Responsive'], en: ['SaaS', 'Dashboard', 'Data visualisation', 'UI/UX', 'Responsive'] },
    images: ['/images/showcase/concepts/saas-1.webp', '/images/showcase/concepts/saas-2.webp', '/images/showcase/concepts/saas-3.webp', '/images/showcase/concepts/saas-4.webp'],
    year: '2026',
    accent: '#7C5CFF',
  },
  {
    id: 'concept-ecommerce',
    kind: 'concept',
    title: 'Nova Atelier',
    subtitle: { fr: 'Boutique e-commerce de mode éco-responsable', en: 'Sustainable fashion e-commerce store' },
    description: {
      fr: "Boutique en ligne pour une marque de mode durable : collections, catalogue filtrable et fiches produits détaillées (traçabilité, impact carbone). Le parcours d'achat comprend un panier latéral, une incitation à la livraison offerte et le paiement en trois fois.",
      en: 'Online store for a sustainable fashion brand: collections, filterable catalogue and detailed product pages (traceability, carbon footprint). The checkout journey includes a side cart, a free-shipping nudge and pay-in-three.',
    },
    tags: { fr: ['E-commerce', 'Catalogue filtrable', 'Panier', 'UI/UX', 'Responsive'], en: ['E-commerce', 'Filterable catalogue', 'Cart', 'UI/UX', 'Responsive'] },
    images: ['/images/showcase/concepts/ecommerce-1.webp', '/images/showcase/concepts/ecommerce-2.webp', '/images/showcase/concepts/ecommerce-3.webp'],
    year: '2026',
    accent: '#B4532A',
  },
  {
    id: 'concept-restaurant',
    kind: 'concept',
    title: 'Maison Céleste',
    subtitle: { fr: 'Site de restaurant bistronomique avec réservation', en: 'Bistro restaurant website with booking' },
    description: {
      fr: 'Site vitrine pour un restaurant de saison à Lyon : carte avec prix, galerie et réservation en ligne avec choix du nombre de couverts et des créneaux. Design éditorial chaleureux, responsive, pensé pour donner envie de réserver.',
      en: 'Website for a seasonal restaurant in Lyon: menu with prices, gallery and online booking with party size and time slots. Warm editorial design, responsive, built to make people want to book.',
    },
    tags: { fr: ['Site vitrine', 'Réservation en ligne', 'UI design', 'Responsive'], en: ['Showcase site', 'Online booking', 'UI design', 'Responsive'] },
    images: ['/images/showcase/concepts/restaurant-1.webp', '/images/showcase/concepts/restaurant-2.webp', '/images/showcase/concepts/restaurant-3.webp'],
    year: '2026',
    accent: '#B5562E',
  },
  {
    id: 'concept-immobilier',
    kind: 'concept',
    title: 'Rive Immobilier',
    subtitle: { fr: "Site d'agence immobilière avec recherche multicritère", en: 'Real-estate agency site with multi-criteria search' },
    description: {
      fr: "Site pour une agence immobilière : moteur de recherche multicritère, sélection de biens et module d'estimation en ligne. Chaque fiche présente une galerie photo, les caractéristiques, le DPE, une carte du quartier et une demande de visite avec choix du créneau.",
      en: 'Website for a real-estate agency: multi-criteria search, featured listings and an online valuation tool. Each listing has a photo gallery, key features, the energy rating, a neighbourhood map and a viewing request with time slots.',
    },
    tags: { fr: ['Immobilier', 'Moteur de recherche', 'Fiches biens', 'UI/UX', 'Responsive'], en: ['Real estate', 'Search engine', 'Listings', 'UI/UX', 'Responsive'] },
    images: ['/images/showcase/concepts/immobilier-1.webp', '/images/showcase/concepts/immobilier-2.webp'],
    year: '2026',
    accent: '#C08A3E',
  },
  {
    id: 'concept-sante',
    kind: 'concept',
    title: 'Cabinet Équilibre',
    subtitle: { fr: 'Site de cabinet de kinésithérapie avec prise de RDV', en: 'Physiotherapy practice site with online booking' },
    description: {
      fr: "Site vitrine pour un cabinet de kinésithérapie et d'ostéopathie, avec présentation des soins et de l'équipe de praticiens. Il intègre une prise de rendez-vous en ligne en quatre étapes, avec calendrier, créneaux disponibles et récapitulatif.",
      en: 'Website for a physiotherapy and osteopathy practice, presenting treatments and the team of practitioners. It includes a four-step online booking flow with a calendar, available slots and a summary.',
    },
    tags: { fr: ['Santé', 'Prise de rendez-vous', 'Calendrier', 'UI/UX', 'Responsive'], en: ['Healthcare', 'Appointment booking', 'Calendar', 'UI/UX', 'Responsive'] },
    images: ['/images/showcase/concepts/sante-1.webp', '/images/showcase/concepts/sante-2.webp', '/images/showcase/concepts/sante-3.webp'],
    year: '2026',
    accent: '#2F6F5E',
  },
  {
    id: 'concept-artisan',
    kind: 'concept',
    title: 'Atelier Chêne & Fil',
    subtitle: { fr: 'Site de menuiserie sur mesure avec demande de devis', en: 'Bespoke joinery website with quote requests' },
    description: {
      fr: "Site vitrine pour un atelier d'ébénisterie : savoir-faire, galerie de réalisations filtrable, méthode en 4 étapes et formulaire de devis détaillé. Identité artisanale haut de gamme qui met en valeur le bois et transforme les visiteurs en demandes de devis.",
      en: "Website for a cabinet-making workshop: craftsmanship, filterable project gallery, a 4-step process and a detailed quote form. A premium craft identity that showcases wood and turns visitors into quote requests.",
    },
    tags: { fr: ['Site vitrine', 'Galerie', 'Formulaire de devis', 'UI design', 'Responsive'], en: ['Showcase site', 'Gallery', 'Quote form', 'UI design', 'Responsive'] },
    images: ['/images/showcase/concepts/artisan-1.webp', '/images/showcase/concepts/artisan-2.webp', '/images/showcase/concepts/artisan-3.webp'],
    year: '2026',
    accent: '#C8A27A',
  },
]

export const REALISATIONS: Realisation[] = [...CLIENTS, ...PERSO, ...CONCEPTS]
