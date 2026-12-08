// Deterministic state fixtures only: the live renderer draws every pixel.
export function stageShot(s,name){
 s.phase='kickoff';s.phaseTime=1.5;s.visualTime=2.2;
 if(name==='play'||name==='goal'){
  s.phase='play';s.time=72;s.score=[1,0];s.charge=.76;s.charging=true;s.event='SHOT! · RAKA winds up. A gap opens at the far post.';s.eventTime=3;
  const positions=[[167,429],[496,275],[553,567],[745,476],[957,392],[1119,425],[870,259],[780,586],[930,476],[1030,553]];
  s.players.forEach((p,i)=>{[p.x,p.y]=positions[i];p.angle=p.team?Math.PI:0;p.vx=p.team?-45:65;p.vy=-20;p.stamina=.42+(i%3)*.16;});s.controlled=4;s.ball.owner=s.players[4];Object.assign(s.ball,{x:978,y:389,z:0,vx:0,vy:0});
  s.momentumHistory=Array.from({length:65},(_,i)=>.15+Math.sin(i*.24)*.28+Math.cos(i*.61)*.12+i*.003);
 }
 if(name==='goal'){
  s.phase='goal';s.phaseTime=3;s.charging=false;s.charge=0;s.score=[2,0];s.scorer='RAKA';s.scorerNumber=9;s.scorerRating=89;s.goalTeam=0;s.goalClock=76;s.time=76;s.replay={name:'RAKA',speed:108,xg:.41};s.event='GOAL! · RAKA lights up the Common. The amber end erupts!';
  s.players[4].goals=2;s.players[4].x=1042;s.players[4].y=430;s.players[9].x=1062;s.players[9].y=540;s.players[5].dive=.4;s.players[5].angle=1;s.players[5].y=465;Object.assign(s.ball,{owner:null,x:1171,y:416,z:0});s.ball.trail=Array.from({length:13},(_,i)=>({x:1171-i*7,y:416+i*.5,z:0}));
 }
 if(name==='end'){
  s.phase='end';s.half=2;s.time=90;s.score=[3,1];s.record=[1,0,0];s.resultRecorded=true;s.players[4].goals=2;s.event='FULL TIME · The Common roars. Two ties from the trophy.';
  s.stats=[{shots:12,target:8,passes:84,possession:104,tackles:9,saves:3},{shots:7,target:4,passes:71,possession:76,tackles:6,saves:5}];
  s.momentumHistory=Array.from({length:70},(_,i)=>Math.sin(i*.21)*.38+Math.cos(i*.47)*.15+i*.004);s.ball.owner=null;
  s.players.forEach(p=>{p.x=p.team?995:285;p.y=290+p.i*67;p.stamina=.26;p.vx=p.vy=0;});
 }
}
