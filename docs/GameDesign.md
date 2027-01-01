# Hello, You're Dead

A **Hammer** game with IvyTronics · [Level 1](Level%201/Level1.md) · [Decision log](Decisions.md)

A scout ship goes looking for a missing report. When the scouts fail to return, the Commander must call on the one man he hoped to avoid hiring.

Adapt Hammer's original film into a desktop browser game built with WebAssembly. Aim for about two hours on a first playthrough. Each level changes the cast and asks the player to master a different skill. Preserve the film's deadpan delivery, abrupt reversals and homemade character.

## Four levels

| Level | Working title | Player experience |
| --- | --- | --- |
| 1 | The Forest Planet | Len and Zeke investigate a distress signal through cooperative jungle puzzles. |
| 2 | Hiring Lobo | Delsin and the Commander fight their way through a mission to raise money, obtain a power module, bribe the bartender and fuel the ship. |
| 3 | The Confrontation | Lobo dodges volleys until the robot runs out of ammunition. Timing the perfect shot wins the fight. |
| 4 | Breaking the 4th wall | A city pursuit in three parts. Hunt the crew, ride the motorcycle and try to charm the girl. |

The later levels are outlines. Give each its own document as design proceeds.

## Shared controls and presentation

- Keep the keyboard vocabulary small. Reuse movement, jump and a context-sensitive action wherever practical. Introduce a special command only when the level needs it.
- Show what an action will do before the player commits. Keep any persistent control mode visible in words, with color and graphics as secondary cues.
- Render at **640 × 360** virtual pixels, scaled with nearest-neighbor sampling. Desktop keyboard play comes first. Screen 01 treatment B sets the art direction for the forest planet.
- Aim for an original, deliberately dated MIDI-style electronic score with an '80s suspense feel. Leave space for dialogue and the film's comic timing.
- Let a cinematic hand control to the player at a specific dramatic beat. Make it clear when control returns to the film.

### Route readability

**Every apparently traversable path must actually be traversable.** A blocked route must visibly explain its obstacle and open once solved. Reserve the visual cues for ladders, climbable vines and usable platforms for working objects. Keep decorative scenery lower in contrast and saturation. Never paint a receding trail that implies movement into the background in a side view.

Review connected areas in panoramic side elevation before approving isolated screens. Trace every visible approach and return route, then check the moving camera at gameplay scale. Keep collision geometry, usable objects and parallax scenery separate.

### The robot's origin

The robot escaped from a science facility. [Level 1](Level%201/Level1.md#facility-reveal) quietly establishes it across the valley. In Level 3 Lobo locates and enters it. Repeat the final clearing's viewing angle at closer range so the mismatched towers, dome and blinking red beacon reward recognition.

## Opening line

> We still haven't received a report from the forest planet in over four mektons, sir...

Delsin opens the original film with this line. Preserve it verbatim as the prominent teaser poster tagline and as spoken dialogue in the opening cinematic. Prefer the original recording if usable.

## Lives and level restarts

Start a run with **three lives** shared across all four levels. Each level includes avoidable hazards. A player-caused death costs one life. At zero, the run ends immediately. Otherwise restart the current level from the beginning, retaining completed levels and their scores.

Award **1UP** once per level cleared, with a short animation and celebratory sound. This uncapped rule is provisional for playtesting. A flawless player enters Levels 2, 3 and 4 with four, five and six lives respectively. The final award belongs on the results screen. Scripted deaths cost nothing.

## Scoring and Hall of Fame

Each level offers **250,000 points** through criteria suited to its gameplay. A perfect four-level run earns **1,000,000**. Keep completed scores separate from the current attempt.

- Discard all points from a failed attempt, including discoveries. Repeating an easy section cannot accumulate points.
- A player-caused death permanently forfeits that level's survival bonus for this run. A retry or a 1UP cannot restore it. Later levels still offer their full bonuses.
- Use a capped exponential time bonus. Fast improvements near the perfect pace earn the largest gains. Finishing slowly never blocks progression. See the [Level 1 scoring model](Level%201/Level1.md#scoring).
- Rank runs on the shared online **Hammer Hall of Fame**. Show rank, player name, score, level reached, elapsed time and lives left. Tie handling and submission rules remain open.

## Persistent HUD

Show a seven-digit, zero-padded score, remaining lives, elapsed level time and a level-specific status field. Level 1 uses this field for the companion mode.

**Approved 2027-01-01.** Keep the smoked-glass VCR faceplate fixed above the scrolling world. Use the top 40 pixels of the 640 × 360 viewport. The reference shows both states of the same panel.

![HAMMER faceplate with the slider up for Follow On and down for Follow Off](HUD.svg)

- **Badge.** Use the leftmost 86 pixels for bold yellow HAMMER on black. Center the word between matching bands of diagonal yellow-and-black stripes. This badge contains only HAMMER. Keep the Hammer and IvyTronics production credits elsewhere.
- **Readouts.** Moving right, show seven cyan score digits, amber heart lamps, a play indicator and the cyan-green time counter. Three hearts illustrate the starting state. Accommodate six lives during play and seven on the results screen.
- **Status.** Place the Level 1 switch immediately before its single digital label. Keep sound and fullscreen at the far right. Keep the score and timer stationary when the label changes.
- **Switch.** A small flat cylinder with a dark cap and silver rim slides vertically in a recessed metal plate. Aim for the appearance of roughly 1/16 inch of projection. The cap travels straight between two stops without tilting or extending past the faceplate.
- **States.** Up displays green **FOLLOW ON**. Down displays amber **FOLLOW OFF**. Show only the current state. Position and text must distinguish the states even without color. See [Level 1 controls](Level%201/Level1.md#controls) for behavior.

The diagram fixes layout and state semantics. Use the game's digital type and seven-segment rendering for the final readouts.

**VCR clock v1** pays tribute to Hammer shooting its films on VHS. Use glowing cyan-green seven-segment digits on recessed black. Count upward in `MM:SS` during play. Freeze timing during cinematics and pauses. Flash **12:00** while paused or idle and restore the actual elapsed time on resume. Keep the display separate from the scoring timer. No countdown or urgency warnings.

## Still open

Decide how saving and resuming a run work, whether failed attempts count toward elapsed time, and how to display times beyond 99:59. Test the visual style, audio treatment and keyboard behavior in a browser before fixing technical specifications.

## Documentation

Keep shared principles here, the complete playable design for each level in one Markdown file, and the reasons for major choices in the decision log. Link future artwork using relative paths under `Level 1/` and the corresponding folder for each later level.
