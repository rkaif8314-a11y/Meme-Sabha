# Sabha Runner — feature branch

## Included in this milestone
- Phaser 3 canvas runner scene with three lanes and geometric/emoji placeholder art.
- Swipe + keyboard controls, 150ms input queue, auto-run speed ramp, chunk-based obstacle spawning.
- Low/high/full blockers, coins and magnet/multiplier/shield/jetpack pickups.
- Local best score, collision/crash/revive flow, spice-filtered roast captions.
- Howler audio manager with five procedural WAV tone variants per trigger, category cooldowns, priority and max-three voice pool.
- HUD/debug overlay and character selection.

## Route
Visit `/runner`.

## Controls
Arrow keys / WASD; swipe left/right/up/down on touch.

## Notes / limitations to verify
- Audio variants are synthesized placeholder tones, not real Hindi meme recordings. Replace them with licensed/user-owned recordings before public release.
- Character sprites are temporary emoji/geometric placeholders.
- Validate Phaser/Howler lifecycle and production build in the actual Vercel build environment.
- Chunk catalog contains 12 patterns; extend and playtest for balance.
- Pause/resume countdown and collision timings need real-device playtesting.
