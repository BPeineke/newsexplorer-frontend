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
To test the production server locally, run `npm run build` then `npm start`.
For deployment, use a Node.js host with build command `npm ci && npm run build`
and start command `npm start`. Set `NEWS_API_KEY` as a server environment
variable and use a NewsAPI plan that permits hosted use. The server handles
direct navigation to `/saved-news` and keeps the news endpoint on the same
origin as the frontend.

Bookmarks are stored in the current browser. Account-backed saving is planned
for the authentication and backend stage.
