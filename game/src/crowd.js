import {randomSeed} from './config.js';
import {poly,project} from './pitch.js';
export function createCrowd(seed){
 const r=randomSeed(seed),fans=[],colors=['#e9bb66','#9cd3c5','#358c92','#bd8958','#647e9b','#dfd3ac'];
 for(let row=0;row<10;row++)for(let j=0;j<103;j++)fans.push({x:166+j*9.3,y:111+row*11.5,color:colors[Math.floor(r()*6)],phase:r()*7});
 for(const side of [0,1])for(let row=0;row<7;row++)for(let j=0;j<32;j++){const y=240+j*14,edge=235-(y-240)*.43;const x=side?1280-edge+row*16:edge-row*16;if(x<5||x>1275)continue;fans.push({x,y,color:colors[Math.floor(r()*6)],phase:r()*7,side:true});}
 for(let row=0;row<2;row++)for(let j=0;j<118;j++)fans.push({x:18+j*10.6,y:714+row*11,color:colors[Math.floor(r()*6)],phase:r()*7});return fans;
}
export function drawCrowd(c,fans,time,celebrate){
 c.fillStyle='#080f24';c.fillRect(0,0,1280,800);
 // Tiered bowl: the side terraces narrow towards the near corners.
 poly(c,[[130,102],[1150,102],[1068,235],[212,235]],'#152239');
 poly(c,[[0,175],[212,235],[18,707],[0,707]],'#152239');poly(c,[[1280,175],[1068,235],[1262,707],[1280,707]],'#152239');
 for(let row=0;row<10;row++){c.fillStyle=row%3===0?'#3a4860':'#25344b';c.fillRect(154,118+row*11.5,972,2);}
 for(const side of [0,1])for(let tier=0;tier<7;tier++){const x=235-tier*16,xx=18-tier*16;c.strokeStyle=tier%3===0?'#42536a':'#23354d';c.lineWidth=2;c.beginPath();c.moveTo(side?1280-x:x,235);c.lineTo(side?1280-xx:xx,707);c.stroke();}
 for(const y of [709,722,733]){c.fillStyle='#2c3d53';c.fillRect(0,y,1280,2);}
 for(const f of fans){
  if(f.side){const limit=235-(f.y-240)*.43;if(f.x<640&&f.x>limit||f.x>640&&f.x<1280-limit)continue;}
  const jump=Math.sin(time*(celebrate?14:2)+f.phase)*(celebrate?5:1);
  c.fillStyle='#060e1b';c.fillRect(f.x-2,f.y+2,6,6);c.fillStyle=f.color;c.fillRect(f.x-1.5,f.y-2+jump,3,5);c.fillStyle='#d5b695';c.fillRect(f.x-1,f.y-4+jump,2,2);
  if(celebrate){c.strokeStyle=f.color;c.lineWidth=1.3;c.beginPath();c.moveTo(f.x-4,f.y-4+jump);c.lineTo(f.x,f.y+jump);c.lineTo(f.x+4,f.y-5+jump);c.stroke();}
 }
 // Floodlight arrays and faint shafts cast over the far terraces.
 for(const x of [110,1170]){poly(c,[[x-30,104],[x+30,104],[x+(x<640?160:-160),317]],'#ffefbf05');c.fillStyle='#8598a4';c.fillRect(x-34,99,68,14);for(let i=0;i<8;i++){c.fillStyle='#fff3ca';c.fillRect(x-30+i*8,101,5,8);}}
}
export function drawBoards(c){
 const labels=['SUNFIELD STRIKERS','PASS · PRESS · SHOOT','FIVE-A-SIDE ★ NIGHT CUP','SUNFIELD STRIKERS'];
 for(let i=0;i<4;i++){const a=project(132+i*254,160),b=project(132+(i+1)*254-5,160);poly(c,[[a.x,a.y],[b.x,b.y],[b.x,b.y-17],[a.x,a.y-17]],i%2?'#122a3a':'#e3b04b');c.fillStyle=i%2?'#b7d6cd':'#172632';c.font='bold 10px Arial';c.textAlign='center';c.fillText(labels[i],(a.x+b.x)/2,a.y-5);}
 for(const side of [0,1]){const x=side?1170:110;const a=project(x,196),b=project(x,320);c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));c.fillStyle='#155359';c.fillRect(0,-11,Math.hypot(b.x-a.x,b.y-a.y),20);c.fillStyle='#e5e5bc';c.font='bold 9px Arial';c.textAlign='center';c.fillText('SUNFIELD STRIKERS',Math.hypot(b.x-a.x,b.y-a.y)/2,2);c.restore();}
 c.fillStyle='#172a3e';c.fillRect(280,701,720,21);c.fillStyle='#e8c57b';c.font='bold 10px Arial';c.textAlign='center';c.fillText('S U N F I E L D   C O M M O N     /     F I V E - A - S I D E   N I G H T   C U P',640,715);
}
export function drawConfetti(c,time,seed){const r=randomSeed(seed+90);for(let i=0;i<230;i++){const x=r()*1280,y=(r()*740+time*45)%740;c.save();c.translate(x,y);c.rotate(r()*7+time);c.fillStyle=['#ffe17b','#6ee5cd','#fff3ce','#f79c71'][i%4];c.fillRect(-2,-4,4,7);c.restore();}}
