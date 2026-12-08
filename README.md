# ReelHub 🎬

A movie and TV discovery website built with **Next.js 16**, **Tailwind CSS** and **Ant Design**, using real data from the **TMDB API**.

**Live site:** _coming soon_

## Features

- **Homepage:** hero slider with fade animations, a "Recently Updated" marquee, Trending, New Release (Movies and Series) and Recommended with tabs
- **Details pages** for movies and series with the real trailer, cast, info and "You may also like"
- **Seasons and episodes** for series, loaded through my own API route with TanStack Query
- **Browse pages** (Movies, Series, Animation), **Genre** and **Country** dropdowns, all with pagination
- **Search** across movies and series
- **Favourites and Watch Later**, saved in the browser, with a My List page
- **Comments** with likes, dislikes and replies
- **Notification bell** with new releases
- **Login / Sign up** modal with form validation (demo mode)
- Loading skeletons, a custom 404 page and an error page
- Fully responsive, from phone to desktop

## Tech stack

| Tool | Why I used it |
| --- | --- |
| Next.js 16 (App Router) | File-based routing, server components, API routes, caching |
| TypeScript | Catches mistakes while coding |
| Tailwind CSS | Fast, consistent styling with utility classes |
| Ant Design | Ready-made components: Drawer, Dropdown, Select, Tabs, Pagination, Modal, Form |
| TanStack Query | Fetches and caches episodes and notifications in the browser |
| TMDB API | Free movie and TV data |

## Getting started

1. Clone the repo and install packages:

   ```bash
   npm install
   ```

2. Get a free API Read Access Token from [TMDB](https://www.themoviedb.org/settings/api), then create a file called `.env.local` in the project root:

   ```
   TMDB_READ_TOKEN=your_token_here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/          pages and routes (each folder is a URL)
  api/        my own API routes (episodes, notifications)
components/   reusable UI pieces (cards, navbar, hero...)
lib/          TMDB requests, constants, helpers and browser storage
```

## Notes

- The TMDB token stays on the server. The browser never sees it.
- Login, comments and lists are saved in the browser's localStorage, because there's no backend yet. Passwords are never stored. Real accounts would need a backend (for example Auth.js or Supabase).
- "HD" and "CAM" labels are design labels, since TMDB doesn't provide video quality.

## Credits

Design based on a Figma community file. Movie and TV data from [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB.

Built by **Gabriel Ukaiwe**.