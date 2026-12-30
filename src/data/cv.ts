// Source unique des CV affichés sur /cv et exportés en PDF (npm run cv-pdf).
// Les faits sont communs ; l'accroche, les compétences et le choix des points
// changent selon le poste visé.

export type CvRole = 'data' | 'devsecops' | 'cyber' | 'web' | 'formateur'

export interface CvProfile {
  id: CvRole
  tab: string
  headline: string
  intro: string
  skills: string[]
  projects: string[]
  pdf: string
}

// ── Compétences ──────────────────────────────────────────────────
export const CV_SKILLS: Record<string, { label: string; items: string }> = {
  data: { label: 'Données', items: 'pipelines de collecte, centralisation et corrélation, PostgreSQL, ClickHouse, InfluxDB, MySQL, MongoDB, SQL, API REST, Prisma, Alembic, analytics (Matomo, Plausible)' },
  cloud: { label: 'Cloud et DevOps', items: 'Azure (Functions, AKS, Azure DevOps), AWS (ECS Fargate, RDS, S3, CloudFront, WAF, IVS), OVHcloud, Docker, Kubernetes, Terraform, Ansible, CI/CD (GitHub Actions, GitLab CI), HAProxy, Nginx' },
  observabilite: { label: 'Logs et observabilité', items: 'Grafana, Prometheus, InfluxDB, Graylog, Elasticsearch, Kibana, Wazuh, Zabbix, Nagios, Icinga 2' },
  soc: { label: 'SOC et SecOps', items: 'SIEM (Wazuh, IBM QRadar, Elastic Stack), Graylog, EDR, IDS/IPS, SOAR, corrélation de logs, alerting, threat hunting, réponse aux incidents, analyse de phishing et de malwares' },
  pentest: { label: 'Pentest et AppSec', items: 'OWASP Top 10, Burp Suite, Metasploit, Nmap, Wireshark, sécurité des API, WAF, audit Wi-Fi, exploitation binaire (ROP, ASLR, PIE), cryptographie, CTF' },
  systemes: { label: 'Systèmes et Active Directory', items: 'Linux, Windows Server, AD DS, GPO, Kerberos/NTLM, AD CS/PKI, LAPS, gMSA, IAM, durcissement selon l’ANSSI, gestion des correctifs' },
  reseau: { label: 'Réseau', items: 'VLAN, OSPF, BGP, MPLS, VPN, DNS, DHCP, pfSense, OPNsense, Netgate, Cisco, Aruba, liaisons fibre et satellite, streaming et encodage' },
  virtualisation: { label: 'Virtualisation', items: 'Proxmox VE, VMware, KVM/QEMU, LXC, Hyper-V, GNS3, EVE-NG' },
  dev: { label: 'Développement', items: 'Python, Rust, Go, C, C++, Bash, PowerShell, TypeScript, React, Next.js, Node.js, PHP, Laravel, FastAPI, GraphQL, React Native, Swift' },
  langages: { label: 'Langages', items: 'Python, SQL, TypeScript, Rust, Go, Bash, PowerShell' },
  qualite: { label: 'Tests et qualité', items: 'tests unitaires et E2E (Vitest, Playwright), tests de charge k6, contrôles automatiques en CI' },
  methodes: { label: 'Méthodes et outils', items: 'Agile, Scrum, Azure DevOps, Jira, Confluence, Figma, documentation technique, formation des utilisateurs' },
}

