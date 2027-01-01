# Design decisions

[Game design](GameDesign.md) · [The Forest Planet](Level%201/Level1.md)

## 2026-12-29 — Initial design baseline

These entries record the discussion in design order. Append a dated entry when a decision changes so the original reasoning survives.

| Decision | Why it matters |
| --- | --- |
| Give each level its own central challenge. | Changing from investigation to combat, precision and pursuit makes each change of cast feel consequential. Level 4's working title is **Breaking the 4th wall**. |
| Use Delsin's opening line prominently in both the teaser and intro. | The unusual unit “mektons” gives the audience a clue before they know they need one. See the [exact wording](GameDesign.md#opening-line). |
| Keep all playable Level 1 scenes outdoors in the jungle. | The film supplies the forest setting and a materializing robot. A boss arena, installation interior or playable scout ship would dilute that premise. |
| Make Len and Zeke unarmed explorers. | The film gives them a distress signal to investigate. Their vulnerability makes the ending work and leaves gunplay to Level 2. |
| Remove every dexterity and timing challenge from Level 1. | Once players understand a solution they should be able to execute it reliably, even after a long pause. Level 3 gets the precision challenge. |
| Equip both explorers fully at arrival. | Players learn new uses for familiar tools. Context-sensitive Use keeps the inventory off the keyboard. |
| Choose independent positioning with automatic following by default. | A player can leave Len holding a branch while Zeke explores downstream, yet ordinary traversal takes only one pass. |
| Tap Tab to switch and hold Tab to toggle modes. Keep the mode visible. | Separation needs no additional key. Explicit wording prevents confusion when a companion stays behind. |
| Preserve both deaths as a scripted success ending. | The player completes the investigation. The film's sudden reversal sets up the need for Lobo. |
| Keep one illustrated specification per level. | Readers can follow characters, controls and puzzles together. Shared conventions live in GameDesign.md. |

## Working proposals

Use the [14-puzzle sequence](Level%201/Level1.md#the-four-acts) as the baseline for mapping and playtesting. Puzzle details, time estimates, geography, HUD styling and audio cues remain adjustable. The first route study below now guides the artwork.

## 2026-12-30 — Replay, risk and exploration

| Decision | Rationale |
| --- | --- |
| Adopt B+ geography. | Interconnected paths inside each act give Zeke's map a purpose. Eastward progression preserves the story without mandatory returns to earlier acts. |
| Replace the death-free Level 1 rule with five warned hazards after a safe Act I. | Judgment can carry risk while execution remains free of reflex tests. Contextual epitaphs keep Hammer's humor. The robot ending still counts as success. |
| Share three starting lives and restart the current level on death. | Earlier victories survive a mistake. Losing the last life ends the run. |
| Provisionally add an uncapped 1UP for each level cleared. | This revises the initial fixed pool. Players can recover or bank lives, while a death still rules out a perfect score. |
| Give each level 250,000 points and share scores online. | One million is a visible, attainable goal. Failed attempts lose their points to prevent farming. |
| Weight the time bonus exponentially and keep elapsed time visible. | Friends can compete for improvements without imposing a completion deadline. The flashing 12:00 recalls Hammer's VHS equipment. |
| Hide five Hammer artifacts in optional areas. | Reward curiosity and give friends a chance to recognize props from earlier productions. Ed will supply the assets. |

See [game-wide rules](GameDesign.md#lives-and-level-restarts) and [Level 1 scoring](Level%201/Level1.md#scoring). Calibrate the time curve against a run collecting all five artifacts before fixing the perfect pace.

## 2026-12-30 — Visual direction and first route study

| Choice | Reason |
| --- | --- |
| 640 × 360 and the VGA-inspired Sunlit Clearing B | Preserve visible pixel work while giving the jungle depth and leaving room for recognizable explorers. |
| Silver VHS mark and a shared VCR faceplate | The cassette format recalls Hammer's filmmaking history. The yellow production logo belongs on the splash where it has room. |
| Continuous two-way scrolling with parallax | Screen numbers identify design areas. The camera can show parts of several at once. |
| Require playable routes to read correctly in side view | Screen 03's original background path falsely implied a walk into depth. Use the revised two-ladder loop with solid rock separating the gully from the ravine. |
| Randomize the buried monitor once per attempt | Accept a small element of luck in competitive runs because restarting at Screen 03 costs little. Keep the result stable while exploring. |
| Tease the science facility without making it a destination | Len and Zeke never reach it. Lobo's approach in Level 3 pays off the earlier sighting. |

Resume with [the route plan](Level%201/Level1.md#route-plan) and [next design pass](Level%201/Level1.md#next-design-pass). Screen placements and scrolling ratios are working values. The earlier death-free rule remains superseded by the five warned hazards.

## 2027-01-01 — Production HUD and companion controls

The [approved faceplate](GameDesign.md#persistent-hud) supersedes the December silver VHS badge and stacked mode labels. Keep the VCR styling. Use yellow HAMMER alone between two hazard stripes to retain the original production identity at small scale.

A player can understand FOLLOW ON or FOLLOW OFF before learning the explorers' names. The yellow pointer identifies the controlled explorer. The low-profile slider, digital wording and color all convey the companion state. A tap still switches explorers. A 500 ms hold or slider click toggles following.

The proof-of-concept screenshots show the earlier design. Follow the [current interaction table](Level%201/Level1.md#visible-feedback) for implementation and testing.

## 2027-01-01 — Screens 05–07 approved

The repaired rope crossing stays usable in both directions. Fallen Timber teaches the first separation without time pressure. Draw the golden vine visibly pinned beneath the trunk so the solution follows from the scene. The dialogue's apparent urgency has no mechanical effect.

Start Act II with a safe plateau. Let the player hear the water before seeing the spring. Apply the [visual conventions](Level%201/Level1.md#visual-conventions) consistently so players can recognize usable objects as the forest changes.

The next panorama spans 07–11. Reuse 07 as the shared landmark between compositions.
