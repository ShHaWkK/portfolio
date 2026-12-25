// Textes remplacés dans la version recruteur (VITE_PROFILE=recruteur).
// Chaque clé remplace la clé du même nom dans le fichier *.content.tsx correspondant.
// Les expériences reprennent exactement celles du CV.

const experiencesFr = [
  {
    role: "Analyste SOC / DevSecOps (Alternance)",
    company: "BSRQ MEDIA",
    period: "09/2025 - Aujourd'hui",
    commandId: "EXP_0x00",
    description: [
      "Triage et qualification des événements de sécurité sur SIEM (Wazuh, Elasticsearch, Kibana), évaluation de la criticité, escalade et notification",
      "Investigation des alertes EDR, IDS/IPS et firewall, analyse des logs systèmes et réseau",
      "Threat hunting, playbooks de réponse aux incidents (SOAR), fiches réflexes et rapports d'incident",
      "Analyse de phishing et de malwares",
      "Collecte, centralisation et corrélation des logs (Azure, bases de données), alerting Grafana et Prometheus",
      "Outils et automatisations de sécurité : React/TypeScript, Prisma, Azure Functions, Rust, Python, Ansible, CI/CD",
    ],
  },
  {
    role: "Mission Arianespace : réseau, diffusion et support (Alternance)",
    company: "BSRQ MEDIA – Kourou / Paris",
    period: "2024 - Aujourd'hui",
    commandId: "EXP_0x01",
    description: [
      "Liaisons réseau et télécom entre Kourou (Guyane) et la métropole pendant les campagnes de lancement : VPN, fibre, satellite",
      "Supervision et sécurisation de l'infrastructure réseau et de diffusion pendant les lancements, support technique sur site",
      "Retransmission vidéo en direct des lancements : streaming, encodage, régie et montage",
      "Conception d'une plateforme de centralisation des flux et des lives multi-plateformes (YouTube, Twitch…)",
      "Maquettes Figma, présentations et formation des utilisateurs",
    ],
  },
  {
    role: "Administrateur Systèmes & Réseaux (Alternance)",
    company: "BSRQ MEDIA",
    period: "09/2024 - 08/2025",
    commandId: "EXP_0x02",
    description: [
      "Durcissement et sécurisation des systèmes selon les recommandations de l'ANSSI, automatisation avec Ansible",
      "Administration de l'infrastructure : Proxmox, firewall Netgate, Aruba, Netgear, segmentation VLAN",
      "Installations en datacenter et interventions sur sites clients, support N1/N2",
      "Migrations, mises à jour et gestion des correctifs, maintien en conditions opérationnelles (MCO)",
    ],
  },
  {
    role: "Formateur technique indépendant",
    company: "Organismes de formation certifiés Qualiopi",
    period: "06/2026 - 11/2026",
    commandId: "EXP_0x03",
    description: [
      "Une dizaine de sessions animées pour des professionnels",
      "Thèmes : détection SOC, Cyber Threat Intelligence, sécurité Windows, développement sécurisé (OWASP), réseaux, infrastructure, VMware, Docker et GitLab CI/CD",
      "Conception des supports, des travaux pratiques et des évaluations des acquis",
    ],
  },
  {
    role: "Développeur Web (Stages)",
    company: "First Conseil",
    period: "2023 - 2024",
    commandId: "EXP_0x04",
    description: [
      "Applications web React.js, TypeScript, PHP/Laravel, Python et SQL, prototypage Figma",
      "Serveurs applicatifs Nginx, Apache, Tomcat et sécurisation des échanges OpenSSH",
      "Suivi de projets sous Jira, Salesforce et HubSpot",
    ],
  },
]

