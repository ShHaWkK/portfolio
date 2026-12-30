// Génère les PDF de /cv et /formations dans public/cv. Lancer `npx vite build` avant.
// CHROME_PATH permet d'utiliser un Chrome déjà installé.
// Pour des exemplaires à envoyer directement (hors site), avec d'autres coordonnées :
//   CV_OUT=/chemin CV_PHONE="…" CV_EMAIL="…" npm run cv-pdf
import { mkdir } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium } from 'playwright'

const FILES = {
  '/cv?poste=data': 'CV_Alexandre_UZAN_Data_Infrastructure.pdf',
  '/cv?poste=devsecops': 'CV_Alexandre_UZAN_DevSecOps.pdf',
  '/cv?poste=cyber': 'CV_Alexandre_UZAN_Analyste_SOC.pdf',
  '/cv?poste=web': 'CV_Alexandre_UZAN_Consultant_Web_TMA.pdf',
  '/cv?poste=fullstack': 'CV_Alexandre_UZAN_Developpeur_Full_Stack.pdf',
  '/cv?poste=formateur': 'CV_Alexandre_UZAN_Formateur.pdf',
  '/formations': 'Catalogue_Formations_Alexandre_UZAN.pdf',
}

const { CV_PHONE: phone, CV_EMAIL: email, CV_OUT: out = 'public/cv' } = process.env
if ((phone || email) && out === 'public/cv') throw new Error('CV_PHONE et CV_EMAIL exigent CV_OUT : public/cv est publié sur le site.')

await mkdir(out, { recursive: true })
const server = await preview({ preview: { port: 4179, strictPort: true, host: '127.0.0.1' } })
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
try {
  const page = await browser.newPage()
  for (const [path, file] of Object.entries(FILES)) {
    await page.goto(`http://127.0.0.1:4179${path}`, { waitUntil: 'networkidle' })
    await page.waitForSelector('article h1')
    await page.evaluate(({ phone, email }) => {
      const p = document.querySelector('[data-cv-phone]')
      if (phone) { p.textContent = phone; p.hidden = false }
      const a = document.querySelector('[data-cv-email]')
      if (email) { a.textContent = email; a.href = `mailto:${email}` }
    }, { phone, email })
    await page.evaluate(() => document.fonts.ready)
    await page.pdf({ path: `${out}/${file}`, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true })
    console.log(`${out}/${file}`)
  }
} finally {
  await browser.close()
  await new Promise(resolve => server.httpServer.close(resolve))
}
process.exit(0)
