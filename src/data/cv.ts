// Source unique des CV affichés sur /cv et exportés en PDF (npm run cv-pdf).
// Les faits sont communs ; seuls l'accroche, les compétences et le choix des
// points changent selon le poste visé.

export type CvRole = 'data' | 'cyber' | 'dev'

export interface CvProfile {
  id: CvRole
  tab: string
  headline: string
  intro: string
  skills: { label: string; items: string }[]
  projects: string[]
  pdf: string
}

export const CV_PROFILES: CvProfile[] = [
  {
    id: 'data',
    tab: 'Data & infrastructure',
    headline: 'Ingénierie de données, infrastructure et cybersécurité',
    intro:
      "Je conçois et sécurise des plateformes qui collectent, stockent et exposent des données : pipelines de collecte, API, bases PostgreSQL, déploiement cloud et supervision. Chez BSRQ Media, j'ai mis en place la CI/CD GitHub Actions et la supervision Grafana d'une plateforme de streaming. Mon double profil développement et cybersécurité me permet d'intégrer dès la conception la traçabilité, le contrôle des accès et la documentation.",
    skills: [
      { label: 'Langages', items: 'Python, SQL, TypeScript, Bash, PowerShell' },
      { label: 'Collecte et données', items: 'pipelines de collecte et de corrélation, API REST (FastAPI, Node.js), analytics (Plausible, Matomo)' },
      { label: 'Bases de données', items: 'PostgreSQL, ClickHouse, InfluxDB, MySQL, Prisma, Alembic' },
      { label: 'Cloud', items: 'AWS (ECS Fargate, RDS, S3, CloudFront, WAF, SES, IVS), Azure (Functions, SSO)' },
      { label: 'CI/CD et infrastructure', items: 'Git, GitHub Actions, tests Playwright et Vitest, Docker, Terraform, Linux, Proxmox, Nginx' },
      { label: 'Logs et observabilité', items: 'Grafana, InfluxDB, Graylog, Elastic, Splunk, Wazuh, tests de charge k6' },
      { label: 'Sécurité', items: 'analyse SOC, durcissement Linux, TLS et PKI, gestion des accès' },
    ],
    projects: ['viewerhub', 'liveplatform', 'newsbot', 'pve'],
    pdf: '/cv/CV_Alexandre_UZAN_Data_Infrastructure.pdf',
  },
  {
    id: 'cyber',
    tab: 'Cybersécurité & SOC',
    headline: 'Cybersécurité : SOC, audit et sécurisation d’infrastructures',
    intro:
      "Analyste SOC et développeur, je couvre la détection, l'investigation et la réponse à incident, ainsi que l'audit et le durcissement des systèmes. Je développe aussi mes propres outils de sécurité en Python et en Rust. Ma pratique offensive (CTF, top 5 % sur pwn.college) nourrit mon travail défensif.",
    skills: [
      { label: 'Détection et SOC', items: 'Wazuh, Elastic, Splunk, Graylog, Suricata, Sysmon, MITRE ATT&CK' },
      { label: 'Investigation', items: 'EDR, IDS/IPS, analyse de journaux, phishing et malwares, Volatility, YARA, Wireshark' },
      { label: 'Audit offensif', items: 'pentest web (OWASP Top 10), Burp Suite, Nmap, Metasploit, Ghidra, audit Wi-Fi' },
      { label: 'Sécurisation', items: 'durcissement Linux et Active Directory, TLS et PKI, pare-feu pfSense et OPNsense, Fail2ban, VLAN, VPN' },
      { label: 'Développement', items: 'Python, Rust, C, Bash, PowerShell' },
      { label: 'Infrastructure', items: 'Proxmox, Docker, Aruba, AWS WAF, GitHub Actions, Grafana, InfluxDB' },
    ],
    projects: ['honeyssh', 'aegis', 'adhardening', 'newsbot', 'fat32'],
    pdf: '/cv/CV_Alexandre_UZAN_Cybersecurite_SOC.pdf',
  },
  {
    id: 'dev',
    tab: 'Développement fullstack',
    headline: 'Développeur fullstack, de l’architecture au déploiement',
    intro:
      "Je conçois et livre des plateformes web sur mesure : événementiel, réservation, live streaming et back-offices. J'interviens sur toute la chaîne, de l'interface à la base de données, jusqu'à la mise en production. Mon expérience en cybersécurité se retrouve dans chaque projet : authentification, contrôle des accès et tests de charge.",
    skills: [
      { label: 'Frontend', items: 'React, Next.js, TypeScript, React Native, Tailwind CSS' },
      { label: 'Backend', items: 'Node.js, Express, FastAPI, Laravel, API REST, WebSocket' },
      { label: 'Bases de données', items: 'PostgreSQL, MySQL, SQLite, Redis, Prisma' },
      { label: 'Streaming et paiement', items: 'AWS IVS, HLS, Stripe, Apple Wallet et Google Wallet' },
      { label: 'Déploiement', items: 'CI/CD GitHub Actions, Docker, AWS (ECS Fargate, RDS, CloudFront), Azure, Vercel, Nginx' },
      { label: 'Qualité et sécurité', items: 'tests unitaires et E2E (Vitest, Playwright), k6, OWASP Top 10, supervision Grafana' },
    ],
    projects: ['viewerhub', 'liveplatform', 'nova', 'candipilot'],
    pdf: '/cv/CV_Alexandre_UZAN_Developpeur_Fullstack.pdf',
  },
]

