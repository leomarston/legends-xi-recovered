# Legends XI — recovered browser source

**[Play the independent solo game](https://leomarston.github.io/legends-xi-recovered/)**

Original game: [Legends XI](https://legends-xi.ihab-925.workers.dev/). The original creator retains credit and ownership. This is an authorized recovery per the requesting user, not a claim that the original game or player likenesses are open source.

## What is included

- The actual deployed browser gameplay and rendering code, formatted as readable, editable JavaScript (not a reimplementation).
- HTML, CSS, embedded fonts, procedural stadium and character geometry, match AI, ball physics, 22-player simulation, team selection, controls, settings and English/Arabic UI.
- Independent offline solo play, including keyboard and the existing touch/gamepad client controls.
- Authentic screenshots captured from this recovered client in Chromium's software WebGL renderer, not generated mockups.

The original unbundled project, original source filenames, source maps and Cloudflare room backend were not publicly available. Variable names remain those of the deployed bundle. Multiplayer networking has been disabled; original audio and commentary are omitted, including embedded audio payloads. Sound and multiplayer controls are disabled rather than pointing at the creator's backend. The original bundled third-party notices are retained in index.html. No new license is asserted for the game.

## Screenshots

| Kickoff | Match action |
| --- | --- |
| ![Kickoff](screenshot-01-kickoff-menu.jpg) | ![Match action](screenshot-02-match-action.jpg) |
| ![Match play](screenshot-03-match-play.jpg) | ![Pause and stats](screenshot-04-pause-menu.jpg) |

![Lineups screen](screenshot-05-lineups.jpg)

## Run or edit

Open the GitHub Pages link above, or serve the repository locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The game needs a graphics-capable browser (WebGL 2 preferred); no package installation or external game server is required. Edit `main.js`, `style.css` and `index.html` directly. Arrow keys/WASD move, Enter kicks off, X passes, C/Space shoots, Z through pass, V lob, Q/E swaps players, Shift sprints and Escape pauses.

## Verification

Run `node --check main.js` and `node test-simulation.mjs`. Three seeded full CPU-vs-CPU simulations reached full time with 22 finite player states and a valid ball, as recorded in SIMULATION-QA.jsonl. The human-operated browser test started a match, sent real keyboard inputs, observed advancing match time/possession/pass statistics, and opened the pause and lineups menus. The final flat-file version was tested with zero page errors and zero blocked requests. Hardware and full human-play duration, mobile/gamepad performance, and the original online mode have not been verified.

Recovery source: the public HTML and JavaScript/CSS delivery of Legends XI; the original script was versioned `main-ROZSO7II.js` and stylesheet `style-ZJN6IZ27.css`. Requests to both corresponding source maps returned 404. Formatting and narrow offline/audio changes are described above.
