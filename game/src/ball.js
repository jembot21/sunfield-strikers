import {P,distance} from './config.js';
export function createBall(){return {x:640,y:432,vx:0,vy:0,z:0,vz:0,owner:null,last:null,lock:0,trail:[],shot:false};}
export function kickBall(s,p,target,shot,audio){const b=s.ball,dx=target.x-p.x,dy=target.y-p.y,l=Math.hypot(dx,dy)||1;b.x=p.x+dx/l*21;b.y=p.y+dy/l*21;b.owner=null;b.last=p;b.lock=.23;b.vx=dx/l*(shot?650:445);b.vy=dy/l*(shot?650:445);b.z=shot?2:0;b.vz=shot?135:0;b.shot=shot;p.cooldown=.65;b.trail=[];if(shot){s.stats[p.team].shots++;if(target.y>P.goalTop&&target.y<P.goalBottom)s.stats[p.team].target++;audio.kick();}else audio.pass();}
export function updateBall(s,dt,onGoal,audio){
 const b=s.ball;b.lock=Math.max(0,b.lock-dt);
 if(b.owner){const p=b.owner;b.x=p.x+Math.cos(p.angle)*19;b.y=p.y+Math.sin(p.angle)*19;b.z=0;b.trail=[];return;}
 b.trail.unshift({x:b.x,y:b.y,z:b.z});if(b.trail.length>13)b.trail.pop();b.x+=b.vx*dt;b.y+=b.vy*dt;b.z=Math.max(0,b.z+b.vz*dt);b.vz-=340*dt;if(b.z===0&&b.vz<0)b.vz=0;const drag=Math.exp(-(b.z>0?.18:.72)*dt);b.vx*=drag;b.vy*=drag;
 for(const x of [P.left,P.right])for(const y of [P.goalTop,P.goalBottom]){const d=Math.hypot(b.x-x,b.y-y);if(d<12){const nx=(b.x-x)/(d||1),ny=(b.y-y)/(d||1),dot=b.vx*nx+b.vy*ny;b.vx-=1.8*dot*nx;b.vy-=1.8*dot*ny;b.x=x+nx*13;b.y=y+ny*13;audio.kick();}}
 if(b.x<P.left||b.x>P.right){if(b.y>P.goalTop+5&&b.y<P.goalBottom-5&&b.z<48){onGoal(b.x>P.right?0:1);return;}b.x=Math.max(P.left+3,Math.min(P.right-3,b.x));b.vx*=-.65;}
 if(b.y<P.top+5||b.y>P.bottom-5){b.y=Math.max(P.top+5,Math.min(P.bottom-5,b.y));b.vy*=-.7;}
 for(const p of s.players){if(b.lock>0||distance(p,b)>(p.i===0?22:19))continue;if(p.i===0&&b.shot&&b.z<44){p.dive=.5;p.angle=Math.atan2(b.vy,b.vx);b.vx*=-.48;b.vy+=(p.y-b.y)*5;b.vz=35;b.lock=.4;b.shot=false;audio.pass();break;}if(b.z<13&&p.cooldown===0){b.owner=p;b.last=p;b.shot=false;if(p.team===0)s.controlled=s.players.indexOf(p);break;}}
}
export function drawBall(c,b){
 for(let i=b.trail.length-1;i>=0;i--){const t=b.trail[i];c.fillStyle=`rgba(255,248,188,${(1-i/13)*.24})`;c.beginPath();c.arc(t.x,t.y-t.z,Math.max(2,7-i*.3),0,7);c.fill();}
 c.fillStyle='#15382a77';c.beginPath();c.ellipse(b.x+3,b.y+5,Math.max(3,8-b.z*.08),Math.max(2,4-b.z*.025),0,0,7);c.fill();
 const r=7+b.z*.055;c.save();c.translate(b.x,b.y-b.z);c.rotate(b.x*.05);c.fillStyle='#fffdf1';c.strokeStyle='#263e38';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke();c.fillStyle='#263e38';c.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5;c.lineTo(Math.cos(a)*r*.44,Math.sin(a)*r*.44);}c.fill();for(let i=0;i<3;i++){const a=i*2.1;c.fillRect(Math.cos(a)*r*.8-1,Math.sin(a)*r*.8-1,3,3);}c.restore();
}
