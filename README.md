# Mohit Aggarwal’s portfolio

[Portfolio](https://portfolio-mohit-eight.vercel.app/) built with Next.js, React, TypeScript and CSS. The page is pre-rendered. The copy and images render before hydration. The record, gallery, listing demo, playlist and contact controls add interactivity.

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
- Personal details are in `app/components/Story.tsx` and the photo stack is in `app/components/PhotoStack.tsx`. Contact links are in `app/links.ts`.
- The contact form opens a draft in the visitor’s mail app. It does not send or store messages.
- Global type and spacing live in `app/globals.css`. Each section has its own stylesheet under `app/styles/`.

## Record player

The CSS record works without WebGL. Hovering the sleeve with a mouse or pressing play loads the Three.js renderer in a separate chunk. Reduced motion keeps the static artwork. A visitor must press play for sound. Leaving the hero keeps a pause button available, and hiding the tab pauses the track.

The waveform and bass envelope in `Soundtrack.tsx` and `record/turntable.ts` match the bundled preview. If the clip changes, update the duration, label art, RMS bars and low-frequency samples (mono, 145 Hz low-pass, 16 samples per second).

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Check navigation at 320, 390, 768 and 1366 pixels, including the sticky header, playback, pause, seeking, project previews, the example pipeline, photo stack, video selection and keyboard focus. The site respects reduced motion.

## Deployment

Vercel builds from main. If deploying elsewhere, set `NEXT_PUBLIC_SITE_URL` to the production origin for canonical and social image URLs.

The homepage and `/api/youtube` refresh hourly. The public channel feed supplies recent uploads. With an optional server-side `YOUTUBE_API_KEY`, the site ranks the latest 15 uploads by views and shows up to four. When YouTube is unavailable the channel link remains usable.
