// Vite supplies the deployment prefix. Node tests use the local root by default.
export function sitePath(path:string,base=import.meta.env?.BASE_URL??'/') {
  return base.replace(/\/$/,'')+'/'+path.replace(/^\//,'')
}
