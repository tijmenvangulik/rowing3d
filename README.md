# Stillwater

A seated WebXR rowing prototype for Quest 2. The first scene is an endless lake.
Each stroke adds forward speed, then the boat coasts. Distance and speed are
simulated and visible in the desktop preview.

## Run locally

Use Node.js 24 with npm. On Nix, run `nix-shell` with a recent nixpkgs channel
to get Node and Android platform tools.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173/ in a WebGL 2 browser. Press Space or tap **Row**
once per stroke. Reload to start over.

## Try it on Quest 2

1. Enable developer mode on the headset. Connect it over USB and accept the
   debugging prompt.
2. Keep Vite running. In another terminal with Android platform tools available,
   run `adb devices` and check that the headset shows up as `device`.
3. Run `npm run quest` to reverse port 5173 over USB. Repeat after reconnecting.
4. Open http://127.0.0.1:5173/ in the headset browser. Sit facing forward,
   select **Enter VR**, and press and release either trigger to row.
   Exit through the headset menu.

The USB tunnel keeps the page on loopback. For a network deployment, serve
the build over trusted HTTPS. The VR button appears only when the browser
reports immersive VR support. Check the origin and site permissions if missing.

## Project map

- `src/main.ts` connects browser controls, the seated camera rig, and the frame loop.
- `src/game/rowing.ts` owns stroke impulses, drag, and distance in SI units.
- `src/render/lake.ts` draws the procedural lake, boat, and instanced shoreline.
- `src/xr/session.ts` handles immersive sessions and trigger input.
- `tests/` covers the simulation using Node's test runner.

Use `npm test` for simulation checks, `npm run build` for type checking and
a static build in `dist/`, and `npm run preview` to inspect that build.

Controller motion tracking and rowing machine input are future work.
Before tuning the scene, check seated eye height, trigger response, frame
timing, and return to desktop view on a physical headset.
