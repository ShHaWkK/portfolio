import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Shield, Globe, Wrench, Star, GitFork } from 'lucide-react'
import { useL } from '../i18n/useL'
import type { L as Txt } from '../i18n/useL'

//  Types ─
type Cat    = 'Security' | 'Web' | 'Tools'
type Status = 'Active' | 'Completed' | 'WIP'

interface Project {
  id: string
  title: string
  repo?: string        // "ShHaWkK/HoneyCred"
  description: Txt
  category: Cat
  stack: Array<{ name: string; color: string }>
  github?: string
  demo?: string
  status: Status
  year: string
  stars?: number
  forks?: number
  featured?: boolean
}

//  Language colours (GitHub palette) ─
const L = {
  Python:     '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Bash:       '#89e051',
  Docker:     '#384d54',
  Rust:       '#dea584',
  React:      '#61dafb',
  NextJs:     '#ffffff',
  Tailwind:   '#38bdf8',
  pwntools:   '#FF3E3E',
  YARA:       '#9A4DFF',
  Volatility: '#00FF9D',
  Framer:     '#bb4fff',
  Vite:       '#646cff',
  gdb:        '#FF8C00',
  Perl:         '#0298c3',
  FastAPI:      '#009688',
  SQLite:       '#003b57',
  PowerShell:   '#5391FE',
  ReactNative:  '#61dafb',
  Expo:         '#4B5563',
  CryptoJS:     '#9A4DFF',
  C:            '#555555',
  Shell:        '#89e051',
  Node:         '#339933',
  PostgreSQL:   '#336791',
  Prisma:       '#2D3748',
  NextJs15:     '#e2e8f0',
  LiveKit:      '#f84343',
  Express:      '#68A063',
  AWS:          '#FF9900',
}

