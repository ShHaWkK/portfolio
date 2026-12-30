import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Crosshair, ShieldCheck, Network, LayoutTemplate, Cloud, Radio, Cpu, Bot, Database, ArrowUpRight, Github, Flag,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  siBurpsuite, siMetasploit, siWireshark, siKalilinux, siHackthebox, siRootme, siOwasp, siVirustotal,
  siElastic, siSplunk, siProxmox, siPfsense, siOpenvpn, siWireguard, siGrafana, siInfluxdb, siDocker,
  siNginx, siLinux, siWindows, siRaspberrypi, siSiemens, siReact, siNextdotjs, siTypescript, siTailwindcss,
  siNodedotjs, siFastapi, siPrisma, siPostgresql, siMysql, siStripe, siLaravel, siAngular, siSocketdotio,
  siAmazonaws, siMicrosoftazure, siVercel, siCloudflare, siTerraform, siGithubactions, siOvh, siRender,
  siFfmpeg, siRust, siC, siGo, siGnubash, siPython, siPerl, siPowershell, siOpenai, siAnthropic, siDiscord,
  siRedis, siAnsible,
} from 'simple-icons/icons'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'
import SectionHeader, { sectionShell, sectionDivider } from './SectionHeader'
import { GITHUB_URL, PWN_COLLEGE_URL, ROOTME_URL } from '../config/profiles'


type Brand = { path: string; hex: string }
interface Tool { name: string; brand?: Brand }
interface Domain {
  id: string
  icon: LucideIcon
  title: L
  summary: L
  points: L<string[]>
  tools: Tool[]
}

const t = (name: string, brand?: Brand): Tool => ({ name, brand })

