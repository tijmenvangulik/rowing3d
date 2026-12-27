type ImmersiveSupport={isSessionSupported(mode:XRSessionMode):Promise<boolean>}

// Meta treats launching an installed immersive PWA as the user activation.
// Ordinary browser pages must still wait for the Enter VR button.
export async function startInstalledXR(
  installed:boolean,
  xr:ImmersiveSupport|undefined,
  start:()=>Promise<void>,
  report:(error:unknown)=>void,
) {
  if(!installed||!xr)return false
  try {
    if(!await xr.isSessionSupported('immersive-vr'))return false
    await start()
    return true
  } catch(error) {
    report(error)
    return false
  }
}