//  Projects data ─
const PROJECTS: Project[] = [
  {
    id: 'live-platform',
    title: 'Live Platform',
    repo: 'ShHaWkK/template-azure-site',
    description: {
      fr: 'Live interactif avec quiz synchronisé en temps réel : Amazon IVS, Redis et SSE. CI/CD GitHub Actions : typage, lint, audit des dépendances, images Docker et déploiement.',
      en: 'Interactive live platform with a real-time synchronised quiz: Amazon IVS, Redis and SSE. GitHub Actions CI/CD: type checks, lint, dependency audit, Docker images and deployment.',
    },
    category: 'Web',
    stack: [{ name: 'Next.js', color: L.NextJs }, { name: 'TypeScript', color: L.TypeScript }, { name: 'AWS', color: L.AWS }, { name: 'Docker', color: L.Docker }],
    github: 'https://github.com/ShHaWkK/template-azure-site',
    status: 'Active',
    year: '2026',
  },
  {
    id: 'bot-news-cyber',
    title: 'Bot News Cyber',
    repo: 'ShHaWkK/Bot_News_Cyber',
    description: {
      fr: 'Bot de veille cyber : collecte des flux, normalisation, dédoublonnage, enrichissement et alertes.',
      en: 'Cyber news bot: feed collection, normalisation, deduplication, enrichment and alerts.',
    },
    category: 'Tools',
    stack: [{ name: 'Python', color: L.Python }],
    github: 'https://github.com/ShHaWkK/Bot_News_Cyber',
    status: 'Active',
    year: '2026',
  },
  {
    id: 'durcissement-ad',
    title: 'Durcissement AD',
    repo: 'ShHaWkK/Durcissement_AD',
    description: {
      fr: 'Durcissement Active Directory par GPO : LLMNR et SMBv1 désactivés, signature SMB et LDAP, channel binding, journalisation LDAP.',
      en: 'Active Directory hardening through GPOs: LLMNR and SMBv1 disabled, SMB and LDAP signing, channel binding, LDAP logging.',
    },
    category: 'Security',
    stack: [{ name: 'PowerShell', color: L.PowerShell }],
    github: 'https://github.com/ShHaWkK/Durcissement_AD',
    status: 'Completed',
    year: '2025',
  },
  {
    id: 'fat32-parser',
    title: 'FAT32 Parser',
    repo: 'ShHaWkK/FAT32_parsing',
    description: {
      fr: "Réimplémentation de FAT32 à partir d'une image disque brute, octet par octet : bibliothèque no_std séparée du binaire.",
      en: 'FAT32 reimplementation from a raw disk image, byte by byte, with a no_std library kept separate from the binary.',
    },
    category: 'Tools',
    stack: [{ name: 'Rust', color: L.Rust }],
    github: 'https://github.com/ShHaWkK/FAT32_parsing',
    status: 'Completed',
    year: '2025',
  },
  {
    id: 'port-knocking',
    title: 'Port Knocking',
    repo: 'ShHaWkK/PortKnocking',
    description: {
      fr: "Ouverture d'un port sensible seulement après une séquence précise de paquets TCP SYN, avec règle iptables temporaire.",
      en: 'Opens a sensitive port only after a specific sequence of TCP SYN packets, using a temporary iptables rule.',
    },
    category: 'Security',
    stack: [{ name: 'Python', color: L.Python }],
    github: 'https://github.com/ShHaWkK/PortKnocking',
    status: 'Completed',
    year: '2025',
  },
  {
    id: 'aegislegacy',
    title: 'AegisLegacy',
    repo: 'ShHaWkK/AegisLegacy',
    description: {
      fr: 'Plateforme de sécurité runtime pour code legacy Perl/Python : moteur de règles YAML, API FastAPI + SQLite, CLI Typer, et agent Perl autonome, score de risque explicable, pas de boîte noire.',
      en: 'Runtime security platform for legacy Perl/Python code: YAML rule engine, FastAPI + SQLite API, Typer CLI and a standalone Perl agent, with an explainable risk score, no black box.',
    },
    category: 'Security',
    stack: [
      { name: 'Python',  color: L.Python },
      { name: 'Perl',    color: L.Perl },
      { name: 'FastAPI', color: L.FastAPI },
      { name: 'SQLite',  color: L.SQLite },
    ],
    github: 'https://github.com/ShHaWkK/AegisLegacy',
    status: 'Active',
    year: '2026',
    featured: true,
  },
  {
    id: 'honeyssh',
    title: 'HoneySSH',
    repo: 'ShHaWkK/HoneySSH',
    description: {
      fr: 'Honeypot SSH avancé pour capturer les credentials et analyser les TTPs des attaquants : session replay, export d\'IoC, logs structurés.',
      en: 'Advanced SSH honeypot that captures credentials and analyses attacker TTPs: session replay, IoC export, structured logs.',
    },
    category: 'Security',
    stack: [
      { name: 'Python',  color: L.Python },
      { name: 'asyncio', color: L.Python },
      { name: 'Docker',  color: L.Docker },
    ],
    github: 'https://github.com/ShHaWkK/HoneySSH',
    status: 'Active',
    year: '2025',
    featured: true,
  },
  {
    id: 'honeyftp',
    title: 'HoneyFTP',
    repo: 'ShHaWkK/HoneyFTP',
    description: {
      fr: 'Piège FTP pour capturer les tentatives de connexion et analyser les patterns d\'attaque : brute-force, exfiltration, credentiels.',
      en: 'FTP trap that captures login attempts and analyses attack patterns: brute force, exfiltration, credentials.',
    },
    category: 'Security',
    stack: [
      { name: 'Python', color: L.Python },
      { name: 'Bash',   color: L.Bash },
    ],
    github: 'https://github.com/ShHaWkK/HoneyFTP',
    status: 'Active',
    year: '2025',
  },
  {
    id: 'honeyhttp',
    title: 'HoneyHTTP',
    repo: 'ShHaWkK/HoneyHTTP',
    description: {
      fr: 'Honeypot HTTP pour détecter scans automatisés, injections SQL/XSS et bots malveillants avec fingerprinting des attaquants.',
      en: 'HTTP honeypot that detects automated scans, SQL/XSS injections and malicious bots, with attacker fingerprinting.',
    },
    category: 'Security',
    stack: [
      { name: 'JavaScript', color: L.JavaScript },
      { name: 'Docker',     color: L.Docker },
    ],
    github: 'https://github.com/ShHaWkK/HoneyHTTP',
    status: 'Active',
    year: '2025',
  },
  {
    id: 'honeyrdp',
    title: 'HoneyRDP',
    repo: 'ShHaWkK/HoneyRDP',
    description: {
      fr: 'Piège RDP simulant un bureau Windows pour capturer les tentatives de connexion à distance et analyser les outils d\'attaque.',
      en: 'RDP trap simulating a Windows desktop to capture remote login attempts and analyse attack tooling.',
    },
    category: 'Security',
    stack: [
      { name: 'PowerShell', color: L.PowerShell },
      { name: 'Python',     color: L.Python },
    ],
    github: 'https://github.com/ShHaWkK/HoneyRDP',
    status: 'Active',
    year: '2025',
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    repo: 'ShHaWkK/portfolio',
    description: {
      fr: 'Ce portfolio — blog CVE/CTF, animations Framer Motion, i18n FR/EN, design sombre et sobre.',
      en: 'This portfolio: CVE/CTF blog, Framer Motion animations, FR/EN i18n, dark and understated design.',
    },
    category: 'Web',
    stack: [
      { name: 'React',      color: L.React },
      { name: 'TypeScript', color: L.TypeScript },
      { name: 'Tailwind',   color: L.Tailwind },
      { name: 'Vite',       color: L.Vite },
      { name: 'Framer',     color: L.Framer },
    ],
    github: 'https://github.com/ShHaWkK/portfolio',
    demo: 'https://alexandreuzan.fr',
    status: 'Active',
    year: '2025',
    stars: 8,
    featured: true,
  },
  {
    id: 'ajmtech',
    title: 'ajmtech.fr',
    description: {
      fr: 'Agence freelance — plateformes événementielles et e-commerce pour Givenchy, L\'Oréal, Kenzo, Rabanne.',
      en: 'Freelance studio: event and e-commerce platforms for Givenchy, L\'Oréal, Kenzo, Rabanne.',
    },
    category: 'Web',
    stack: [
      { name: 'Next.js',    color: L.NextJs },
      { name: 'TypeScript', color: L.TypeScript },
      { name: 'Tailwind',   color: L.Tailwind },
    ],
    demo: 'https://ajmtech.fr',
    status: 'Active',
    year: '2024',
  },
  {
    id: 'ctf-toolkit',
    title: 'CTF Toolkit',
    description: {
      fr: 'Scripts Python pour CTF : exploitation web, reverse, crypto classique, pwn et OSINT. Automatise les étapes récurrentes.',
      en: 'Python scripts for CTFs: web exploitation, reverse engineering, classical crypto, pwn and OSINT. Automates the recurring steps.',
    },
    category: 'Tools',
    stack: [
      { name: 'Python',   color: L.Python },
      { name: 'pwntools', color: L.pwntools },
      { name: 'Bash',     color: L.Bash },
    ],
    status: 'WIP',
    year: '2024',
  },
  {
    id: 'malware-analyzer',
    title: 'Malware Analyzer',
    description: {
      fr: 'Sandbox d\'analyse dynamique : logging syscalls, détection comportementale, extraction automatique d\'IoC avec YARA.',
      en: 'Dynamic analysis sandbox: syscall logging, behavioural detection, automatic IoC extraction with YARA.',
    },
    category: 'Security',
    stack: [
      { name: 'Python',     color: L.Python },
      { name: 'YARA',       color: L.YARA },
      { name: 'Volatility', color: L.Volatility },
      { name: 'Docker',     color: L.Docker },
    ],
    status: 'WIP',
    year: '2025',
  },
  {
    id: 'pwn-college',
    title: 'PWN College Notes',
    description: {
      fr: 'Write-ups pwn.college : kernel exploitation, ROP chains, heap feng-shui, shellcoding. Actuellement top 5% de la plateforme.',
      en: 'pwn.college write-ups: kernel exploitation, ROP chains, heap feng shui, shellcoding. Currently in the platform\'s top 5%.',
    },
    category: 'Security',
    stack: [
      { name: 'Python',   color: L.Python },
      { name: 'pwntools', color: L.pwntools },
      { name: 'gdb',      color: L.gdb },
    ],
    demo: 'https://pwn.college/hacker/ShHawk',
    status: 'Active',
    year: '2024',
  },
  // ── Security ──────────────────────────────────────────
  {
    id: 'ld-preload',
    title: 'LD_PRELOAD Malware',
    repo: 'ShHaWkK/LD_PRELOAD_malware',
    description: {
      fr: 'Malware pédagogique Linux : interception syscalls via LD_PRELOAD, capture de credentials SSH, dissimulation de connexions réseau et C2 chiffré SSL/TLS.',
      en: 'Educational Linux malware: syscall interception via LD_PRELOAD, SSH credential capture, hidden network connections and an SSL/TLS-encrypted C2.',
    },
    category: 'Security',
    stack: [
      { name: 'C',      color: L.C },
      { name: 'Python', color: L.Python },
    ],
    github: 'https://github.com/ShHaWkK/LD_PRELOAD_malware',
    status: 'Completed',
    year: '2026',
    featured: true,
  },
  {
    id: 'usblok',
    title: 'USBlok',
    repo: 'ShHaWkK/USBlok',
    description: {
      fr: 'Protection Linux contre les attaques USB (badUSB, RubberDucky, PoisonTap) : désactivation automatique des drivers, liste blanche et fenêtre d\'activation de 10 secondes.',
      en: 'Linux protection against USB attacks (BadUSB, Rubber Ducky, PoisonTap): drivers disabled automatically, allow list and a 10-second activation window.',
    },
    category: 'Security',
    stack: [
      { name: 'Shell',  color: L.Shell },
      { name: 'Bash',   color: L.Bash },
    ],
    github: 'https://github.com/ShHaWkK/USBlok',
    status: 'Active',
    year: '2025',
  },
  {
    id: 'wifi-scanner',
    title: 'Wifi Scanner',
    repo: 'ShHaWkK/Wifi_Scanner',
    description: {
      fr: 'Outil d\'audit WiFi : scan SSID/BSSID, capture de paquets, détection WPA2/WPA3, identification de réseaux rogue, déauth detection et rapports HTML/PDF.',
      en: 'WiFi audit tool: SSID/BSSID scan, packet capture, WPA2/WPA3 detection, rogue network identification, deauth detection and HTML/PDF reports.',
    },
    category: 'Security',
    stack: [
      { name: 'Python', color: L.Python },
      { name: 'Bash',   color: L.Bash },
    ],
    github: 'https://github.com/ShHaWkK/Wifi_Scanner',
    status: 'Active',
    year: '2025',
  },
  // ── Web ───────────────────────────────────────────────
  {
    id: 'atelier-nova',
    title: 'Atelier Nova',
    repo: 'ShHaWkK/atelier-nova',
    description: {
      fr: 'Plateforme artisanale complète : site public premium + back-office admin (leads, devis, réservations, blog). Next.js 15 App Router, Prisma ORM, NextAuth v5, Tailwind.',
      en: 'Complete craft-business platform: premium public site + admin back office (leads, quotes, bookings, blog). Next.js 15 App Router, Prisma ORM, NextAuth v5, Tailwind.',
    },
    category: 'Web',
    stack: [
      { name: 'Next.js',    color: L.NextJs15 },
      { name: 'TypeScript', color: L.TypeScript },
      { name: 'Prisma',     color: L.Prisma },
      { name: 'Tailwind',   color: L.Tailwind },
    ],
    github: 'https://github.com/ShHaWkK/atelier-nova',
    status: 'Active',
    year: '2026',
    featured: true,
  },
  {
    id: 'candipilot',
    title: 'CandiPilot',
    repo: 'ShHaWkK/CandiPilot',
    description: {
      fr: 'Application web de gestion de candidatures : suivi des candidats, workflow de recrutement et tableau de bord RH. Next.js 15, Prisma ORM, déployé sur Vercel.',
      en: 'Job application tracker: candidate follow-up, recruitment workflow and HR dashboard. Next.js 15, Prisma ORM, deployed on Vercel.',
    },
    category: 'Web',
    stack: [
      { name: 'Next.js',    color: L.NextJs15 },
      { name: 'TypeScript', color: L.TypeScript },
      { name: 'Prisma',     color: L.Prisma },
      { name: 'Tailwind',   color: L.Tailwind },
    ],
    github: 'https://github.com/ShHaWkK/CandiPilot',
    status: 'Active',
    year: '2025',
  },
  {
    id: 'bsrq-viewerhub',
    title: 'BSRQ ViewerHub',
    repo: 'ShHaWkK/BSRQ-ViewerHub',
    description: {
      fr: 'Dashboard temps réel pour le monitoring de viewers YouTube lors d\'événements live : React frontend, Node.js/Express backend, PostgreSQL, Docker, export CSV.',
      en: 'Real-time dashboard monitoring YouTube viewers during live events: React frontend, Node.js/Express backend, PostgreSQL, Docker, CSV export.',
    },
    category: 'Web',
    stack: [
      { name: 'React',      color: L.React },
      { name: 'Node.js',    color: L.Node },
      { name: 'Express',    color: L.Express },
      { name: 'PostgreSQL', color: L.PostgreSQL },
    ],
    github: 'https://github.com/ShHaWkK/BSRQ-ViewerHub',
    status: 'Active',
    year: '2025',
  },
  // ── Tools ─────────────────────────────────────────────
  {
    id: 'pve-vm-forge',
    title: 'PVE VM Forge',
    repo: 'ShHaWkK/pve-vm-forge',
    description: {
      fr: 'Automatisation de création de VMs Proxmox depuis templates cloud-init (Ubuntu, Debian, Kali). Réduit le provisioning de heures à minutes via scripts Bash.',
      en: 'Automated Proxmox VM creation from cloud-init templates (Ubuntu, Debian, Kali). Cuts provisioning from hours to minutes with Bash scripts.',
    },
    category: 'Tools',
    stack: [
      { name: 'Shell',  color: L.Shell },
      { name: 'Bash',   color: L.Bash },
      { name: 'Docker', color: L.Docker },
    ],
    github: 'https://github.com/ShHaWkK/pve-vm-forge',
    status: 'Active',
    year: '2026',
  },
  {
    id: 'jarvis-os',
    title: 'Jarvis OS',
    repo: 'ShHaWkK/jarvis-OS',
    description: {
      fr: 'Assistant IA personnel auto-hébergé : pipeline vocal temps réel STT → LLM → TTS via LiveKit, mémoire conversationnelle et tâches autonomes en arrière-plan.',
      en: 'Self-hosted personal AI assistant: real-time voice pipeline STT → LLM → TTS over LiveKit, conversational memory and autonomous background tasks.',
    },
    category: 'Tools',
    stack: [
      { name: 'Python',  color: L.Python },
      { name: 'LiveKit', color: L.LiveKit },
      { name: 'Docker',  color: L.Docker },
    ],
    github: 'https://github.com/ShHaWkK/jarvis-OS',
    status: 'WIP',
    year: '2026',
    featured: true,
  },
]

