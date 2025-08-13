# YouTube Screens (Placeholder SPA)

A static, dependency-free single-page app that mimics core YouTube screens with placeholder data.

How to run:

- Open `youtube-screens/index.html` in a browser, or
- Serve the folder: `python3 -m http.server -d youtube-screens 5173` then open http://localhost:5173

Included screens (hash routes):

- `/` Home
- `/watch/:id` Watch
- `/search?q=...` Search results
- `/shorts` Shorts feed
- `/subscriptions` Subscriptions
- `/library` Library
- `/history` History
- `/playlists` Playlists overview
- `/playlist/:id` Playlist details
- `/channel/:id(/:tab)` Channel (tabs: home, videos, shorts, live, playlists, community, channels, about)
- `/explore(/:topic)` Explore topics (Trending, Music, Gaming, News, Sports, Learning, Fashion & Beauty, Podcasts)
- `/settings` Settings
- `/watch-later`, `/liked`, `/downloads`, `/notifications`, `/upload`, `/report-history`, `/help`, `/feedback`

Notes:

- This is a UI/UX scaffolding for screens, not a functional clone.
- Uses hash-based routing; no backend or build step required.