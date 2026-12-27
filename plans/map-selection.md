# Twenty new places to row

This checklist is part of the active 20-map goal. Read it before choosing
or publishing any scene. Wuhu Island, the original maps and Quake do not
count toward the twenty. Keep the existing routes intact.

## Choose the location before designing the course

Treat rowing as the input for an all-terrain explorer. Most of the
collection should be land-focused. Default to land for slots 05–20.
Look for connected streets, mountain passes, forests, courtyards,
bridges and caves. Follow the visible paths to worthwhile landmarks.
Use water where it adds a discovery or a natural crossing. Avoid a
long swim just to close a circuit. Record the dominant terrain and
the landmarks visited in each review.

Compare promising locations within each game. Use the actual viewer to
check the best candidates. A famous name, a working loader or a ready-made
track alone does not make a good choice. Record the alternatives, the
reason for the pick and its tradeoffs here or in the map's review.

- Look for a place worth revisiting at rowing speed. Check the seated
  view for sightlines, changes of scenery, moments of discovery, and
  comfortable stretches between decisions.
- Favor existing roads, footpaths, bridges, tunnels and water that can
  form connected loops. Consider what the rider sees on the way back.
  Avoid long empty returns, repeated corridors and artificial detours.
- Make choices lead somewhere distinct. Keep terrain transitions smooth.
  A short glide may bridge a gap when a good route would otherwise end.
  Avoid making flight the attraction.
- Compare the collection as a whole. Vary landscape, atmosphere, visual
  style, scale, route length and pace. Include at least three genuinely
  surprising picks. Avoid filling slots with similar courses.
- A scene that previews successfully still needs an authored, tested route.
  Revisit a choice if the seated review exposes a better alternative.

Follow [the route workflow](README.md) and [review principles](AGENTS.md).
For each finished map, link its plan and review, note why it was chosen,
and record the browser, route check, test and build evidence. Count each
distinct verified map once.

## Progress

**20 of 20 verified.** Sixteen are land-focused. Peach Gardens, Lakeshire, Thunder Bluff, Everlook, Vice City,
Hyrule Field, Molten Crater, Holiday Island, Traverse Town, Shibuya-cho, Artisans, Geffen, Pocket Town, Kids’ Cabins, Main Mansion and Awakening Wood are land-focused. Beach,
Delfino Plaza and Central Area mix land and water. Lake Hylia is water-focused.


- [x] 01 Pokémon Snap · Beach — [plan](snap-beach.json) and [review](snap-beach-review.md)
- [x] 02 Ocarina of Time 3D · Lake Hylia — [plan](hylia.json) and [review](hylia-review.md)
- [x] 03 Super Mario Sunshine · Delfino Plaza — [plan](plaza.json) and [review](plaza-review.md)
- [x] 04 Mario Kart Wii · DS Peach Gardens — [plan](gardens.json) and [review](gardens-review.md)
- [x] 05 World of Warcraft · Lakeshire — [plan](lakeshire.json) and [review](lakeshire-review.md)
- [x] 06 World of Warcraft · Thunder Bluff — [plan](bluff.json) and [review](bluff-review.md)
- [x] 07 World of Warcraft · Everlook — [plan](everlook.json) and [review](everlook-review.md)
- [x] 08 Grand Theft Auto · Vice City — [plan](vice.json) and [review](vice-review.md)
- [x] 09 Ocarina of Time 3D · Hyrule Field — [plan](field.json) and [review](field-review.md)
- [x] 10 Spyro the Dragon · Artisans — [plan](artisans.json) and [review](artisans-review.md)
- [x] 11 Ragnarok Online · Geffen — [plan](geffen.json) and [review](geffen-review.md)
- [x] 12 Diddy Kong Racing · Central Area — [plan](timber.json) and [review](timber-review.md)
- [x] 13 Jet Set Radio · Shibuya-cho — [plan](shibuya.json) and [review](shibuya-review.md)
- [x] 14 Kingdom Hearts · Traverse Town, 1st District — [plan](lantern.json) and [review](lantern-review.md)
- [x] 15 Pilotwings 64 · Holiday Island — [plan](holiday.json) and [review](holiday-review.md)
- [x] 16 Spyro Year of the Dragon · Molten Crater — [plan](crater.json) and [review](crater-review.md)
- [x] 17 Luigi’s Mansion · Main Mansion — [plan](manor.json) and [review](manor-review.md)
- [x] 18 Surprise · Pikmin 2 · Awakening Wood — [plan](wood.json) and [review](wood-review.md)
- [x] 19 Surprise · Katamari Damacy · Make a Star 3 (Town) — [plan](town.json) and [review](town-review.md)
- [x] 20 Surprise · Psychonauts · Kids’ Cabins — [plan](cabins.json) and [review](cabins-review.md)

## Candidate notes

Pokémon Snap, overhead inspection in the running viewer

- Beach has a rail path, sand, a garden, a stream crossing and a rocky
  lookout. The open water makes a loop possible but a wide offshore
  return can leave the scenery too far away.
- River has sheltered green bends and a waterfall spur. Much of the
  navigable space is a single winding channel. Check the canopy and
  how much travel would be repeated.
- Valley has a dramatic gorge, rapids and a whirlpool. Its long descent
  and restricted side channels make a comfortable return harder.

Selected Beach for its distinct rail and surf branches and connected
coastal return. Chromium showed the published thumbnail, spawn, chart,
trails and cruise movement. Both simulated laps covered all 11 legs.
The route check, npm test and production build passed. The opening turn
briefly faces the bank. Animated effects can pass close to the seat.

