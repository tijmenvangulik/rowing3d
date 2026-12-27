// Link renderer sources directly from the pinned checkout. Only the small
// viewer integration files are generated, keeping the submodule clean.
import { existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync, lstatSync, unlinkSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import ts from 'typescript'
import { buildSync } from 'esbuild'

const upstream = 'vendor/noclip.website/src'
const output = 'src/noclip'
if (!existsSync(join(upstream, 'viewer.ts')))
  throw new Error('Run git submodule update --init vendor/noclip.website before npm ci')

const read = file => readFileSync(join(upstream, file), 'utf8')
function section(source, start, end) {
  const a = source.indexOf(start)
  const b = source.indexOf(end, a + start.length)
  if (a < 0 || b < 0) throw new Error('Review noclip integration near ' + start)
  return source.slice(a, b)
}

const viewer = read('viewer.ts')
const overrides = new Map([
  ['SceneDatabase.ts', `import { assert, assertExists } from './util.js'
import type { SceneDesc, SceneGroup } from './SceneBase.js'
export ` + section(read('main.ts'), 'class SceneDatabase {', 'type TimeState')],
  ['viewer.ts', viewer.replace(/^import .*GfxPlatformWebGPU.*\n/m, '')
    // Keep both images alive until the last scene pass finishes. In particular,
    // don't leave a half-written XR framebuffer across the right eye's passes.
    .replace(section(viewer, '    private xrTempRT:', '    private renderWebXR'), `
    private xrTargets: { width: number; height: number; texture: GfxTexture }[] = [];

    private getXRTempRT(index: number, width: number, height: number): GfxTexture {
        const old = this.xrTargets[index];
        if (old && old.width === width && old.height === height)
            return old.texture;
        if (old) this.gfxDevice.destroyTexture(old.texture);
        const texture = this.gfxDevice.createTexture(makeTextureDescriptor2D(GfxFormat.U8_RGBA_RT, width, height, 1));
        this.xrTargets[index] = { width, height, texture };
        return texture;
    }

    public releaseXRTargets(): void {
        for (const target of this.xrTargets) if (target) this.gfxDevice.destroyTexture(target.texture);
        this.xrTargets.length = 0;
    }

`)
    .replace('for (let i = 0; i < webXRContext.views.length;', `const outputs: { viewport: XRViewport; texture: GfxTexture }[] = [];
        for (let i = 0; i < webXRContext.views.length;`)
    .replace('getXRTempRT(viewport.width', 'getXRTempRT(i, viewport.width')
    .replace(section(viewer, '            // Now composite into the backbuffer.', '        this.gfxDevice.setStatisticsGroup(null);'), `            outputs.push({ viewport, texture: tempRT });
            this.viewerRenderInput.deltaTime = 0;
        }

        for (const { viewport, texture } of outputs)
            this.gfxDevice.copySubTexture2D(swapChainTex, viewport.x, viewport.y, texture, 0, 0);

`)
    .replace(section(viewer, 'export async function initializeViewerWebGPU', 'export function makeErrorMessageUI'), '')],
  ['ui.ts', read('ui.ts').replace('./assets/logo.png', './assets/logo.svg')
    .replace("setTitle(OPEN_ICON, 'Games')", "setTitle(OPEN_ICON, 'Debug')")],
  ['DefaultSaveStates.json', '{}\n'],
  ['vendor/basis_universal/index.ts', read('vendor/basis_universal/index.ts')
    .replace('"./basis_transcoder.cjs"', '"./basis_transcoder.mjs"')],
  ['SaveManager.ts', read('SaveManager.ts').replace('this.cleanOldKeys();', '')],
  ['DebugFloaters.ts', read('DebugFloaters.ts').replace(/if \(IS_DEVELOPMENT\)\s*this\.midiControls\.init\(\);/, '')],
])

const resort = 'WiiSports/Scenes_WiiSportsResort.ts'
const spawnIsland = "const island = renderer.spawnModel(device, rres, 'WS2_common_island');"
if (!read(resort).includes(spawnIsland)) throw Error('Review Wuhu Island model loading')
overrides.set(resort, "import { openIslandCaves } from '../../game/wuhuCaves.js'\n" +
  read(resort).replace(spawnIsland, 'openIslandCaves(rres);\n        ' + spawnIsland))

// Glover ships CommonJS parsers. Bundle their entry points for both Vite dev and production.
const parsers = 'Glover/parsers'
for (const entry of ['index', 'kaitai-struct/index']) {
  const file = parsers + '/' + entry
  const bundle = buildSync({
    entryPoints: [join(upstream, file + '.ts')], bundle: true, format: 'esm', write: false,
  })
  overrides.set(file + '.ts', "export * from './bundle.mjs'\n")
  overrides.set(dirname(file) + '/bundle.mjs', bundle.outputFiles[0].text)
}
overrides.set(parsers + '/bundle.d.mts', read(parsers + '/index.ts'))
overrides.set(parsers + '/kaitai-struct/bundle.d.mts', 'export const KaitaiStream: new (data: ArrayBufferLike) => unknown\n')

// Emscripten ships the Basis transcoder as UMD with a side-car wasm. Vite serves sources as ES
// modules, so the module tail becomes an export and the wasm sits next to index.html.
const umd = read('vendor/basis_universal/basis_transcoder.cjs')
const tail = umd.indexOf("if (typeof exports === 'object'")
if (tail < 0) throw new Error('Review the Basis transcoder wrapper')
overrides.set('vendor/basis_universal/basis_transcoder.mjs', umd.slice(0, tail) + 'export default BASIS;\n')

function link(source, dest) {
  if (lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) unlinkSync(dest)
  // Earlier versions generated partial Source Engine files here.
  else if ([join(output, 'SourceEngine/BSPFile.ts'), join(output, 'SourceEngine/VMT.ts')].includes(dest) && existsSync(dest))
    unlinkSync(dest)
  symlinkSync(relative(dirname(dest), source), dest)
}

link(join(upstream, 'assets/fontello.woff2'), 'public/fontello.woff2')
link(join(upstream, 'vendor/basis_universal/basis_transcoder.wasm'), 'public/basis_transcoder.wasm')
link('node_modules/librw/lib/librw.wasm', 'public/librw.wasm')
const seen = new Set()
function include(file) {
  if (seen.has(file)) return
  seen.add(file)
  const dest = join(output, file)
  mkdirSync(dirname(dest), { recursive: true })
  if (overrides.has(file)) {
    if (lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) unlinkSync(dest)
    writeFileSync(dest, overrides.get(file))
  }
  else link(file === 'assets/logo.svg' ? 'public/icon.svg' : join(upstream, file), dest)

  if (!file.endsWith('.ts')) return
  for (const { fileName } of ts.preProcessFile(readFileSync(dest, 'utf8')).importedFiles) {
    if (!fileName.startsWith('.') || fileName === '../../game/wuhuCaves.js') continue
    const dep = resolve(dirname(dest), !extname(fileName) ? fileName + '.ts' : fileName.replace(/\.js$/, '.ts'))
    include(relative(output, dep).replaceAll('\\', '/'))
  }
}

// Every game the pinned checkout registers, so the picker lists all of noclip's scenes.
// The imports and the group list come from upstream main.ts, keeping its order and headings.
const main = read('main.ts')
const groups = section(main, 'const sceneGroups:', 'enum SaveStatesAction')
  .replace('const sceneGroups:', 'export const upstreamGroups:')
overrides.set('upstreamScenes.ts', `// Generated by tools/prepare-noclip.mjs from the pinned checkout. Do not edit.
` + section(main, 'import * as Scenes_Example', '\n\nimport { DroppedFileSceneDesc') + `
import type { SceneGroup } from './SceneBase.js'
${groups}
`)

for (const entry of ['viewer', 'SceneDatabase', 'Studio', 'Quake/Scenes_Quake', 'Example/Scenes', 'rustlib', 'upstreamScenes'])
  include(entry + '.ts')

include(parsers + '/bundle.d.mts')
include(parsers + '/kaitai-struct/bundle.d.mts')
for (const name of ['GloverLevel', 'GloverObjbank', 'GloverTexbank'])
  include(parsers + '/' + name + '.d.cts')