const DOMAINS: Domain[] = [
  {
    id: 'offensive',
    icon: Crosshair,
    title: { fr: 'Sécurité offensive', en: 'Offensive security' },
    summary: {
      fr: "Tests d'intrusion web et infrastructure, exploitation et reverse engineering — top 5 % sur pwn.college.",
      en: 'Web and infrastructure penetration testing, exploitation and reverse engineering — top 5% on pwn.college.',
    },
    points: {
      fr: [
        "Pentest web (OWASP Top 10) et audit d'infrastructure",
        'Exploitation binaire : ROP, ret2libc, heap, format string',
        'Contournement ASLR / NX / DEP, shellcoding x86-64',
        'Reverse engineering de binaires et de malwares',
        'Audit Wi-Fi : WPA2, WPS, rogue access point',
        'Simulation de phishing et campagnes de sensibilisation',
        'CTF : pwn.college, Root-Me, Hack The Box, FCSC',
      ],
      en: [
        'Web pentesting (OWASP Top 10) and infrastructure audits',
        'Binary exploitation: ROP, ret2libc, heap, format strings',
        'ASLR / NX / DEP bypass, x86-64 shellcoding',
        'Reverse engineering of binaries and malware',
        'Wi-Fi audits: WPA2, WPS, rogue access points',
        'Phishing simulation and awareness campaigns',
        'CTFs: pwn.college, Root-Me, Hack The Box, FCSC',
      ],
    },
    tools: [
      t('Burp Suite', siBurpsuite), t('Metasploit', siMetasploit), t('Kali Linux', siKalilinux), t('OWASP ZAP', siOwasp),
      t('Nmap'), t('Ghidra'), t('GDB / pwndbg'), t('pwntools'), t('sqlmap'), t('ffuf'), t('Hashcat'), t('Aircrack-ng'),
      t('Hack The Box', siHackthebox), t('Root-Me', siRootme),
    ],
  },
  {
    id: 'defense',
    icon: ShieldCheck,
    title: { fr: 'Défense & SOC', en: 'Defense & SOC' },
    summary: {
      fr: 'Détection, investigation et réponse à incident au quotidien.',
      en: 'Detection, investigation and incident response every day.',
    },
    points: {
      fr: [
        'Surveillance SIEM en temps réel, triage et escalade',
        'Investigation EDR, IDS/IPS, pare-feu et journaux',
        "Threat hunting et playbooks de réponse (SOAR)",
        'Analyse de phishing et de malwares, rapports d’incident',
        'Honeypots SSH, FTP, HTTP et RDP pour étudier les attaquants',
        'Durcissement Active Directory et Linux',
        'Veille CTI, forensique (FAT32, file carving)',
      ],
      en: [
        'Real-time SIEM monitoring, triage and escalation',
        'EDR, IDS/IPS, firewall and log investigations',
        'Threat hunting and response playbooks (SOAR)',
        'Phishing and malware analysis, incident reports',
        'SSH, FTP, HTTP and RDP honeypots to study attackers',
        'Active Directory and Linux hardening',
        'CTI monitoring, forensics (FAT32, file carving)',
      ],
    },
    tools: [
      t('Wazuh'), t('IBM QRadar'), t('Elastic', siElastic), t('Splunk', siSplunk), t('Suricata'), t('YARA'), t('Volatility'),
      t('VirusTotal', siVirustotal), t('Wireshark', siWireshark), t('Sysmon'), t('MITRE ATT&CK'),
    ],
  },
  {
    id: 'infra',
    icon: Network,
    title: { fr: 'Systèmes & réseaux', en: 'Systems & networks' },
    summary: {
      fr: "Administration d'infrastructures : virtualisation, réseau, Wi-Fi d'entreprise et supervision.",
      en: 'Infrastructure administration: virtualization, networking, enterprise Wi-Fi and monitoring.',
    },
    points: {
      fr: [
        'Virtualisation Proxmox / KVM, conteneurs Docker',
        'Pare-feu Netgate (pfSense), VLAN, VPN, port knocking',
        "Wi-Fi d'entreprise Aruba et sécurisation des accès",
        'Supervision Grafana / InfluxDB et alerting',
        'Administration Linux (Arch, Fedora, Debian) et Windows',
        'Datacenter, liaisons fibre et satellite, support N1-N2',
        'IoT industriel : automates Siemens S7 (Snap7)',
      ],
      en: [
        'Proxmox / KVM virtualization, Docker containers',
        'Netgate (pfSense) firewalls, VLANs, VPNs, port knocking',
        'Aruba enterprise Wi-Fi and access hardening',
        'Grafana / InfluxDB monitoring and alerting',
        'Linux (Arch, Fedora, Debian) and Windows administration',
        'Datacenter, fibre and satellite links, L1-L2 support',
        'Industrial IoT: Siemens S7 PLCs (Snap7)',
      ],
    },
    tools: [
      t('Proxmox', siProxmox), t('pfSense', siPfsense), t('Aruba'), t('OpenVPN', siOpenvpn), t('WireGuard', siWireguard),
      t('Grafana', siGrafana), t('InfluxDB', siInfluxdb), t('Docker', siDocker), t('Nginx', siNginx), t('Ansible', siAnsible),
      t('Linux', siLinux), t('Windows Server', siWindows), t('Raspberry Pi', siRaspberrypi), t('Siemens S7', siSiemens),
    ],
  },
  {
    id: 'web',
    icon: LayoutTemplate,
    title: { fr: 'Développement web', en: 'Web development' },
    summary: {
      fr: "Plateformes sur mesure pour des marques du luxe : de l'architecture au déploiement.",
      en: 'Custom platforms for luxury brands: from architecture to deployment.',
    },
    points: {
      fr: [
        'Plateformes événementielles : auth, live, chat, quiz',
        'Réservation et billetterie avec QR code et paiement',
        'Back-offices, exports Excel, gestion des rôles',
        'Temps réel : WebSocket, chat modéré, réactions',
        'APIs REST sécurisées, bases PostgreSQL / MySQL',
        'Apple Wallet / Google Wallet, Stripe',
        'Interfaces soignées, responsive et animées',
      ],
      en: [
        'Event platforms: auth, live streaming, chat, quizzes',
        'Booking and ticketing with QR codes and payments',
        'Back offices, Excel exports, role management',
        'Real time: WebSockets, moderated chat, reactions',
        'Secure REST APIs, PostgreSQL / MySQL databases',
        'Apple Wallet / Google Wallet, Stripe',
        'Polished, responsive and animated interfaces',
      ],
    },
    tools: [
      t('React', siReact), t('Next.js', siNextdotjs), t('TypeScript', siTypescript), t('Tailwind CSS', siTailwindcss),
      t('Node.js', siNodedotjs), t('FastAPI', siFastapi), t('Prisma', siPrisma), t('PostgreSQL', siPostgresql),
      t('MySQL', siMysql), t('Redis', siRedis), t('Socket.io', siSocketdotio), t('Stripe', siStripe),
      t('Laravel', siLaravel), t('Angular', siAngular),
    ],
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    summary: {
      fr: 'Mise en production sécurisée et haute disponibilité, sur AWS, Azure et Vercel.',
      en: 'Secure, highly available production deployments on AWS, Azure and Vercel.',
    },
    points: {
      fr: [
        'AWS : ECS Fargate, RDS, S3, CloudFront, WAF, IVS, SES',
        'Azure Functions et pipelines de collecte',
        'CI/CD GitHub Actions : lint, tests E2E, déploiement ciblé',
        'Supervision Grafana, Prometheus et InfluxDB',
        'Docker Compose, reverse proxy, TLS',
        'Tests de charge (k6) avant les pics de trafic',
        'Automatisation Ansible et Terraform, Kubernetes',
      ],
      en: [
        'AWS: ECS Fargate, RDS, S3, CloudFront, WAF, IVS, SES',
        'Azure Functions and data collection pipelines',
        'GitHub Actions CI/CD: lint, E2E tests, targeted deploys',
        'Grafana, Prometheus and InfluxDB monitoring',
        'Docker Compose, reverse proxies, TLS',
        'Load testing (k6) ahead of traffic peaks',
        'Ansible and Terraform automation, Kubernetes',
      ],
    },
    tools: [
      t('AWS', { ...siAmazonaws, hex: 'FF9900' }), t('Azure', siMicrosoftazure), t('Vercel', siVercel),
      t('Cloudflare', siCloudflare), t('OVHcloud', siOvh), t('Render', siRender), t('Terraform', siTerraform), t('Ansible', siAnsible), t('Kubernetes'), t('Azure DevOps'), t('Prometheus'),
      t('GitHub Actions', siGithubactions), t('Docker', siDocker), t('Grafana', siGrafana), t('Playwright'), t('k6'),
    ],
  },
  {
    id: 'data',
    icon: Database,
    title: { fr: 'Données & logs', en: 'Data & logs' },
    summary: {
      fr: 'Collecte, centralisation et exploitation de données techniques : logs, métriques et audience.',
      en: 'Collecting, centralising and using technical data: logs, metrics and audience.',
    },
    points: {
      fr: [
        'Pipelines de collecte et de corrélation d’événements (Azure)',
        'Centralisation de logs : Graylog, Elastic, Wazuh',
        'Métriques InfluxDB et analytics ClickHouse',
        'Bases PostgreSQL et MySQL, ORM Prisma',
        'APIs de données avec FastAPI et Node.js',
        'Suivi d’audience en temps réel et exports CSV / Excel',
        'Traçabilité et contrôle des accès dès la conception',
      ],
      en: [
        'Event collection and correlation pipelines (Azure)',
        'Log centralisation: Graylog, Elastic, Wazuh',
        'InfluxDB metrics and ClickHouse analytics',
        'PostgreSQL and MySQL databases, Prisma ORM',
        'Data APIs with FastAPI and Node.js',
        'Real-time audience tracking and CSV / Excel exports',
        'Traceability and access control by design',
      ],
    },
    tools: [
      t('Python', siPython), t('PostgreSQL', siPostgresql), t('MySQL', siMysql), t('Prisma', siPrisma), t('FastAPI', siFastapi),
      t('InfluxDB', siInfluxdb), t('ClickHouse'), t('Matomo'), t('Graylog'), t('Elastic', siElastic), t('Grafana', siGrafana), t('Azure Functions', siMicrosoftazure),
    ],
  },
  {
    id: 'streaming',
    icon: Radio,
    title: { fr: 'Streaming & vidéo', en: 'Streaming & video' },
    summary: {
      fr: 'Diffusion live en marque blanche pour des événements clients, de l’ingest au player.',
      en: 'White-label live streaming for client events, from ingest to player.',
    },
    points: {
      fr: [
        'Ingest RTMP / SRT, distribution HLS',
        'URLs signées, jetons de session, protection des flux',
        'Players embarquables et pages live sur mesure',
        'Clipping en direct et export des temps forts',
        'Régie : pilotage de mélangeurs ATEM',
      ],
      en: [
        'RTMP / SRT ingest, HLS delivery',
        'Signed URLs, session tokens, stream protection',
        'Embeddable players and custom live pages',
        'Live clipping and highlight exports',
        'Control room: ATEM switcher automation',
      ],
    },
    tools: [
      t('FFmpeg', siFfmpeg), t('AWS IVS', { ...siAmazonaws, hex: 'FF9900' }), t('Nimble Streamer'), t('Gcore'),
      t('CloudFront', { ...siAmazonaws, hex: 'FF9900' }), t('HLS.js'), t('ATEM'),
    ],
  },
  {
    id: 'lowlevel',
    icon: Cpu,
    title: { fr: 'Bas niveau & langages', en: 'Low level & languages' },
    summary: {
      fr: 'Du noyau au script : systèmes, assembleur et outillage sécurité.',
      en: 'From kernel to scripts: systems, assembly and security tooling.',
    },
    points: {
      fr: [
        'Noyau en Rust et OS minimal (bootloader, mémoire)',
        'Assembleur x86 / x64 : conventions d’appel, pile',
        'Outils sécurité en Rust, Python et C',
        'Scripting Bash et PowerShell pour l’automatisation',
        'Cryptographie appliquée : AES, RSA, ECC, Argon2',
      ],
      en: [
        'Rust kernel and minimal OS (bootloader, memory)',
        'x86 / x64 assembly: calling conventions, stack',
        'Security tooling in Rust, Python and C',
        'Bash and PowerShell scripting for automation',
        'Applied cryptography: AES, RSA, ECC, Argon2',
      ],
    },
    tools: [
      t('Python', siPython), t('Rust', siRust), t('C', siC), t('Go', siGo), t('Bash', siGnubash),
      t('PowerShell', siPowershell), t('Perl', siPerl), t('Assembleur x86-64'),
    ],
  },
  {
    id: 'ai',
    icon: Bot,
    title: { fr: 'IA & automatisation', en: 'AI & automation' },
    summary: {
      fr: 'Agents, bots et intégration de LLM pour automatiser la veille et les tâches répétitives.',
      en: 'Agents, bots and LLM integrations to automate monitoring and repetitive tasks.',
    },
    points: {
      fr: [
        'Agents IA et workflows n8n',
        'Intégration d’API LLM dans des applications web',
        'Bots Discord (veille cyber, notifications)',
        'Assistant vocal auto-hébergé',
      ],
      en: [
        'AI agents and n8n workflows',
        'LLM API integration in web apps',
        'Discord bots (cyber news, notifications)',
        'Self-hosted voice assistant',
      ],
    },
    tools: [t('OpenAI', siOpenai), t('Claude', siAnthropic), t('n8n'), t('LiveKit'), t('Discord', siDiscord), t('Python', siPython)],
  },
]

