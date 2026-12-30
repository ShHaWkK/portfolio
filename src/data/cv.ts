// Source unique des CV affichés sur /cv et exportés en PDF (npm run cv-pdf).
// Les faits sont communs ; le titre, l'accroche, l'ordre et les points retenus
// changent selon le poste visé.

export type CvRole = 'data' | 'devsecops' | 'cyber' | 'web' | 'fullstack' | 'formateur'
type JobId = 'ajm' | 'soc' | 'arianespace' | 'admin' | 'formateur' | 'stages'

export interface CvProfile {
  id: CvRole
  tab: string
  headline: string
  keywords: string
  status: string
  intro: string
  jobs: JobId[]
  skills: string[]
  projects: string[]
  pdf: string
}

// ── Compétences ──────────────────────────────────────────────────
export const CV_SKILLS: Record<string, { label: string; items: string }> = {
  data: { label: 'Données', items: 'PostgreSQL, ClickHouse, InfluxDB, MySQL, MongoDB, Redis, SQL, Prisma, Alembic, modélisation, migrations, pipelines de collecte, API REST, analytics (Matomo, Plausible)' },
  langages: { label: 'Langages', items: 'Python, SQL, TypeScript, Rust, Go, Bash, PowerShell' },
  cloud: { label: 'Cloud et DevOps', items: 'Azure (Functions, AKS, Azure DevOps), AWS (RDS, S3, CloudFront, WAF, IVS), OVHcloud, Docker, Kubernetes, Terraform, Ansible, CI/CD (GitHub Actions, GitLab CI), HAProxy, Nginx, Cloudflare' },
  observabilite: { label: 'Logs et supervision', items: 'Graylog, Elasticsearch, Kibana, Wazuh, Grafana, Prometheus, Zabbix, Nagios, Icinga 2' },
  soc: { label: 'SOC et SecOps', items: 'SIEM (Wazuh, IBM QRadar, Elastic Stack), EDR, IDS/IPS, SOAR, corrélation de logs, threat hunting, réponse aux incidents, analyse de phishing et de malwares, Cyber Threat Intelligence' },
  pentest: { label: 'Pentest et AppSec', items: 'OWASP Top 10, Burp Suite, Metasploit, Nmap, Wireshark, sécurité des API, audit Wi-Fi, exploitation binaire (ROP, ASLR, PIE), cryptographie, CTF' },
  systemes: { label: 'Systèmes et Active Directory', items: 'Linux, Windows Server, AD DS, GPO, Kerberos/NTLM, AD CS/PKI, LAPS, gMSA, IAM, durcissement ANSSI, gestion des correctifs' },
  reseau: { label: 'Réseau', items: 'TCP/IP, VLAN, OSPF, BGP, MPLS, VPN, DNS, DHCP, pfSense, OPNsense, Netgate, Cisco, Aruba, liaisons fibre et satellite' },
  virtualisation: { label: 'Virtualisation', items: 'Proxmox VE, VMware, KVM/QEMU, LXC, Hyper-V, GNS3, EVE-NG' },
  dev: { label: 'Développement', items: 'Python, Rust, Go, C, Bash, PowerShell, TypeScript, React, Next.js, Node.js, PHP/Laravel, FastAPI, Prisma, GraphQL, SQL' },
  frontend: { label: 'Front-end', items: 'React, Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Angular, Swift (iOS), interfaces responsives et accessibles, intégration Figma, i18n' },
  backend: { label: 'Back-end et API', items: 'Node.js, Express, FastAPI, PHP/Laravel, API REST, GraphQL, WebSocket, NextAuth, gestion des rôles, Stripe, Apple Wallet, Google Wallet, e-mail et SMS (AWS SES, SNS)' },
  hebergement: { label: 'Cloud et hébergement', items: 'AWS (WAF, RDS, S3, CloudFront, IVS), Azure, OVHcloud, Scaleway, Vercel, Heroku, Render, VPS Linux (Nginx, TLS, Docker Compose, sauvegardes)' },
  devops: { label: 'DevOps et qualité', items: 'GitHub Actions, GitLab CI, Docker, Terraform, Ansible, tests E2E (Playwright), tests de charge (k6), Grafana, Prometheus' },
  secudev: { label: 'Sécurité applicative', items: 'OWASP Top 10, sécurité des API, WAF, tests d’intrusion web, durcissement ANSSI, veille CERT-FR et CVE' },
  methodes: { label: 'Méthodes et outils', items: 'Agile/Scrum, Azure DevOps, Jira, Confluence, Figma, recette, documentation technique, formation des utilisateurs' },
}