const ALL: CvRole[] = ['data', 'cyber', 'dev']

export interface CvJob {
  title: string
  company: string
  period: string
  points: { text: string; roles: CvRole[] }[]
}

export const CV_JOBS: CvJob[] = [
  {
    title: 'Ingénieur cybersécurité et développeur fullstack indépendant',
    company: 'AJM Tech',
    period: 'Missions 2026',
    points: [
      { roles: ALL, text: "Migration Matomo 4.11 vers 5.11 pour une université parisienne : conteneurisation Docker, documentation et formation des équipes." },
      { roles: ALL, text: 'Migration Graylog (terminée) : plateforme de centralisation de logs, environ 20 To de données.' },
      { roles: ['data', 'dev'], text: 'SaaS de cartes de fidélité Apple Wallet et Google Wallet : multi-commerçant, scan de QR code et statistiques en temps réel.' },
      { roles: ['cyber'], text: 'Conception de supports de formation en Cyber Threat Intelligence : MITRE ATT&CK, MISP, OpenCTI, STIX/TAXII.' },
    ],
  },
  {
    title: 'Analyste SOC et développeur',
    company: 'BSRQ Media',
    period: "Octobre 2025 – aujourd'hui",
    points: [
      { roles: ALL, text: 'Clients grands comptes accompagnés, dont Arianespace et Michelin.' },
      { roles: ALL, text: 'CI/CD GitHub Actions : détection des composants modifiés, contrôles Python et TypeScript, déploiement ciblé en production, migrations de base de données.' },
      { roles: ALL, text: "Supervision et mesure d'audience : métriques InfluxDB, tableaux de bord Grafana, analytics Plausible sur ClickHouse." },
      { roles: ['data', 'dev'], text: "Plateforme de streaming en marque blanche, en équipe : API FastAPI, PostgreSQL, tableau de bord Next.js, multi-CDN (CloudFront, Gcore, AWS IVS), bascule automatique et URLs signées." },
      { roles: ['data', 'cyber'], text: "Pipelines de collecte et de corrélation d'événements de sécurité (Azure, bases de données)." },
      { roles: ['data', 'dev'], text: 'Billetterie événementielle pour une maison de luxe, en équipe (2026) : Next.js, PostgreSQL et AWS (ECS Fargate, RDS, CloudFront, WAF, SES).' },
      { roles: ['data', 'dev'], text: 'Webcasts sécurisés pour le secteur bancaire (2026) : CI complète avec tests unitaires et E2E Playwright, tests de charge k6.' },
      { roles: ['data', 'dev'], text: "Plateforme de réservation, Next.js et PostgreSQL (2026) : quotas, liste d'attente, rappels email et SMS, QR code, exports Excel." },
      { roles: ['dev'], text: 'Application iPad React Native déployée sur une trentaine de tablettes via TestFlight : vidéo locale, chat en direct, notifications push.' },
      { roles: ['dev'], text: "LiveClipper : ingestion d'un flux HLS, timeline d'édition et export d'extraits pendant le direct (Python, React)." },
      { roles: ['cyber'], text: 'Surveillance SIEM en temps réel, triage et escalade des incidents, threat hunting et playbooks (SOAR).' },
      { roles: ['cyber'], text: "Réponse à incident : force brute SSH (Fail2ban), énumération d'API (limitation de débit), tenue d'un journal d'incidents." },
      { roles: ['cyber'], text: "Audit interne et durcissement : SSH, conteneurs Docker, en-têtes HTTP, gestion des secrets." },
      { roles: ['cyber'], text: 'Sécurité de la plateforme de streaming : SSO Microsoft, limitation de débit, blocage géographique, filigrane et URLs signées.' },
      { roles: ['data'], text: "Surveillance SIEM, investigation des journaux et rapports d'incident." },
    ],
  },
  {
    title: 'Administrateur systèmes et réseaux',
    company: 'BSRQ Media',
    period: 'Septembre 2024 – octobre 2025',
    points: [
      { roles: ALL, text: "Administration de l'infrastructure : Proxmox, migration de machines virtuelles, Netgate, Aruba, pare-feu et Wi-Fi." },
      { roles: ALL, text: 'Supervision avec Grafana, conteneurisation Docker et automatisation.' },
      { roles: ['data', 'cyber'], text: 'Installation en datacenter et support de niveaux 1 et 2.' },
      { roles: ['dev'], text: "Développement web et maintenance des serveurs et de l'environnement de test." },
    ],
  },
  {
    title: 'Développeur web (stage)',
    company: 'First Conseil',
    period: 'Avril – août 2023',
    points: [
      { roles: ALL, text: "Développement d'applications web en PHP, Laravel et SQL." },
      { roles: ALL, text: 'Prototypage Figma et sécurisation des accès OpenSSH.' },
    ],
  },
]

