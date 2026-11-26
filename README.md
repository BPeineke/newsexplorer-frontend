# NewsExplorer

React frontend for the TripleTen final project.

## Local development

Use Node.js 22.12 or later on the 22.x line, or a newer supported LTS release.

```sh
npm ci
npm run dev
npm run build
```

## Live news search

Copy `.env.example` to `.env.local` and set `NEWS_API_KEY` to your
[NewsAPI key](https://newsapi.org/register). Restart Vite after changing the file.
The key is read server-side and must stay out of Git and client-side `VITE_*` variables.

Both `npm run dev` and `npm run preview` serve the local `/api/news` endpoint.
For a hosted build, deploy a same-origin `/api/news?q=...` server endpoint using
the same response contract. Vite's preview server is for local checks.
Check the NewsAPI plan terms before deploying.
