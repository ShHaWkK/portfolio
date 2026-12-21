import { getCveFeed } from './_lib/cve.js'

// GET /api/cve — automatic CVE watch (NVD + CISA KEV + CERT-FR), cached at the edge.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const data = await getCveFeed()
    const allDown = Object.values(data.sources).every(v => v !== 'ok')
    if (allDown) throw new Error('all sources unavailable')
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    return res.status(200).json(data)
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ error: 'CVE feed unavailable', detail: String(err?.message || err) })
  }
}
