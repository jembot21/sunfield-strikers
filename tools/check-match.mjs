import assert from 'node:assert/strict';
import {createMatch,updateMatch,scoreGoal} from '../game/src/match.js';
import {kickBall,updateBall} from '../game/src/ball.js';
import {passToRunner} from '../game/src/ai.js';
import {movePlayer} from '../game/src/players.js';
import {P} from '../game/src/config.js';

const events=[];
const audio=new Proxy({}, {get:(_,key)=>()=>events.push(key)});
function input(){const pressed=new Set();return{pressed,held:new Set(),take(key){const yes=pressed.has(key);pressed.delete(key);return yes;},clear(){pressed.clear();},direction:()=>({x:0,y:0})};}
function advance(s,i,n){for(let step=0;step<n;step++)updateMatch(s,i,1/60,audio);}

const s=createMatch(),keys=input();
keys.pressed.add('Enter');advance(s,keys,100);
assert.equal(s.phase,'play');assert.equal(s.players.length,10);
const carrier=s.ball.owner;
passToRunner(s,carrier,audio);
assert.equal(s.ball.owner,null);assert.ok(Math.hypot(s.ball.vx,s.ball.vy)>400);
const start={x:s.ball.x,y:s.ball.y};updateBall(s,1/60,()=>assert.fail('Pass cannot score at centre'),audio);
assert.ok(Math.hypot(s.ball.x-start.x,s.ball.y-start.y)>5);
assert.ok(s.ball.trail.length);

kickBall(s,carrier,{x:1150,y:432},true,audio);
updateBall(s,.1,()=>{},audio);
assert.ok(s.ball.z>0);assert.equal(s.stats[0].shots,1);assert.equal(s.stats[0].target,1);
Object.assign(s.ball,{owner:null,x:P.right-8,y:P.goalTop+1,vx:400,vy:0,z:0,lock:1});
updateBall(s,.005,()=>assert.fail('Post hit cannot score'),audio);assert.ok(s.ball.vx<0);

Object.assign(s.ball,{owner:null,last:carrier,x:P.right-1,y:432,vx:300,vy:0,z:0,lock:1});
updateBall(s,1/60,team=>scoreGoal(s,team,audio),audio);
assert.equal(s.phase,'goal');assert.equal(s.score[0],1);assert.equal(s.scorer,'Sol');
advance(s,keys,250);assert.equal(s.phase,'kickoff');assert.equal(s.ball.owner.team,1);
advance(s,keys,95);assert.equal(s.phase,'play');

const runner=s.players[2];runner.stamina=1;
for(let n=0;n<180;n++)movePlayer(runner,1,0,150,1/60,true);
assert.ok(runner.stamina<.4);

s.time=89.99;advance(s,keys,1);assert.equal(s.phase,'half');
const frozen=s.time;advance(s,keys,100);assert.equal(s.time,frozen);
keys.pressed.add('Enter');advance(s,keys,100);assert.equal(s.half,2);assert.equal(s.phase,'play');
s.time=89.99;advance(s,keys,1);assert.equal(s.phase,'end');
assert.ok(s.players.every(p=>p.x===(p.team?995:285)));
keys.pressed.add('Enter');advance(s,keys,1);assert.equal(s.phase,'kickoff');assert.deepEqual(s.score,[0,0]);
assert.ok(events.includes('cheer')&&events.includes('whistle')&&events.includes('kick'));
console.log('PASS: kickoff, lead pass travel, rising shot, post rebound, goal/reset, stamina, half-time, full-time, replay, audio events.');

// Full unmodified-length match: the inactive human keeps possession initially;
// Grove must still build an attack and finish after its own kickoff.
const full=createMatch(),idle=input();idle.pressed.add('Enter');
for(let n=0;n<15000&&full.phase!=='end';n++){
 if(full.phase==='half')idle.pressed.add('Enter');
 updateMatch(full,idle,1/60,audio);
 assert.ok(Number.isFinite(full.ball.x+full.ball.y));
 for(const p of full.players)assert.ok(Number.isFinite(p.x+p.y));
}
assert.equal(full.phase,'end');assert.ok(full.stats[1].shots>0);
console.log(`PASS: complete two-half simulation; Grove ${full.stats[1].shots} shots; score ${full.score.join('–')}.`);
