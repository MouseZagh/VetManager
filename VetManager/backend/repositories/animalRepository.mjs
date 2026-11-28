import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {dirname} from 'node:path';
export function createRepository(file){
 let queue=Promise.resolve();
 async function list(){try{return JSON.parse(await readFile(file,'utf8'));}catch(e){if(e.code==='ENOENT')return [];throw e;}}
 function change(fn){const run=async()=>{const {rows,result}=fn(await list());await mkdir(dirname(file),{recursive:true});await writeFile(file+'.tmp',JSON.stringify(rows,null,2));await rename(file+'.tmp',file);return result;};const task=queue.then(run,run);queue=task.catch(()=>{});return task;}
 return {list,change};
}
