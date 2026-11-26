# Capture the Cube

A puzzle game about blind spots, built for phones and browsers. It has two chapters so far: **Chapter 1: The Night Shift** and **Chapter 2: The Lower Ring**.

You're the night Watcher at Lattice Station, guarding the Cube: a block of memory that holds everything the station has recorded. Something has got inside it, and it only spreads on the sides nobody is looking at. You can see three sides at a time. Every turn shows you one side and hides another.

## How to play

- **Tap** a corrupted tile to purge it.
- **Turn** the Cube with the on-screen buttons, a swipe, or the arrow keys (WASD works too).
- **Pause** with the button in the corner, or press P or Esc. The speaker button next to it mutes the music.
- If half the Cube's tiles are corrupted, the Cube is lost and you retry it.

After each cube, a debrief shows how long you watched each side and where your blind spot was. The corruption learns from it: later sources run to the side you've watched least.

## Chapter 1: The Night Shift

25 cubes in seven parts. The Cube grows from 3×3 to 4×4 to 5×5 a side as you go. A short prologue teaches the basics (purge the rot, then break a source that runs when watched too long), and then the corruption mutates six times, one new rule per chapter:

1. **Roots.** It stops running and digs in. Clear the tiles around each root to expose it, then break it. Branches cut off from every root wither.
2. **The Seal.** It hardens, so tapping rot does nothing. Place wards on clean tiles to wall each cluster in. A cluster with no clean tile left to grow into collapses.
3. **The Worm.** It pulls together into one moving worm. It can't crawl onto a side you're watching, or through its own body. Squeeze its room to zero.
4. **Twins.** Two sources that revive each other. Break both within a few seconds.
5. **Inversion.** It now grows only on the sides you can see. Choose what you look at.
6. **The Heart.** Everything at once: break its roots, seal its shell, then hit the bare heart as it runs to your blind spot.

Each cube you capture recovers a fragment of the station's archive. Read in order, the 25 fragments tell how the rot began, and the chapter ends by opening Chapter 2.

## Chapter 2: The Lower Ring

11 cubes in four parts, on a second Cube deep under the station. Its only camera runs late, so everything on your screen already happened. Your own purges show at once, but the rot you see is one to two seconds old.

1. **Delay.** The feed falls one, then two seconds behind. A source dodges away from your gaze, so tap where it's going, not where it was.
2. **Lead It.** A runner walks in straight lines around the Cube, wrapping over the edges. Tap the tile it's about to reach. Later runners turn corners and double back when hit.
3. **Signal Lost.** The feed drops to static every few seconds. Your taps still land while the screen is dark.
4. **Cube Two.** Two runners at once, then the finale, The Old Watcher.

11 more archive fragments tell the story of the Lower Ring, and the chapter ends on a teaser for Chapter 3, Lights Out, where you only see what your light touches.

If you lose a cube, CONTROL gives you a hint. Lose the same cube twice in a row and you can try a gentler version of it. Hints are in the pause menu too.

Progress and recovered fragments are saved in your browser.

This is a test build, so every chapter and part is open from the Chapters screen. To restore locked progression for release, where parts unlock as you reach them, set `DEV_UNLOCK` to `false` near the top of the game script in `index.html`.

## Music

The ambient score is original and generated live in the browser with the Web Audio API, so there are no audio files. Slow pads and a low drone sit under sparse bell-like notes through delay and reverb. A heartbeat comes in as the corruption spreads, mutations get their own sting, and the chapter close resolves into a major key. Chapter 2 drops to a lower key, with a longer echo and a slow tape wobble, and the feed hisses with static when the signal drops. Sound starts after your first tap, and the mute setting is remembered.

## Running it

It's a single HTML file with no build step. Open `index.html` in any modern browser.

To play it online, you can turn on GitHub Pages for this repository (Settings → Pages, deploy from the default branch, root folder), and the game will be served at the Pages address.

The fonts load from Google Fonts. Offline, the game still works with system fonts.

## Files

- `index.html`: the full game, Chapters 1 and 2.
- `prototype/index.html`: the original three-cube prototype, kept for reference.
