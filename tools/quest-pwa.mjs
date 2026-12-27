// Use Meta's supported Bubblewrap CLI. Keep generated Android files and keys outside Git.
import {mkdirSync,readFileSync,writeFileSync,existsSync,statSync} from 'node:fs'
import {resolve,join,isAbsolute,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'

export function invocation(command,{directory,repository,javaHome,androidHome}) {
  if(!['init','build','install'].includes(command))throw Error('Use init, build, install or help')
  if(!directory||!isAbsolute(directory))throw Error('Set QUEST_PWA_DIR to an absolute private directory outside Git')
  const root=resolve(directory),repo=resolve(repository)
  if(root==='/'||root===repo||root.startsWith(repo+'/')||repo.startsWith(root+'/'))
    throw Error('Keep the package workspace and signing keys outside the repository')
  if(!javaHome||!androidHome)throw Error('Run inside nix-shell tools/quest-shell.nix')
  const project=join(root,'android'),config=join(root,'bubblewrap-config.json')
  const args=['exec','--yes','--package=@meta-quest/bubblewrap-cli@1.24.1','--','bubblewrap',command,'--config',config]
  if(command==='init')args.push('--manifest=https://traverseda.github.io/rowing/manifest.webmanifest','--metaquest','--directory',project)
  return {root,project,config,args,jdkPath:javaHome,androidSdkPath:androidHome}
}

function main() {
  const command=process.argv[2]??'help'
  if(command==='help'||command==='--help') {
    console.log('Quest PWA packaging: npm run quest:pwa -- init|build|install\nRun inside nix-shell tools/quest-shell.nix.\nSet QUEST_PWA_DIR to a private persistent directory outside Git.\nInit prompts for immersive mode, package ID and signing settings. Leave billing disabled.\nWebsite ownership verification and physical headset testing remain separate steps.')
    return
  }
  const repository=resolve(dirname(fileURLToPath(import.meta.url)),'..')
  const call=invocation(command,{directory:process.env.QUEST_PWA_DIR,repository,javaHome:process.env.JAVA_HOME,androidHome:process.env.ANDROID_HOME})
  mkdirSync(call.root,{recursive:true,mode:0o700})
  if(statSync(call.root).mode&0o077)throw Error('QUEST_PWA_DIR must have private permissions: chmod 700 that directory')
  mkdirSync(call.project,{recursive:true,mode:0o700})
  const manifest=join(call.project,'twa-manifest.json')
  if(command==='init'&&existsSync(manifest))throw Error('The project already exists. Keep its signing key and use build.')
  if(command!=='init') {
    if(!existsSync(manifest))throw Error('Run init before building or installing')
    const settings=JSON.parse(readFileSync(manifest,'utf8'))
    if(!settings.isMetaQuest||settings.horizonOSAppMode!=='immersive')throw Error('The prototype must use Meta Quest immersive mode')
    if(settings.features?.horizonBilling?.enabled)throw Error('Billing is outside this prototype')
  }
  writeFileSync(call.config,JSON.stringify({jdkPath:call.jdkPath,androidSdkPath:call.androidSdkPath},null,2)+'\n',{mode:0o600})
  const result=spawnSync('npm',call.args,{cwd:call.project,stdio:'inherit'})
  if(result.error)throw result.error
  process.exitCode=result.status??1
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {main()}catch(error){console.error(error.message);process.exitCode=1}
}
