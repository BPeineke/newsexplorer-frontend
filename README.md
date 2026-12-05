# NewsExplorer

React frontend for the TripleTen final project. NewsExplorer project

[Open the deployed NewsExplorer app](https://wtwer.spacetechnology.net/newsecplorer/).

## Reviewer demo

Choose **Sign in** and use a made-up email and password. After signing in,
search for a topic and bookmark an article. Open **Saved News** to view or
remove it. The demo session and bookmarks persist in the current browser.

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
variable. Set NODE_ENV=production to use the TripleTen NewsAPI proxy. The server handles
direct navigation to `/saved-news` and keeps the news endpoint on the same
origin as the frontend.

Bookmarks are stored in the current browser. Account-backed saving is planned
for the authentication and backend stage.

### Deploy under an existing site path

Build with VITE_APP_BASE=/newsecplorer/ and run the Node server on a separate
port. For example, on a Linux host:

```sh
npm ci
VITE_APP_BASE=/newsecplorer/ npm run build
PORT=3010 npm start
```

Inside the existing HTTPS Nginx server block, add a route for the app.
The trailing slash on proxy_pass strips the public prefix before forwarding.

```nginx
location = /newsecplorer { return 308 /newsecplorer/; }
location /newsecplorer/ {
    proxy_pass http://127.0.0.1:3010/;
}
```

The same location serves the app, direct links such as
/newsecplorer/saved-news, and /newsecplorer/api/news. Set a server-side
NEWS_API_KEY to enable remote search through the TripleTen proxy. The server sends the key in the proxy query string for production and in the X-Api-Key header for local development.

## Project Pitch Video

Check out [this video](https://drive.google.com/file/d/1oxUlQa2b_rxp-KoVshiTyLXUcc77RO5w/view?usp=sharing), where I describe my
project and some challenges I faced while building it.
