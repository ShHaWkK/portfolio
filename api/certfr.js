import { getCertFr } from './_lib/certfr.js'

// GET /api/certfr — latest CERT-FR alerts and advisories, cached at the edge.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const data = await getCertFr()
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=86400')
    return res.status(200).json(data)
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ error: 'CERT-FR feed unavailable', detail: String(err?.message || err) })
  }
}
