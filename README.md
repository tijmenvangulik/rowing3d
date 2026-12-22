# Stillwater

Seated rowing with WebXR, WebGL 2 and noclip.website's TypeScript viewer.
Use Git, Node.js 24 and npm on a filesystem that supports symbolic links. On Nix, run `nix-shell` first.

```sh
git submodule update --init vendor/noclip.website
npm ci
npm run dev
```

Open [Frostwater](http://127.0.0.1:5173/) on a PC. Use the map button to
choose a spawn. Routed maps and course spawns appear first. Maps without a course open in free drive. A ↻ marks a map with one continuous
course. Pick an **On course** spawn to join it. The picker shows one thumbnail
and a route diagram with the selected course spawn in orange. The flat minimap
shows every branch immediately. Terrain appears within four metres of
where you travel, including free drive, and persists between visits.
Click the picker minimap to enlarge it. The full survey stays behind
the spoiler control. Height layers are available in the authoring tools.

Press Space for a stroke or use Cruise. In free drive, steer with ← and →.
On Quake maps, ↑ and ↓ change height. On a course, hold ← or → for a quarter
second approaching a fork. A plus marks an unexplored exit.
Buoys are visible by default, including in free drive. Gold marks new paths
and teal marks visited ones. T or the Trails button toggles this preference.
F switches between the course and free drive on routed maps. R restarts and keeps exploration
history. Studio opens noclip's camera editor.

Run `npm test` for simulation checks, `npm run build` for type checking and
a static build in `dist/`, and `npm run preview` to inspect it.

## Renderer dependency

Clone with `git clone --recurse-submodules` or initialize the submodule as above.
After the pinned revision changes, run `git submodule update` and `npm run prepare`.
The [setup script](tools/prepare-noclip.mjs) runs automatically during `npm ci`.
It links the TypeScript dependencies into ignored `src/noclip/` and generates
the WebGL viewer integration there. Make integration changes in the script.
Editing a linked source file directly changes the submodule.

The build includes the renderer and reads assets from the same origin under
`/data`. It needs no runtime connection to GitHub or noclip.website.
The small prebuilt WebAssembly module and bindings in `rust/pkg` let the game
build without a Rust installation. To regenerate them after changing upstream
Rust code, use the wasm32-unknown-unknown target and wasm-bindgen-cli 0.2.100.

```sh
cargo build --locked --release --target wasm32-unknown-unknown --manifest-path rust/Cargo.toml
wasm-bindgen --target web --out-dir rust/pkg --out-name index rust/target/wasm32-unknown-unknown/release/noclip_rust_support.wasm
```

## Local Quake maps

The [original scene loader](vendor/noclip.website/src/Quake/Scenes_Quake.ts#L17) and
[IdTech2 code](vendor/noclip.website/src/Common/IdTech2/) match noclip.website revision
`2cebac2a5d1d7c44535397a14f51e764ca823767`. To trace E1M1, follow these steps.

1. [compile_quake.py](tools/compile_quake.py) builds a texture WAD and palette
   from QuadCompati, runs qbsp and light on the supplied MAP sources, and writes
   `public/data/Quake/id1/maps/e1m1.bsp`. The BSP embeds its textures.
   The loader also requests `id1/gfx/palette.lmp` and an empty `id1/gfx.wad`.
2. [Vite](vite.config.ts) scans the BSP directory at startup or build time.
   [maps.ts](src/maps.ts) reuses existing Quake scene descriptors and creates
   a QuakeSceneDesc for any extra map ID.
3. [main.ts](src/main.ts) sets useDevelopmentStorage and calls createScene.
   [DataFetcher](vendor/noclip.website/src/DataFetcher.ts) resolves the original relative path
   to `/data/Quake/id1/maps/e1m1.bsp` on the same origin. The Canals override
   applies only to the two demo maps.

To reproduce the local collection, install Python with Pillow, ericw-tools
(qbsp and light with a working ray tracing backend), and check out
[QuadCompati v0.01](https://github.com/LibreQuake/QuadCompati/tree/v0.01).
Use your own source archive and checkout path.

```sh
python3 tools/compile_quake.py ~/Downloads/1996-quake-map-sources.zip /path/to/QuadCompati
node tools/routes.mjs check all
```

Restart Vite after adding maps. Open [E1M1](http://127.0.0.1:5173/#Quake/e1m1).
The local BSPs are ignored by Git. Authored plans, course data and picker
thumbnails are versioned. The game only lists installed maps.

## Authoring routes

See the [agent workflow](plans/README.md) for overhead surveys, cross-sections,
seated-camera contact sheets, hand-placed waypoints and fork validation.
Try [the E1M1 inlet](http://127.0.0.1:5173/?spawn=Inlet#Quake/e1m1)
or [Brass Tide at Steps](http://127.0.0.1:5173/?spawn=Steps#Quake/e2m7).

## Quest development

With USB debugging enabled and Vite running, use `npm run quest` to forward
port 5173 over USB. Open the same loopback URL on Quest Browser and select
Enter VR while seated. Headset movement drives strokes and lateral lean
selects exits. This development workflow needs a connected PC. Headset
testing is deferred.
