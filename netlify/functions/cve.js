import { getCveFeed } from '../../api/_lib/cve.js'

// Netlify equivalent of api/cve.js
export async function handler() {
  try {
    const data = await getCveFeed()
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
      body: JSON.stringify(data),
    }
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ error: 'CVE feed unavailable', detail: String(err?.message || err) }),
    }
  }
}