// Dark brand colours get a light grey so they stay visible on the dark background.
const fill = (hex: string) => {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.35 ? '#D4D4D8' : `#${hex}`
}

const ToolChip = ({ tool }: { tool: Tool }) => (
  <li className="inline-flex items-center gap-2 text-[13px] text-gray-200 border border-zinc-800 bg-white/[0.025] px-3 py-1.5">
    {tool.brand ? (
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="shrink-0">
        <path d={tool.brand.path} fill={fill(tool.brand.hex)} />
      </svg>
    ) : (
      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0" />
    )}
    {tool.name}
  </li>
)

const Skills = () => {
  const l = useL()
  const [active, setActive] = useState(DOMAINS[0].id)
  const domain = DOMAINS.find(d => d.id === active) ?? DOMAINS[0]

  const profiles = [
    { label: 'GitHub', value: 'ShHaWkK', href: GITHUB_URL, icon: Github },
    { label: 'pwn.college', value: l({ fr: 'Top 5 %', en: 'Top 5%' }), href: PWN_COLLEGE_URL, icon: Flag },
    ...(ROOTME_URL ? [{ label: 'Root-Me', value: l({ fr: 'Profil', en: 'Profile' }), href: ROOTME_URL, icon: Flag }] : []),
  ]

  return (
    <section id="skills" className={`${sectionShell} bg-[#0A0C10]`}>
      {sectionDivider}
      <SectionHeader
        eyebrow={l({ fr: 'Compétences', en: 'Skills' })}
        title={l({ fr: 'Ce que je sais faire', en: 'What I do' })}
        intro={l({
          fr: 'Neuf domaines, de la sécurité offensive au déploiement cloud. Choisissez un domaine pour voir le détail et les outils.',
          en: 'Nine areas, from offensive security to cloud deployment. Pick an area to see the details and tools.',
        })}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] border border-zinc-800/70">
        {/* Domain list */}
        <div role="tablist" aria-label={l({ fr: 'Domaines', en: 'Areas' })} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 border-b lg:border-b-0 lg:border-r border-zinc-800/70">
          {DOMAINS.map(d => {
            const on = d.id === active
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="skills-panel"
                onClick={() => setActive(d.id)}
                className={`relative flex items-center gap-3 px-5 py-4 text-left transition-colors border-b border-zinc-800/50 last:border-b-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 focus-visible:-outline-offset-2 ${
                  on ? 'bg-indigo-500/[0.07] text-white' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {on && <motion.span layoutId="skills-active" className="absolute left-0 top-0 bottom-0 w-[2px] bg-indigo-400" />}
                <d.icon className={`w-[18px] h-[18px] shrink-0 ${on ? 'text-indigo-400' : 'text-gray-600'}`} />
                <span className="text-sm font-medium leading-tight">{l(d.title)}</span>
                <span className="ml-auto hidden lg:inline text-[11px] text-gray-600 tabular-nums">{d.tools.length}</span>
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div id="skills-panel" role="tabpanel" className="p-7 md:p-10 min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-11 h-11 flex items-center justify-center border border-indigo-500/30 bg-indigo-500/[0.08]">
                  <domain.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="font-inter font-bold text-white text-2xl md:text-3xl tracking-tight">{l(domain.title)}</h3>
              </div>
              <p className="text-gray-400 text-[15px] leading-relaxed max-w-2xl">{l(domain.summary)}</p>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mt-9">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-4">{l({ fr: 'Au quotidien', en: 'In practice' })}</p>
                  <ul className="space-y-3">
                    {l(domain.points).map(p => (
                      <li key={p} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                        <span className="mt-[9px] w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-4">{l({ fr: 'Outils & technologies', en: 'Tools & technologies' })}</p>
                  <ul className="flex flex-wrap gap-2">
                    {domain.tools.map(tool => <ToolChip key={tool.name} tool={tool} />)}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Profiles */}
      <div className="mt-8 flex flex-wrap gap-3">
        {profiles.map(p => (
          <a
            key={p.label}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 border border-zinc-800 hover:border-zinc-600 px-4 py-3 transition-colors"
          >
            <p.icon className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-white">{p.label}</span>
            <span className="text-xs text-gray-500">{p.value}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-white transition-colors" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default Skills