Peach Gardens gives a longer hedge walk and a shorter central crossing.
Chromium confirmed the production picker, thumbnail, trails, chart and
cruise. Simulated both laps and checked all 12 legs. The route check,
npm test and production build passed.

Lake Hylia offers separate water and bridge routes. Chromium confirmed
both laps, free-drive height selection above and below the bridge,
and the production picker, thumbnail, chart, markers and cruise.
The ten-leg route check, tests and production build passed.

Delfino Plaza combines an under-pier canal and a palm-lined promenade.
Chromium confirmed the production picker, thumbnail, cruise, markers
and chart. Both simulated laps covered all 11 legs. The route check,
tests and production build passed.

Hyrule Field adds a land ride around the ranch and out to the castle
approach. Chromium confirmed both laps, all nine legs, the production
picker, thumbnail, trails, chart and cruise. The route check, tests
and production build passed.

Lakeshire combines a stone bridge, waterfront market, hillside houses
and a wooded return around the lake. Both land laps covered all ten
legs. Checked terrain, buildings and props, plus free-drive heights
on the bridge, both branches and south bank. Chromium confirmed the
production picker, thumbnail, chart, markers and cruise movement after
streaming. The route check, tests and production build passed.

Thunder Bluff climbs through the market and crosses four suspension
bridges. Chromium confirmed both laps, all 13 legs, the production
picker, thumbnail, cruise movement, trail markers and chart. Route
checks, tests and production build passed.

Vice City runs along the beachfront hotel strip and returns through
the shops or by the marina. Chromium confirmed both laps and starts,
all 14 legs, free-drive heights, production picker, thumbnail, markers,
chart and cruise. The route check, tests and production build passed.

Awakening Wood offers a ground-level view of oversized petals and
tiles with two routes around the grove. Valley of Repose had more
dead ends. Chromium confirmed all 11 legs, both laps, free-drive
heights, the production thumbnail, picker, trails, chart and cruise.
The route check, tests and production build passed.

Everlook combines a pine ridge and a walled village with a shared
snow trail. Both laps, all 12 legs, free-drive heights, production
picker, thumbnail, chart, markers and cruise were checked in Chromium.
Verified recovery from a truncated archive response in the production
preview. Route checks, tests and build passed.

Katamari Damacy's house offers a miniature trail around a table on
tatami mats. The town stage has more room for distinct branches on the
streets and plaza. Picked the town for the playground shortcut and
the high street climb. Checked props across multiple Chromium loads,
both laps, all six legs, free-drive heights at each node and the production
picker, thumbnail, markers, chart, fork and cruise. The route check,
tests and production build passed.

Artisans has a winding stone path and hedge garden with more natural
choices than Stone Hill. Checked three laps, ten legs, the free-drive
surface and seated views in Chromium. The production picker, thumbnail,
chart, markers, fork and cruise worked. Route checks and tests passed.
The production build passed on retry after an interrupted first run.

Geffen connects a sunken tower square to the market and fountain.
Payon had fewer connected river crossings. Chromium confirmed ten legs,
three laps, live ground and stair heights, production picker, thumbnail,
chart, markers, fork and cruise. The loader received 404s for the
optional fog and emitter files. The town loaded and played without them.
The route check, tests and production build passed.

Central Area offers three connected laps through snow, caves and the
coast. Ancient Lake was mostly one circuit. Checked the two forks,
all 14 legs, free drive, glides and seams in Chromium. Verified the
production picker, thumbnail, chart, cruise and markers after adding
a trail pass for scenes that resolve directly. The route check, tests
and production build passed.

Spiral Mountain and Mumbo's Mountain remain uncounted. Both scene
loads failed with ERR_HTTP2_PROTOCOL_ERROR after about 96% of the
shared object setup archive transferred.

Kids’ Cabins offers two grounded loops under the treehouse where the main
campground boardwalk ends at a door. A Short Hike was unavailable because
globalgamemanagers returned 404. Chromium verified both cabin laps and the
production picker, thumbnail, cruise, trail markers and explored minimap.
The cabins route check, npm test and production build passed.

Shibuya-cho pairs a shopping lane with a longer boulevard descent.
Chromium verified the picker and thumbnail, cruise from Slope, the fork
prompt, markers and explored trail. Both simulated laps passed and lateral
free-drive probes found ground at every course sample. The Shibuya route
check, npm test and production build passed.

Traverse Town has two plaza paths and a brief terrace glide. Chromium
verified the production picker, thumbnail, cruise, fork prompt, explored
trail and both marker colours after matching the scene's depth settings.
Free drive followed all eight segments including the stairs and glide.
The lantern route check, npm test and production build passed.

Holiday Island adds a long sunny lakeside road and a climb to the castle.
Chromium verified both laps and the production picker, thumbnail, cruise,
fork prompt, markers and minimap. The holiday route check, npm test and
production build passed.

Molten Crater adds two approaches to a winding volcanic tunnel. Chromium
verified both laps and the production picker, thumbnail, cruise, fork,
markers and explored minimap. Free-drive probes passed on both Molten
Crater and Holiday Island after sharing the glide calculation. The crater
route check, npm test and production build passed.

Main Mansion adds an indoor course with a choice of wings and a two-way
staircase. Chromium verified all eight laps, the production picker, cruise,
fork prompt, trail markers and explored minimap. The manor route check,
npm test and production build passed.

## Collection audit

The 20 distinct scenes each have a plan, compiled course, survey, review,
scale and one thumbnail. All 20 route checks passed with zero static
camera flags. The final production picker loaded all 20 thumbnails and
displayed the expected spawns, free drive, exploration previews and
revealed charts. All six test files passed. Physical rower and headset
testing remain outstanding. See each review for moving scenery and other
limits of the geometry checks.
