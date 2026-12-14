# Sabha Runner — feature branch

A new main mode for Meme Sabha, implemented as a Phaser 3 canvas game with a React HUD.

## Play
Run `npm install` then `npm run dev`, and visit `http://localhost:3000/runner`. The home page links to Sabha Runner.

## Implemented in this branch
- Three-lane auto-runner with a Phaser 3 canvas and placeholder geometric/emoji art.
- Swipe controls and Arrow/WASD controls; inputs are queued and consumed on the next game tick with a 150ms expiry window.
- Jump and slide states, lane switching, forgiving lane/vertical collision windows, crash shake and short slow-motion.
- Speed ramps every 10 seconds, capped at 2.5x. Random chaos event flips the scene, animates obstacle rotation, boosts speed and triggers a surprise cue for five seconds.
- Twelve shuffled obstacle chunks. The patterns leave at least one lane open; the same chunk is not repeated back-to-back.
- Low obstacles (jump), high obstacles (slide), full blockers (switch lane), samosa coins and magnet / multiplier / shield / jetpack pickups.
- Score from distance and samosa pickups, combo milestones, local best score, one 20-samosa Jugaad revive, chaser after revive and second-crash game over.
- Spice-tiered roast captions: 60 unique Hinglish lines across Mild, Medium and Full Desi.
- Howler audio manager preloads five synthesized WAV variants per runner event, avoids immediate variant repeats, applies cooldowns and prioritizes critical cues with a three-sound cap.
- HUD, selectable fictional archetype, pause/resume countdown, tab-blur pause, high-score celebration and FPS/speed/active-audio debug stats.
- Runner event variants are recorded in `public/sounds/sounds.json`; license validation script checks manifest metadata and local files.

## Controls
- Left/right arrows or A/D: change lane.
- Up arrow or W: jump.
- Down arrow or S: slide.
- Touch: swipe in the desired direction.
- On-screen Pause button pauses; returning to the tab resumes with a 3-2-1 countdown.

## Audio and art status
The five variants per event are **procedurally generated placeholder tones with text labels**, not authentic Hindi meme recordings. Replace them with user-owned or appropriately licensed recordings when supplied. The audio manager uses Howler and is structured for replacement. Placeholder characters/obstacles use emoji and simple shapes; original animated SVG/Lottie characters are a later art pass.

The license script validates the manifest's declared license value and file presence. It does not independently establish copyright ownership or verify a provider's terms.

## Verification
A GitHub Actions workflow at `.github/workflows/build.yml` runs `npm install` and `npm run build` on pushes to main/feature branches and pull requests. Check its status before merging/deploying. The game also needs browser/device playtesting for input feel, hitboxes, pause behavior, FPS and audio autoplay policies.

## Product constraints
All characters are fictional parody archetypes. Humor targets everyday situations and fictional character types, not protected groups.
