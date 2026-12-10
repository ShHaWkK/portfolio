import { getCertFr } from '../../api/_lib/certfr.js'

// Netlify equivalent of api/certfr.js
export async function handler() {
  try {
    const data = await getCertFr()
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400' },
      body: JSON.stringify(data),
    }
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ error: 'CERT-FR feed unavailable', detail: String(err?.message || err) }),
    }
  }
}
