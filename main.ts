import { buildDossier, type DossierError } from './vendor/makefun-game.ts';
import { readdir, lstat, readFile, mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = { text_max_bytes:163840, game_max_files:993, game_max_bytes:50331648,
  game_path_max_bytes:1000, index_html_max_bytes:1048576, dossier_max_bytes:1572864,
  screenshots:{min:3,max:4,max_bytes:262144,max_long_side:1280,min_short_side:480} };

async function validateGame() {
  let entries = 0, bytes = 0;
  async function walk(directory: string, relative = '') {
    for (const name of (await readdir(directory)).sort()) {
      const path = join(directory,name), rel = relative ? relative+'/'+name : name;
      const stat = await lstat(path); entries++;
      if (Buffer.byteLength(rel)>caps.game_path_max_bytes) throw new Error('Game path exceeds 1000 bytes: '+rel);
      if (stat.isDirectory()) await walk(path,rel);
      else if (stat.isFile()) {
        bytes += stat.size;
        if(stat.size>caps.game_max_bytes) throw new Error('Game file too large: '+rel);
      } else throw new Error('Game must contain regular files and directories: '+rel);
    }
  }
  await walk(join(root,'game'));
  const index = await lstat(join(root,'game/index.html'));
  if(!index.isFile()||index.size>caps.index_html_max_bytes) throw new Error('game/index.html missing or oversized');
  if(entries>caps.game_max_files||bytes>caps.game_max_bytes) throw new Error('Game exceeds file or byte cap');
  return {entries,bytes};
}

async function validateScreenshots() {
  const names = (await readdir(join(root,'screenshots'))).filter(n=>!n.startsWith('.')).sort();
  if(names.length<3||names.length>4) throw new Error('Expected 3 or 4 screenshots');
  for(const name of names) {
    if(!/^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$/.test(name)) throw new Error('Invalid screenshot filename: '+name);
    const path=join(root,'screenshots',name),stat=await lstat(path);
    if(!stat.isFile()||stat.size>262144) throw new Error('Screenshot must be a regular file <=256 KiB: '+name);
    const data=await readFile(path);
    const png=data.length>=33&&data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&data.subarray(-12).equals(Buffer.from([0,0,0,0,73,69,78,68,174,66,96,130]));
    const jpeg=data.length>=4&&data[0]===255&&data[1]===216&&data[data.length-2]===255&&data[data.length-1]===217;
    if(!png&&!jpeg) throw new Error('Not a whole PNG/JPEG: '+name);
  }
  return names.length;
}

try {
  if(output===root||output.startsWith(join(root,'game')+'/')||output===join(root,'game')||output===join(root,'screenshots')) throw new Error('Output must not overwrite entry sources');
  const game=await validateGame(), shots=await validateScreenshots();
  await mkdir(output,{recursive:true});
  await rm(join(output,'game'),{recursive:true,force:true});
  await rm(join(output,'screenshots'),{recursive:true,force:true});
  await cp(join(root,'game'),join(output,'game'),{recursive:true});
  await cp(join(root,'screenshots'),join(output,'screenshots'),{recursive:true});
  const dossier=await buildDossier(output,caps);
  if(dossier.length>1572864) throw new Error('Dossier exceeds 1.5 MiB');
  await writeFile(join(output,'dossier.json'),dossier);
  console.log('Staged '+game.entries+' game entries / '+game.bytes+' bytes, '+shots+' screenshots, dossier '+dossier.length+' bytes');
} catch(error) {
  const failure = error as DossierError;
  console.error('Entry validation failed: '+(failure instanceof Error ? failure.message : String(failure)));
  process.exitCode=1;
}
