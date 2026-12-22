import './style.css'
import { Group, PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import { Rowing } from './game/rowing'
import { lake } from './render/lake'
import { setupVR } from './xr/session'

const renderer = new WebGLRenderer({ canvas: document.querySelector('canvas')!, antialias: true })
const scene = new Scene()
const camera = new PerspectiveCamera(65, 1, 0.05, 200)
const rig = new Group()
rig.position.y = 1.05
rig.add(camera)
scene.add(rig)
const updateLake = lake(scene)
const boat = new Rowing()
const stroke = () => boat.stroke()
const distance = document.querySelector('#distance')!
const speed = document.querySelector('#speed')!
document.querySelector('#row')!.addEventListener('click', stroke)
window.addEventListener('keydown', event => {
  if (event.code !== 'Space' || event.target === document.querySelector('#vr')) return
  event.preventDefault()
  if (!event.repeat) stroke()
})
void setupVR(renderer.xr, stroke)

function resize() {
  if (renderer.xr.isPresenting) return
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
resize()
window.addEventListener('resize', resize)
renderer.xr.addEventListener('sessionend', () => {
  camera.position.set(0,0,0)
  camera.rotation.set(0,0,0)
  camera.fov = 65
  resize()
})

let last = 0
renderer.setAnimationLoop(time => {
  const seconds = Math.max(0, Math.min((time - last) / 1000, 0.1))
  last = time
  boat.advance(seconds)
  updateLake(boat.distance)
  if (!renderer.xr.isPresenting) {
    distance.textContent = boat.distance.toFixed(0)
    speed.textContent = boat.speed.toFixed(1)
  }
  renderer.render(scene, camera)
})
