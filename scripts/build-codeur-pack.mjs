/* global console, process */
// Builds a ready-to-import pack for the "Réalisations" section of a
// codeur.com profile, from src/data/realisations.ts:
//   codeur-pack/images/<n>-<id>-<k>.jpg   JPEG images (from the mock-ups)
//   codeur-pack/realisations.md            title, category, text, techs, link
//   codeur-pack/realisations.csv           same, one row per project
//   codeur-pack/message-candidature.md     snippet to paste in proposals
// Usage: SITE_URL=https://mon-site.fr npm run codeur-pack
// (needs Python 3 + Pillow for the JPEG export)
import { build } from 'esbuild'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const out = path.join(root, 'codeur-pack')
// Public address of the portfolio, e.g. SITE_URL=https://mon-site.fr npm run codeur-pack
const site = (process.env.SITE_URL || 'https://ADRESSE-DE-TON-SITE').replace(/\/$/, '')

// Load the TypeScript data module.
const tmp = path.join(root, 'node_modules', '.cache', 'codeur-pack-data.mjs')
await build({ entryPoints: [path.join(root, 'src/data/realisations.ts')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, logLevel: 'silent' })
const { REALISATIONS } = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`)

const CATEGORY = { client: 'Projet client', perso: 'Projet personnel', concept: 'Concept / maquette' }

await rm(out, { recursive: true, force: true })
await mkdir(path.join(out, 'images'), { recursive: true })

const jobs = []
const rows = []
let md = `# Réalisations — pack codeur.com\n\nGénéré le ${new Date().toLocaleDateString('fr-FR')}. ${REALISATIONS.length} réalisations.\n\n`
md += `Pour chaque réalisation : créez une entrée dans « Mon profil → Réalisations », copiez le titre et la description, ajoutez les technologies et importez les images listées (dossier \`images/\`).\n\n`
md += `Les projets marqués **NDA** sont sous accord de confidentialité : vérifiez avec le client avant de les publier.\n`
md += `Les **concepts** sont des maquettes de marques fictives : présentez-les comme des concepts, pas comme des clients.\n\n---\n\n`

REALISATIONS.forEach((r, i) => {
  const n = String(i + 1).padStart(2, '0')
  const images = r.images.map((src, k) => {
    const file = `${n}-${r.id}-${k + 1}.jpg`
    jobs.push([path.join(root, 'public', src), path.join(out, 'images', file)])
    return file
  })
  const title = r.kind === 'concept' ? `${r.title} — concept` : r.title
  const desc = r.description.fr + (r.kind === 'concept' ? ' Maquette de concept (marque fictive) conçue et intégrée par mes soins.' : '')
  const tags = r.tags.fr.join(', ')
  const link = r.href || `${site}/realisations`
  md += `## ${n}. ${title}${r.confidential ? ' (NDA)' : ''}\n\n`
  md += `- **Catégorie :** ${CATEGORY[r.kind]} · ${r.year}\n- **Sous-titre :** ${r.subtitle.fr}\n- **Technologies :** ${tags}\n- **Lien :** ${link}\n- **Images :** ${images.join(', ')}\n\n${desc}\n\n`
  rows.push([n, title, CATEGORY[r.kind], r.year, r.subtitle.fr, desc, tags, link, r.confidential ? 'oui' : 'non', images.join(' ')])
})

const csv = (v) => `"${String(v).replace(/"/g, '""')}"`
const header = ['n', 'titre', 'categorie', 'annee', 'sous_titre', 'description', 'technologies', 'lien', 'nda', 'images']
await writeFile(path.join(out, 'realisations.md'), md)
await writeFile(path.join(out, 'realisations.csv'), '\uFEFF' + [header, ...rows].map(r => r.map(csv).join(';')).join('\n') + '\n')

const counts = Object.fromEntries(['client', 'perso', 'concept'].map(k => [k, REALISATIONS.filter(r => r.kind === k).length]))
await writeFile(path.join(out, 'message-candidature.md'), `# Texte à coller dans une candidature codeur.com

Bonjour,

Développeur fullstack (4 ans d'expérience) et ingénieur cybersécurité, je conçois des plateformes web sur mesure : sites vitrines, e-commerce, réservation, live streaming et back-offices.

Vous trouverez une sélection de mes réalisations ici : ${site}/realisations
(${counts.client} projets clients dont Givenchy, L'Oréal, Thermomix, Valentino, ${counts.perso} projets personnels et ${counts.concept} maquettes de concept.)

Liens directs par catégorie :
- Projets clients : ${site}/realisations#clients
- Maquettes de concept : ${site}/realisations#concepts

Je peux vous proposer une maquette de votre projet avant de commencer.

Alexandre Uzan
`)

// JPEG export (Pillow): flatten on dark background, quality 88.
const py = `
import sys
from PIL import Image
pairs = [l.split('\\t') for l in sys.stdin.read().splitlines() if l]
for src, dst in pairs:
    im = Image.open(src).convert('RGB')
    im.save(dst, 'JPEG', quality=88, optimize=True, progressive=True)
`
execFileSync('python3', ['-c', py], { input: jobs.map(j => j.join('\t')).join('\n'), stdio: ['pipe', 'inherit', 'inherit'] })

console.log(`[codeur-pack] ${REALISATIONS.length} réalisations, ${jobs.length} images → ${path.relative(root, out)}/`)
