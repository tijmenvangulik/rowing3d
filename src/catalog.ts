import { profiles } from './saves'
import { testMapsKey } from './game/profiles'

const available=import.meta.env.MODE!=='sunspire' && import.meta.env.MODE!=='originals'
export let tests:typeof import('./testScenes')|undefined

export async function loadCatalog() {
  if(!available) return
  // Migrate the old tab-only unlock once, before any profile switches.
  if(sessionStorage.getItem(testMapsKey)==='1') {
    profiles.testMaps=true
    sessionStorage.removeItem(testMapsKey)
  }
  if(profiles.testMaps || (import.meta.env.DEV && new URLSearchParams(location.search).get('scout')==='review')) tests=await import('./testScenes')
}

export function toggleCatalog(search:string) {
  if(!available || !/^\/?testmaps$/i.test(search.trim())) return
  profiles.testMaps=!tests
  location.reload()
}
