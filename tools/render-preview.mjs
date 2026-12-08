// Browser-independent fallback for restricted hosts. Records actual Canvas calls
// for Cairo rasterization. This is a render preview, not browser verification.
import {writeFileSync,readFileSync,statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createMatch} from '../game/src/match.js';
import {stageShot} from '../game/src/shots.js';
import {drawFrame} from '../game/src/render.js';
import {createCrowd} from '../game/src/crowd.js';
const shots=JSON.parse(readFileSync('shots.json','utf8'));
if(process.argv.includes('--extras'))shots.push(...[{name:'rain',round:1,scene:'play'},{name:'final',round:2,scene:'start'},{name:'champions',round:2,scene:'end',phase:'champions'},{name:'title',round:0,scene:'start',phase:'title'}].map(s=>({...s,name:`/tmp/sunfield-${s.name}.jpg`,query:`?shot=${s.scene}`})));
for(const shot of shots){
 const operations=[];
 const c=new Proxy({}, {get:(_,key)=>(...args)=>operations.push([key,...args]),set:(_,key,value)=>{operations.push(['set',key,value]);return true;}});
 const s=createMatch(shot.round||0);stageShot(s,new URLSearchParams(shot.query).get('shot'));if(shot.phase)s.phase=shot.phase;
 drawFrame(c,s,createCrowd(1),1);
 const path=`/tmp/sunfield-${shot.name.split('/').pop()}.json`;writeFileSync(path,JSON.stringify(operations));
 const destination=shot.name.startsWith('/tmp/')?shot.name:`screenshots/${shot.name}`;
 const result=spawnSync('python3',['tools/raster-preview.py',path,destination],{stdio:'inherit'});
 if(result.status)process.exit(result.status);
 if(statSync(destination).size>262144)throw Error(`${destination} exceeds 256 KiB`);
}