const experiencesEn = [
  {
    role: "SOC Analyst / DevSecOps (Work-study)",
    company: "BSRQ MEDIA",
    period: "09/2025 - Present",
    commandId: "EXP_0x00",
    description: [
      "Security event triage and qualification on SIEM (Wazuh, Elasticsearch, Kibana), severity assessment, escalation and notification",
      "Investigation of EDR, IDS/IPS and firewall alerts, system and network log analysis",
      "Threat hunting, incident response playbooks (SOAR), runbooks and incident reports",
      "Phishing and malware analysis",
      "Log collection, centralisation and correlation (Azure, databases), Grafana and Prometheus alerting",
      "Security tooling and automation: React/TypeScript, Prisma, Azure Functions, Rust, Python, Ansible, CI/CD",
    ],
  },
  {
    role: "Arianespace assignment: network, broadcast and support (Work-study)",
    company: "BSRQ MEDIA – Kourou / Paris",
    period: "2024 - Present",
    commandId: "EXP_0x01",
    description: [
      "Network and telecom links between Kourou (French Guiana) and mainland France during launch campaigns: VPN, fibre, satellite",
      "Monitoring and securing the network and broadcast infrastructure during launches, on-site technical support",
      "Live video broadcast of launches: streaming, encoding, control room and editing",
      "Design of a platform that centralises streams and lives from several platforms (YouTube, Twitch…)",
      "Figma mock-ups, presentations and user training",
    ],
  },
  {
    role: "Systems & Network Administrator (Work-study)",
    company: "BSRQ MEDIA",
    period: "09/2024 - 08/2025",
    commandId: "EXP_0x02",
    description: [
      "System hardening following ANSSI recommendations, automation with Ansible",
      "Infrastructure administration: Proxmox, Netgate firewall, Aruba, Netgear, VLAN segmentation",
      "Datacenter installations and on-site client interventions, L1/L2 support",
      "Migrations, updates and patch management, operational maintenance",
    ],
  },
  {
    role: "Independent Technical Trainer",
    company: "Qualiopi-certified training organisations",
    period: "06/2026 - 11/2026",
    commandId: "EXP_0x03",
    description: [
      "About ten training sessions delivered to professionals",
      "Topics: SOC detection, Cyber Threat Intelligence, Windows security, secure development (OWASP), networking, infrastructure, VMware, Docker and GitLab CI/CD",
      "Course materials, hands-on labs and learning assessments",
    ],
  },
  {
    role: "Web Developer (Internships)",
    company: "First Conseil",
    period: "2023 - 2024",
    commandId: "EXP_0x04",
    description: [
      "Web applications with React.js, TypeScript, PHP/Laravel, Python and SQL, Figma prototyping",
      "Nginx, Apache, Tomcat application servers and OpenSSH hardening",
      "Project follow-up with Jira, Salesforce and HubSpot",
    ],
  },
]

const overrides: Record<'fr' | 'en', Record<string, any>> = {
  fr: {
    experience: {
      experiences: experiencesFr,
      terminal: {
        active: "En alternance jusqu'en 09/2027",
        focusAreas: "SOC, DevSecOps, Sécurité réseau",
      },
    },
    about: {
      description: {
        paragraph1: "Je suis Alexandre Uzan, en Master 2 Cybersécurité à l'ESGI et en alternance chez BSRQ MEDIA comme <strong>Analyste SOC / DevSecOps</strong>. Mon focus : <strong>détection</strong> et <strong>réponse aux incidents</strong>, durcissement des systèmes et automatisation de la défense.",
        paragraph4: "Je recherche un <strong>CDI en cybersécurité à partir de septembre 2027</strong> (SOC, DevSecOps, pentest ou GRC), à l'issue de mon Master. Contact par <strong>email</strong> ou <strong>LinkedIn</strong>.",
      },
      terminal: {
        role: "Analyste SOC / DevSecOps",
        status: "Disponible en CDI dès septembre 2027",
      },
    },
    contact: {
      subtitle: "Recrutement",
      description: "Vous recrutez en cybersécurité (SOC, DevSecOps, pentest, GRC) ? Écrivez-moi, je vous réponds rapidement.",
      availability: {
        before: "Disponible en CDI à partir de septembre 2027. Réponse généralement sous",
      },
    },
  },
  en: {
    experience: {
      experiences: experiencesEn,
      terminal: {
        active: "Work-study until 09/2027",
        focusAreas: "SOC, DevSecOps, Network security",
      },
    },
    about: {
      description: {
        paragraph1: "I'm Alexandre Uzan, a Master's student in Cybersecurity at ESGI and a work-study <strong>SOC Analyst / DevSecOps</strong> at BSRQ MEDIA. My focus: <strong>detection</strong> and <strong>incident response</strong>, system hardening and defence automation.",
        paragraph3: "My projects on GitHub (ShHaWkK) reflect my focus on <strong>monitoring</strong>, <strong>detection</strong> and <strong>automation</strong> of defence: honeypots, malware analysis, hardening tools.",
        paragraph4: "I'm looking for a <strong>permanent cybersecurity position starting September 2027</strong> (SOC, DevSecOps, pentest or GRC), after my Master's degree. Reach me by <strong>email</strong> or <strong>LinkedIn</strong>.",
      },
      terminal: {
        role: "SOC Analyst / DevSecOps",
        status: "Available for a permanent role from September 2027",
      },
    },
    contact: {
      subtitle: "Hiring",
      description: "Hiring in cybersecurity (SOC, DevSecOps, pentest, GRC)? Drop me a line and I'll get back to you quickly.",
      availability: {
        before: "Available for a permanent position from September 2027. I usually reply within",
      },
    },
  },
}

// Fusionne les remplacements dans les textes chargés : les objets sont fusionnés clé par clé,
// les tableaux et les textes sont remplacés en entier.
function merge(base: any, extra: any): any {
  if (Array.isArray(extra) || typeof extra !== 'object' || extra === null) return extra
  const out: Record<string, any> = { ...(base || {}) }
  for (const k of Object.keys(extra)) out[k] = merge(out[k], extra[k])
  return out
}

export function applyRecruiterOverrides(lang: 'fr' | 'en', translations: Record<string, any>) {
  return merge(translations, overrides[lang] || {})
}
