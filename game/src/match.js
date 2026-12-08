import {HALF_SECONDS,P,distance} from './config.js';
import {createPlayers,formation,movePlayer,lineUpForFullTime} from './players.js';
import {createBall,kickBall,updateBall} from './ball.js';
import {updateAI,passToRunner} from './ai.js';
export function createMatch(){const s={phase:'title',half:1,time:0,visualTime:0,phaseTime:0,score:[0,0],stats:[{shots:0,target:0,possession:0},{shots:0,target:0,possession:0}],players:createPlayers(),ball:createBall(),controlled:3,scorer:'',goalTeam:0,goalMinute:0,kickTeam:0};formation(s);return s;}
export function startKickoff(s,team,audio){formation(s,team);s.phase='kickoff';s.phaseTime=1.6;s.kickTeam=team;audio.whistle();}
export function scoreGoal(s,team,audio){s.score[team]++;s.goalTeam=team;s.scorer=s.ball.last?.team===team?s.ball.last.name:'Own goal';s.goalMinute=Math.max(1,Math.ceil(((s.half-1)*90+s.time)/2));s.phase='goal';s.phaseTime=4;s.ball.owner=null;s.ball.x=team?P.left-18:P.right+18;s.ball.y=Math.max(P.goalTop+12,Math.min(P.goalBottom-12,s.ball.y));s.ball.z=0;s.ball.vx=s.ball.vy=0;audio.cheer();}
export function updateMatch(s,input,dt,audio){
 s.visualTime+=dt;if(input.take('KeyM'))audio.mute();
 if(input.take('Enter')){if(s.phase==='title'||s.phase==='end'){Object.assign(s,createMatch());startKickoff(s,0,audio);}else if(s.phase==='half'){s.half=2;s.time=0;for(const p of s.players)p.stamina=Math.min(1,p.stamina+.3);startKickoff(s,1,audio);}}
 if(input.take('Escape')){if(s.phase==='play')s.phase='paused';else if(s.phase==='paused')s.phase='play';}
 if(s.phase==='kickoff'||s.phase==='goal'){s.phaseTime-=dt;if(s.phaseTime<=0){if(s.phase==='goal')startKickoff(s,1-s.goalTeam,audio);else s.phase='play';}input.clear();return;}
 if(s.phase!=='play'){input.clear();return;}
 s.time+=dt;if(s.time>=HALF_SECONDS){s.time=HALF_SECONDS;s.phase=s.half===1?'half':'end';if(s.phase==='end')lineUpForFullTime(s);audio.whistle();input.clear();return;}
 if(s.ball.owner)s.stats[s.ball.owner.team].possession+=dt;
 if(input.take('Tab')||input.take('Space')){const choices=s.players.filter(p=>p.team===0&&p.i!==0&&p!==s.players[s.controlled]).sort((a,b)=>distance(a,s.ball)-distance(b,s.ball));s.controlled=s.players.indexOf(choices[0]);}
 const p=s.players[s.controlled],d=input.direction();movePlayer(p,d.x,d.y,150,dt,input.held.has('ShiftLeft')||input.held.has('ShiftRight'));
 if(input.take('KeyX')&&s.ball.owner===p)passToRunner(s,p,audio);
 if(input.take('KeyZ')&&s.ball.owner===p){const aimY=P.cy+(d.y||Math.sin(p.y)*.3)*42;kickBall(s,p,{x:P.right+25,y:aimY},true,audio);}
 updateAI(s,dt,audio);updateBall(s,dt,t=>scoreGoal(s,t,audio),audio);
 // Sustained work reduces the recovery ceiling; half-time restores fresh legs.
 for(const player of s.players)if(player.i!==0)player.stamina=Math.min(player.stamina,1-(s.time+(s.half-1)*60)*.0036);
 input.clear();
}
