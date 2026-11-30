# Capture the Cube

A puzzle game about blind spots, built for phones and browsers. It has two parts: Part 1's six chapters and true ending, Part 2's three chapters where the Cube itself changes shape, and After hours modes to keep playing once the story is done.

You're the night Watcher at Lattice Station, guarding the Cube: a block of memory that holds everything the station has recorded. Something has got inside it, and it only spreads on the sides nobody is looking at. You can see three sides at a time. Every turn shows you one side and hides another.

## How to play

A new player starts straight in a small cube, with no reading first: tap the red tiles, then turn the Cube when it shows you how. After that comes the title. You can replay this first look from the title screen.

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

11 more archive fragments tell the story of the Lower Ring.

## Chapters 3 to 6: new ways of seeing

Each later chapter changes how you see the Cube, not just how the rot behaves.

- **Chapter 3: Lights Out.** 7 cubes. The power is out and you only see what a hand lamp lights. Tap a dark tile to move the light there. In the dark, the rot keeps growing slowly even on the sides you face.
- **Chapter 4: Readings.** 5 cubes. The surface is burned out, so the rot never shows. Every tile counts its corrupted neighbors, and you work out where the rot must be. A tile with none shows a dim 0. A wrong guess wakes more on a far side.
- **Chapter 5: Afterimage.** 5 cubes on a thermal camera. Rot shows hot when it's new, or for a moment as a side turns into view, then cools and vanishes. It's still there, so you remember where. A wrong tap costs a little: every third one wakes one more on a far side.
- **Chapter 6: All Eyes.** 5 cubes that mix everything: a late feed by lamplight, counts in the dark (tap a tile once to bring the lamp there, and again to purge it), a view that keeps switching, and the shared heart, whose three phases each take away a different way of seeing. It ends the story.

All 58 cubes recover an archive fragment, and each chapter has its own ending.

## Part 2: Mutation and Fracture

The Chapter 6 ending opens Part 2, and the title screen has a Part 2 button too. Now the corruption changes the Cube itself. 15 cubes in three chapters of five:

- **Chapter 7: Outgrowth.** Buds charge on tiles you aren't watching, and when one fills, a new block grows out of the Cube, so a 3×3 becomes a 3×3 with one more block stuck to it. Tap a bud you can see to cut it. A grown block can hide tiles in the nook behind it, so you have to turn to get at them. Tap a clean tile on a grown block whose tiles are all clean to cut the block back off.
- **Chapter 8: Overgrown.** The old tricks come back on a shape that won't hold still: roots, a hard shell to wall in, the runner and the source.
- **Chapter 9: Fracture.** The Cube splits into two shapes. You work on one while the other sits small in the corner, and the one you aren't watching keeps spreading. Tap the small one to switch.

## After hours

Finishing Chapter 6 opens After hours (in this test build it's open from the start).

- **Endless shift:** generated cubes keep coming, each one harder and often with one of the chapters' ways of seeing, until you lose one. Your high score is how many cubes you lasted.
- **Daily cube:** one cube a day, the same for everyone on that date. It saves your best time, your fewest taps and your streak of days in a row.
- **Stars:** every story cube earns up to three stars for keeping the corruption low. Story chapters use stars only, no score.
- **Hard mode:** story cubes spread faster and run sooner, with no gentler versions offered.

The daily cube's result can be shared: a Share button sends a short text with your time, taps and streak, and an emoji map of which sides you watched, which gives away nothing about the cube. If your streak is at risk, the title screen says so with a button to play today's cube. "Remind me daily" adds a repeating reminder to your own calendar (Google Calendar, or a calendar file for Apple Calendar and Outlook when the game runs on its own page). Nothing is sent to a server.

If you lose a cube, CONTROL gives you a hint. Lose the same cube twice in a row and you can try a gentler version of it. Hints are in the pause menu too.

## Cube skins

Nine skins change the Cube's frame and clean tiles, earned by playing: recovering archive fragments, finishing chapters, earning stars, keeping a daily streak and lasting in the endless shift. Corruption and every chapter's way of seeing look the same in every skin. Choose one from Cube skins on the title screen.

## Feel

Every purge bursts into shards with a short buzz, and quick purges in a row climb in pitch with a chain counter. Breaking a source or root hits harder, a wrong tap gives its own small buzz, and capturing a cube flashes it. Phones that support the vibration API buzz; on an iPhone, recent versions of Safari give a light haptic tick instead. Vibration can be turned off from the title screen or the pause menu. A small map in the corner of the screen shows which sides you can see, and the sides you've left unwatched glow violet the longer you leave them.

Progress, recovered fragments and skins are saved in your browser.

This is a test build, so every chapter, part and After hours mode is open from the start. To restore locked progression for release, where parts unlock as you reach them, set `DEV_UNLOCK` to `false` near the top of the game script in `index.html`.

## Music

The ambient score is original and generated live in the browser with the Web Audio API, so there are no audio files. Slow pads and a low drone sit under sparse bell-like notes through delay and reverb. A heartbeat comes in as the corruption spreads, mutations get their own sting, and the chapter close resolves into a major key. Chapter 2 drops to a lower key, with a longer echo and a slow tape wobble, and the feed hisses with static when the signal drops. Each later chapter has its own color: Lights Out is lower and sparser, Readings brighter and busier, Afterimage drifts on a long echo, and All Eyes brings back the first key with a little of each. Sound starts after your first tap, and the mute setting is remembered. On an iPhone, the music goes quiet when the phone is on silent.

## Running it

Open `index.html` in any modern browser. The game itself is one HTML file with no build step.

To play it online, turn on GitHub Pages for this repository (Settings → Pages, deploy from the default branch, root folder). The game is then served at https://lward866.github.io/Capture-the-Cube/.

## Install it on a phone

From the Pages address, the game can be added to a phone's home screen and played with no signal.

- **iPhone (Safari):** tap Share, then Add to Home Screen.
- **Android (Chrome):** tap Install app, or the menu then Add to Home screen.

It opens full screen from its own icon. The first visit online saves the whole game on the phone, so later it opens and plays offline. When a new version is pushed, the phone picks it up the next time it opens the game with a signal.

The game's fonts are saved after the first online visit; before that, offline play uses system fonts. On an iPhone, the home-screen app keeps its own progress, separate from Safari's.

How it works: `manifest.webmanifest` gives the name, colors and icons, `sw.js` is a service worker that keeps a copy of the game, and `icons/` holds the app icons. The service worker only runs on a real https address, never when the game is opened as a file or inside a frame.

## Files

- `index.html`: the full game, Parts 1 and 2 and After hours.
- `manifest.webmanifest`, `sw.js`, `icons/`: home-screen install and offline play.
- `prototype/index.html`: the original three-cube prototype, kept for reference.
