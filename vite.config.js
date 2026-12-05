import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createNewsHandler } from './server/newsApi.js'

export default defineConfig(({ mode }) => {
  const { NEWS_API_KEY, VITE_APP_BASE } = loadEnv(mode, process.cwd(), ['NEWS_API_', 'VITE_APP_BASE'])
  const handleNews = createNewsHandler(NEWS_API_KEY?.trim())

  function mountNewsApi(server) {
    server.middlewares.use('/api/news', handleNews)
  }

  return {
    base: VITE_APP_BASE || '/',
    plugins: [
      react(),
      {
        name: 'newsexplorer-news-api',
        configureServer: mountNewsApi,
        configurePreviewServer: mountNewsApi,
      },
    ],
  }
})
