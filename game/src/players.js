import {P,TEAMS,clamp} from './config.js';
export function createPlayers(){return TEAMS.flatMap((t,team)=>t.names.map((name,i)=>({team,i,name,rating:t.ratings[i],number:[1,4,6,8,9][i],goals:0,x:0,y:0,vx:0,vy:0,angle:team?Math.PI:0,stamina:1,cooldown:0,dive:0,call:false})));}
export function formation(s,kickTeam=0){
 const points=[[168,432],[376,310],[370,553],[584,432],[507,610]];
 for(const p of s.players){const [x,y]=points[p.i];p.x=p.team?1280-x:x;p.y=y;p.vx=p.vy=0;p.angle=p.team?Math.PI:0;}
 const k=s.players.find(p=>p.team===kickTeam&&p.i===3);k.x=640+(kickTeam?20:-20);k.y=432;s.controlled=3;s.ball.x=640;s.ball.y=432;s.ball.owner=k;s.ball.vx=s.ball.vy=s.ball.z=s.ball.vz=0;s.ball.trail=[];s.ball.shot=false;s.ball.shotInfo=null;s.ball.last=null;
}
export function lineUpForFullTime(s){
 s.ball.owner=null;s.ball.x=640;s.ball.y=432;s.ball.z=0;s.ball.trail=[];
 for(const p of s.players){p.x=p.team?995:285;p.y=290+p.i*67;p.vx=p.vy=0;p.call=false;p.dive=0;}
}
export function movePlayer(p,x,y,speed,dt,sprint=false){
 const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}const moving=l>.05;
 p.stamina=clamp(p.stamina+(sprint&&moving?-.22:.065)*dt,0,1);
 const pace=speed*(.76+.24*p.stamina)*(sprint&&p.stamina>.05?1.45:1);
 p.vx=x*pace;p.vy=y*pace;p.x=clamp(p.x+p.vx*dt,P.left+13,P.right-13);p.y=clamp(p.y+p.vy*dt,P.top+15,P.bottom-15);
 if(moving)p.angle=Math.atan2(y,x);p.cooldown=Math.max(0,p.cooldown-dt);p.dive=Math.max(0,p.dive-dt);
}
export function drawPlayer(c,p,controlled,time){
 const kit=TEAMS[p.team],bob=Math.sin(time*11+p.i)*Math.min(2,Math.hypot(p.vx,p.vy)/80);
 c.save();c.translate(p.x,p.y);c.fillStyle='#123e2e66';c.beginPath();c.ellipse(3,9,15,7,0,0,7);c.fill();
 if(controlled){c.strokeStyle='#fff4a4';c.lineWidth=3;c.beginPath();c.ellipse(0,6,23,14,0,0,7);c.stroke();c.fillStyle='#ffe178';c.beginPath();c.moveTo(-6,-46);c.lineTo(6,-46);c.lineTo(0,-38);c.fill();}
 if(p.dive)c.rotate(Math.sin(p.angle)*.65);
 c.translate(0,bob);c.strokeStyle='#132d36';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-5,4);c.lineTo(-7,13+Math.sin(time*12)*2);c.moveTo(5,4);c.lineTo(7,13-Math.sin(time*12)*2);c.stroke();
 c.strokeStyle='#ddac7c';c.lineWidth=5;c.beginPath();c.moveTo(-10,-12);c.lineTo(-15,-3);c.moveTo(10,-12);c.lineTo(15,-3);c.stroke();
 c.fillStyle=p.i===0?(p.team?'#ce8dce':'#88b1ef'):kit.color;c.strokeStyle=kit.dark;c.lineWidth=2;c.beginPath();c.roundRect(-11,-20,22,27,5);c.fill();c.stroke();c.fillStyle='#ffffff80';c.fillRect(-9,-18,4,22);
 c.fillStyle='#142f36';c.font='bold 14px Arial';c.textAlign='center';c.fillText(p.number,1,0);
 c.fillStyle='#e9b98b';c.beginPath();c.arc(0,-25,8,0,7);c.fill();c.fillStyle=['#342e29','#63432f','#332c26','#573c2e','#312e28'][p.i];c.beginPath();c.arc(0,-28,7,Math.PI,Math.PI*2);c.fill();
 c.strokeStyle='#fff9d9';c.lineWidth=2;c.beginPath();c.moveTo(Math.cos(p.angle)*17,Math.sin(p.angle)*17-8);c.lineTo(Math.cos(p.angle)*24,Math.sin(p.angle)*24-8);c.stroke();
 if(controlled||p.stamina<.4){c.fillStyle='#163e38';c.fillRect(-19,-38,38,4);c.fillStyle=p.stamina>.3?'#d9ed8c':'#ff9971';c.fillRect(-19,-38,38*p.stamina,4);}
 if(p.call){c.fillStyle='#fff4ce';c.font='bold 11px Arial';c.fillText('HERE!',0,-48);}
 c.restore();
}
