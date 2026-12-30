export default {
  fr: {
    title: "Expérience Professionnelle",
    command: "ls -la ~/experience/",
    experiences: [
      {
        role: "Consultant infrastructure, web & DevSecOps (indépendant)",
        company: "AJM TECH",
        period: "2026 - Aujourd'hui",
        description: [
          "Sorbonne Université : migration et sécurisation de Matomo 5.11 pour 77 sites",
          "Migration Graylog terminée : environ 20 To, rétention, TLS, HAProxy, documentation",
          "SaaS de cartes de fidélité Apple Wallet et Google Wallet",
          "Administration Linux et Docker, conseil et accompagnement des équipes"
        ]
      },
      {
        role: "Formateur technique (indépendant)",
        company: "Organismes certifiés Qualiopi",
        period: "06/2026 - 11/2026",
        description: [
          "Une dizaine de sessions pour des professionnels",
          "Docker, GitLab CI/CD, VMware, réseaux et infrastructure",
          "Détection SOC, sécurité Windows, Cyber Threat Intelligence, OWASP",
          "Conception des supports, des travaux pratiques et des évaluations"
        ]
      },
      {
        role: "Analyste SOC / DevSecOps",
        company: "BSRQ MEDIA",
        period: "09/2025 - Aujourd'hui",
        description: [
          "Pipelines de collecte et de corrélation de logs, tableaux de bord Grafana et Prometheus",
          "CI/CD GitHub Actions : contrôles automatiques, déploiement ciblé, migrations de base",
          "Surveillance SIEM (Wazuh, Elasticsearch, Kibana), triage et escalade",
          "Threat hunting, playbooks SOAR, analyse de phishing et de malwares",
          "Plateforme de streaming multi-CDN : FastAPI, PostgreSQL, Next.js, AWS IVS",
          "Outils en Rust, Python et TypeScript, Azure Functions, Ansible",
          "Clients grands comptes (luxe, banque, Michelin), tests E2E et de charge",
          "Application iPad React Native déployée sur une trentaine de tablettes"
        ]
      },
      {
        role: "Mission Arianespace : réseau, diffusion et support",
        company: "BSRQ MEDIA · Kourou / Paris",
        period: "2024 - Aujourd'hui",
        description: [
          "Liaisons Kourou - métropole pendant les lancements : VPN, fibre, satellite",
          "Plateforme de centralisation des flux et des lives multi-plateformes",
          "Supervision et sécurisation du réseau et de la diffusion",
          "Support technique sur site"
        ]
      },
      {
        role: "Administrateur systèmes et réseaux",
        company: "BSRQ MEDIA",
        period: "09/2024 - 08/2025",
        description: [
          "Durcissement selon l'ANSSI, automatisation Ansible",
          "Proxmox, pare-feu Netgate, Wi-Fi Aruba et Netgear, VLAN",
          "Migrations, correctifs, maintien en conditions opérationnelles, Docker",
          "Datacenter, supervision (Zabbix, Nagios, Icinga 2), support N1/N2"
        ]
      },
      {
        role: "Développeur web (stages)",
        company: "First Conseil",
        period: "06-07/2023 et 06-08/2024",
        description: [
          "Applications web en React, TypeScript, PHP/Laravel, Python et SQL",
          "Prototypage Figma, serveurs Nginx, Apache et Tomcat, sécurisation OpenSSH",
          "Suivi de projet sous Jira, Salesforce et HubSpot"
        ]
      },
      {
        role: "Assistant gestion et support (stage)",
        company: "HB MED DIFFUSION",
        period: "07/2020 - 08/2020",
        description: [
          "Gestion des clients et des stocks (EBP)",
          "Analyse de données sous Excel"
        ]
      }
    ],
    terminal: {
      complete: "experience_analysis --complete",
      status: "Statut :",
      active: "Actif en alternance",
      focus: "Focus :",
      focusAreas: "Administration Système, Sécurité Réseau, Développement",
      ctfPlatform: "Plateforme CTF :",
      githubProjects: "Projets GitHub :"
    }
  },
  en: {
    title: "Professional Experience",
    command: "ls -la ~/experience/",
    experiences: [
      {
        role: "Infrastructure, web & DevSecOps consultant (freelance)",
        company: "AJM TECH",
        period: "2026 - Present",
        description: [
          "Sorbonne Université: migration and hardening of Matomo 5.11 for 77 websites",
          "Completed Graylog migration: around 20 TB, retention, TLS, HAProxy, documentation",
          "Apple Wallet and Google Wallet loyalty card SaaS",
          "Linux and Docker administration, consulting and team support"
        ]
      },
      {
        role: "Technical trainer (freelance)",
        company: "Qualiopi-certified training providers",
        period: "06/2026 - 11/2026",
        description: [
          "Around ten sessions for professionals",
          "Docker, GitLab CI/CD, VMware, networks and infrastructure",
          "SOC detection, Windows security, Cyber Threat Intelligence, OWASP",
          "Course material, hands-on labs and assessments"
        ]
      },
      {
        role: "SOC Analyst / DevSecOps",
        company: "BSRQ MEDIA",
        period: "09/2025 - Present",
        description: [
          "Log collection and correlation pipelines, Grafana and Prometheus dashboards",
          "GitHub Actions CI/CD: automated checks, targeted deploys, database migrations",
          "SIEM monitoring (Wazuh, Elasticsearch, Kibana), triage and escalation",
          "Threat hunting, SOAR playbooks, phishing and malware analysis",
          "Multi-CDN streaming platform: FastAPI, PostgreSQL, Next.js, AWS IVS",
          "Tooling in Rust, Python and TypeScript, Azure Functions, Ansible",
          "Key accounts (luxury, banking, Michelin), E2E and load testing",
          "React Native iPad app rolled out to around thirty tablets"
        ]
      },
      {
        role: "Arianespace assignment: network, broadcast and support",
        company: "BSRQ MEDIA · Kourou / Paris",
        period: "2024 - Present",
        description: [
          "Kourou to mainland France links during launches: VPN, fibre, satellite",
          "Platform centralising feeds and multi-platform live streams",
          "Network and broadcast monitoring and security",
          "On-site technical support"
        ]
      },
      {
        role: "Systems and Network Administrator",
        company: "BSRQ MEDIA",
        period: "09/2024 - 08/2025",
        description: [
          "Hardening based on ANSSI guidance, Ansible automation",
          "Proxmox, Netgate firewalls, Aruba and Netgear Wi-Fi, VLANs",
          "Migrations, patching, operational maintenance, Docker",
          "Datacenter, monitoring (Zabbix, Nagios, Icinga 2), L1/L2 support"
        ]
      },
      {
        role: "Web Developer (internships)",
        company: "First Conseil",
        period: "06-07/2023 and 06-08/2024",
        description: [
          "Web applications in React, TypeScript, PHP/Laravel, Python and SQL",
          "Figma prototyping, Nginx, Apache and Tomcat servers, OpenSSH hardening",
          "Project tracking with Jira, Salesforce and HubSpot"
        ]
      },
      {
        role: "Management and support assistant (internship)",
        company: "HB MED DIFFUSION",
        period: "07/2020 - 08/2020",
        description: [
          "Customer and stock management (EBP)",
          "Data analysis in Excel"
        ]
      }
    ],
    terminal: {
      complete: "experience_analysis --complete",
      status: "Status:",
      active: "Active in work-study",
      focus: "Focus:",
      focusAreas: "System Administration, Network Security, Development",
      ctfPlatform: "CTF Platform:",
      githubProjects: "GitHub Projects:"
    }
  }, 
  ru: {
    title: "Профессиональный опыт",
    command: "ls -la ~/experience/",
    experiences: [
      {
        role: "Системный и сетевой администратор (Альтернанс)",
        company: "BSRQ MEDIA",
        period: "09/2024 - Настоящее время",
        commandId: "EXP_0x01",
        description: [
          "Управление инфраструктурой (Proxmox, Netgate, Aruba), безопасность WiFi и Firewall",
          "Установка/настройка: дата-центр, поддержка тикетов N1-2",
          "Веб-разработка и обслуживание: сервер + тестирование (Docker, Grafana, Jeedom)",
          "Мониторинг с Grafana, управление Docker, автоматизация"
        ]
      },
      {
        role: "Веб-разработчик (Стажировка)",
        company: "First-Conseil et Conseil en Gestion",
        period: "04/2023 - 08/2023",
        commandId: "EXP_0x02",
        description: [
          "Разработка веб-приложений с использованием Laravel, PHP, SQL",
          "Прототипирование в Figma, веб-приложение Recipe",
          "Безопасность между клиентом и сервером OpenSSH, внедрение расширенных функций"
        ]
      },
      {
        role: "Аудит и эксплуатация защиты WiFi (WEP, WPA2, WPS)",
        company: "LAB_Security",
        period: "07/2020 - 08/2020",
        commandId: "EXP_0x03",
        description: [
          "Точка доступа для захвата/анализа пакетов и перенаправления жертв",
          "Проведение пентеста сетевой инфраструктуры",
          "Эксплуатация уязвимостей WiFi, анализ сетевой безопасности",
          "Подготовка отчетов по безопасности и рекомендации"
        ]
      },
      {
        role: "Разработка высокоинтерактивного honeypot",
        company: "Личный проект",
        period: "2019 - Настоящее время",
        commandId: "EXP_0x04",
        description: [
          "Проектирование SSH honeypot с использованием VLAN для захвата атак",
          "Разработка с Docker, поведенческий анализ атакующих",
          "Сбор и анализ данных о вторжениях",
          "Постоянное совершенствование обнаружения угроз"
        ]
      }
    ],
    terminal: {
      complete: "experience_analysis --complete",
      status: "Статус:",
      active: "Активен в альтернансе",
      focus: "Фокус:",
      focusAreas: "Системное администрирование, Сетевая безопасность, Разработка",
      ctfPlatform: "Платформа CTF:",
      githubProjects: "Проекты на GitHub:"
    }
  },
  de: {
    title: "Berufserfahrung",
    command: "ls -la ~/experience/",
    experiences: [
      {
        role: "System- und Netzwerkadministrator (Duales Studium)",
        company: "BSRQ MEDIA",
        period: "09/2024 - Heute",
        commandId: "EXP_0x01",
        description: [
          "Infrastrukturmanagement (Proxmox, Netgate, Aruba), WiFi- & Firewall-Sicherheit",
          "Installation/Konfiguration: Rechenzentrum, N1-2 Ticket-Support",
          "Webentwicklung & Wartung: Server + Tests (Docker, Grafana, Jeedom)",
          "Überwachung mit Grafana, Docker-Management, Automatisierung"
        ]
      },
      {
        role: "Webentwickler (Praktikum)",
        company: "First-Conseil et Conseil en Gestion",
        period: "04/2023 - 08/2023",
        commandId: "EXP_0x02",
        description: [
          "Webanwendungsentwicklung mit Laravel, PHP, SQL",
          "Figma-Prototyping, Rezept-Webanwendung",
          "Sicherheit zwischen Client und OpenSSH-Server, Implementierung fortgeschrittener Funktionen"
        ]
      },
      {
        role: "WiFi-Sicherheitsaudit und -ausnutzung (WEP, WPA2, WPS)",
        company: "LAB_Security",
        period: "07/2020 - 08/2020",
        commandId: "EXP_0x03",
        description: [
          "Access Point für Paketaufnahme/-analyse und Opferumleitung",
          "Penetrationstest der Netzwerkinfrastruktur",
          "Ausnutzung von WiFi-Schwachstellen, Netzwerksicherheitsanalyse",
          "Erstellung von Sicherheitsberichten und Empfehlungen"
        ]
      },
      {
        role: "Entwicklung eines High-Interaction Honeypots",
        company: "Eigenes Projekt",
        period: "2019 - Heute",
        commandId: "EXP_0x04",
        description: [
          "SSH-Honeypot-Design mit VLAN zur Angriffserfassung",
          "Docker-Entwicklung, Verhaltensanalyse von Angreifern",
          "Sammlung und Analyse von Eindringdaten",
          "Kontinuierliche Verbesserung der Bedrohungserkennung"
        ]
      }
    ],
    terminal: {
      complete: "experience_analysis --complete",
      status: "Status:",
      active: "Aktiv im dualen Studium",
      focus: "Fokus:",
      focusAreas: "Systemadministration, Netzwerksicherheit, Entwicklung",
      ctfPlatform: "CTF-Plattform:",
      githubProjects: "GitHub-Projekte:"
    }
  },
  es: {
    title: "Experiencia Profesional",
    command: "ls -la ~/experience/",
    experiences: [
      {
        role: "Administrador de Sistemas y Redes (Alternancia)",
        company: "BSRQ MEDIA",
        period: "09/2024 - Actualidad",
        commandId: "EXP_0x01",
        description: [
          "Gestión de infraestructuras (Proxmox, Netgate, Aruba), seguridad WiFi y Firewall",
          "Instalación/Configuración: centro de datos, soporte de tickets N1-2",
          "Desarrollo y mantenimiento web: servidor + pruebas (Docker, Grafana, Jeedom)",
          "Supervisión con Grafana, gestión de Docker, automatización"
        ]
      },
      {
        role: "Desarrollador Web (Prácticas)",
        company: "First-Conseil et Conseil en Gestion",
        period: "04/2023 - 08/2023",
        commandId: "EXP_0x02",
        description: [
          "Desarrollo de aplicaciones web con Laravel, PHP, SQL",
          "Prototipado en Figma, aplicación web de recetas",
          "Seguridad entre cliente y servidor OpenSSH, implementación de funciones avanzadas"
        ]
      },
      {
        role: "Auditoría y explotación de defensa WiFi (WEP, WPA2, WPS)",
        company: "LAB_Security",
        period: "07/2020 - 08/2020",
        commandId: "EXP_0x03",
        description: [
          "Punto de acceso para captura/análisis de paquetes y redirección de víctimas",
          "Pentesting de la infraestructura de red",
          "Explotación de vulnerabilidades WiFi, análisis de seguridad de red",
          "Redacción de informes de seguridad y recomendaciones"
        ]
      },
      {
        role: "Desarrollo de honeypot de alta interacción",
        company: "Proyecto Personal",
        period: "2019 - Actualidad",
        commandId: "EXP_0x04",
        description: [
          "Diseño de honeypot SSH usando VLAN para capturar ataques",
          "Desarrollo con Docker, análisis de comportamiento de atacantes",
          "Recopilación y análisis de datos de intrusión",
          "Mejora continua de la detección de amenazas"
        ]
      }
    ],
    terminal: {
      complete: "experience_analysis --complete",
      status: "Estado:",
      active: "Activo en alternancia",
      focus: "Enfoque:",
      focusAreas: "Administración de Sistemas, Seguridad de Redes, Desarrollo",
      ctfPlatform: "Plataforma CTF:",
      githubProjects: "Proyectos en GitHub:"
    }
  },
};