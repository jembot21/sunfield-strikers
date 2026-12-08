import {HALF_SECONDS,P,ROUNDS,distance,clamp} from './config.js';
import {createPlayers,formation,movePlayer,lineUpForFullTime} from './players.js';
import {createBall,kickBall,updateBall} from './ball.js';
import {updateAI,passToRunner} from './ai.js';
const stats=()=>({shots:0,target:0,passes:0,possession:0,tackles:0,saves:0});
export function createMatch(round=0,record=[0,0,0]){
 const s={round,record:[...record],resultRecorded:false,phase:'title',half:1,time:0,visualTime:0,phaseTime:0,score:[0,0],stats:[stats(),stats()],players:createPlayers(),ball:createBall(),controlled:3,scorer:'',goalTeam:0,kickTeam:0,charge:0,charging:false,momentum:0,momentumTime:0,momentumHistory:[0],event:'KICK-OFF! · Three matches. One cup. Make the Common proud.',eventTime:4,replay:null};
 s.players.filter(p=>p.team).forEach(p=>{p.name=ROUNDS[round].names[p.i];p.rating=ROUNDS[round].ratings[p.i];});formation(s);return s;
}
export function announce(s,line){s.event=line;s.eventTime=3.5;}
export function startKickoff(s,team,audio){formation(s,team);s.charge=0;s.charging=false;s.phase='kickoff';s.phaseTime=1.6;s.kickTeam=team;audio.whistle();}
export function finishMatch(s){
 s.phase='end';s.charge=0;s.charging=false;lineUpForFullTime(s);
 if(!s.resultRecorded){s.record[s.score[0]>s.score[1]?0:s.score[0]===s.score[1]?1:2]++;s.resultRecorded=true;}
}
export function scoreGoal(s,team,audio){
 s.score[team]++;s.goalTeam=team;const scorer=s.ball.last?.team===team?s.ball.last:null;
 s.scorer=scorer?.name||'OWN GOAL';s.scorerNumber=scorer?.number||0;s.scorerRating=scorer?.rating||0;if(scorer)scorer.goals++;
 s.goalClock=Math.floor((s.half-1)*90+s.time);s.replay={name:s.scorer,speed:s.ball.shotInfo?.speed||48,xg:s.ball.shotInfo?.xg||.12};
 s.momentum=clamp(s.momentum+(team?-.6:.6),-1,1);announce(s,`GOAL! · ${s.scorer} lights up the Common!`);
 s.phase='goal';s.phaseTime=4;s.charging=false;s.charge=0;s.ball.owner=null;s.ball.x=team?P.left-18:P.right+18;s.ball.y=clamp(s.ball.y,P.goalTop+12,P.goalBottom-12);s.ball.z=0;s.ball.vx=s.ball.vy=0;audio.cheer();
}
export function updateMatch(s,input,dt,audio){
 s.visualTime+=dt;s.eventTime=Math.max(0,s.eventTime-dt);if(input.take('KeyM'))audio.mute();
 if(input.take('Enter')){
  if(s.phase==='title')startKickoff(s,0,audio);
  else if(s.phase==='end'){
   const won=s.score[0]>s.score[1];if(won&&s.round===2)s.phase='champions';
   else{Object.assign(s,createMatch(won?s.round+1:s.round,s.record));startKickoff(s,0,audio);}
  }else if(s.phase==='champions'){Object.assign(s,createMatch());startKickoff(s,0,audio);}
  else if(s.phase==='half'){s.half=2;s.time=0;for(const p of s.players)p.stamina=Math.min(1,p.stamina+.3);startKickoff(s,1,audio);}
 }
 if(input.take('Escape')){if(s.phase==='play')s.phase='paused';else if(s.phase==='paused')s.phase='play';}
 if(s.phase==='kickoff'||s.phase==='goal'){s.phaseTime-=dt;if(s.phaseTime<=0){if(s.phase==='goal')startKickoff(s,1-s.goalTeam,audio);else s.phase='play';}input.clear();return;}
 if(s.phase!=='play'){input.clear();return;}
 s.time+=dt;
 if(s.time>=HALF_SECONDS){s.time=HALF_SECONDS;if(s.half===1)s.phase='half';else finishMatch(s);audio.whistle();input.clear();return;}
 if(s.ball.owner){s.stats[s.ball.owner.team].possession+=dt;s.momentum=clamp(s.momentum+(s.ball.owner.team?-1:1)*dt*.035,-1,1);}
 s.momentum*=Math.exp(-dt*.055);s.momentumTime+=dt;if(s.momentumTime>=1){s.momentumTime-=1;s.momentumHistory.push(s.momentum);if(s.momentumHistory.length>80)s.momentumHistory.shift();}
 if(input.take('Tab')||input.take('Space')){const choices=s.players.filter(p=>p.team===0&&p.i!==0&&p!==s.players[s.controlled]).sort((a,b)=>distance(a,s.ball)-distance(b,s.ball));s.controlled=s.players.indexOf(choices[0]);}
 const p=s.players[s.controlled],d=input.direction();movePlayer(p,d.x,d.y,150,dt,input.held.has('ShiftLeft')||input.held.has('ShiftRight'));
 if(input.take('KeyX')&&s.ball.owner===p){passToRunner(s,p,audio);s.charging=false;s.charge=0;}
 if(input.take('KeyZ')&&s.ball.owner===p){s.charging=true;s.charge=.04;s.chargePlayer=p;}
 if(s.charging){
  if(s.ball.owner!==s.chargePlayer||p!==s.chargePlayer){s.charging=false;s.charge=0;}
  else if(input.held.has('KeyZ'))s.charge=clamp(s.charge+dt/.9,0,1);
  else{const aimY=P.cy+(d.y||Math.sin(p.y)*.3)*42;kickBall(s,p,{x:P.right+25,y:aimY},true,audio,s.charge);s.charging=false;s.charge=0;}
 }
 updateAI(s,dt,audio);updateBall(s,dt,t=>scoreGoal(s,t,audio),audio);
 for(const player of s.players)if(player.i!==0)player.stamina=Math.min(player.stamina,1-(s.time+(s.half-1)*60)*.0036);
 input.clear();
}
