import {existsSync,readdirSync} from 'node:fs'
import { defineConfig } from 'vite'
const maps='public/data/Quake/id1/maps'
const installed=existsSync(maps)?readdirSync(maps).filter(f=>/^[a-zA-Z0-9_-]+\.bsp$/.test(f)).map(f=>f.slice(0,-4)):[]
export default defineConfig({
  define:{__LOCAL_BSP__:JSON.stringify(installed)},
  optimizeDeps: { entries: ["index.html"] },
  resolve: { preserveSymlinks: true, alias: { 'noclip-rust-support': new URL('./rust/pkg/index.js', import.meta.url).pathname } },
  build: { target: 'es2022' },
})
