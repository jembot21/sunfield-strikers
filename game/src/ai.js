import {P,clamp,distance} from './config.js';
import {movePlayer} from './players.js';
import {kickBall} from './ball.js';
export function bestPass(s,p){return s.players.filter(q=>q.team===p.team&&q!==p&&q.i!==0).map(q=>({q,value:(q.x-p.x)*(p.team?-1:1)*.35-distance(q,p)*.12+Math.min(...s.players.filter(o=>o.team!==p.team).map(o=>distance(o,q)))*.7})).sort((a,b)=>b.value-a.value)[0]?.q;}
export function passToRunner(s,p,audio){const q=bestPass(s,p);if(q)kickBall(s,p,{x:q.x+q.vx*.3,y:q.y+q.vy*.3},false,audio);}
export function updateAI(s,dt,audio){
 const b=s.ball,owner=b.owner;
 for(const p of s.players){if(p.team===0&&s.players[s.controlled]===p)continue;p.call=false;const dir=p.team?-1:1;
 let tx=p.x,ty=p.y,pace=102,sprint=false;
 if(p.i===0){tx=p.team?P.right-23:P.left+23;ty=clamp(P.cy+(b.y-P.cy)*.42,P.goalTop+12,P.goalBottom-12);if(owner===p&&p.cooldown===0)passToRunner(s,p,audio);pace=b.shot?235:125;}
 else if(owner===p){tx=p.x+dir*90;ty=clamp(p.y+(P.cy-p.y)*.2,P.top+35,P.bottom-35);pace=115;const goal=p.team?P.left:P.right;if(Math.abs(goal-p.x)<275&&p.cooldown===0){kickBall(s,p,{x:goal+dir*20,y:P.cy+Math.sin(s.time*4)*38},true,audio);}else if(p.cooldown===0&&(Math.min(...s.players.filter(o=>o.team!==p.team).map(o=>distance(o,p)))<65||Math.sin(s.time+p.i)>.96)){passToRunner(s,p,audio);}}
 else{
 const mates=s.players.filter(q=>q.team===p.team&&q.i!==0),nearest=[...mates].sort((a,c)=>distance(a,b)-distance(c,b))[0];
 if((!owner||owner.team!==p.team)&&p===nearest){tx=b.x+b.vx*.12;ty=b.y+b.vy*.12;pace=130;sprint=distance(p,b)>95;}
 else if(owner&&owner.team===p.team){tx=clamp(owner.x+dir*(p.i===3?165:70+35*p.i),P.left+75,P.right-75);ty=[0,255,596,405,560][p.i]+Math.sin(s.time*.8+p.i)*24;p.call=distance(p,owner)>100&&distance(p,owner)<350;pace=115;}
 else{const mark=s.players.filter(q=>q.team!==p.team&&q.i!==0)[p.i-1];tx=mark.x-dir*55;ty=mark.y+(P.cy-mark.y)*.15;pace=108;}}
 const dx=tx-p.x,dy=ty-p.y,l=Math.hypot(dx,dy);movePlayer(p,l>6?dx/l:0,l>6?dy/l:0,pace*(p.team?1+s.round*.055:1),dt,sprint&&p.stamina>.25);
 }
 if(owner&&b.owner===owner&&owner.cooldown===0){const tackler=s.players.find(p=>p.team!==owner.team&&p.i!==0&&distance(p,owner)<23);if(tackler){s.stats[tackler.team].tackles++;s.momentum=Math.max(-1,Math.min(1,s.momentum+(tackler.team?-.1:.1)));b.owner=tackler;b.last=tackler;tackler.cooldown=.6;if(tackler.team===0)s.controlled=s.players.indexOf(tackler);audio.pass();}}
}