export interface CvProject { name: string; year: string; text: string; repo: string }

const gh = (repo: string) => `https://github.com/ShHaWkK/${repo}`

export const CV_PROJECTS: Record<string, CvProject> = {
  viewerhub: { name: 'BSRQ ViewerHub', year: '2025', repo: gh('BSRQ-ViewerHub'), text: 'collecte et suivi en temps réel des audiences YouTube pendant les directs, stockage PostgreSQL, tableau de bord et export CSV. React, Node.js, Docker.' },
  aegis: { name: 'AegisLegacy', year: '2026', repo: gh('AegisLegacy'), text: 'moteur de règles YAML et score de risque explicable pour du code Perl et Python. FastAPI, SQLite, CLI.' },
  honeyssh: { name: 'HoneySSH', year: '2025', repo: gh('HoneySSH'), text: "capture d'attaques SSH, logs structurés et export d'indicateurs de compromission. Python asyncio, Docker." },
  pve: { name: 'PVE VM Forge', year: '2026', repo: gh('pve-vm-forge'), text: 'création automatisée de machines virtuelles Proxmox à partir de modèles cloud-init. Bash.' },
  liveplatform: { name: 'Live Platform', year: '2026', repo: gh('template-azure-site'), text: 'live interactif et quiz synchronisé, Amazon IVS, Redis et SSE. CI/CD GitHub Actions avec images Docker. Next.js, TypeScript.' },
  newsbot: { name: 'Bot News Cyber', year: '2026', repo: gh('Bot_News_Cyber'), text: 'collecte, normalisation, dédoublonnage et enrichissement de flux de veille cyber, avec alertes. Python.' },
  adhardening: { name: 'Durcissement AD', year: '2025', repo: gh('Durcissement_AD'), text: 'script de durcissement Active Directory par GPO : LLMNR, SMBv1, signature SMB et LDAP. PowerShell.' },
  fat32: { name: 'FAT32 Parser', year: '2025', repo: gh('FAT32_parsing'), text: "lecture d'images disque FAT32 octet par octet, bibliothèque no_std. Rust." },
  usblok: { name: 'USBlok', year: '2025', repo: gh('USBlok'), text: 'protection Linux contre les attaques USB (BadUSB, Rubber Ducky) par liste blanche. Shell.' },
  wifi: { name: 'Wifi Scanner', year: '2025', repo: gh('Wifi_Scanner'), text: "audit Wi-Fi, détection de réseaux illégitimes et rapports HTML et PDF. Python, Bash." },
  nova: { name: 'Atelier Nova', year: '2026', repo: gh('atelier-nova'), text: 'site public et back-office (prospects, devis, réservations, blog). Next.js, Prisma, NextAuth.' },
  candipilot: { name: 'CandiPilot', year: '2025', repo: gh('CandiPilot'), text: 'gestion de candidatures, étapes de recrutement et tableau de bord RH. Next.js, Prisma.' },
}

export const CV_EDUCATION = [
  { title: 'Master Cybersécurité, ESGI Paris', period: '2025 – en cours' },
  { title: 'Bachelor Cybersécurité, ESGI Paris', period: '2024 – 2025, mention Bien' },
  { title: 'Certification', period: 'Cisco CCNA' },
]

export const CV_INFO = [
  { label: 'Langue', text: 'français courant' },
  { label: 'Disponibilité', text: 'début 2027, distanciel avec déplacements ponctuels possibles' },
  { label: 'Références', text: 'coordonnées communiquées sur demande' },
]
