# Level 1 — The Forest Planet

[Game design](../GameDesign.md) · [Decisions](../Decisions.md) · [Controls](#controls) · [Puzzle sequence](#the-four-acts) · [Hazards](#hazards) · [Scoring](#scoring) · [Ending](#ending)

**Mission** — Find the source of an agricultural distress signal and discover why the forest planet has gone silent for four mektons.

**Target** — About 30 minutes on a first playthrough. All playable scenes take place outdoors in the jungle. Len and Zeke arrive fully equipped and unarmed. The player wins by completing the investigation.

The mission, setting, equipment, control model, absence of timing challenges and scripted outcome are settled. The puzzle sequence below is the working design for the first map and playtest.

## Where the game fits into the film

| Approximate film time | Treatment |
| --- | --- |
| 0:00–0:14 | Title and briefing. Delsin reports the silence. The Commander dispatches scouts and hints at calling on “him.” Showing the scout ship here is optional. |
| 0:14–0:21 | Len dismisses a couple of beeps. Zeke explains the agricultural distress signal. Hand control to the player here. |
| Around 0:21 | Expand the pause in Zeke's dialogue into the entire playable expedition. |
| 0:21–0:42 | Resume the high-energy reading, the robot's appearance, both deaths and the robot's disappearance. |

> We still haven't received a report from the forest planet in over four mektons, sir...

Delsin's first line must feature prominently in the intro and teaser poster. Keep it available in Zeke's mission log for puzzle 13.

## What the player can count on

- Pause at any time to stop the clock. Taking time to think never puts an explorer in danger. Nothing requires a countdown, a precise landing, rapid input or simultaneous keys.
- Allow generous interaction areas. Assist jumps and automatically complete solved crossings. Water, heights and wildlife pose reasoning problems only.
- Tools never run out. Ordinary mistakes are reversible. Only the five warned decisions below can cost a life. Never leave an explorer permanently stranded.
- Record useful clues and readings in Zeke's map or log. Let the player review them at leisure.
- Show the result of a remote action. If a route changes downstream, give the player a visual cue there and a way to return.
- Test each puzzle with either explorer leading on entry. A solved route must work for both explorers in Follow mode.

## Explorers

Both can move, run, jump, climb, swim, carry objects and operate simple mechanisms. Each starts with all personal equipment.

| Explorer | Equipment and skill | Typical contribution |
| --- | --- | --- |
| Len, outdoorsman | Climbing rope, machete, physical strength | Secure a crossing, clear vegetation, lift or brace an obstacle. The machete is exclusively a tool. |
| Zeke, scientist | Energy scanner, electronic map, technical expertise | Measure signals, record observations, diagnose and configure equipment. |

## Controls

| Input | Effect |
| --- | --- |
| Left / Right | Move horizontally |
| Up / Down | Climb or descend |
| Space | Jump with assistance |
| E | Use the active explorer's appropriate tool or perform the indicated action |
| Tab, tap | Switch explorer and move the camera to him. Preserve the current mode. |
| Tab, hold | Toggle Follow and Independent. Keep control of the same explorer. |

Use a single press of E to begin sustained work such as lifting a trunk. The action persists while the other explorer moves. Provide a clear release action. Never require holding E while pressing Tab.

### Companion behavior

**FOLLOW** is the default. The inactive explorer follows the leader across all available terrain. Tapping Tab exchanges their roles.

**INDEPENDENT** leaves each explorer where the player last placed him, including any ongoing work. Switching moves the camera between them. Returning to Follow calls the companion along a traversable route. If releasing an action would trap someone, explain what still needs securing and keep the explorers safely separated.

### Visible feedback

Always display **FOLLOW** or **INDEPENDENT** in full. Proposed treatment uses an opaque upper-right panel, green linked figures for Follow and amber separated figures for Independent. Show a brief message naming the companion and his action when the mode changes.

Prototype a half-second hold with a progress bar. Releasing early switches once. Reaching the threshold toggles once, and releasing afterward does nothing. Ignore key repeat. A mode change is never time-critical. Test Tab handling with the game focused and preserve a way to leave keyboard capture.

## Geography — B+

Aim for roughly 35 unique screens across four outdoor regions. The main trail leads east. Within each act, connect multiple elevations with looping paths, optional discoveries and shortcuts opened by solving puzzles. Zeke's map automatically records explored routes. Use natural boundaries and never require a return to an earlier act. Give explorers a chance to finish side paths before leaving.

In Act III, show the waterfall from the basin and let the player follow the stream up to Len's diversion point. Keep the bypass and Zeke's position legible when switching between the two views. The cleared bypass makes the crossing permanent.

## The four acts

| Act | Puzzles | Estimated solving time |
| --- | --- | ---: |
| I — Into the Jungle | 1–4 | 3 min |
| II — The Living Forest | 5–8 | 8 min |
| III — Something Is Wrong | 9–12 | 10 min |
| IV — Four Mektons | 13–14 | 6 min |
| **Total** | **14** | **27 min** |

Allow another three minutes for exploration and traversal. These are estimates to check in a first-time playtest.

### Act I — Into the Jungle

Sunlight, abundant wildlife and a visible trail invite exploration. Teach one idea at a time.

**1. The Impenetrable Thicket · Len · 30 seconds**

The trail vanishes behind woven stems. Show Len's cut prompt at the thicket. Use the machete to open a permanent path. If Zeke is leading, introduce the tap-to-switch command.

**2. The Buried Signal · Zeke · 1 minute**

Several mounds look alike. Scan them to locate a buried agricultural monitor. Uncover it and copy a partial jungle survey to Zeke's map. This is the first hint of a network spread across the forest.

**3. The Broken Bridge · Len · 30 seconds**

A collapsed bridge leaves anchors on opposite banks. Use Len's rope at the near anchor. Both explorers cross automatically once the line is secure.

**4. The First Separation · Both · 1 minute**

A fallen trunk pins a climbing vine. Enter Independent mode, have Len lift the trunk, then tap Tab so Zeke can pull the vine free. The vine stays available. Release the trunk, regroup and climb.

### Act II — The Living Forest

Open the canopy above giant plants and broad pools. Let the player discover how the ecosystem works. Introduce damaged agricultural equipment along the trail.

**5. The Thirsty Plant · Len · 2 minutes**

A wilted plant reaches an upper trail. Trace its dry roots to a spring blocked by stones. Rearrange the stones to water the roots. The leaves unfold into stable steps.

**6. The Counterweight · Both · 2 minutes**

A fallen tree pivots on a boulder. Leave Len on the low end to raise the other end. Zeke walks up the trunk and lowers a vine from the ledge. Len can now leave his position and climb.

**7. The Sleeping Giant · Both · 2 minutes**

An immense herbivore sleeps across the trail. Half-eaten fruit suggests its favorite meal. Len bends a high branch and holds it while Zeke picks the fruit. Place it in a side clearing. The animal shuffles over, eats and falls asleep again. The trail stays open.

**8. The Floating Log · Len · 2 minutes**

A log lies far below the lip of a dry depression. Len cannot lift it. Open a channel from the stream and let buoyancy bring the log up to the trail. It settles against the banks to form a permanent bridge.

### Act III — Something Is Wrong

The canopy thickens and wildlife sounds recede. Damage to the monitoring network begins to look deliberate.

**9. The Solar Collector · Both · 2 minutes**

Zeke finds a drained battery and a loose lead on a live circuit. Read the voltage, isolate the circuit and reconnect the lead. Len clears the shadowing vegetation. Restore power. The revived station plays an incomplete transmission.

**10. The Echo · Zeke · 2 minutes**

The strongest signal leads to bare crystals. Compare readings from opposite sides of the formation to recognize the reflection. Mark the false source on the map so the genuine signal can be measured.

**11. Triangulation · Zeke · 3 minutes**

Take distance readings at three distinct observation points. Each adds a circle to the map. The first two leave two possible locations. The third identifies the waterfall. Plot the circles automatically and accept a broad selection around the intersection.

**12. The Waterfall · Both · 3 minutes**

Leave Len upstream holding a branch that diverts the flow. Switch to Zeke at the exposed rock face. Clear the blockage that keeps the bypass from draining freely. The diversion now holds without Len. Regroup and walk through the gap into an open-air clearing.

### Act IV — Four Mektons

An isolated clearing surrounds the transmitter. Let the silence make the scanner audible. Keep the robot a surprise.

**13. The Four Mektons · Zeke · 2 minutes**

The station stores reports in local time units. Compare the log's time scale with Delsin's briefing to identify the last successful report. The recovered record contains the transmitter configuration. Allow unlimited attempts and keep the conversion clue visible. The exact symbols and conversion are still open.

**14. The Last Transmission · Both · 4 minutes**

1. Len restores the physical power connection.
2. Zeke uses the recovered record to configure the transmitter.
3. Separate the explorers. Engage one control and leave it engaged while the other explorer operates the second. Either order works.

The transmitter comes online. Display **MISSION ACCOMPLISHED** and let the player register success before Zeke notices the energy surge.

## Hazards

Act I is safe. In Acts II–IV, warn the player before a deliberate lethal action and offer a safe way to back out. Walking, waiting, switching explorers and automatic following never trigger death. Neither explorer needs a timed rescue.

| Puzzle | Warning and fatal choice | Safe solution |
| --- | --- | --- |
| 5 · Thirsty Plant | The scanner flags a bulging toxic pod. Cutting it releases poison. | Move the stones to water the roots. |
| 7 · Sleeping Giant | A warning growl greets a close approach. Physically disturbing the animal provokes a fatal attack. | Lure it away with fruit. |
| 9 · Solar Collector | The meter shows live voltage. Reconnecting the lead now causes electrocution. | Isolate power and verify zero voltage first. |
| 12 · Waterfall | Show Zeke beneath the falls before Len manually releases the diversion. Releasing it drowns Zeke. | Wait until the bypass holds or move Zeke clear. A Follow request cannot release the branch automatically. |
| 14 · Last Transmission | Diagnostics flag a mismatch with the recovered record. Forcing activation causes a fatal discharge. | Adjust settings freely, verify the match, then activate both controls. |

Show a brief contextual epitaph, deduct one shared life and apply the [restart rules](../GameDesign.md#lives-and-level-restarts). Both explorers restart together at the beginning if lives remain.

> LEN HAS EXPIRED. Apparently, the pod was pressurized.

> ZEKE HAS EXPIRED. Electricity remains surprisingly effective on the forest planet.

## Scoring

| Award | Calculation | Maximum |
| --- | --- | ---: |
| Act I | Puzzles 1–4 at 2,500 each | 10,000 |
| Act II | Puzzles 5–8 at 6,000 each | 24,000 |
| Act III | Puzzles 9–12 at 10,000 each | 40,000 |
| Act IV | Puzzle 13 at 11,000 and puzzle 14 at 15,000 | 26,000 |
| Exploration | Five unique artifacts at 5,000 each | 25,000 |
| Survival | No player-caused death on this level across all attempts | 25,000 |
| Time | Exponential bonus | 100,000 |
| **Total** | | **250,000** |

Award each puzzle and artifact once per attempt. On death discard attempt points and reset collections. The survival award stays lost for this level. A clean retry can therefore earn at most 225,000.

For elapsed gameplay minutes `t`, test `floor(100000 × exp(-k × max(0, t - T)))`. The illustrative values `T = 8` minutes and `k = 0.12` per minute are provisional. Measure the fastest reproducible route with all five artifacts before setting the full-bonus threshold. Use unrounded elapsed time. There is no timeout.

### Hammer artifacts

Hide each item in a distinct optional area accessible without precision movement. Either explorer can collect it. Play a short sound, show a close-up with the production title underneath and update the counter, for example **HAMMER ARTIFACTS 3/5**. All five are needed for perfection. Ed will supply reference assets.

| Artifact | Hammer production |
| --- | --- |
| Skateboard | *Sidewalk Surphin' Mania* |
| Hawaiian pants | *Vacation Hell* |
| Pair of action figures | *The Adventure Team* |
| Punk sunglasses | *Rap Master Seuss* |
| Box with mannequin feet | *Greg's 18th birthday* |

## Ending

Return to the film's dialogue, preferably using the original voices. Zeke pauses over his instrument. The robot materializes, kills Zeke, then kills Len and disappears. Fade to black and show **LEVEL 1 COMPLETE**. Bank the level score and award one 1UP. Neither scripted death affects lives or survival points. Advance without a retry prompt.

## Next design pass

- Map roughly 35 unique screens as a starting estimate. Establish elevations, puzzle boundaries, return routes, sight lines shortcuts and all five artifact locations.
- Define access to the map and mission log, assisted movement, blocked reunion feedback and the exact clues for puzzles 10 and 13.
- Prototype the first separation and waterfall before committing to camera distances. Verify that players can stop, switch, undo and regroup safely.
- Choose a visual reference screen, then add numbered mockups from this document's folder here. Character artwork can wait.
- Test the shift from jungle ambience to silence, scanner sounds, mode cues and the transition into the original dialogue.
