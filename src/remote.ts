export function sceneURL(path:string) {
  const url=new URL(path,'https://z.noclip.website/')
  if(url.origin!=='https://z.noclip.website') throw Error('Unexpected scene asset host')
  return url.href
}
