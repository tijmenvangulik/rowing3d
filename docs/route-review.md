# Route review · 23 December 2026

Codex reviewed the 30 playable rides outside the [22 Hyrule scenes](../plans/hyrule/README.md#visual-review-register) in the working tree. The original Field and Lake tracks are part of their Hyrule networks. This count excludes upstream scenes without a Stillwater ride.

## Evidence and limits

Compared plain overheads with continuous route overlays. The eight original rides use the rendered mesh colours. Imported rides use the live camera, with separate floor slices for the three Quake maps. A top view can hide the ground under roofs, trees or another road. The Quake layers cover static geometry only.

The desktop pass sampled the seat near 10% and 87% of each directed track, 1,260 directions in total. That catches both ends of a road. A long straight or a bend between samples can still hide a prop. Rechecks below include denser samples on edited sections. A geometry pass checked the rendered triangles along all original tracks and around turns. I compared the fork order with the positions of the outgoing arms at 558 approaches with choices. At very sharp turns I also compared the signed angles. For instance, heading to Iceberg from Seal the Cavern turn is farther left, even though its entrance is behind the rider.

These are sampled desktop reviews. Full-length rides in both directions, chase views at every junction, variations in moving scenery and Quest comfort remain open. In particular, check steep transitions on Wuhu and Holiday Island and the dark interiors of e2m7 - The Underearth.

## Original rides

| Ride | Result | Evidence and decision |
| --- | --- | --- |
| Sunspire Island | Changed | The tunnel side crossed the Monastery road between samples. Opened the shared side at Fern Cave, keeping the vault. Checked both directions on all three arms at 2 m and tested the entire mesh. |
| Aurora Sound | Changed | The outer lip of the Cavern exit reached into Iceberg to Seal. Narrowed that end to clear the adjacent channel. Checked Iceberg from Summit, Seal and Cavern at 2 m and reran the mesh test. |
| Coral Bay | Kept | Checked the city blocks against the curved streets. Tested rounded turns at Arcade between Foundry, Market and Central as well as the waterfront. The corners clear the buildings. |
| Copper Narrows | Kept | The return through Well uses the one channel between the two canyons. The side routes stay in their own valleys. Cutting across the central ridge would miss the passage. |
| Lantern Gardens | Kept | Traced the loops between planted islands. Gate and the approach from Tea stay in the water around the lanterns. The tree canopy partly hides the channel overhead. |
| Crownmere | Kept | The inner loop follows the bank around the castle. Checked the approach from Ford at the drawbridge and the wider outer bends against the land. |
| Meridian Station | Kept | Checked the straight accelerator run and the two sides of the station. The course lines pass between the supports and through the rings. Distant turns are hard to judge from the dark overview. |
| Monsoon Market | Kept | Checked the narrow market waterways against the open coast. The outer arc rejoins through the river mouth clear of shore buildings. |

## Imported rides

| Ride | Result | Evidence and decision |
| --- | --- | --- |
| Wuhu Island | Changed | Split the duplicated road at Terrace. The 31 m common approach runs once, between North and the point where Ruins leaves the road. Checked the live terrain, close overheads and both directions at 2 m. Kept the steep temple and plateau climbs and waterfall descent. [Lap checks](../plans/WuhuIsland-review.md) |
| e1m1 - The Slipgate Complex | Changed | Landing to Merge now offers Tunnel on the left and Bridge on the right. The world mesh omitted three closed door pieces at the grotto and landing. Cleared those and checked the bridge, tunnel and open doorways at 3 m. |
| e2m7 - The Underearth | Changed | The stair and bridge cross other floors. Checked the layers separately. Cleared eight moving pieces including the lift and train from the riding line. Rechecked at 3 m and the stair passage at 2 m after including head clearance. The guided lift remains. |
| dm3 - The Abandoned Base | Kept | Checked the high rampart, lower yard and shared transfer under the other routes. The separate moving model scan found no blockers. |
| Artisans | Kept | Pavers passes below the causeway and Arch uses the opening. The high causeway ends in a drop. Kept the hedge garden loop at lawn level. |
| Thunder Bluff, Mulgore | Kept | Cross the four suspension decks through their tent entrances. The unused western crossing lands low against the cliff. Checked both short town exits at Rise and Pool. |
| Kids' Cabins | Kept | The porch and firepit loop goes round the roots and under the ramp. The open boardwalk ends at closed doors. The upper platform requires a drop. |
| Molten Crater | Kept | The timber and stone spans carry the route where available. Short gaps remain by the islet and shrine lip. The roof obscures much of the lava tunnel from above. |
| Everlook, Winterspring | Kept | Checked both sides of the single gate. The forest branch leaves the road to stay on the ridge and rejoin at camp. Both town exits face open snow. |
| DS Peach Gardens | Changed | Both circuits meet at the top of the palace steps. One shared return lifts over the low brick barrier beside the arrow and follows the terrace. |
| geffen - Geffen | Kept | The outer octagon stays above the tower court. Follow the west or north stairs back to the stalls. The south stairs would skip the market return. |
| Holiday Island (Sunny) | Kept | Both lake bridges are on the ride. The climb leaves the lower road to reach the castle from the falls. Three abrupt rises remain. Return down the driveway. |
| Lakeshire, Redridge Mountains | Kept | The stone span connects to the village. The woods return keeps the road on shore. Checked Shore and Crossroads from both sides of their short exits. |
| 1st District | Kept | The planter loop uses the paving and stairs. Kept the descent from Ledge into the alley. The other alleys terminate at scene exits. |
| Main Mansion | Kept | The roof masks the foyer. Checked the two stair flights, shared room doors and tight ballroom turn from the seat. The garden door is blocked. |
| Delfino Plaza (after unlocking Ricco Harbor and Gelato Beach) | Kept | The canal goes beneath the pier and through the arch. The higher arcade route clears the planted strip and approaches the stairs on paving. |
| Shibuya-cho | Kept | The steep shopping lane and zebra crossing routes meet on the boulevard. The street below the overhead structures remains continuous. |
| Beach | Kept | Rail uses the cutting, Surf stays on the sand. The stream crossing uses the bridge before the descent to the bay. The cape return stays in open water. |
| Central Area (Hub) | Kept | Checked the hollow log against the creek, the icy underpass and the rainbow tunnel. The bank entry and glide back to the log road join different elevations. |
| Make a Star 3 (Town) | Kept | The shops use the alley and garden stairs. The playground route crosses a low divider. The ends of the divider run into stalls or walls. |
| Vice City | Kept | The canal route stays on the quay and follows the divided road to the beach. The island drive would require returning on the same bridge. |
| Awakening Wood | Kept | Checked the tiled crossing and the arch beneath the canopy. Kept the short channel glide and eastern lip climb. The northern spur lacks a second exit. |

## Review and edit a route

Open `scout/route-review/index.html` locally. Imported maps use the upstream noclip scene name resolved by scene ID when the gallery is built. Follow the [visual review plan](../plans/README.md#visual-review-before-accepting-a-map). The map pairs each photo with a white stretch of path, a gold camera and the viewing area on level ground. Check the other camera outlines for overlap. The red gaps need inspection. Only Hyrule and Quake include terrain sight checks. A clear centreline can still put a fence or tree in the photo.

The gallery contains 2,823 photos of 948 physical paths. The gallery check loaded 52 maps and checked that all 1,895 directed approaches and their exits resolve to paths. Ganon’s Castle, Goron City, Zora’s Domain and e2m7 - The Underearth still have short gaps. These results describe automated coverage. Individual visual sign-off remains separate.

**Edit map** opens the whole network. Drag a square to move a junction and every incident path together. Drag round points to adjust bends. Double-click a line or use **+ Point** to insert a bend. Select a bend and press Delete to straighten that span. Select the line itself and press Delete to leave a gap. Use Undo or the Restore button to reconnect the endpoints. Select **Bézier** on a span and drag the gold controls to shape a curve. The green arrows follow the selected arrival’s legal exits in both modes. **Connect** joins two square junctions in the draft. Add a note about travel directions for any new connection. Scroll to zoom, drag empty space to pan and use **Fit** to return to the overview.

Choose **Note**, click the section between two handles and save the instruction. Insert points first to narrow the section. Each map keeps its own local draft. **Copy for AI** and **Download JSON** export only the current map. The download includes the original samples. Switching maps preserves each draft. A change to a map’s route geometry, junctions or exits archives its previous draft and starts a fresh one when opened. Older drafts can only be compared against the paths they recorded. Check the original samples against the current route, refit heights, check reverse travel and decide legal exits before applying edits. Field and Lake can include paths split from `routes/authored/field.json` and `routes/authored/hylia.json`.

## Refresh the gallery

Use the existing project HTTPS server on 8443. Run the capture for changed map IDs or use `--all` for the catalog. Rebuild the offline files after changing turns or the interface. These commands reuse the local overhead assets and their projection settings in `tools/review-maps.json`. Update both if the landscape or bounds change.

```sh
node tools/capture-shoulders.mjs spot20 spot01
node tools/build-review.mjs
node tools/check-review.mjs
```

Check textures after loading streamed maps. Review the updated photos and compare the route with nearby gates, paths and bridges before closing an issue.
