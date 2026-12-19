# Mohit Aggarwal’s portfolio

[Portfolio](https://portfolio-mohit-eight.vercel.app/) built with Next.js, React, TypeScript and CSS. The page is pre-rendered. Only the playlist, audio control and email tools need client-side JavaScript.

## Development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). The Latin subsets of Fraunces and IBM Plex Sans ship with the dependencies.

## Editing

- Introduction and portrait live in `app/components/HeroScene.tsx`.
- Edit the project list and technical notes in `app/components/Projects.tsx`. The same markup serves every screen size.
- Personal details and photographs live in `app/components/Story.tsx`. Contact links are in `app/links.ts`.
- The contact form opens a draft in the visitor’s mail app. It does not send or store messages.
- Global type and spacing live in `app/globals.css`. Each section has its own stylesheet under `app/styles/`.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Check navigation at 320, 390, 768 and 1366 pixels, including the sticky header, project notes, video selection and keyboard focus. The site respects reduced motion.

## Deployment

Vercel builds from main. If deploying elsewhere, set `NEXT_PUBLIC_SITE_URL` to the production origin for canonical and social image URLs.

The homepage and `/api/youtube` refresh hourly. The public channel feed supplies recent uploads. With an optional server-side `YOUTUBE_API_KEY`, the site ranks the latest 15 uploads by views and shows up to four. When YouTube is unavailable the channel link remains usable.
