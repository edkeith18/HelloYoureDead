# Level 1 — The Forest Planet

[Game design](../GameDesign.md) · [Decisions](../Decisions.md) · [Controls](#controls) · [Puzzle sequence](#the-four-acts) · [Hazards](#hazards) · [Scoring](#scoring) · [Ending](#ending)

**Mission** — Find the source of an agricultural distress signal and discover why the forest planet has gone silent for four mektons.

**Target** — About 30 minutes on a first playthrough. All playable scenes take place outdoors in the jungle. Len and Zeke arrive fully equipped and unarmed. The player wins by completing the investigation.

The mission, setting, equipment, control model, absence of timing challenges and scripted outcome are settled. Screens 05–07 are approved for production design. Other screen layouts remain open to refinement during mapping and playtesting.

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

### Approved character sheets

Use these sheets for sprite art. They supersede earlier mockups and prototype sprites. Both explorers are 15. Start with the right-facing profiles and walking poses. At 640×360, check that players can tell them apart without the yellow control pointer.

| [Len · full sheet](Len.png) | [Zeke · full sheet](Zeke.png) |
| --- | --- |
| ![Len turnaround and palette](Len.png) | ![Zeke turnaround and palette](Zeke.png) |
| Thick black hair, clean-shaven face, open sand-colored field jacket with flap pockets and light trousers. | Curtain of sandy blond hair, dark blazer, open white shirt, dark trousers and a watch on his left wrist. |

The sheets show the base costumes. Use the equipment table above for action poses.

## Controls

| Input | Effect |
| --- | --- |
| Left / Right | Move horizontally |
| Up / Down | Climb or descend |
| Space | Jump with assistance |
| E | Use the active explorer's appropriate tool or perform the indicated action |
| Tab, tap | Switch explorer and move the camera to him. Preserve the current mode. |
| Tab, hold | Toggle FOLLOW ON / FOLLOW OFF. Keep control of the same explorer. |
| Click the HUD slider | Toggle Follow once, retaining the active explorer. |

Use a single press of E to begin sustained work such as lifting a trunk. The action persists while the other explorer moves. Provide a clear release action. Never require holding E while pressing Tab.

### Companion behavior

**FOLLOW ON** is the default. The inactive explorer follows the leader across all available terrain. Tapping Tab exchanges their roles.

**FOLLOW OFF** leaves each explorer where the player last placed him, including any ongoing work. Switching moves the camera between them. Returning to Follow calls the companion along a traversable route. If releasing an action would trap someone, explain what still needs securing and keep the explorers safely separated.

### Visible feedback

Use the [approved VCR panel](../GameDesign.md#persistent-hud). Keep the yellow pointer above the controlled explorer. The slider reports the companion setting. The pointer reports who moves.

| Input | Expected result |
| --- | --- |
| Release Tab before 500 ms | Switch explorer once. Leave the slider and label alone. |
| Hold Tab for 500 ms | Toggle once at the threshold. Ignore repeat events and the eventual release. |
| Click the slider | Use the same toggle logic as a completed hold. |
| Request Follow while a brace is essential | Keep the brace and FOLLOW OFF. Explain how to secure the route. Never release a hazard automatically. |

During a hold, show slight pressure on the cap. On a successful toggle snap it to the other stop and play one mechanical click when sound is enabled. Synchronize the position, digital label and brief transition message. Use exactly **FOLLOW ON** or **FOLLOW OFF** for the message. Remove character-name announcements such as “Len stays here” and reserve “Independent” for internal use. Test both inputs with either explorer active and at native resolution.

## Geography — B+

Aim for roughly 35 unique screens across four outdoor regions. The main trail leads east. Within each act, connect multiple elevations with looping paths, optional discoveries and shortcuts opened by solving puzzles. Zeke's map automatically records explored routes. Use natural boundaries and never require a return to an earlier act. Give explorers a chance to finish side paths before leaving.

In Act III, show the waterfall from the basin and let the player follow the stream up to Len's diversion point. Keep the bypass and Zeke's position legible when switching between the two views. The cleared bypass makes the crossing permanent.

### Camera and artwork

Use continuous horizontal and vertical scrolling in a single side-on world. Numbered screens are planning references. Cross their boundaries without cuts or loading. Start with the leader at 35–40% of the viewport when walking right, mirror when walking left, and use a dead zone to suppress jitter. Pan smoothly on character switches, faster over long distances.

Prototype scroll rates relative to the terrain. HUD 0%, sky 5%, distant facility and mountains 10%, canopy 25%, middle vegetation 50%, playable objects 100%, foreground foliage 120%. Keep foreground leaves clear of clues. Build reusable layers and terrain tiles rather than joining flattened mockups. Try 32-pixel tiles and 64-pixel explorers at 640 × 360 before locking scale.

Use Screen 01 treatment B's mid-1990s VGA look. Frame the bright grassy trail with saturated ferns, orange fiddleheads and gnarled trees against hazy turquoise flat-topped canopies. Carry landmarks across viewport edges. 
### Visual conventions

Every apparent route must be playable. Reserve these cues for their stated purposes throughout the level.

| Cue | Meaning |
| --- | --- |
| Golden braided vine | Climbable once free. Show any physical obstruction clearly. |
| Vine with red flowers | Len can cut it. |
| Wooden anchor post | Len can attach his rope. |
| Agricultural seedling emblem | Zeke can scan the equipment. |
| Bright grassy surface | Walkable terrain. |
| Desaturated distant scenery | Background only. Avoid paths that appear to lead into depth. |

### Route plan

The first map uses roughly 25 screen widths and up to four elevations. Numbers are locations, not a required visit order. Optional Prop loops rejoin the main route. Do not let shortcuts bypass unsolved puzzles.

| Act and light | Working layout |
| --- | --- |
| I · Golden sunlight | 01 Sunlit Clearing → 02 Overgrown Trail → 03 Survey Clearing → 05 Narrow Ravine → 06 Fallen Timber. Optional 04 Fern Gully below the trail. |
| II · Vivid greens and turquoise | 07 Giant Fern Valley → 08 Diverted Spring → 09 Flowering Ascent → 11 Balanced Timber → 12 Fruit Grove → 13 Grazing Grounds → 15 Dry Basin → 16 River Crossing. Detour above to 10 Upper Canopy for Hawaiian pants or below to 14 Abandoned Nest for action figures. |
| III · Violet shadows | 17 Darkening Forest → 18 Agricultural Station and 19 Overhead Canopy → 20 Crystal Grove and 21 Reflecting Ridge → 23 West, 24 Upper and 25 East Lookouts → 27 Waterfall Basin, 28 Upper River and 29 Exposed Rock Face. Hide the sunglasses in 22 Hidden Alcove and the box of feet in 26 Supply Cache. |
| IV · Silver and blue-black | 30 Silent Grove → 31 Recording Station and 32 Chronology Terminal → 33 Power Junction → 34 Transmission Array → 35 Final Clearing. Keep this stretch free of collectibles. |

**03–05 geometry.** From the three mounds, walk across an intact plank bridge or descend either of its two ladders into 04. Place the skateboard below the normal camera view between the ladders. Climb out at either end. A solid rock wall separates the lower trail from 05. The broken crossing farther east requires Len's rope. Keep the gap safe until solved. No path leads into the background.

### Facility reveal

Show a faint red beacon through foliage at 27–29, one tower at 30, glimpses between trunks at 31–32 and an industrial silhouette at 33–34. At 35 open the view across a misty valley to two asymmetrical towers, a dome and angular buildings with sparse lit windows. The red beacon blinks slowly. Keep the facility distant and inaccessible, with no route, objective, explanatory dialogue or map label. The agricultural transmitter stays in the foreground.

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

Three mounds look alike. Randomly choose exactly one to contain the device at the start of each level attempt. Keep that choice fixed across rescans, camera movement and character switches. Zeke uses E to scan each mound to locate a buried agricultural monitor. Uncover it and copy a partial jungle survey to Zeke's map. This is the first hint of a network spread across the forest.

**3. The Broken Bridge · Len · 30 seconds**

**Screen 05 · Narrow Ravine · 2,500 points.** Show broken bridge remnants and a wooden anchor post on each bank. Zeke can examine the opposite anchor. Len uses E at the near post to rig the crossing. Show a foot rope and hand line in the solved state. Both explorers cross automatically in either direction. Leave the crossing in place for backtracking.

**4. The First Separation · Both · 1 minute**

**Screen 06 · Fallen Timber · 2,500 points.** Leave room for both explorers on the level approach east of the ravine. A golden braided vine descends from a root on the upper ledge. Its lower end must visibly disappear beneath the trunk. Show the pinning point clearly enough that the player understands why the vine cannot yet be climbed.

1. Bring Len to the trunk. Hold Tab for 500 ms to set **FOLLOW OFF** if needed.
2. Press E once. Len lifts and braces the trunk indefinitely.
3. Tap Tab to control Zeke. Approach the vine and press E to pull it free.
4. Switch back to Len and press E to lower the trunk. The freed vine remains accessible.
5. Restore **FOLLOW ON** and climb. Both explorers reach the upper plateau at Screen 07.

> **Len:** I'll lift it. You pull it out.  
> **Zeke:** What happens if you let go?  
> **Len:** Don't take all day.

The last line is a joke. There is no deadline. Lowering the trunk early leaves the puzzle safely retryable. A reunion request cannot automatically release the brace.

### Act II — The Living Forest

**Screen 07 · Giant Fern Valley.** Give both explorers a safe breather on the plateau. No puzzle or immediate hazard. Familiar ferns give way to enormous unfurling fronds. Show spores drifting through sunbeams and subtle movement in the distant canopy. Introduce unfamiliar animal calls and let the first sound of running water lead east toward the diverted spring on Screen 08.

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
| Exploration | Five unique Props at 5,000 each | 25,000 |
| Survival | No player-caused death on this level across all attempts | 25,000 |
| Time | Exponential bonus | 100,000 |
| **Total** | | **250,000** |

Award each puzzle and Prop once per attempt. On death discard attempt points and reset collections. The survival award stays lost for this level. A clean retry can therefore earn at most 225,000.

For elapsed gameplay minutes `t`, test `floor(100000 × exp(-k × max(0, t - T)))`. The illustrative values `T = 8` minutes and `k = 0.12` per minute are provisional. Measure the fastest reproducible route with all five Props before setting the full-bonus threshold. Use unrounded elapsed time. There is no timeout.

### Hammer Props

Hide each item in a distinct optional area accessible without precision movement. Either explorer can collect it. On pickup, sound a victorious trumpet. Zoom the Prop to half the screen height, spin it rapidly and tuck it into The Movie Bag. Show the Prop and production together, for example **Found Hammer Prop: Hawaiian pants from Vacation Hell**.

Keep The Movie Bag fixed at upper left, with a little space below the VCR panel. Draw it about character size on a transparent background. Angle the right end away from the viewer, then rotate the bag 10° counterclockwise as viewed from its right end. Keep the counter level and legible, for example **01/05 Props**.

The original bag is a floppy brown nylon duffel about four feet long and one foot across, with no rigid supports. Draw six fill states from collapsed to full. Update the count and fullness together when the Prop lands. Reset both on a level restart. All five are needed for perfection. Ed will supply reference assets.

| Prop | Hammer production |
| --- | --- |
| Skateboard | *Sidewalk Surphin' Mania* |
| Hawaiian pants | *Vacation Hell* |
| Pair of action figures | *The Adventure Team* |
| Punk sunglasses | *Rap Master Seuss* |
| Box with mannequin feet | *Greg's 18th birthday* |

## Ending

Return to the film's dialogue, preferably using the original voices. Zeke pauses over his instrument. The robot materializes, kills Zeke, then kills Len and disappears. Fade to black and show **LEVEL 1 COMPLETE**. Bank the level score and award one 1UP. Neither scripted death affects lives or survival points. Advance without a retry prompt.

## Next design pass

- Draw Screens 07–11 in one continuous side elevation. Vary the rock formations along the route while keeping usable surfaces recognizable. Carry the fern plateau into the diverted spring, flowering ascent and first lethal choice. Show the optional upper canopy route to the Hawaiian pants and its return before the counterweight puzzle.
- Define access to the map and mission log, assisted movement, blocked reunion feedback and the exact clues for puzzles 10 and 13.
- Test the production Fallen Timber layout against the prototype and prototype the waterfall before committing to camera distances. Verify that players can stop, switch, undo and regroup safely.
- Test 03–05 at gameplay zoom. Show the ladder entrances before revealing the skateboard. Verify the cuttable vines and both climbable ladders read clearly in motion.
- Test the shift from jungle ambience to silence, scanner sounds, mode cues and the transition into the original dialogue.