// ── Versions par poste ───────────────────────────────────────────
export const CV_PROFILES: CvProfile[] = [
  {
    id: 'data',
    tab: 'Data & infrastructure',
    headline: 'Ingénierie de données, DevOps et cybersécurité',
    intro:
      "Depuis 2024 chez BSRQ Media, je mets en place des pipelines de collecte et de corrélation de données, leur supervision (Grafana, Prometheus, InfluxDB, Elasticsearch) et les chaînes CI/CD qui les déploient. En indépendant, j'ai migré Matomo pour 77 sites de Sorbonne Université et une infrastructure Graylog d'environ 20 To. Double compétence en développement (Python, SQL, TypeScript) et en sécurité, avec une expérience en environnement critique pour Arianespace.",
    skills: ['langages', 'data', 'cloud', 'observabilite', 'qualite', 'systemes', 'methodes'],
    projects: ['viewerhub', 'liveplatform', 'newsbot', 'pve'],
    pdf: '/cv/CV_Alexandre_UZAN_Data_Infrastructure.pdf',
  },
  {
    id: 'devsecops',
    tab: 'DevSecOps',
    headline: 'Ingénieur DevOps / DevSecOps',
    intro:
      "Profil DevSecOps, avec plus de 2 ans d'expérience chez BSRQ Media en administration systèmes et réseaux, automatisation et sécurité opérationnelle. Conteneurisation Docker, automatisation Ansible, pipelines CI/CD et Azure DevOps, supervision (Grafana, Prometheus, Elasticsearch, Wazuh) et durcissement Linux, Windows et Active Directory. Environnement critique du spatial (Arianespace) : liaisons Kourou-métropole, retransmission des lancements, datacenter et maintien en conditions opérationnelles.",
    skills: ['cloud', 'observabilite', 'virtualisation', 'soc', 'dev', 'systemes', 'reseau'],
    projects: ['aegis', 'honeypots', 'pve', 'liveplatform'],
    pdf: '/cv/CV_Alexandre_UZAN_DevSecOps.pdf',
  },
  {
    id: 'cyber',
    tab: 'Cybersécurité & SOC',
    headline: 'Cybersécurité : SOC, audit et sécurisation d’infrastructures',
    intro:
      "Analyste SOC et DevSecOps, je couvre la surveillance SIEM, l'investigation, la réponse aux incidents, l'audit et le durcissement selon les recommandations de l'ANSSI. Je développe aussi des outils de sécurité en Python et en Rust. Ma pratique offensive (CTF, pentest web et réseau, exploitation binaire) nourrit mon travail défensif.",
    skills: ['soc', 'pentest', 'systemes', 'reseau', 'observabilite', 'dev', 'cloud'],
    projects: ['honeypots', 'aegis', 'adhardening', 'newsbot'],
    pdf: '/cv/CV_Alexandre_UZAN_Cybersecurite_SOC.pdf',
  },
  {
    id: 'web',
    tab: 'Web & TMA',
    headline: 'Consultant web et maintenance d’applications (TMA)',
    intro:
      "Je conçois, mets en ligne et maintiens des plateformes web et mobiles : événementiel, live streaming, billetterie, réservation et SaaS. Je prends aussi en charge des applications existantes : migration, sécurisation, suivi des demandes, recette et mise en ligne. Double compétence en développement (React, Next.js, TypeScript, PHP/Laravel, Python) et en exploitation sécurisée (AWS, Linux, Docker, CI/CD, supervision).",
    skills: ['dev', 'data', 'cloud', 'qualite', 'methodes', 'pentest'],
    projects: ['liveplatform', 'viewerhub', 'nova', 'candipilot'],
    pdf: '/cv/CV_Alexandre_UZAN_Consultant_Web_TMA.pdf',
  },
  {
    id: 'formateur',
    tab: 'Formateur',
    headline: 'Formateur cybersécurité, infrastructure et DevOps',
    intro:
      "Formateur technique pour des organismes certifiés Qualiopi. Je forme sur ce que je pratique au quotidien : supervision SIEM, investigation et réponse aux incidents, durcissement Windows, Linux et Active Directory, virtualisation, Docker et pipelines CI/CD. Pédagogie orientée pratique : démonstrations, travaux pratiques sur des labs réalistes et exemples tirés du terrain.",
    skills: ['soc', 'pentest', 'systemes', 'reseau', 'cloud', 'virtualisation'],
    projects: ['honeypots', 'aegis', 'adhardening'],
    pdf: '/cv/CV_Alexandre_UZAN_Formateur.pdf',
  },
]

const ALL: CvRole[] = ['data', 'devsecops', 'cyber', 'web', 'formateur']

export interface CvJob {
  title: string
  company: string
  period: string
  points: { text: string; roles: CvRole[] }[]
}

