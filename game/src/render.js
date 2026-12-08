import {TEAMS} from './config.js';
import {drawPitch} from './pitch.js';
import {drawCrowd,drawConfetti} from './crowd.js';
import {drawPlayer} from './players.js';
import {drawBall} from './ball.js';
export function text(c,str,x,y,size=16,color='#f5efd6',weight='600',align='center'){c.fillStyle=color;c.font=`${weight} ${size}px ${size>38?'Georgia':'Arial'}`;c.textAlign=align;c.fillText(str,x,y);}
export function panel(c,x,y,w,h,color='#112f2f'){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,12);c.fill();}
export function drawCrest(c,x,y,team,size=24){c.save();c.translate(x,y);c.fillStyle=TEAMS[team].color;c.strokeStyle='#f7e5ad';c.lineWidth=2;c.beginPath();c.moveTo(-size,-size);c.lineTo(size,-size);c.lineTo(size*.85,size*.45);c.lineTo(0,size);c.lineTo(-size*.85,size*.45);c.closePath();c.fill();c.stroke();c.strokeStyle=TEAMS[team].dark;c.fillStyle=TEAMS[team].dark;c.lineWidth=3;if(!team){c.beginPath();c.arc(0,-2,size*.34,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*size*.46,Math.sin(a)*size*.46-2);c.lineTo(Math.cos(a)*size*.67,Math.sin(a)*size*.67-2);c.stroke();}}else{c.beginPath();c.moveTo(0,-size*.7);c.lineTo(size*.6,size*.35);c.lineTo(-size*.6,size*.35);c.fill();c.fillRect(-2,0,4,size*.65);}c.restore();}
function clock(s){const n=Math.floor(s.time+(s.half-1)*90);return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;}
function drawHUD(c,s){
 c.fillStyle='#102f2d';c.fillRect(0,0,1280,99);c.fillStyle='#d8b96c';c.fillRect(0,96,1280,3);
 text(c,'SUNFIELD',35,35,23,'#f8df9f','800','left');text(c,'S T R I K E R S',36,58,12,'#9eaf93','600','left');text(c,'5v5  /  COMMON GROUND CUP',36,80,9,'#9eaf93','600','left');
 panel(c,354,16,572,65,'#21443e');c.fillStyle='#ffc544';c.fillRect(354,27,4,43);c.fillStyle='#48d8c5';c.fillRect(922,27,4,43);
 drawCrest(c,389,48,0,18);drawCrest(c,891,48,1,18);text(c,'SUN',444,57,24,'#ffce64','800');text(c,'GRO',836,57,24,'#65ddc8','800');text(c,`${s.score[0]}  –  ${s.score[1]}`,640,59,40,'#fff5da','700');
 text(c,clock(s),1022,49,29,'#fff3cc','700');text(c,`${s.half===1?'1ST':'2ND'} HALF  /  90 SEC`,1022,72,10,'#9fb9a4');text(c,'● LIVE',1215,39,11,'#e2c875');text(c,'SUN →',1215,64,12,'#f4ce72');
 c.fillStyle='#102f2d';c.fillRect(0,767,1280,33);text(c,'MOVE  WASD / ↑↓←→',37,789,11,'#e5e4c8','600','left');text(c,'X  PASS',300,789,11,'#ffcf65');text(c,'Z  SHOOT',432,789,11,'#ffcf65');text(c,'SHIFT  SPRINT',600,789,11);text(c,'TAB / SPACE  SWITCH',816,789,11);text(c,'ESC  PAUSE    M  SOUND',1083,789,11,'#a5c1af');
}
function drawEnd(c,s,half=false){
 panel(c,383,220,514,398,'#102f2df5');c.strokeStyle='#d7b96d';c.lineWidth=1;c.strokeRect(397,234,486,370);
 text(c,half?'THE BREAK':'COMMON GROUND CUP',640,261,12,'#d9c58c');text(c,half?'Half-time':'Full-time',640,307,42);
 drawCrest(c,457,360,0,31);drawCrest(c,823,360,1,31);text(c,`${s.score[0]}  –  ${s.score[1]}`,640,382,62,'#ffe1a0');text(c,'SUNFIELD',463,416,13,'#ffcf65');text(c,'GROVE',817,416,13,'#65ddc8');
 const total=s.stats[0].possession+s.stats[1].possession||1,poss=Math.round(s.stats[0].possession/total*100);
 const rows=[['SHOTS',s.stats[0].shots,s.stats[1].shots],['ON TARGET',s.stats[0].target,s.stats[1].target],['POSSESSION',`${poss}%`,`${100-poss}%`]];
 rows.forEach(([label,a,b],i)=>{const y=453+i*37;c.fillStyle=i%2?'#23463e':'#1b3b35';c.fillRect(419,y-21,442,31);text(c,String(a),465,y,19,'#ffdb83');text(c,label,640,y-1,11,'#b5c8b1');text(c,String(b),815,y,19,'#71dfc7');});
 text(c,half?'PRESS ENTER  ·  SECOND HALF':'PRESS ENTER TO PLAY AGAIN',640,593,13,'#f9e6aa');
}
export function drawFrame(c,s,crowd,seed){
 drawPitch(c);drawCrowd(c,crowd,s.visualTime,s.phase==='goal');
 for(const p of [...s.players].sort((a,b)=>a.y-b.y))drawPlayer(c,p,s.players[s.controlled]===p,s.visualTime);
 drawBall(c,s.ball);
 if(s.phase==='goal')drawConfetti(c,s.visualTime,seed);
 drawHUD(c,s);
 if(s.phase==='kickoff'){panel(c,483,196,314,42,'#123b32e8');text(c,'KICK OFF  /  MAKE YOUR MOVE',640,223,13,'#ffe4a1');text(c,'SUNFIELD COMMON',640,663,15,'#d0e2ac80');}
 if(s.phase==='play'){panel(c,473,705,334,21,'#173e32');text(c,s.ball.owner?`${TEAMS[s.ball.owner.team].name} IN POSSESSION  ·  ${s.ball.owner.name.toUpperCase()}`:'FIND THE RUNNER  ·  KEEP IT MOVING',640,720,10,'#dddfb0');}
 if(s.phase==='goal'){
 panel(c,427,205,426,151,'#123b32f5');text(c,'S U N F I E L D   S T R I K E R S',640,231,10,'#bdd1ae');text(c,'GOAL!',640,295,66,'#ffd16a','900');text(c,`${s.scorer.toUpperCase()}  ${s.goalMinute}′  /  ${TEAMS[s.goalTeam].name}`,640,331,16);text(c,'THE COMMON COMES ALIVE',640,659,15,'#fff0b9');
 }
 if(s.phase==='title'){
 c.fillStyle='#102d2b80';c.fillRect(0,99,1280,668);panel(c,333,224,614,403,'#123733f5');text(c,'FIVE A SIDE. ALL HEART.',640,264,13,'#cdbd89');text(c,'Sunfield',640,330,65,'#ffe0a0');text(c,'S T R I K E R S',640,374,31,'#fff6da','800');drawCrest(c,423,327,0,39);drawCrest(c,857,327,1,39);text(c,'SUNFIELD  vs  GROVE',640,418,16,'#bad3b8');text(c,'Shape a move. Find the run. Light up the Common.',640,454,16,'#d8e0c6','400');text(c,'WASD / Arrows  move     Shift  sprint     Tab / Space  switch',640,494,13);text(c,'X  lead pass     Z  rising shot     Esc  pause     M  sound',640,520,13);panel(c,491,549,298,49,'#ffce65');text(c,'PRESS ENTER TO PLAY',640,579,16,'#173b31','800');
 }
 if(s.phase==='end'||s.phase==='half')drawEnd(c,s,s.phase==='half');
 if(s.phase==='paused'){panel(c,440,341,400,135,'#103530f5');text(c,'Paused',640,393,42);text(c,'ESC TO RETURN TO THE COMMON',640,440,13,'#dfce9d');}
}
