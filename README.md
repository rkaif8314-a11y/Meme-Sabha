# 😂 Meme Sabha

Mobile-first Hindi/Hinglish comedy arcade with fictional parody characters.

## Current status — Sound Battle MVP

- Working 8-second rounds, five randomized sound choices, score/streak/best score, ten-round sessions, haptics, restart.
- 15 starter situations with shuffle deck; no repeats until deck exhausted.
- Seven original procedural sound effects (not external meme recordings). Sound preview, volume, mute, playback speed, cooldown.
- Responsive Next.js App Router UI with Framer Motion, localStorage best score and PWA manifest.
- Fictional character emoji placeholders; original animated SVG characters are **not yet implemented**.

## Run

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Run `npm run build` before deployment.

## Deploy

Import this GitHub repository into Vercel, choose Next.js framework, then deploy. No environment variables required.

## Sound library

`public/sounds/sounds.json` is the manifest. Each entry has `id`, `file`, `title`, `category`, `tags`, `duration`, `bestFitSituations`, `license`.

The MVP currently synthesizes tones using Web Audio, so `file` is null. For later file-backed sounds, place legally licensed audio files in `public/sounds/` and set the filename in the manifest; the player must also be extended to load file-backed audio via Howler. Run `node scripts/check-sound-licenses.mjs` to validate manifest license metadata and file existence. **This does not independently verify ownership or licenses.** Retain original source URLs, creator credits and license evidence for any third-party audio.

Do not assume political speech clips or memes are royalty-free. Uploads/IndexedDB and audio-file playback are planned, not yet implemented.

## Roadmap

1. Sound Battle MVP (current)
2. Howler playback, IndexedDB uploader, licensed sound collection, waveform
3. Timing Challenge
4. Sabha Showdown
5. Meme Creator (image first, video/GIF later)
6. Endless Roast
7. 150+ authored situations, six animated original characters, PWA offline service worker, accessibility tests

## Humor

Punch up at situations and fictional archetypes, never protected groups. No slurs, sexual content, or targeted harassment.

> Parody. All characters are fictional.


## New main mode: Sabha Runner

A Phaser 3 endless three-lane runner is available at `/runner`. See [README-RUNNER.md](./README-RUNNER.md) for controls, mechanics, audio implementation and current limitations.