// ── Expérience ───────────────────────────────────────────────────
export const CV_JOBS: CvJob[] = [
  {
    title: 'Consultant infrastructure, web et DevSecOps (indépendant)',
    company: 'AJM Tech',
    period: "2026 – aujourd'hui",
    points: [
      { roles: ALL, text: "Sorbonne Université : migration, sécurisation et déploiement de Matomo 5.11 pour 77 sites. Docker, anonymisation des IP, politique de conservation des données, documentation et formation des équipes." },
      { roles: ['data', 'devsecops', 'cyber'], text: "Migration d'une infrastructure Graylog d'environ 20 To sous Linux (terminée) : analyse de l'existant, points de collecte, rétention et stockage, TLS, DNS, HAProxy, tests et documentation d'exploitation." },
      { roles: ['web'], text: "Migration d'une infrastructure Graylog d'environ 20 To (terminée), avec documentation d'exploitation et compte rendu quotidien au client." },
      { roles: ['data', 'web'], text: 'SaaS de cartes de fidélité Apple Wallet et Google Wallet : multi-commerçant, scan de QR code et statistiques en temps réel.' },
    ],
  },
  {
    title: 'Formateur technique (indépendant)',
    company: 'Organismes certifiés Qualiopi',
    period: 'Juin – novembre 2026',
    points: [
      { roles: ['data', 'devsecops', 'cyber', 'web'], text: 'Une dizaine de sessions pour des professionnels : Docker, GitLab CI/CD, développement sécurisé (OWASP), VMware, réseaux, détection SOC, sécurité Windows et Cyber Threat Intelligence.' },
      { roles: ['formateur'], text: "Une dizaine de sessions animées pour des professionnels, pour le compte d'organismes certifiés Qualiopi." },
      { roles: ['formateur'], text: 'Cybersécurité : Cyber Threat Intelligence, détection SOC, sécurité Windows, développement sécurisé et OWASP.' },
      { roles: ['formateur'], text: 'Infrastructure et DevOps : réseaux, VMware, Docker et GitLab CI/CD.' },
      { roles: ['formateur'], text: "Conception des supports, des démonstrations et des travaux pratiques, évaluation des acquis." },
    ],
  },
  {
    title: 'Analyste SOC / DevSecOps',
    company: 'BSRQ Media, Paris',
    period: "Septembre 2025 – aujourd'hui",
    points: [
      { roles: ALL, text: 'Pipelines de collecte, de centralisation et de corrélation de logs (Azure, bases de données), alerting et tableaux de bord Grafana et Prometheus.' },
      { roles: ['data', 'devsecops', 'web'], text: 'CI/CD GitHub Actions : contrôles Python et TypeScript, déploiement ciblé en production, migrations de base de données.' },
      { roles: ['data', 'devsecops', 'web'], text: "Plateforme de streaming en marque blanche, en équipe : FastAPI, PostgreSQL, Next.js, multi-CDN (CloudFront, Gcore, AWS IVS), métriques InfluxDB et analytics ClickHouse." },
      { roles: ['devsecops', 'cyber', 'formateur'], text: 'Surveillance SIEM en temps réel (Wazuh, Elasticsearch, Kibana) : triage, qualification et escalade des alertes.' },
      { roles: ['cyber', 'formateur'], text: "Investigation des événements EDR, IDS/IPS, pare-feu et systèmes, rapports d'incident et recommandations." },
      { roles: ['devsecops', 'cyber', 'formateur'], text: 'Threat hunting, playbooks de réponse aux incidents (SOAR), analyse de phishing et de malwares.' },
      { roles: ['cyber'], text: 'Audit interne et durcissement : SSH, conteneurs Docker, en-têtes HTTP, gestion des secrets.' },
      { roles: ALL, text: 'Outils et automatisations : React/TypeScript, Prisma, Azure Functions, services en Rust et Python, Ansible.' },
      { roles: ['data', 'web'], text: 'Plateformes pour des grands comptes du luxe et de la banque : billetterie sur AWS (ECS Fargate, RDS, CloudFront, WAF), réservation avec QR code, webcasts sécurisés, tests E2E et de charge.' },
      { roles: ALL, text: 'Clients grands comptes accompagnés, dont Michelin.' },
      { roles: ['web'], text: 'Application iPad React Native déployée sur une trentaine de tablettes : vidéo locale, chat en direct, notifications push.' },
      { roles: ['web', 'data'], text: 'Pilotage sous Azure DevOps : backlogs, sprints, priorisation et préparation des mises en production.' },
    ],
  },
  {
    title: 'Mission Arianespace : réseau, diffusion et support',
    company: 'BSRQ Media, Kourou et Paris',
    period: "2024 – aujourd'hui",
    points: [
      { roles: ['data', 'devsecops', 'cyber', 'formateur'], text: 'Liaisons réseau et télécom entre Kourou et la métropole pendant les campagnes de lancement : VPN, fibre et satellite.' },
      { roles: ['data', 'devsecops', 'web'], text: "Conception d'une plateforme de centralisation des flux et des lives multi-plateformes (YouTube, Twitch)." },
      { roles: ALL, text: "Supervision et sécurisation de l'infrastructure réseau et de diffusion pendant les lancements, support technique sur site." },
    ],
  },
  {
    title: 'Administrateur systèmes et réseaux',
    company: 'BSRQ Media, Paris',
    period: 'Septembre 2024 – août 2025',
    points: [
      { roles: ['devsecops', 'cyber', 'formateur', 'data'], text: "Durcissement selon les recommandations de l'ANSSI, automatisation des déploiements et des configurations avec Ansible." },
      { roles: ['devsecops', 'cyber', 'formateur'], text: 'Infrastructure Proxmox, pare-feu Netgate, commutateurs et Wi-Fi Aruba et Netgear, segmentation VLAN.' },
      { roles: ALL, text: 'Migrations de serveurs et de services, gestion des correctifs, maintien en conditions opérationnelles, conteneurisation Docker.' },
      { roles: ['data', 'devsecops', 'cyber', 'formateur'], text: 'Installations en datacenter et interventions chez les clients, supervision (Zabbix, Nagios, Icinga 2), support N1/N2.' },
    ],
  },
  {
    title: 'Développeur web (stages)',
    company: 'First Conseil',
    period: 'Juin – juillet 2023, juin – août 2024',
    points: [
      { roles: ALL, text: 'Applications web en React, TypeScript, PHP/Laravel, Python et SQL, prototypage Figma, suivi de projet sous Jira, Salesforce et HubSpot.' },
    ],
  },
]

