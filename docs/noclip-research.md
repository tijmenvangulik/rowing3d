# Noclip reuse for Stillwater

Reviewed [noclip.website at 2cebac2](https://github.com/magcius/noclip.website/tree/2cebac2a5d1d7c44535397a14f51e764ca823767) on 2026-12-21. This is a source review. No game files were imported into Stillwater.

## What the checkout contains

The [license](https://github.com/magcius/noclip.website/blob/main/LICENSE) covers software and associated documentation under MIT. Retain the copyright and permission notice with copied or substantially adapted code. The maintainers flag reverse engineering outside a clean room. Check notices in individual components as well. For example, the [Descent renderer notes](https://github.com/magcius/noclip.website/blob/main/src/Descent1_2/INFO.md) credit LibDescent separately and specify retail data files. The [UI icon credits](https://github.com/magcius/noclip.website#third-party-credits) list CC BY works.

I checked the [scene registry](https://github.com/magcius/noclip.website/blob/main/src/main.ts#L148-L257), tracked binary assets, license notices, renderer dependencies and example scenes. I found no game map with an explicit public-domain or CC0 grant in the checkout. This does not rule out independent releases by the original authors.

- [data/](https://github.com/magcius/noclip.website/tree/main/data) contains a placeholder and the example mandrill image. The [example scene](https://github.com/magcius/noclip.website/blob/main/src/Example/Scenes.ts#L350-L370) uses it on a cube.
- [Rust test fixtures](https://github.com/magcius/noclip.website/tree/main/rust/test_data) include Halo's Blood Gulch and Unity assets. I found no separate grant for reuse of those game assets.
- [DataFetcher](https://github.com/magcius/noclip.website/blob/main/src/DataFetcher.ts#L10-L24) distinguishes local development data from hosted content. The [WoW loader](https://github.com/magcius/noclip.website/blob/main/src/WorldOfWarcraft/util.ts#L26-L65) expects a separate index and data ranges. A share URL identifies viewer state. It does not contain terrain.
- Even the [interactive examples](https://github.com/magcius/noclip.website/tree/main/src/InteractiveExamples) can need outside files. SunshineWater and SlimySpringWater load game archives, FoxFur loads an OBJ, and Tess loads a heightmap. GridPlane is a useful procedural reference.

## PC track workflow

The [Studio guide](https://github.com/magcius/noclip.website/wiki/Studio) documents the clapboard panel, Enter to place keyframes, a visible route preview and timeline editing. The [save and import code](https://github.com/magcius/noclip.website/blob/main/src/Studio.ts#L3457-L3534) exports version 3 JSON with an animation property. Version 2 stores it under studioState.animation. The scene ID appears in the suggested filename. Record a separate scene ID, coordinate transform and metres per source unit.

1. For an original scene, author one camera animation per continuous route segment. Export the animation JSON. Keep stable junction and edge IDs in a separate course file.
2. Sample the [position channels](https://github.com/magcius/noclip.website/blob/main/src/Studio.ts#L31-L75) at common times. Tracks can have different key counts. Preserve interpolation when sampling. Recompute cumulative distance in metres and drive playback by distance rowed. Look-at and bank can inform the PC preview. Leave the headset free to look around.
3. Validate endpoint gaps, tangents, metres per unit and clearance in PC preview. Store left and right exits explicitly relative to travel direction. Mark an edge explored on completion and save that locally.
4. Package validated curves and authorized scenery in the offline build. No Studio, URL or network service is needed at runtime.

This is a proposed interchange workflow. The current draft course uses increasing north coordinates and fixed north tangents. Arbitrary 3D Studio paths would need a sampled curve representation before import. [Spline.ts](https://github.com/magcius/noclip.website/blob/main/src/Spline.ts) and [Studio.ts](https://github.com/magcius/noclip.website/blob/main/src/Studio.ts#L1040-L1118) are useful references. Godot can use baked Curve3D distances directly.

## Separate licensing lead

[John Romero's release](https://rome.ro/resources) provides GPL Quake map sources. GPL is an open license with conditions. The [original game data notice](https://github.com/id-Software/Quake#readme) and [noclip's Quake loader](https://github.com/magcius/noclip.website/blob/main/src/Quake/Scenes_Quake.ts#L15-L34) matter independently. The viewer expects compiled BSP, palette and WAD files. The map source release alone does not establish rights to those files. [QuadCompati](https://github.com/LibreQuake/QuadCompati) describes replacements under CC0, MIT-0 or BSD-0. Verify the exact files and notices before relying on them.