// ── Versions par poste ───────────────────────────────────────────
export const CV_PROFILES: CvProfile[] = [
  {
    id: 'data',
    tab: 'Data & infrastructure',
    headline: 'Ingénierie de données et infrastructure',
    keywords: 'Python · SQL · PostgreSQL · Pipelines de logs · Azure · AWS · Docker · CI/CD · Grafana',
    status: 'Indépendant (AJM Tech), disponible début 2027, distanciel avec déplacements ponctuels',
    intro:
      "Je conçois et j'exploite des plateformes de données et de logs, de la collecte aux tableaux de bord. Migration Graylog d'environ 20 To, Matomo pour les 77 sites de Sorbonne Université, pipelines de collecte et de corrélation sur Azure chez BSRQ Media. Je développe en Python, SQL et TypeScript, je déploie en CI/CD et j'intègre la sécurité dès la conception. Expérience d'un environnement critique avec Arianespace.",
    jobs: ['ajm', 'soc', 'arianespace', 'admin', 'formateur', 'stages'],
    skills: ['langages', 'data', 'cloud', 'observabilite', 'systemes', 'methodes'],
    projects: ['viewerhub', 'newsbot', 'liveplatform'],
    pdf: '/cv/CV_Alexandre_UZAN_Data_Infrastructure.pdf',
  },
  {
    id: 'devsecops',
    tab: 'DevSecOps',
    headline: 'DevOps / DevSecOps',
    keywords: 'CI/CD · Docker · Kubernetes · Ansible · Terraform · Azure · Supervision · Sécurité',
    status: 'Indépendant (AJM Tech), Paris et télétravail',
    intro:
      "J'automatise, je déploie et je sécurise des infrastructures en production. Plus de 2 ans chez BSRQ Media, de l'administration systèmes et réseaux au DevSecOps : Ansible, Docker, pipelines CI/CD, Azure DevOps, supervision Grafana et Prometheus, durcissement selon l'ANSSI. En mission, migration d'une infrastructure Graylog d'environ 20 To. Habitué aux environnements critiques avec Arianespace : liaisons Kourou-métropole et maintien en conditions opérationnelles.",
    jobs: ['soc', 'ajm', 'arianespace', 'admin', 'formateur', 'stages'],
    skills: ['cloud', 'observabilite', 'virtualisation', 'systemes', 'soc', 'reseau', 'dev'],
    projects: ['aegis', 'honeypots', 'pve'],
    pdf: '/cv/CV_Alexandre_UZAN_DevSecOps.pdf',
  },
  {
    id: 'cyber',
    tab: 'Analyste SOC',
    headline: 'Analyste SOC, cybersécurité',
    keywords: 'SIEM · Détection et réponse aux incidents · Threat hunting · EDR · SOAR · Durcissement',
    status: "Disponible en CDI à partir de septembre 2027, à l'issue du Master 2",
    intro:
      "Analyste SOC chez BSRQ Media, après un an d'administration systèmes et réseaux dans la même entreprise. Au quotidien : SIEM (Wazuh, Elastic), investigation d'alertes EDR, IDS/IPS et pare-feu, threat hunting et playbooks SOAR. Je connais les infrastructures que je surveille, je sais les durcir et je développe mes propres outils de détection en Python et en Rust. Ma pratique du pentest et des CTF m'aide à anticiper les attaques.",
    jobs: ['soc', 'arianespace', 'admin', 'formateur', 'ajm', 'stages'],
    skills: ['soc', 'observabilite', 'pentest', 'systemes', 'reseau', 'cloud', 'dev'],
    projects: ['honeypots', 'aegis', 'malware', 'adhardening'],
    pdf: '/cv/CV_Alexandre_UZAN_Analyste_SOC.pdf',
  },
  {
    id: 'web',
    tab: 'Web & TMA',
    headline: "Consultant web et maintenance d'applications (TMA)",
    keywords: 'Pilotage · Chiffrage · Recette · Mise en ligne · Migration · Sécurité · AWS · CI/CD',
    status: "Indépendant, télétravail depuis l'Île-de-France, réunions sur place possibles",
    intro:
      "Fondateur d'AJM Tech, je conçois, mets en ligne et maintiens des plateformes web et mobiles depuis 2023, pour plus de 15 clients : luxe, banque et secteur public. Je reprends aussi des applications existantes, de l'analyse à la mise en ligne, avec un compte rendu régulier. Un seul interlocuteur pour le développement (React, Next.js, PHP/Laravel, Python) et pour l'exploitation sécurisée (AWS, Linux, Docker, supervision).",
    jobs: ['ajm', 'soc', 'arianespace', 'admin', 'formateur', 'stages'],
    skills: ['methodes', 'dev', 'hebergement', 'devops', 'secudev', 'systemes'],
    projects: ['nova', 'viewerhub'],
    pdf: '/cv/CV_Alexandre_UZAN_Consultant_Web_TMA.pdf',
  },
  {
    id: 'fullstack',
    tab: 'Full stack',
    headline: 'Développeur full stack TypeScript / Node.js',
    keywords: 'React · Next.js · Node.js · PostgreSQL · Prisma · Temps réel · Stripe · AWS · CI/CD',
    status: "Indépendant (AJM Tech), télétravail depuis l'Île-de-France",
    intro:
      "Je développe et mets en production des plateformes web et mobiles depuis 2023, pour plus de 15 clients : e-commerce, paiement, réservation, temps réel, live streaming et SaaS. Stack principale : React, Next.js, TypeScript, Node.js, PostgreSQL et Prisma. Je prends en charge toute la chaîne, de la conception à l'hébergement. Ma double compétence en cybersécurité se retrouve dans le code : contrôle d'accès, OWASP, durcissement et veille continue.",
    jobs: ['ajm', 'soc', 'arianespace', 'admin', 'formateur', 'stages'],
    skills: ['frontend', 'backend', 'data', 'hebergement', 'devops', 'secudev'],
    projects: ['nova', 'viewerhub', 'liveplatform', 'candipilot'],
    pdf: '/cv/CV_Alexandre_UZAN_Developpeur_Full_Stack.pdf',
  },
  {
    id: 'formateur',
    tab: 'Formateur',
    headline: 'Formateur cybersécurité, infrastructure et DevOps',
    keywords: 'CTI · Détection SOC · Sécurité Windows · OWASP · Réseaux · VMware · Docker · GitLab CI/CD',
    status: 'Indépendant, Paris et Île-de-France, actuellement en distanciel uniquement',
    intro:
      "Je forme des professionnels à ce que je pratique au quotidien : détection et réponse aux incidents, durcissement Windows, Linux et Active Directory, virtualisation, Docker et CI/CD. Une dizaine de sessions animées en 2026 pour des organismes certifiés Qualiopi. Environ 60 % de pratique, sur des labs construits à partir de situations de terrain, avec évaluation des acquis en fin de formation.",
    jobs: ['formateur', 'soc', 'arianespace', 'admin', 'ajm', 'stages'],
    skills: ['soc', 'pentest', 'systemes', 'reseau', 'virtualisation', 'cloud'],
    projects: ['honeypots', 'aegis'],
    pdf: '/cv/CV_Alexandre_UZAN_Formateur.pdf',
  },
]

