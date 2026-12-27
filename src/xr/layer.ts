// Both eyes are rendered offscreen and resolved before the final blit.
// Multisampling the destination alone cannot recover lost geometry coverage.
export function supportsRideMSAA(gl:WebGL2RenderingContext) {
  return [gl.RGBA8,gl.DEPTH_COMPONENT24].every(format=>
    gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)?.includes(4))
}

// Reduce per-eye pixel work on the Quest 2.
export async function createRideLayer(gl:WebGL2RenderingContext,session:XRSession) {
  await gl.makeXRCompatible()
  return new XRWebGLLayer(session,gl,{
    antialias:false,
    framebufferScaleFactor:/Quest 2\b/i.test(navigator.userAgent) ? .8 : 1,
  })
}
