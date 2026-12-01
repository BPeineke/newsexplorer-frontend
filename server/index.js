import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createNewsHandler } from './newsApi.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const news = createNewsHandler(process.env.NEWS_API_KEY?.trim())
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function finish(response, status) {
  response.writeHead(status)
  response.end()
}

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname
  if (path === '/api/news') return news(request, response)
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return finish(response, 405)
  }

  const asset = /^\/assets\/[\w.-]+$/.test(path)
  if (path.startsWith('/api/') || (path.startsWith('/assets/') && !asset)) {
    return finish(response, 404)
  }

  const file = join(dist, asset ? path.slice(1) : 'index.html')
  const info = await stat(file).catch(() => null)
  if (!info?.isFile()) return finish(response, 404)

  response.writeHead(200, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    'Content-Length': info.size,
    'Cache-Control': asset ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  })
  if (request.method === 'HEAD') return response.end()
  const stream = createReadStream(file)
  stream.on('error', () => response.destroy())
  stream.pipe(response)
}).listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0', () => {
  console.log('NewsExplorer server is ready.')
})
