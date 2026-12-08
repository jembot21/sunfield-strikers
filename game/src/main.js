import {createInput} from './input.js';
import {createAudio} from './audio.js';
import {createMatch,updateMatch} from './match.js';
import {drawFrame} from './render.js';
import {createCrowd} from './crowd.js';
import {stageShot} from './shots.js';
import {ROUNDS} from './config.js';
const canvas=document.querySelector('canvas');canvas.width=1280;canvas.height=800;
const c=canvas.getContext('2d'),params=new URLSearchParams(location.search),seed=Number(params.get('seed')||1),s=createMatch(),audio=createAudio(),input=createInput(()=>audio.unlock()),crowd=createCrowd(seed);
// Read-only evidence contract for browser checks; never a second simulation.
Object.defineProperty(window,'__sunfield',{get:()=>JSON.parse(JSON.stringify(s))});
const shot=params.get('shot');
if(shot){stageShot(s,shot);drawFrame(c,s,crowd,seed);window.__shotReady=true;}
else{
 let last=performance.now(),acc=0,phase='';
 function frame(now){acc+=Math.min(.1,(now-last)/1000);last=now;while(acc>=1/60){updateMatch(s,input,1/60,audio);acc-=1/60;}drawFrame(c,s,crowd,seed);if(s.phase!==phase){phase=s.phase;document.querySelector('#status').textContent=`${phase}. Sunfield ${s.score[0]}, ${ROUNDS[s.round].opponent} ${s.score[1]}.`;}requestAnimationFrame(frame);}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&s.phase==='play')s.phase='paused';});requestAnimationFrame(frame);
}
