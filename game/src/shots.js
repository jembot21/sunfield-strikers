// Screenshot fixtures only set match state. Every pixel uses the live renderer.
export function stageShot(s,name){
 s.phase='kickoff';s.phaseTime=1.5;s.visualTime=2.2;
 if(name==='play'||name==='goal'){
 s.phase='play';s.time=72;s.score=[1,0];
 const positions=[[167,429],[496,275],[553,567],[745,476],[957,310],[1119,425],[870,259],[780,586],[930,436],[1030,553]];
 s.players.forEach((p,i)=>{[p.x,p.y]=positions[i];p.angle=p.team?Math.PI:0;p.vx=p.team?-45:65;p.vy=-20;p.stamina=.42+(i%3)*.16;});s.controlled=3;s.players[4].call=true;
 Object.assign(s.ball,{owner:null,x:850,y:392,z:0,vx:340,vy:-190});s.ball.trail=Array.from({length:13},(_,i)=>({x:850-i*7,y:392+i*4,z:0}));
 }
 if(name==='goal'){s.phase='goal';s.phaseTime=3;s.score=[2,0];s.scorer='Finch';s.goalTeam=0;s.goalMinute=38;s.time=76;s.players[1].x=350;s.players[4].x=1042;s.players[4].y=380;s.players[4].call=false;s.players[9].x=1062;s.players[9].y=540;s.players[5].dive=.4;s.players[5].angle=1;s.players[5].y=465;Object.assign(s.ball,{x:1171,y:416,z:0});s.ball.trail=Array.from({length:13},(_,i)=>({x:1171-i*7,y:416+i*.5,z:0}));}
 if(name==='end'){s.phase='end';s.half=2;s.time=90;s.score=[3,1];s.stats=[{shots:12,target:8,possession:104},{shots:7,target:4,possession:76}];s.ball.owner=null;s.players.forEach(p=>{p.x=p.team?995:285;p.y=290+p.i*67;p.stamina=.26;p.vx=p.vy=0;});}
}
