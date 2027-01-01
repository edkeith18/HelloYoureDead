# Hello, You're Dead! — The Forest Planet

![Sunlit Clearing](screenshots/start.png)

**Level 1 demo · Screens 01–11.** Follow the trail east from Sunlit Clearing through Balanced Timber. The yellow arrow marks the explorer you control. Len wears sand-colored field clothes and handles heavy work. Zeke wears a dark blazer and scans equipment. Read the prompts at the bottom of the game.

Six puzzles award 22,000 points. Explore below the plank bridge and above the flowering ascent for two optional Hammer Props worth 5,000 each. The Movie Bag shows five slots for the full level. Bring both scouts across the final ledge to see your results.

## Local development on macOS

Use PowerShell 7, the .NET 10 SDK (tested with 10.0.400), Python 3 and a desktop browser. From the repository root run

```powershell
dotnet restore ./Jungle.csproj
dotnet publish ./Jungle.csproj -c Debug --no-restore -p:UseSharedCompilation=false
$site = Resolve-Path ./bin/Debug/net10.0/publish/wwwroot
python3 -m http.server 8175 --bind 127.0.0.1 --directory "$site"
```

Visit [the game](http://127.0.0.1:8175/) and click the scene if focus is elsewhere. Ctrl+C stops the local server. Repeat the publish command after edits and refresh the page. The local game uses the same relative asset URLs as production.

## Release build

Run these PowerShell commands from a clean checkout with the .NET 10 SDK.

```powershell
dotnet restore ./Jungle.csproj
dotnet publish ./Jungle.csproj -c Release --no-restore -p:UseSharedCompilation=false -p:DebugType=None -p:DebugSymbols=false
$site = Resolve-Path ./bin/Release/net10.0/publish/wwwroot
```

For deployment, copy the contents of that wwwroot folder including _framework into the site root or any subfolder. Serve index.html over HTTP(S), with a trailing slash on directory URLs, JavaScript MIME types and application/wasm for .wasm. The relative base URL follows the folder. No build tools, API or server game logic are needed on the host.

## GitHub Pages

Expected public address after deployment is [https://edkeith18.github.io/HelloYoureDead/](https://edkeith18.github.io/HelloYoureDead/).

1. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. This repository already uses that setting. Keep Actions enabled and allow the official GitHub actions. If the github-pages environment has deployment protection rules, allow Main.
2. Bring the workflow and game into **Main** when ready. Every push to Main, including a squash merge, triggers [deploy.yml](.github/workflows/deploy.yml). For a manual redeploy after the workflow reaches the default branch, open **Actions → Deploy game to GitHub Pages → Run workflow** and select **Main**. Other refs fail before checkout.
3. Check the build and deployment jobs in Actions. A failed build, file check or upload blocks deployment. A successful deploy links to the published environment.

Each run builds on a fresh Ubuntu runner with read-only repository access. Only the Release wwwroot directory becomes the Pages artifact. A separate job uses GitHub's built-in token and OIDC with Pages write and ID-token write permissions. No custom secrets or publishing branch are needed. Runs for Main share a concurrency group. A newer push can replace a pending run while an active deployment finishes.

The relative base (./) resolves the WebAssembly runtime, modules and PNGs beneath /HelloYoureDead/ or the local server root. Styles are inline, fonts are system fonts, and JavaScript draws the characters and synthesizes audio locally.

## Controls

| Control | Action |
| --- | --- |
| Left / Right | Walk |
| Up / Down | Approach and climb or descend at ladders, gold vines or unfolded leaves |
| Space | Jump with automatic landing on the trail. Use arrows to travel |
| E | Start or release an interaction |
| Tap Tab | Switch explorer |
| Hold Tab for 500 ms | Toggle FOLLOW ON / FOLLOW OFF (or click the slider) |
| Escape | Pause and release keyboard focus, or resume |
| R | Restart |
| F3 | Frame interval, FPS, explorer and world position |
| M / speaker | Mute or restore sound |
| F11 / corner button | Toggle fullscreen where the browser permits |

Sound starts on a keyboard or pointer gesture. The second explorer follows automatically. Independent mode lets you leave either explorer anywhere, including partway up a vine.

<details><summary>Puzzle help</summary>

1. Use Len’s machete at the red flowers.
2. Scan the mounds with Zeke. Use E again at the signal to copy the survey. The location changes between attempts.
3. Have Len secure the rope at the near post. Walk onto the line to cross automatically.
4. Turn Follow off. Len lifts the trunk with E. Switch to Zeke, approach the gold vine and press E. Switch back and release the trunk with E. Turn Follow on and climb.
5. Investigate the spring west of the wilted plant. Use Len to rearrange the stones. Climb the leaves.
6. Turn Follow off. Have Len weigh down the trunk with E. Walk Zeke to the upper ledge and press E to lower the vine. Switch to Len, release with E, regroup and climb. Continue right.

Holds have no deadline. If the other scout is far away, turn Follow on and allow time for the return trip before separating again.
</details>

## Implementation and limits

The .NET 10 WebAssembly simulation runs at 60 ticks per second. The main route includes vertical segments. Two reversible branches connect pairs of ladders or vines. Canvas 2D draws the scrolling jungle, keyed character poses and VCR display at 640 × 360. [Art notes](Art.md) describe the original forest assets. The development timestamp is compiled in UTC.

This desktop keyboard demo stops at Screen 11. Props use temporary art. The survey is represented by an on-screen clue. There is no browsable map, save system, life loss, extra life, time bonus, leaderboard or cinematic sequence. Hazards are harmless and lives stay at three. The clock wraps after 99:59. Audio is synthesized locally.

## Verification

To run the optional tests, install Playwright and Chromium for Node.js. From the repository root serve the **parent** of wwwroot on port 8175 so the suite exercises subdirectory hosting.

```powershell
python3 -m http.server 8175 --bind 127.0.0.1 --directory ./bin/Release/net10.0/publish
```

In a second PowerShell session use the following commands. CHROMIUM can optionally point to a local Chromium executable. The keyboard and rendering runs refresh the screenshots.

```powershell
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/play.cjs
node tests/simulation.cjs
node tests/render.cjs
```

The tests cover real keyboard and slider input, simulated route completion through WebAssembly, backtracking, both collectibles, restart, frame pacing, paused clock and build stamp. They do not test live Pages deployment or other browsers.
