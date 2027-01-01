# Hello, You're Dead! — The Forest Planet

![Sunlit Clearing](screenshots/start.png)

A single 1,920-pixel trail through the clearing, overgrown ridge and Fallen Timber. The yellow pointer marks the explorer you control. Head right and climb the gold vines. You can return all the way to the clearing.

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
| Up / Down | Approach and climb or descend near a vine |
| Space | Jump with automatic landing on the trail. Use arrows to travel |
| E | Start or release an interaction |
| Tap Tab | Switch explorer |
| Hold Tab for 500 ms | Toggle Follow / Independent |
| Escape | Pause and release keyboard focus, or resume |
| R | Restart |
| F3 | Frame interval, FPS, explorer and world position |
| M / speaker | Mute or restore sound |
| F11 / corner button | Toggle fullscreen where the browser permits |

Sound starts on a keyboard or pointer gesture. The second explorer follows automatically. Independent mode lets you leave either explorer anywhere, including partway up a vine.

<details><summary>Fallen Timber walkthrough</summary>

Bring both explorers to the fallen tree. Select Len (red shirt), hold Tab to separate, then press E. Len walks into place and braces the log indefinitely. Tap Tab and take Zeke right to the vine. Press E and let him finish pulling. Switch to Len and press E to settle the log. Hold Tab to reunite, walk right, climb and continue right until both are up.

![Bracing the tree](screenshots/brace.png)
![Upper trail](screenshots/summit.png)
</details>

## Implementation

- .NET 10 Blazor WebAssembly hosts the C# simulation. The browser invokes a synchronous batch of 60 Hz ticks per animation frame. Elapsed fractions carry over. A 250 ms cap discards long stalls such as background tab suspension. Blazor starts the runtime and exposes interop. Canvas 2D draws the frame without a component render cycle.
- Program.cs separates Trail, Explorer, Expedition and the JS boundary. Distance along a route includes vertical segments. Mapping that distance to world coordinates gives collision limits, a shared height profile for drawing terrain, and a reversible route for companions. The unsolved gate clamps both travelers. Expedition owns the two persistent interactions, prompts and reunion rules.
- wwwroot/main.js handles focus, keys, simulation scheduling and a time-based camera. world.js decodes the PNGs into reusable canvases, caches the terrain strip and composites sky, mesas, canopy, trees, terrain and ferns at 5, 10, 25, 50, 100 and 120 percent. The three distant layers use feathered bands of the same panorama. Rendering uses integer positions and nearest-neighbor output at the largest fitting whole multiple of 640 × 360, with fractional downscaling for small windows.
- actors.js uses discrete keyed poses and pixel drawing, mirrored by facing. Walking advances at 12 frames/s, breathing at about 6.7 and ambient motion at 10. Replace actor() with atlas blits using the same pose inputs. hud.js draws the fixed faceplate and keeps the paused display on a separate clock. audio.js synthesizes original filtered noise, wildlife calls and action cues through Web Audio. Samples can replace its voices independently.

## Art production and limits

[Prompt record](Art.md) covers the built-in image generator. forest.png supplies alpha-cut trees, vista.png supplies the atmospheric distance and bank.png contains the grass shelf, trunk and fern. Cropping, downsampling and assembly happen locally. The terrain is rebuilt column by column from collision data. The explorers, vines, light motes and instrument panel are drawn in code.

The generated banks give strong color and texture quickly. Repeated trees and mirrored ground become familiar after a few screens. For a full game, budget for separate silhouettes at each depth, palette and scale guides, hand-cleaned tile joins, unique landmarks and artist-authored character sheets. The current explorers have simpler shading than the forest and can overlap while trading places. The single route handles this puzzle well. Branching paths would need an explicit graph. Jumping is a safe hop and there are no gaps. The two-digit minutes wrap after 99. Score and hearts are fixed. The mute preference lasts for the page session.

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

Headless Chromium on macOS averaged 16.57 ms per frame during a 120-frame opening sample (about 60 FPS). The real-time keyboard test took Zeke to the obstacle, completed the puzzle and returned both explorers to the west boundary. The simulation test covers Len leading and 36,000 ticks of unattended bracing. The rendering test drives synthetic animation timestamps at 30, 60 and 120 Hz, compares travel, checks the flashing clock and captures the route. These are functional checks. Sustained minimum FPS, Safari, Edge, physical fullscreen keys and subjective audio balance remain unverified.
