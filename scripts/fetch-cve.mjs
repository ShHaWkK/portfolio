/* global URL, console */
// Build-time snapshot of the CVE watch, written to public/cve.json.
// The site reads /api/cve first (live) and falls back to this snapshot.
// Never fails the build: on network errors the previous snapshot is kept.
import { writeFile } from 'node:fs/promises'
import { getCveFeed } from '../api/_lib/cve.js'

try {
  const data = await getCveFeed()
  if (Object.values(data.sources).every(v => v !== 'ok')) throw new Error('all sources unavailable')
  await writeFile(new URL('../public/cve.json', import.meta.url), JSON.stringify(data) + '\n')
  const s = data.stats
  console.log(`[cve] snapshot: ${s.critical} critical, ${s.high} high, ${s.exploited} exploited, ${s.certfr} CERT-FR alerts`)
} catch (err) {
  console.warn(`[cve] snapshot skipped: ${err?.message || err}`)
}
