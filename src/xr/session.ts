import type { WebXRManager } from 'three'

export async function setupVR(manager: WebXRManager, stroke: () => void) {
  manager.enabled = true
  manager.setReferenceSpaceType('local')
  const button = document.querySelector<HTMLButtonElement>('#vr')!
  const hint = document.querySelector('#hint')!
  const xr = navigator.xr
  if (!xr || !await xr.isSessionSupported('immersive-vr').catch(() => false)) return

  hint.textContent = 'In VR, press either trigger to row'
  button.hidden = false
  button.onclick = async () => {
    button.disabled = true
    let session: XRSession | undefined
    try {
      session = await xr.requestSession('immersive-vr')
      session.addEventListener('select', stroke)
      session.addEventListener('end', () => { button.disabled = false })
      await manager.setSession(session)
    } catch (error) {
      console.error(error)
      button.disabled = false
      hint.textContent = 'Couldn’t start VR. Check headset permissions and retry.'
      await session?.end().catch(() => {})
    }
  }
}
