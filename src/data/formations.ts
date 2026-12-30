// Catalogue des formations, affiché sur /formations et exporté en PDF (npm run cv-pdf).
export interface Formation {
  title: string
  duration: string
  audience: string
  prerequisites: string
  goals: string[]
  program: string[]
}

export const CATALOGUE_PDF = '/cv/Catalogue_Formations_Alexandre_UZAN.pdf'

export const FORMATIONS: Formation[] = [
  {
    "title": "Cyber Threat Intelligence (CTI)",
    "goals": [
      "Comprendre le cycle du renseignement et les différents niveaux de CTI (stratégique, opérationnel, tactique).",
      "Collecter, qualifier et exploiter des indicateurs de compromission (IoC).",
      "Relier les menaces aux tactiques et techniques des attaquants avec MITRE ATT&CK."
    ],
    "program": [
      "Le cycle du renseignement et les sources (OSINT, flux de menaces, rapports d'éditeurs, CERT).",
      "Modèles d'analyse : Cyber Kill Chain, modèle Diamant, MITRE ATT&CK.",
      "Indicateurs de compromission : collecte, qualification, cycle de vie, partage (STIX/TAXII).",
      "Outils : plateforme MISP, enrichissement d'IoC, intégration dans un SIEM.",
      "Rédaction et diffusion d'un rapport de renseignement adapté à son public.",
      "TP : analyse d'une campagne d'attaque réelle, de l'IoC au rapport."
    ],
    "duration": "2 jours (14 h)",
    "audience": "Analystes SOC, équipes sécurité, RSSI et responsables de la réponse aux incidents.",
    "prerequisites": "Bases en réseau et en sécurité des systèmes d'information."
  },
  {
    "title": "Détection et supervision SOC",
    "goals": [
      "Comprendre le fonctionnement d'un SOC et le rôle de l'analyste N1/N2.",
      "Collecter et centraliser les journaux dans un SIEM et écrire des règles de détection.",
      "Trier, qualifier et escalader une alerte, puis documenter l'incident."
    ],
    "program": [
      "Organisation d'un SOC : niveaux N1/N2/N3, processus, indicateurs, outils (SIEM, EDR, SOAR).",
      "Sources de journaux : Windows (Event Logs, Sysmon), Linux, firewall, proxy, IDS/IPS.",
      "Mise en place d'un SIEM (Wazuh, Elastic Stack) : collecte, normalisation, tableaux de bord.",
      "Règles de détection et corrélation, cartographie MITRE ATT&CK, réduction des faux positifs.",
      "Triage, qualification et escalade ; fiches réflexes et playbooks de réponse.",
      "TP : investigation d'une attaque simulée de bout en bout (phishing, mouvement latéral)."
    ],
    "duration": "3 jours (21 h)",
    "audience": "Futurs analystes SOC, administrateurs systèmes et réseaux, équipes sécurité.",
    "prerequisites": "Bases Linux, Windows et réseau (TCP/IP)."
  },
  {
    "title": "Sécurité et durcissement Windows / Active Directory",
    "goals": [
      "Identifier les principales faiblesses d'un parc Windows et d'un Active Directory.",
      "Appliquer les recommandations de durcissement de l'ANSSI.",
      "Mettre en place une journalisation utile pour la détection."
    ],
    "program": [
      "Panorama des attaques sur Windows et AD : vol d'identifiants, Kerberoasting, Pass-the-Hash, mouvements latéraux.",
      "Durcissement des postes et serveurs : GPO, comptes à privilèges, LAPS, gMSA, modèle d'administration en tiers.",
      "Authentification Kerberos et NTLM, sécurisation d'AD CS (PKI).",
      "Journalisation et audit : stratégies d'audit, Sysmon, remontée vers un SIEM.",
      "Outils d'audit d'un Active Directory et plan de remédiation.",
      "TP : audit puis durcissement d'un domaine de lab."
    ],
    "duration": "2 jours (14 h)",
    "audience": "Administrateurs systèmes, techniciens support, équipes sécurité.",
    "prerequisites": "Administration Windows Server et notions d'Active Directory."
  },
  {
    "title": "Développement sécurisé et bonnes pratiques OWASP",
    "goals": [
      "Connaître les vulnérabilités du Top 10 OWASP et leur impact.",
      "Écrire du code qui résiste aux attaques les plus courantes.",
      "Intégrer la sécurité dans le cycle de développement (revue de code, tests, CI/CD)."
    ],
    "program": [
      "Le Top 10 OWASP : contrôle d'accès, injections, défaillances cryptographiques, mauvaise configuration.",
      "Démonstrations d'attaques : injection SQL, XSS, CSRF, SSRF, IDOR.",
      "Bonnes pratiques : validation des entrées, gestion des sessions, authentification, secrets.",
      "Sécurité des API REST (OWASP API Security Top 10).",
      "Outils : Burp Suite, analyse statique et des dépendances dans la CI.",
      "TP : exploitation puis correction d'une application vulnérable."
    ],
    "duration": "2 jours (14 h)",
    "audience": "Développeurs web et back-end, chefs de projet techniques, testeurs.",
    "prerequisites": "Pratique d'un langage web (JavaScript/TypeScript, PHP, Python ou Java)."
  },
  {
    "title": "Fondamentaux des réseaux",
    "goals": [
      "Comprendre le fonctionnement d'un réseau, du câble à l'application.",
      "Concevoir un plan d'adressage et segmenter un réseau.",
      "Diagnostiquer les pannes courantes."
    ],
    "program": [
      "Modèles OSI et TCP/IP, Ethernet, adressage IPv4 et IPv6, sous-réseaux.",
      "Commutation et VLAN, routage statique et dynamique (OSPF).",
      "Services réseau : DNS, DHCP, NAT.",
      "Sécurité réseau : firewall, segmentation, VPN.",
      "Diagnostic : ping, traceroute, analyse de trames avec Wireshark.",
      "TP : construction et dépannage d'un réseau d'entreprise sur simulateur (GNS3 / Packet Tracer)."
    ],
    "duration": "3 jours (21 h)",
    "audience": "Techniciens, administrateurs débutants, développeurs, personnes en reconversion.",
    "prerequisites": "Aisance avec l'outil informatique."
  },
  {
    "title": "Administration et sécurisation d'une infrastructure",
    "goals": [
      "Déployer et exploiter une infrastructure virtualisée.",
      "Superviser les services et maintenir l'infrastructure en conditions opérationnelles.",
      "Automatiser les déploiements et le durcissement avec Ansible."
    ],
    "program": [
      "Architecture d'une infrastructure : serveurs, stockage, réseau, virtualisation (Proxmox).",
      "Durcissement Linux selon les recommandations de l'ANSSI, gestion des correctifs.",
      "Supervision et alerting : Zabbix, Grafana, Prometheus.",
      "Sauvegardes, plan de reprise, migrations et maintien en conditions opérationnelles.",
      "Automatisation avec Ansible : inventaires, playbooks, rôles.",
      "TP : déploiement automatisé et supervisé d'un service sur un lab."
    ],
    "duration": "3 jours (21 h)",
    "audience": "Administrateurs systèmes et réseaux, techniciens d'exploitation.",
    "prerequisites": "Bases Linux et réseau."
  },
  {
    "title": "Virtualisation VMware vSphere",
    "goals": [
      "Installer et configurer ESXi et vCenter.",
      "Gérer les machines virtuelles, le réseau et le stockage virtuels.",
      "Mettre en place la haute disponibilité et sécuriser l'environnement."
    ],
    "program": [
      "Concepts de la virtualisation et architecture vSphere.",
      "Installation et configuration d'ESXi, déploiement de vCenter.",
      "Machines virtuelles : création, modèles, snapshots, clones.",
      "Réseau virtuel (vSwitch standard et distribué) et stockage (datastores, iSCSI, NFS).",
      "vMotion, HA, DRS ; sauvegarde et sécurisation de l'environnement.",
      "TP : construction d'un cluster vSphere de lab."
    ],
    "duration": "3 jours (21 h)",
    "audience": "Administrateurs systèmes et infrastructure.",
    "prerequisites": "Administration Windows ou Linux, bases réseau."
  },
  {
    "title": "Docker et conteneurisation",
    "goals": [
      "Comprendre les conteneurs et leur différence avec les machines virtuelles.",
      "Construire, publier et exécuter des images Docker.",
      "Déployer une application multi-conteneurs et la sécuriser."
    ],
    "program": [
      "Conteneurs et machines virtuelles, architecture de Docker.",
      "Images et conteneurs : cycle de vie, Dockerfile, bonnes pratiques de construction.",
      "Volumes, réseaux et registres d'images.",
      "Docker Compose pour les applications multi-services.",
      "Sécurité des conteneurs : images minimales, utilisateurs non root, scan de vulnérabilités, secrets.",
      "TP : conteneurisation complète d'une application web avec sa base de données."
    ],
    "duration": "2 jours (14 h)",
    "audience": "Développeurs, administrateurs systèmes, équipes DevOps.",
    "prerequisites": "Bases de la ligne de commande Linux."
  },
  {
    "title": "GitLab CI/CD",
    "goals": [
      "Comprendre l'intégration et le déploiement continus.",
      "Écrire et optimiser des pipelines GitLab CI.",
      "Intégrer des contrôles de sécurité dans les pipelines (DevSecOps)."
    ],
    "program": [
      "Principes du CI/CD et organisation du travail avec Git (branches, merge requests).",
      "Le fichier .gitlab-ci.yml : stages, jobs, variables, artefacts, cache.",
      "GitLab Runners : installation, exécuteurs Docker, configuration.",
      "Tests automatisés, construction et publication d'images Docker.",
      "Déploiement par environnement et contrôles de sécurité (SAST, scan des dépendances et des secrets).",
      "TP : pipeline complet, du commit au déploiement."
    ],
    "duration": "2 jours (14 h)",
    "audience": "Développeurs, équipes DevOps, administrateurs.",
    "prerequisites": "Utilisation de Git et bases de Docker."
  }
]
