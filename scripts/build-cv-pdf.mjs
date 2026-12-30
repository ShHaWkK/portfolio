// Génère les PDF de /cv dans public/cv. Lancer `npx vite build` avant.
// CHROME_PATH permet d'utiliser un Chrome déjà installé.
import { mkdir } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium } from 'playwright'

const FILES = {
  data: 'CV_Alexandre_UZAN_Data_Infrastructure.pdf',
  devsecops: 'CV_Alexandre_UZAN_DevSecOps.pdf',
  cyber: 'CV_Alexandre_UZAN_Cybersecurite_SOC.pdf',
  web: 'CV_Alexandre_UZAN_Consultant_Web_TMA.pdf',
  formateur: 'CV_Alexandre_UZAN_Formateur.pdf',
}

await mkdir('public/cv', { recursive: true })
const server = await preview({ preview: { port: 4179, strictPort: true, host: '127.0.0.1' } })
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
try {
  const page = await browser.newPage()
  for (const [role, file] of Object.entries(FILES)) {
    await page.goto(`http://127.0.0.1:4179/cv?poste=${role}`, { waitUntil: 'load' })
    await page.waitForSelector('article h1')
    await page.evaluate(() => document.fonts.ready)
    await page.pdf({ path: `public/cv/${file}`, format: 'A4', preferCSSPageSize: true, printBackground: true })
    console.log(`public/cv/${file}`)
  }
} finally {
  await browser.close()
  await new Promise(resolve => server.httpServer.close(resolve))
}
process.exit(0)
