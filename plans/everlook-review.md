# Snow Road

Everlook adds a snowy mountain ride to the village and plateau routes.
The road south of the walls leads to a choice. Bear left into the pines
and climb the western ridge, or take the right turn into town. The
village has one gate. The two passes use different sides of the opening
and loop around the central stalls. The northern paths meet beside the
camp and follow the torchlit trail down the eastern side. The western
ride leaves the visible road to weave between the trees. Continuing
down the main road would take the rider away from the loop.

Inspected the textured overhead, clean and annotated single layer and
combined chart, then 320 seated views in Chromium. Heights follow live
terrain and buildings at one viewer unit per metre. The chart marks the
approximate ride area. Adjusted the gate and camp approaches around
pillars and props and checked the return through the gate up close.
Both simulated laps (819 and 889 m) crossed the seam and covered all
12 legs without seated contacts on buildings, terrain or static props.
The ridge reaches 37 degrees. Headset comfort, moving objects and
different times of day remain untested.

The first production load failed in the world parser. A fresh browser
context loaded and cruised past 33 m. Reproducing the failure in the
original context revealed a 166-byte response for a 238880-byte range.
The loader now checks the byte count before parsing, with up to two
retries. Injected a 166-byte first response in the production preview,
observed the same range fetched twice and confirmed the scene loaded
and cruise advanced. Persistent short responses raise a load error.
