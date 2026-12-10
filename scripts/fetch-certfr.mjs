/* global URL, console */
// Build-time snapshot of the CERT-FR feeds, written to public/certfr.json.
// The site reads /api/certfr first (live) and falls back to this snapshot.
// Never fails the build: on network errors the previous snapshot is kept.
import { writeFile } from 'node:fs/promises'
import { getCertFr } from '../api/_lib/certfr.js'

try {
  const data = await getCertFr()
  await writeFile(new URL('../public/certfr.json', import.meta.url), JSON.stringify(data, null, 2) + '\n')
  console.log(`[certfr] snapshot: ${data.alertes.length} alertes, ${data.avis.length} avis`)
} catch (err) {
  console.warn(`[certfr] snapshot skipped: ${err?.message || err}`)
}
