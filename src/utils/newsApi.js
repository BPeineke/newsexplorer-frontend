function httpUrl(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export async function searchNews(query, signal) {
  const params = new URLSearchParams({ q: query })
  const response = await fetch(import.meta.env.BASE_URL + 'api/news?' + params, { signal })
  const data = await response.json().catch(() => null)

  if (!response.ok || !Array.isArray(data?.articles)) {
    throw new Error(data?.message || 'Could not load the news. Please try again later.')
  }

  const articles = new Map()
  for (const item of data.articles) {
    const url = httpUrl(item?.url)
    const title = typeof item?.title === 'string' ? item.title.trim() : ''
    if (!url || !title || title === '[Removed]' || articles.has(url)) continue
    articles.set(url, {
      url,
      title,
      image: httpUrl(item.urlToImage),
      description: item.description,
      publishedAt: item.publishedAt,
      source: item.source?.name,
    })
  }
  return [...articles.values()]
}
