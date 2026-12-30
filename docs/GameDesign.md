# Hello, You're Dead

A **Hammer** game with IvyTronics · [Level 1](Level1.md) · [Decision log](Decisions.md)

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
- Use low-resolution, pixel-art side-scrolling scenes with readable silhouettes and distinctive scenery. Choose the exact resolution and palette after a visual prototype.
- Aim for an original, deliberately dated MIDI-style electronic score with an '80s suspense feel. Leave space for dialogue and the film's comic timing.
- Let a cinematic hand control to the player at a specific dramatic beat. Make it clear when control returns to the film.

## Opening line

> We still haven't received a report from the forest planet in over four mektons, sir...

Delsin opens the original film with this line. Preserve it verbatim as the prominent teaser poster tagline and as spoken dialogue in the opening cinematic. Prefer the original recording if usable.

## Still open

Decide how saves, checkpoints and replay work across levels. Test the visual style, audio treatment and keyboard behavior in a browser before fixing technical specifications.

## Documentation

Keep shared principles here, the complete playable design for each level in one Markdown file, and the reasons for major choices in the decision log. Link future artwork using relative paths under `Artwork/Level1/` and the corresponding folder for each later level.