//  Design tokens per category 
const CAT_CONFIG: Record<Cat, { border: string; bg: string; text: string; label: Txt; icon: React.ReactNode }> = {
  Security: {
    border: 'border-l-neon-red/60',
    bg:     'bg-neon-red/5',
    text:   'text-neon-red',
    label:  { fr: 'Sécurité', en: 'Security' },
    icon:   <Shield className="w-3 h-3" />,
  },
  Web: {
    border: 'border-l-neon-blue/60',
    bg:     'bg-neon-blue/5',
    text:   'text-neon-blue',
    label:  { fr: 'Web', en: 'Web' },
    icon:   <Globe className="w-3 h-3" />,
  },
  Tools: {
    border: 'border-l-neon-green/60',
    bg:     'bg-neon-green/5',
    text:   'text-neon-green',
    label:  { fr: 'Outils', en: 'Tools' },
    icon:   <Wrench className="w-3 h-3" />,
  },
}

const STATUS_DOT: Record<Status, string> = {
  Active:    'bg-emerald-400',
  Completed: 'bg-indigo-400',
  WIP:       'bg-amber-300',
}

const STATUS_LABEL: Record<Status, Txt> = {
  Active:    { fr: 'Actif', en: 'Active' },
  Completed: { fr: 'Terminé', en: 'Completed' },
  WIP:       { fr: 'En cours', en: 'In progress' },
}