export interface CvProject { name: string; year: string; text: string; repo: string }

const gh = (repo: string) => `https://github.com/ShHaWkK/${repo}`

export const CV_PROJECTS: Record<string, CvProject> = {
  viewerhub: { name: 'BSRQ ViewerHub', year: '2025', repo: gh('BSRQ-ViewerHub'), text: 'collecte et suivi en temps réel des audiences YouTube pendant les directs, stockage PostgreSQL, tableau de bord et export CSV. React, Node.js, Docker.' },
  aegis: { name: 'AegisLegacy', year: '2026', repo: gh('AegisLegacy'), text: 'plateforme de sécurité runtime pour du code Perl et Python : moteur de règles, API FastAPI, CLI et agent Perl autonome.' },
  honeypots: { name: 'Honeypots SSH, FTP et RDP', year: '2025', repo: gh('HoneySSH'), text: "capture et analyse en temps réel des tentatives d'intrusion, analyse comportementale, déploiement isolé par VLAN. Python, Docker." },
  pve: { name: 'PVE VM Forge', year: '2026', repo: gh('pve-vm-forge'), text: 'création automatisée de machines virtuelles Proxmox à partir de modèles cloud-init. Bash.' },
  liveplatform: { name: 'Live Platform', year: '2026', repo: gh('template-azure-site'), text: 'live interactif et quiz synchronisé, Amazon IVS, Redis et SSE. CI/CD GitHub Actions avec images Docker. Next.js, TypeScript.' },
  newsbot: { name: 'Bot News Cyber', year: '2026', repo: gh('Bot_News_Cyber'), text: 'collecte, normalisation, dédoublonnage et enrichissement de flux de veille cyber, avec alertes. Python.' },
  adhardening: { name: 'Durcissement AD', year: '2025', repo: gh('Durcissement_AD'), text: 'durcissement Active Directory par GPO : LLMNR, SMBv1, signature SMB et LDAP. PowerShell.' },
  nova: { name: 'Atelier Nova', year: '2026', repo: gh('atelier-nova'), text: 'site public et back-office (prospects, devis, réservations, blog). Next.js, Prisma, NextAuth.' },
  candipilot: { name: 'CandiPilot', year: '2025', repo: gh('CandiPilot'), text: 'gestion de candidatures, étapes de recrutement et tableau de bord RH. Next.js, Prisma.' },
}

export const CV_EDUCATION = [
  { title: 'Master 2 Cybersécurité, ESGI Paris', period: '2025 – 2027, en cours' },
  { title: 'Bachelor Cybersécurité, ESGI Paris', period: '2022 – 2025, mention Bien' },
]

export const CV_CERTIFICATIONS = [
  'Cisco CCNA',
  'Cisco Endpoint Security et Network Defense',
  'IBM Security QRadar SIEM, Technical Sales Intermediate',
  'IBM QRadar Log Insights, Sales Foundation',
]

export const CV_INFO = [
  { label: 'Langues', text: 'français (langue maternelle), anglais B2' },
  { label: 'Disponibilité', text: 'début 2027, distanciel avec déplacements ponctuels possibles' },
  { label: 'Références', text: 'coordonnées communiquées sur demande' },
]
