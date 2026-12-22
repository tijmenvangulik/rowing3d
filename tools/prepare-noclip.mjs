// Link renderer sources directly from the pinned checkout. Only the small
// viewer integration files are generated, keeping the submodule clean.
import { existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync, lstatSync, unlinkSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import ts from 'typescript'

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

// Avoid loading the entire application, WebGPU backend and Source Engine
// renderer for a registry, a lightmap allocator and a key/value parser.
const viewer = read('viewer.ts')
const overrides = new Map([
  ['SceneDatabase.ts', `import { assert, assertExists } from './util.js'
import type { SceneDesc, SceneGroup } from './SceneBase.js'
export ` + section(read('main.ts'), 'class SceneDatabase {', 'type TimeState')],
  ['SourceEngine/BSPFile.ts', 'import {assert} from "../util"\n' +
    section(read('SourceEngine/BSPFile.ts'), 'interface LightmapAlloc {', 'export class LightmapPacker {')],
  ['SourceEngine/VMT.ts', section(read('SourceEngine/VMT.ts'), '// Valve Material Type', 'function patch(')
    .replace(/^import .*SourceFileSystem.*\n/m, '')],
  ['viewer.ts', viewer.replace(/^import .*GfxPlatformWebGPU.*\n/m, '')
    .replace(section(viewer, 'export async function initializeViewerWebGPU', 'export function makeErrorMessageUI'), '')],
  ['ui.ts', read('ui.ts').replace('./assets/logo.png', './assets/logo.svg')],
  ['DefaultSaveStates.json', '{}\n'],
  ['SaveManager.ts', read('SaveManager.ts').replace('this.cleanOldKeys();', '')],
  ['DebugFloaters.ts', read('DebugFloaters.ts').replace(/if \(IS_DEVELOPMENT\)\s*this\.midiControls\.init\(\);/, '')],
])

function link(source, dest) {
  if (lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) unlinkSync(dest)
  symlinkSync(relative(dirname(dest), source), dest)
}

link(join(upstream, 'assets/fontello.woff2'), 'public/fontello.woff2')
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
    if (!fileName.startsWith('.')) continue
    const dep = resolve(dirname(dest), !extname(fileName) ? fileName + '.ts' : fileName.replace(/\.js$/, '.ts'))
    include(relative(output, dep).replaceAll('\\', '/'))
  }
}

for (const entry of ['viewer', 'SceneDatabase', 'Studio', 'Quake/Scenes_Quake', 'Example/Scenes', 'rustlib'])
  include(entry + '.ts')
