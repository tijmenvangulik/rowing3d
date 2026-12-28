// Makes the plugin file that Ergometer Space installs from the files in plugin/.
// vite.ergometer.config.ts adds it to the build as plugin/Rowing3dGame.json.
// The types are only checked when the source of Ergometer Space is next to this
// repository (or in the environment variable WEBAPP). GitHub builds without it.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import ts from 'typescript'

const source='plugin/Rowing3dGame.ts'
const options={target:ts.ScriptTarget.ES2015,module:ts.ModuleKind.None,types:[],lib:['lib.es2020.d.ts','lib.dom.d.ts'],skipLibCheck:true,noEmit:true}

function check(definitions) {
  // The app has its own copy of the standard lib files, for its code editor.
  const files=readdirSync(definitions).filter(f=>f.endsWith('.d.ts') && !f.startsWith('lib.')).map(f=>join(definitions,f))
  const program=ts.createProgram([...files,source],options)
  const file=program.getSourceFile(source)
  const errors=[...program.getSyntacticDiagnostics(file),...program.getSemanticDiagnostics(file)]
  if(errors.length) throw Error(ts.formatDiagnostics(errors,{getCanonicalFileName:f=>f,getCurrentDirectory:()=>'.',getNewLine:()=>'\n'}))
}

export function buildPlugin() {
  const definitions=join(resolve(process.env.WEBAPP??'../WebErgometer/WebApp'),'html/typescripts')
  if(existsSync(definitions)) check(definitions)
  else console.log('plugin: types not checked, '+definitions+' is missing')
  const typeScript=readFileSync(source,'utf8')
  const {outputText,diagnostics}=ts.transpileModule(typeScript,{compilerOptions:{target:options.target,module:options.module},reportDiagnostics:true})
  if(diagnostics?.length) throw Error(ts.flattenDiagnosticMessageText(diagnostics[0].messageText,'\n'))
  const info=JSON.parse(readFileSync('plugin/plugin.json','utf8'))
  return JSON.stringify({...info,script:outputText,styles:readFileSync('plugin/Rowing3dGame.css','utf8'),typeScript,html:''})
}
