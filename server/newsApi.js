const DAY_MS = 24 * 60 * 60 * 1000
const DEVELOPMENT_ENDPOINT = 'https://newsapi.org/v2/everything'
const PRODUCTION_ENDPOINT = 'https://news-api-proxy.up.railway.app/news/v2/everything'

export function createNewsHandler(apiKey, nodeEnv = process.env.NODE_ENV) {
  const useProxy = nodeEnv === 'production'
  const endpoint = useProxy ? PRODUCTION_ENDPOINT : DEVELOPMENT_ENDPOINT
  return async function handleNews(request, response) {
    function send(status, body) {
      response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      response.end(JSON.stringify(body))
    }

    if (request.method !== 'GET') {
      response.setHeader('Allow', 'GET')
      return send(405, { message: 'Use GET to search for news.' })
    }

    const query = new URL(request.url, 'http://localhost').searchParams.get('q')?.trim()
    if (!query || query.length > 500) {
      return send(400, { message: 'Enter a keyword between 1 and 500 characters.' })
    }

    if (!apiKey) {
      return send(503, { message: 'News search requires a NewsAPI key configured on the server.' })
    }

    const now = new Date()
    const url = new URL(endpoint)
    url.search = new URLSearchParams({
      q: query,
      from: new Date(now.getTime() - 7 * DAY_MS).toISOString(),
      to: now.toISOString(),
      sortBy: 'publishedAt',
      pageSize: '100',
    }).toString()

    if (useProxy) url.searchParams.set('apiKey', apiKey)

    try {
      const upstream = await fetch(url, {
        headers: useProxy ? undefined : { 'X-Api-Key': apiKey },
        redirect: 'error',
        signal: AbortSignal.timeout(12_000),
      })
      if (upstream.status === 429) {
        return send(429, { message: 'The news service has reached its request limit. Try again later.' })
      }
      if (!upstream.ok) throw new Error('NewsAPI request failed')
      const data = await upstream.json()
      if (data.status !== 'ok' || !Array.isArray(data.articles)) {
        throw new Error('Unexpected NewsAPI response')
      }
      return send(200, { articles: data.articles })
    } catch {
      return send(502, { message: 'Could not load the news. Please try again later.' })
    }
  }
}