export interface CvJob {
  title: string
  company: string
  period: string
  points: { text: string; roles: CvRole[] }[]
}

const ALL: CvRole[] = ['data', 'devsecops', 'cyber', 'web', 'fullstack', 'formateur']

// ── Expérience ───────────────────────────────────────────────────
export const CV_JOBS: Record<JobId, CvJob> = {
  ajm: {
    title: 'Fondateur, consultant et développeur',
    company: 'AJM Tech',
    period: "2023 – aujourd'hui",
    points: [
      { roles: ['data', 'devsecops', 'cyber', 'web'], text: "Okantis (12/2026, mission terminée) : migration d'une infrastructure Graylog d'environ 20 To sous Linux. Analyse de l'existant, points de collecte, rétention et stockage, TLS, DNS, flux HAProxy, tests, documentation d'exploitation et compte rendu quotidien." },
      { roles: ['data', 'devsecops', 'web'], text: 'Sorbonne Université (2026) : migration, sécurisation et déploiement de Matomo pour 77 sites, dans une équipe de 10 à 15 personnes. Validation technique et mise en ligne.' },
      { roles: ['web', 'fullstack'], text: "Clients (plus de 15) : Givenchy × Kenzo (LVMH), L'Oréal, Hermès, Prada, Valentino, Jean Paul Gaultier, Rabanne, Carolina Herrera, Caudalie, HSBC, Thermomix (Vorwerk), Comundi." },
      { roles: ['fullstack'], text: "E-commerce et paiement : boutique L'Oréal (vitrines multi-marques, catalogue, live shopping, espace client) et réservation Thermomix (quotas, liste d'attente, Stripe, billets QR code, rappels e-mail et SMS)." },
      { roles: ['fullstack'], text: 'Temps réel : plateformes événementielles en Next.js avec streaming Amazon IVS, chat modéré (WebSocket), quiz, replay et back-office. Application iOS pour Caudalie.' },
      { roles: ['web'], text: 'Réalisations : plateformes événementielles et live, billetterie, réservation avec QR code, application iOS, SaaS de cartes de fidélité Apple Wallet et Google Wallet.' },
      { roles: ['data', 'devsecops'], text: "Plateformes web pour plus de 15 clients du luxe, de la banque et du secteur public : architecture AWS (WAF, RDS PostgreSQL, haute disponibilité), Docker, CI/CD et tests de charge." },
      { roles: ['web', 'fullstack'], text: 'Production : billetterie Valentino sur AWS (WAF, reverse proxy, RDS PostgreSQL, haute disponibilité), webcasts sécurisés HSBC avec tests de charge k6, Docker et CI/CD GitHub Actions.' },
      { roles: ['data', 'fullstack'], text: 'SaaS multi-commerçants de cartes de fidélité Apple Wallet et Google Wallet : scan de QR code et statistiques en temps réel.' },
      { roles: ['web'], text: "Pilotage : recueil du besoin, chiffrage, suivi des demandes, recette et mise en ligne, dans des équipes allant jusqu'à 30 développeurs." },
      { roles: ['fullstack'], text: "Infrastructure : migration de Matomo pour 77 sites (Sorbonne Université) et d'une infrastructure Graylog d'environ 20 To (Okantis)." },
      { roles: ['formateur'], text: "Missions récentes : migration d'une infrastructure Graylog d'environ 20 To et déploiement de Matomo pour 77 sites de Sorbonne Université." },
    ],
  },
  soc: {
    title: 'Analyste SOC / DevSecOps',
    company: 'BSRQ Media, Paris',
    period: "09/2025 – aujourd'hui",
    points: [
      { roles: ['cyber', 'formateur', 'devsecops'], text: 'Surveillance SIEM en temps réel (Wazuh, Elasticsearch, Kibana) : triage, qualification et escalade des alertes selon leur criticité.' },
      { roles: ['cyber', 'formateur'], text: "Investigation des événements EDR, IDS/IPS, pare-feu et systèmes, rapports d'incident et recommandations." },
      { roles: ['cyber', 'formateur', 'devsecops'], text: 'Threat hunting, playbooks de réponse aux incidents (SOAR), analyse de phishing et de malwares.' },
      { roles: ['data', 'devsecops', 'cyber', 'web', 'fullstack'], text: 'Pipelines de collecte, de centralisation et de corrélation de logs (Azure, bases de données), alerting et tableaux de bord Grafana et Prometheus.' },
      { roles: ['data', 'devsecops', 'fullstack'], text: 'Plateforme de streaming en marque blanche, en équipe : FastAPI, PostgreSQL, Next.js, multi-CDN, métriques InfluxDB et analytics ClickHouse.' },
      { roles: ['data', 'devsecops', 'web', 'fullstack'], text: 'CI/CD GitHub Actions : contrôles Python et TypeScript, déploiement ciblé en production, migrations de base de données.' },
      { roles: ALL, text: 'Outils et automatisations : React/TypeScript, Prisma, Azure Functions, services en Rust et Python, Ansible.' },
      { roles: ['data', 'cyber', 'web'], text: 'Suivi sous Azure DevOps en Agile/Scrum : backlog, sprints et préparation des mises en production.' },
      { roles: ['data', 'devsecops', 'web', 'fullstack'], text: 'Accompagnement de grands comptes, dont Michelin.' },
    ],
  },
  arianespace: {
    title: 'Mission Arianespace : réseau, diffusion et support',
    company: 'BSRQ Media, Kourou et Paris',
    period: "2024 – aujourd'hui",
    points: [
      { roles: ['data', 'devsecops', 'cyber', 'formateur', 'web'], text: "Supervision et sécurisation de l'infrastructure réseau et de diffusion pendant les lancements, support technique sur site." },
      { roles: ['data', 'devsecops', 'cyber', 'formateur'], text: 'Liaisons réseau et télécom entre Kourou et la métropole pendant les campagnes : VPN, fibre et satellite.' },
      { roles: ['data', 'devsecops', 'web', 'fullstack'], text: "Conception d'une plateforme de centralisation des flux et des lives multi-plateformes (YouTube, Twitch)." },
      { roles: ['cyber'], text: 'Retransmission des lancements en direct : streaming, encodage et régie.' },
      { roles: ['formateur', 'fullstack'], text: "Maquettes d'interfaces sous Figma, présentations et formation des utilisateurs." },
    ],
  },
  admin: {
    title: 'Administrateur systèmes et réseaux',
    company: 'BSRQ Media, Paris',
    period: '09/2024 – 08/2025',
    points: [
      { roles: ['data', 'devsecops', 'cyber', 'web', 'formateur'], text: "Durcissement selon les recommandations de l'ANSSI, déploiements et configurations automatisés avec Ansible." },
      { roles: ['devsecops', 'cyber', 'formateur'], text: 'Virtualisation Proxmox, pare-feu Netgate, commutateurs et Wi-Fi Aruba et Netgear, segmentation VLAN.' },
      { roles: ALL, text: 'Migrations de serveurs et de services, correctifs, maintien en conditions opérationnelles, conteneurisation Docker.' },
      { roles: ['devsecops', 'cyber', 'formateur'], text: 'Installations en datacenter et sur sites clients, supervision (Zabbix, Nagios, Icinga 2), support N1/N2.' },
    ],
  },
  formateur: {
    title: 'Formateur technique indépendant',
    company: 'Organismes certifiés Qualiopi',
    period: '06/2026 – 11/2026',
    points: [
      { roles: ['data', 'devsecops', 'web', 'fullstack'], text: 'Une dizaine de sessions pour des professionnels : Docker, GitLab CI/CD, OWASP, VMware, réseaux, détection SOC, sécurité Windows et CTI.' },
      { roles: ['cyber'], text: 'Une dizaine de sessions pour des professionnels, dont détection SOC, Cyber Threat Intelligence, sécurité Windows et OWASP.' },
      { roles: ['formateur'], text: 'Une dizaine de sessions animées pour des professionnels.' },
      { roles: ['formateur'], text: 'Cybersécurité : Cyber Threat Intelligence (09/2026), détection SOC et sécurité Windows (10/2026), développement sécurisé et OWASP.' },
      { roles: ['formateur'], text: 'Infrastructure et DevOps : réseaux et infrastructure (06/2026), VMware, Docker et GitLab CI/CD (11/2026).' },
      { roles: ['formateur'], text: 'Conception des supports, des démonstrations, des travaux pratiques et des évaluations.' },
    ],
  },
  stages: {
    title: 'Développeur web (2 stages)',
    company: 'First Conseil',
    period: '06–07/2023 et 06–08/2024',
    points: [
      { roles: ALL, text: 'Applications web en React, TypeScript, PHP/Laravel, Python et SQL, serveurs Nginx et Apache, prototypage Figma, suivi sous Jira.' },
    ],
  },
}

