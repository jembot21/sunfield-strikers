// Browser-independent fallback for restricted hosts. Records actual Canvas calls
// for Cairo rasterization. This is a render preview, not browser verification.
import {writeFileSync,readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createMatch} from '../game/src/match.js';
import {stageShot} from '../game/src/shots.js';
import {drawFrame} from '../game/src/render.js';
import {createCrowd} from '../game/src/crowd.js';
for(const shot of JSON.parse(readFileSync('shots.json','utf8'))){
 const operations=[];
 const c=new Proxy({}, {get:(_,key)=>(...args)=>operations.push([key,...args]),set:(_,key,value)=>{operations.push(['set',key,value]);return true;}});
 const s=createMatch();stageShot(s,new URLSearchParams(shot.query).get('shot'));
 drawFrame(c,s,createCrowd(1),1);
 const path=`/tmp/sunfield-${shot.name}.json`;writeFileSync(path,JSON.stringify(operations));
 const result=spawnSync('python3',['tools/raster-preview.py',path,`screenshots/${shot.name}`],{stdio:'inherit'});
 if(result.status)process.exit(result.status);
}
