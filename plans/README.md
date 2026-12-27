# Author a rowing circuit from a mesh

Use one plan per map. The agent chooses the course, including the return
leg, by inspecting the architecture in the viewer. The compiler rounds the
supplied bends and checks collisions. It never chooses a destination.

## Visual review before accepting a map

Keep one row per map in the review notes. Record the build or route
revision, reviewer, overhead views and levels examined, shoulder snapshots and approaches
checked, findings, changes and the result of the recheck. Start each row
open. Reopen affected rows after route, terrain or passage changes.

1. **Read the landscape first.** Inspect the textured overhead with trails
   hidden. Identify roads, footpaths, stair flights, fence openings, bridges,
   gates, tunnels and destinations. Inspect a separate height slice wherever
   floors overlap. Zoom in until both sides of each crossing are legible.
2. **Trace the actual ride.** Overlay the final sampled tracks, including
   return paths and exit branches. Follow every edge from end to end.
   Compare both banks at water crossings and both sides of walls. If a line
   cuts across a barrier, check for an opening or bridge beside it. Prefer
   the route a rider can see. Record the rider benefit of any intentional
   climb over a rock, gap or fence. Check each linked pair against the
   visible entrances in both scenes. Spawn coordinates alone can mislead.
3. **Inspect the camera coverage.** Open `scout/route-review/index.html`
   directly from disk. Keep **All cameras** on for the overview. Follow
   the white section through the overlapping shoulder photos, including
   tight turns, gates and stacked floors. Use **Next gap** for red sections.
   Cones approximate the viewing angle on level ground. Framing alone
   cannot establish visibility through scenery. Keep the review open if
   any stretch is hidden or unphotographed, and get a better view.