//  Animation ─
const grid = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const card = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
}

//  Card component ─
const ProjectCard = ({ p }: { p: Project }) => {
  const cfg = CAT_CONFIG[p.category]
  const l = useL()

  return (
    <motion.article
      variants={card}
      layout
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
      className={`group flex flex-col bg-[#0D1117] border border-gray-800/60 hover:border-gray-700 transition-colors duration-200 p-5`}
    >
      {/* Top row — category + status + year */}
      <div className="flex items-center justify-between mb-3">
        <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold ${cfg.text} ${cfg.bg} px-2 py-0.5 border border-current/20`}>
          {cfg.icon}
          {l(cfg.label)}
        </span>
        <div className="flex items-center gap-3 text-[10px] text-gray-700">
          {p.stars !== undefined && (
            <span className="flex items-center gap-1">
              <Star className="w-2.5 h-2.5" />
              {p.stars}
            </span>
          )}
          {p.forks !== undefined && (
            <span className="flex items-center gap-1">
              <GitFork className="w-2.5 h-2.5" />
              {p.forks}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[p.status]}`} />
            {l(STATUS_LABEL[p.status])}
          </span>
        </div>
      </div>

      {/* Repo / title */}
      <div className="mb-1">
        {p.repo && (
          <span className="text-[10px] text-gray-600 block mb-0.5">{p.repo}</span>
        )}
        <h3 className="font-bold text-white text-[0.95rem] leading-snug group-hover:text-indigo-300 transition-colors duration-150">
          {p.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-gray-500 text-xs leading-relaxed flex-1 mb-4 mt-1.5">
        {l(p.description)}
      </p>

      {/* Language dots */}
      <div className="flex flex-wrap items-center gap-3 mb-4 pt-3 border-t border-gray-800/60">
        {p.stack.map(s => (
          <span key={s.name} className="flex items-center gap-1.5 text-[10px] text-gray-500">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 text-[11px]">
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-gray-600 hover:text-white transition-colors duration-150"
          >
            <Github className="w-3.5 h-3.5" />
            Code
          </a>
        )}
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 transition-colors duration-150 ${cfg.text} hover:opacity-80`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {p.category === 'Web' ? l({ fr: 'En ligne', en: 'Live' }) : l({ fr: 'Voir', en: 'View' })}
          </a>
        )}
        <span className="ml-auto text-gray-800">{p.year}</span>
      </div>
    </motion.article>
  )
}

//  Section ─
type Filter = Cat | 'All'

const Projects = () => {
  const [filter, setFilter] = useState<Filter>('All')
  const l = useL()
  const tabLabel = (f: Filter) => (f === 'All' ? l({ fr: 'Tous', en: 'All' }) : l(CAT_CONFIG[f].label))

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter)
  const tabs: Filter[] = ['All', 'Security', 'Web', 'Tools']
  const count = (f: Filter) => f === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === f).length

  return (
    <section id="projects" className="section bg-background relative">
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(99,102,241,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10">

        {/* Header — left-aligned, no terminal badge */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">{l({ fr: 'Projets personnels', en: 'Personal projects' })}</p>
          <h2 className="font-inter font-black text-white leading-none tracking-tight" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
            {l({ fr: 'Ce que je construis', en: 'What I build' })}
          </h2>
          <p className="text-gray-500 mt-3 text-sm max-w-md">
            {l({
              fr: 'Outils de sécurité, sites web, scripts CTF : tout est open source ou accessible en ligne.',
              en: 'Security tools, websites, CTF scripts: everything is open source or available online.',
            })}
          </p>
        </motion.div>

        {/* Filter — minimal pill tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex gap-1 mb-8 flex-wrap"
        >
          {tabs.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs rounded-sm transition-all duration-150 border ${
                filter === f
                  ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-300'
                  : 'border-gray-800 text-gray-600 hover:text-gray-400 hover:border-gray-700'
              }`}
            >
              {tabLabel(f)}
              <span className="ml-1.5 opacity-50">({count(f)})</span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={grid}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {visible.map(p => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-gray-800/60 text-[11px] text-gray-700"
        >
          <span>{PROJECTS.length} {l({ fr: 'projets', en: 'projects' })}</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {PROJECTS.filter(p => p.status === 'Active').length} {l({ fr: 'actifs', en: 'active' })}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-300" />
            {PROJECTS.filter(p => p.status === 'WIP').length} {l({ fr: 'en cours', en: 'in progress' })}
          </span>
          <a
            href="https://github.com/ShHaWkK"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1.5 text-gray-600 hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            {l({ fr: 'Voir tout sur GitHub', en: 'See everything on GitHub' })}
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