export interface CvProject { name: string; text: string; repo?: string }

const gh = (repo: string) => `https://github.com/ShHaWkK/${repo}`

export const CV_PROJECTS: Record<string, CvProject> = {
  viewerhub: { name: 'BSRQ ViewerHub', repo: gh('BSRQ-ViewerHub'), text: 'audiences YouTube en temps réel pendant les directs, stockage PostgreSQL, tableau de bord et export CSV (React, Node.js, Docker).' },
  aegis: { name: 'AegisLegacy', repo: gh('AegisLegacy'), text: 'sécurité runtime pour du code Perl et Python : moteur de règles, API FastAPI, CLI et agent Perl autonome.' },
  honeypots: { name: 'Honeypots SSH, FTP et RDP', repo: gh('HoneySSH'), text: "capture des tentatives d'intrusion en temps réel, analyse comportementale, isolation par VLAN (Python, Docker)." },
  malware: { name: 'Malware Analyzer', text: 'analyse automatisée de malwares avec sandbox intégrée (Python).' },
  pve: { name: 'PVE VM Forge', repo: gh('pve-vm-forge'), text: 'création automatisée de machines virtuelles Proxmox à partir de modèles cloud-init (Bash).' },
  liveplatform: { name: 'Live Platform', repo: gh('template-azure-site'), text: 'live interactif et quiz synchronisé avec Amazon IVS, Redis et SSE, images Docker livrées par GitHub Actions (Next.js).' },
  newsbot: { name: 'Bot News Cyber', repo: gh('Bot_News_Cyber'), text: 'collecte, normalisation, dédoublonnage et enrichissement de flux de veille, avec alertes (Python).' },
  adhardening: { name: 'Durcissement AD', repo: gh('Durcissement_AD'), text: 'durcissement Active Directory par GPO : LLMNR, SMBv1, signature SMB et LDAP (PowerShell).' },
  nova: { name: 'Atelier Nova', repo: gh('atelier-nova'), text: 'site public et back-office pour un artisan : prospects, devis, réservations, blog (Next.js 15, Prisma, NextAuth).' },
  candipilot: { name: 'CandiPilot', repo: gh('CandiPilot'), text: 'suivi de candidatures, étapes de recrutement et tableau de bord RH (Next.js 15, Prisma).' },
}

export const CV_EDUCATION: { title: string; school: string; period: string; detail?: string }[] = [
  { title: 'Master 2 Cybersécurité', school: 'ESGI, Paris (en cours)', period: '2025 – 2027', detail: 'Tests d’intrusion, forensique, gestion des risques, Active Directory, exploitation binaire, cryptographie, assembleur x86/x64, Linux avancé, virtualisation des réseaux, cloud.' },
  { title: 'Bachelor Cybersécurité, mention Bien', school: 'ESGI, Paris', period: '2022 – 2025' },
  { title: 'Licence de Droit (cursus suivi)', school: 'Université Sorbonne Paris Nord', period: '2020 – 2022' },
  { title: 'Baccalauréat Sciences de l’ingénieur', school: 'Lycée Saint-Benoît de l’Europe, Bagnolet', period: '2019' },
]

export const CV_CERTIFICATIONS =
  'Cisco CCNA ; Cisco Endpoint Security ; Cisco Network Defense ; IBM Security QRadar SIEM, Technical Sales Intermediate ; IBM QRadar Log Insights, Sales Foundation.'

export const CV_LANGUAGES = 'français (langue maternelle), anglais B2 (documentation technique, échanges professionnels).'