4. **Check each approach at crossings.** Click a junction and switch
   **Check arrival** through each incoming arm. Match the green arrows to
   the outgoing lines. The photo follows one direction per physical path.
   Check the opposite approach in motion when needed. Verify each lean and that
   neutral travel stays local. If an obstacle forces a jump, reconsider
   the whole approach and the crossing location before adding height.
   Record the closest gate, bridge, stair or ground route and why it works
   or fails. Check entry and exit independently. A good jump out can be
   a bad way in. Verify the reverse options in the live turn menu.
   The [Hyrule review page](hyrule/README.md#inspecting-a-junction) provides supplementary live checks.
5. **Recheck the result.** After a correction regenerate the overlay and
   revisit the affected approaches in both directions. Run the automated
   checks separately. A generated picture or a passing collision scan does
   not count as looking at the route. Leave unresolved issues and hardware
   checks open and distinguish them from completed desktop checks.

See the [other rides](../docs/route-review.md) and the [Hyrule review register](hyrule/README.md#visual-review-register)
for an example.

## Independent attempts

Run `node tools/blind.mjs MAP` with Vite running. Give a fresh agent only
the generated temporary directory and the task of designing one route.
Keep previous layouts, named locations, example controls and evaluation
preferences with the reviewer. Supply clean seated views at coordinates
the designer requests. Compare the result with earlier tracks only after
the independent design is complete.

## Survey

Run `npm run dev` from the repository root. The capture commands use
playwright-core and a local Chromium. Set CHROME to the browser executable
if it is absent from PATH. Use BASE to override the loopback URL.

```sh
node tools/routes.mjs list
node tools/routes.mjs inspect e2m7
CLEAN=1 node tools/scout.mjs overhead e2m7
node tools/routes.mjs section e2m7 1120 -576 1120 -144 16
node tools/scout.mjs look e2m7 1120 -144 52
```

**Open the images** in `scout/e2m7/overhead/` with an image viewer.
Inspect the overview and every generated layer. Sketch large connected
loops first. Look for texture changes, bridge decks, stairs, walkways and
open connections between distant branches. In the
[interactive survey](http://127.0.0.1:5173/tools/overhead.html?map=e2m7),
toggle trails and gaps, pick a layer or slide the height, hover for texture
IDs and floor elevations, and click to collect XY controls. With explicit
heights, e.g. `node tools/scout.mjs overhead e2m7 all -186`, only the
requested images are updated. Use the current command's file list.

The survey samples visible triangles. Height presets group nearby floor
heights at seated eye level. Roofs and submerged surfaces may appear.
Confirm connections with `section` and seated views. Neither geometry
nor a texture ID identifies a hazard by itself. Coordinates are [X,Y,Z]
at 32 units per metre with +Z up. Inspect prints mesh bounds.
Look captures four views
from the given point, or append yaw and optional pitch in degrees for a single
view. Yaw 0 faces +X and 90 faces +Y. Open the contact sheet in
`scout/e2m7/look/`. Each caption ends with X, Y, Z and yaw.

Choose a sequence of recognizable spaces. Follow walkway centers, climb
stairs gradually, include a view into the next room before turning, and leave
space to turn back. Plan the return before committing to an outbound leg.
Check the level above and below a crossing. In E1M1 the bridge and tunnel
share XY at (128,1216) and differ in height by 3.69 m.

## Mesh input

The local BSP reader supplies static triangles and UVs. Authoring uses
no clip hull, game entities, contents flags or navigation metadata.
For standalone geometry, put `surveys/MAP.mesh.json` in the repo. It takes
precedence over a BSP of the same name for the tools. A minimal input is

```json
{"triangles":[{"vertices":[[0,0,0],[512,0,0],[0,512,0]]}]}
```

Use counterclockwise front faces. Optionally supply [x,y,z,u,v] in texels,
a numeric `texture` per triangle, a `textures` array of objects with width,
height and row-major indexed pixels, and a flat RGB `palette` array.
The overhead survey, sections, compilation and gap checks work on this
file alone. Set the plan's `scene` to an installed viewer scene ID for
playback. The seated captures require the corresponding playable scene.

## Lay the track

Use [E2M7](e2m7.json) and its [review](e2m7-review.md) as an example.
Prefer connected loops through different rooms. Use a small turnaround
only for a worthwhile dead end. Keep work in progress outside `plans/`.
Keep the plan ID stable for small edits. Choose a new ID for a replacement.

- Draw each distinct physical path once. A return trip through the same
  corridor follows those samples in reverse. Only add a parallel line when
  it represents a genuinely different passage, level, or experience.
- Nodes are [x,y,eyeZ] layer hints. Each `From>To` edge contains only
  intermediate [x,y] controls. The compiler follows the mesh every four
  units and checks support between samples. An empty array runs straight.
- Use `avoidTextures` for visually confirmed exclusions on this map.
  Explicit `float` entries name edges that need precise [x,y,eyeZ] control
  points throughout. Inspect each pink link in both directions. A
  `passThroughTextures` list allows those transitions to cross the specified
  mesh sheets. Check this visually before allowing a crossing.
- Include a `junctions` object to enable two-way travel. Two-neighbor nodes
  continue straight through. For each three-way junction specify
  `[stem, left, right]` from the perspective of a rider arriving from the
  stem. Coming from either arm takes the rider onto the stem automatically.
- A junction in `openJunctions` offers a left and right choice from
  each direction. Use this for interconnected circuits. The compiler
  verifies a way back from each incoming track to each reachable spawn.
  Check the local turning angles and lean directions on every approach.
- Set `openJunctions` to `"all"` to open every junction and default to
  the stem when entering a three-way junction from either arm. Open
  four-way junctions use `[stem, left, centre, right]` in cyclic order.
  The centre exit is the default on each approach.
- For tight turns, `headingBlend` sets the metres before and after each
  junction over which the camera rotates along the original path. Steering
  locks at the start of the rotation. Leave twice this distance between nodes.
- Align the approaches to a junction so both exits start smoothly. Use
  broad curves and inspect the seated view in both directions. A crossing
  at a different elevation needs separate nodes. Riders may stay on a subloop by choice.
- Choose one or two spawns facing meaningful forks. Aim for 8–18 m of
  approach with time to lean and a view of both options.
  At a two-neighbor node the first connected neighbor is the initial heading.
  A junction spawn faces its stem.
  The picker also offers free drive from the map entrance.

## Compile and review

```sh
node tools/routes.mjs plan /path/to/independent/plans/e2m7.json
DRAFT=1 node tools/scout.mjs overhead e2m7
DRAFT=1 node tools/routes.mjs gaps e2m7
DRAFT=1 node tools/scout.mjs gaps e2m7
DRAFT=1 node tools/scout.mjs ride e2m7 4
```

Compilation stages `scout/MAP/draft.json`. Only explicit development
links with `?draft=MAP` use it. The normal picker continues to use the
published course. The report measures 3D proximity to the published course
or an optional reference course JSON passed after the plan filename.
Inspect choices less than 8 m apart and turns greater than 90 degrees.
Use the report as a guide, since proximity alone cannot judge a ride.

Open the updated overview and each layer again. Compare the trail with
the clean view. Red regions are prompts for inspection. The gap search
can miss disconnected paths and ledges. Open gap contact sheets, investigate
large omissions and record decisions in `scout/MAP/review.md`. Check that
each spawn leads into substantial options and each lap avoids retracing.

Read the distances, ascent, descent and steepest angle for each leg. Correct
blocked waypoints or segments using section. Check the printed links in
Cruise. Add `&at=0.5` before the hash to start halfway along a segment.
The ride command captures both directions at intervals of at most four metres.
Review every sheet in `scout/e2m7/review/ride/`, including the return. Use shots.json
to match individual frames to edge, fraction and coordinates. Repeat at
closer intervals near tight turns. Static triangles cannot establish sight lines, moving door behavior, comfort or scenery quality.

After review, use `CLEAN=1` for a capture without buoys and choose **one** representative frame for the picker. Replace
the example filename below with the selected frame. Keep all other images
under scout. The picker draws the minimap directly from the track.

```sh
cp scout/e2m7/review/ride/000.jpg scout/e2m7/thumbnail.jpg
node tools/routes.mjs publish e2m7
node tools/routes.mjs check e2m7
npm test
npm run build
```

Ride at least two laps in the browser, taking both exits. Check the loop
seam for a speed change or camera snap. Verify each spawn, the thumbnail
and the diagram. Keep the plan, `routes/authored/MAP.json` and thumbnail
together when sharing changes.

## Seated camera review

The compiler reports near misses as warnings. Open the survey and select a
blue camera flag to see its floor, distance along the directed edge and a
link into the ride. The side reach field updates the audit. For example,
[DM3 at 60 cm](http://127.0.0.1:5173/tools/overhead.html?map=dm3&side=0.6&flag=2&gaps=0)
shows a wider range than the default. The URL uses a one-based flag number.
Check a flagged spot in both directions and after modifying nearby bends.

```sh
node tools/routes.mjs clearance dm3
node tools/routes.mjs clearance dm3 0.6
node tools/scout.mjs clearance dm3 0.6
```

Use `DRAFT=1` to test a staged course. The numeric argument overrides
side reach in metres. For a specific plan, set any of the following
dimensions in its optional `camera` object. Defaults are estimates.

```json
{"forward":0.55,"back":0.25,"side":0.30,"up":0.15,"down":0.25,"padding":0.10}
```

The horizontal footprint spans the full side reach behind the neutral eye
and narrows toward the forward limit. Its vertical extent includes head
movement above and below neutral. The check clips mesh triangles to this
padded volume at most 12.5 cm apart and adds half the sample spacing as a
margin. It evaluates the riding tangent at joins for each legal approach.
JSON offsets are forward, right and up in metres. Capture pairs show the
normal view and the same eye turned toward the flagged face. An allowed
surface crossing stays in the report. These are possible intersections
with static geometry. Quick heading changes, moving objects and individual
head movement still need real headset review.
