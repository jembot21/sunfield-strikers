import assert from 'node:assert/strict';
import {createMatch,updateMatch,scoreGoal,finishMatch} from '../game/src/match.js';
import {kickBall,updateBall} from '../game/src/ball.js';
import {passToRunner,updateAI} from '../game/src/ai.js';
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
assert.equal(s.phase,'goal');assert.equal(s.score[0],1);assert.equal(s.scorer,'GALIH');
advance(s,keys,250);assert.equal(s.phase,'kickoff');assert.equal(s.ball.owner.team,1);
advance(s,keys,95);assert.equal(s.phase,'play');

const runner=s.players[2];runner.stamina=1;
for(let n=0;n<180;n++)movePlayer(runner,1,0,150,1/60,true);
assert.ok(runner.stamina<.4);

s.time=89.99;advance(s,keys,1);assert.equal(s.phase,'half');
const frozen=s.time;advance(s,keys,100);assert.equal(s.time,frozen);
keys.pressed.add('Enter');advance(s,keys,100);assert.equal(s.half,2);assert.equal(s.phase,'play');
s.score=[2,0];s.time=89.99;advance(s,keys,1);assert.equal(s.phase,'end');
assert.ok(s.players.every(p=>p.x===(p.team?995:285)));
keys.pressed.add('Enter');advance(s,keys,1);assert.equal(s.phase,'kickoff');assert.deepEqual(s.score,[0,0]);
assert.equal(s.round,1);assert.deepEqual(s.record,[1,0,0]);assert.equal(s.players[9].name,'LUIS');
assert.ok(events.includes('cheer')&&events.includes('whistle')&&events.includes('kick'));
console.log('PASS: kickoff, lead pass travel, rising shot, post rebound, goal/reset, stamina, half-time, full-time, replay, audio events.');

// Full unmodified-length match: the inactive human keeps possession initially;
// North End must still build an attack and finish after its own kickoff.
const full=createMatch(),idle=input();idle.pressed.add('Enter');
for(let n=0;n<15000&&full.phase!=='end';n++){
 if(full.phase==='half')idle.pressed.add('Enter');
 updateMatch(full,idle,1/60,audio);
 assert.ok(Number.isFinite(full.ball.x+full.ball.y));
 for(const p of full.players)assert.ok(Number.isFinite(p.x+p.y));
}
assert.equal(full.phase,'end',JSON.stringify({score:full.score,time:full.time,half:full.half,shots:full.stats.map(t=>t.shots),owner:full.ball.owner?.name}));assert.ok(full.stats[1].shots>0);
console.log(`PASS: complete two-half simulation; North End ${full.stats[1].shots} shots; score ${full.score.join('-')}.`);

// Charging must delay a shot until release, and materially change its speed.
function chargedShot(hold){const s=createMatch(),k=input();s.phase='play';s.players.slice(5).forEach(p=>{p.x=1100;p.y=600;});s.ball.owner=s.players[3];k.held.add('KeyZ');k.pressed.add('KeyZ');advance(s,k,hold);assert.equal(s.stats[0].shots,0);assert.ok(s.charge>0);k.held.delete('KeyZ');advance(s,k,1);assert.equal(s.stats[0].shots,1);assert.equal(s.charging,false);return s.ball.shotInfo;}
const tap=chargedShot(1),charged=chargedShot(50);assert.ok(charged.speed>tap.speed*1.6);assert.ok(charged.xg>0&&charged.xg<1);
const provenance=createMatch(),shooter=provenance.players[3];kickBall(provenance,shooter,{x:1150,y:432},true,audio);const originalSpeed=provenance.ball.shotInfo.speed;shooter.rating=99;kickBall(provenance,shooter,{x:1150,y:432},true,audio);assert.equal(provenance.ball.shotInfo.speed,originalSpeed);kickBall(provenance,shooter,{x:900,y:432},false,audio);assert.equal(provenance.ball.shotInfo,null);
const cup=createMatch(),cupKeys=input();
for(let round=0;round<3;round++){
 assert.equal(cup.round,round);cup.score=[3,1];finishMatch(cup);assert.equal(cup.record[0],round+1);
 cupKeys.pressed.add('Enter');advance(cup,cupKeys,1);
}
assert.equal(cup.phase,'champions');assert.deepEqual(cup.record,[3,0,0]);
const lost=createMatch(1,[1,0,0]);lost.score=[0,2];finishMatch(lost);cupKeys.pressed.add('Enter');advance(lost,cupKeys,1);assert.equal(lost.round,1);assert.deepEqual(lost.record,[1,0,1]);assert.equal(lost.score[0],0);
const tied=createMatch();tied.phase='play';tied.half=2;tied.time=89.99;advance(tied,cupKeys,1);assert.equal(tied.phase,'end');assert.equal(tied.record[1],1);cupKeys.pressed.add('Enter');advance(tied,cupKeys,1);assert.equal(tied.round,0);assert.equal(tied.phase,'kickoff');
const save=createMatch();Object.assign(save.ball,{owner:null,shot:true,x:save.players[0].x+8,y:save.players[0].y,z:1,vx:-300,vy:0,lock:0});updateBall(save,.001,()=>assert.fail('keeper should parry'),audio);assert.equal(save.stats[0].saves,1);assert.match(save.event,/SAVE!/);
const tackle=createMatch();tackle.players[8].x=tackle.players[3].x+15;tackle.players[8].y=tackle.players[3].y;updateAI(tackle,0,audio);assert.equal(tackle.stats[1].tackles,1);assert.equal(tackle.ball.owner.team,1);
const passing=createMatch();passToRunner(passing,passing.ball.owner,audio);assert.equal(passing.stats[0].passes,1);assert.ok(full.momentumHistory.length>10);assert.ok(full.stats[0].possession+full.stats[1].possession>100);
console.log('PASS: tap vs charge/release, 3-round cup, champions, retry record, drawn tie replay, save stats, live momentum and tackles.');
