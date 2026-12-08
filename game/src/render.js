import {TEAMS,ROUNDS,P,randomSeed} from './config.js';
import {drawPitch,drawGoals,project} from './pitch.js';
import {drawCrowd,drawBoards,drawConfetti} from './crowd.js';
import {drawPlayer} from './players.js';
import {drawBall} from './ball.js';
const amber='#ffd16a',teal='#69d9c6',muted='#99acba',white='#f4f1dc';
const weatherRandom=randomSeed(94),rain=Array.from({length:180},()=>({x:weatherRandom()*1280,y:weatherRandom()*735,length:6+weatherRandom()*6}));
export function text(c,str,x,y,size=16,color=white,weight='600',align='center'){c.fillStyle=color;c.font=`${weight} ${size}px Arial`;c.textAlign=align;c.fillText(str,x,y);}
export function panel(c,x,y,w,h,color='#0c172bea'){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.strokeStyle='#61748366';c.lineWidth=1;c.stroke();}
export function drawCrest(c,x,y,team,size=24){c.save();c.translate(x,y);c.fillStyle=TEAMS[team].color;c.strokeStyle='#f7e5ad';c.lineWidth=2;c.beginPath();c.moveTo(-size,-size);c.lineTo(size,-size);c.lineTo(size*.85,size*.45);c.lineTo(0,size);c.lineTo(-size*.85,size*.45);c.closePath();c.fill();c.stroke();text(c,team?'N':'S',0,size*.35,size*1.2,'#142b35','900');c.restore();}
const clock=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`;
function graph(c,s,x,y,w,h,label=true){
 if(label)text(c,'MATCH MOMENTUM',x,y-9,10,muted,'700','left');
 panel(c,x,y,w,h,'#0a172bdb');c.strokeStyle='#62728566';c.lineWidth=1;c.beginPath();c.moveTo(x+6,y+h/2);c.lineTo(x+w-6,y+h/2);c.stroke();
 const values=s.momentumHistory.length>1?s.momentumHistory:[0,0];c.strokeStyle=amber;c.lineWidth=2;c.beginPath();values.forEach((v,i)=>{const px=x+7+i/(values.length-1)*(w-14),py=y+h/2-v*(h/2-5);i?c.lineTo(px,py):c.moveTo(px,py);});c.stroke();
}
function radar(c,s){
 const x=1042,y=562,w=210,h=138;text(c,'LIVE RADAR',x+w,y-9,10,'#d5e1d9','700','right');panel(c,x-5,y-5,w+10,h+10,'#071d26d9');c.strokeStyle='#a2bfb2';c.lineWidth=1;c.strokeRect(x,y,w,h);c.strokeRect(x,y+48,25,42);c.strokeRect(x+w-25,y+48,25,42);c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.stroke();c.beginPath();c.ellipse(x+w/2,y+h/2,23,23,0,0,7);c.stroke();
 for(const p of [...s.players,s.ball]){const px=x+(p.x-P.left)/1016*w,py=y+(p.y-P.top)/516*h,ball=p===s.ball;c.fillStyle=ball?'#fff9dc':p.team?teal:amber;c.beginPath();c.arc(px,py,ball?2.8:3.6,0,7);c.fill();if(p===s.players[s.controlled]){c.strokeStyle='#fff3bc';c.beginPath();c.arc(px,py,7,0,7);c.stroke();}}
}
function hud(c,s){
 const r=ROUNDS[s.round];c.fillStyle='#080f24f5';c.fillRect(0,0,1280,98);c.fillStyle=amber;c.fillRect(24,20,3,54);
 text(c,'SUNFIELD',40,44,26,amber,'900','left');text(c,'S T R I K E R S',41,65,13,white,'700','left');text(c,'THE COMMON  /  NIGHT CUP',41,83,9,muted,'600','left');
 panel(c,292,18,430,60,'#18283a');panel(c,292,18,79,60,'#f1bd55');text(c,'SUN',331,56,23,'#152333','900');text(c,`${s.score[0]}  -  ${s.score[1]}`,455,58,33,white,'900');panel(c,535,18,79,60,'#267d7a');text(c,r.short,574,56,23,white,'900');text(c,clock((s.half-1)*90+s.time),668,46,24,amber,'800');text(c,`${s.half===1?'1ST':'2ND'} HALF`,668,65,9,muted);
 panel(c,764,20,492,32,'#162334');text(c,`CUP RUN · ${r.round} · ${s.record.join('-')} W-D-L · ${r.weather}`,1010,41,11,amber,'700');text(c,`SUNFIELD vs ${r.opponent.toUpperCase()}  /  FIVE-A-SIDE`,1254,78,10,muted,'600','right');
 graph(c,s,1007,136,245,47);radar(c,s);
 c.fillStyle='#080f24';c.fillRect(0,735,1280,65);
 for(const [i,label,value,color] of [[0,'SPRINT STAMINA',s.players[s.controlled].stamina,'#b7e584'],[1,'SHOT POWER',s.charge,amber]]){const y=752+i*28;text(c,label,24,y,9,muted,'700','left');panel(c,24,y+5,218,9,'#1b293c');c.fillStyle=color;c.beginPath();c.roundRect(25,y+6,Math.max(1,216*value),7,3);c.fill();}
 text(c,'WASD / ARROWS  MOVE   ·   SHIFT  SPRINT',1252,756,10,white,'600','right');text(c,'X  PASS   ·   HOLD Z / RELEASE  SHOOT',1252,775,10,amber,'700','right');text(c,'TAB / SPACE  SWITCH   ·   ESC  PAUSE   ·   M  SOUND',1252,793,9,muted,'600','right');
 const message=s.eventTime>0?s.event:s.ball.owner?`${s.ball.owner.name} IN POSSESSION · Find the runner. Trust the pass.`:'LOOSE BALL · Win it back. Keep the Common singing.';
 panel(c,280,746,676,39,'#15283b');text(c,message,618,771,12,white,'600');
}
function chips(c,s,y){
 ROUNDS.forEach((r,i)=>{const x=378+i*180,active=i===s.round;panel(c,x,y,164,48,active?'#72562c':'#152439');text(c,r.round,x+82,y+17,10,active?amber:muted,'800');text(c,r.opponent.toUpperCase(),x+82,y+35,11,active?white:muted);if(i<2)text(c,'>',x+172,y+30,14,amber);});
}
function endPanel(c,s,half=false){
 const r=ROUNDS[s.round],won=s.score[0]>s.score[1];c.fillStyle='#050b1e9c';c.fillRect(0,98,1280,637);panel(c,278,115,724,602,'#0a1429f8');
 text(c,half?'HALF TIME · SUNFIELD COMMON':'FULL TIME · SUNFIELD NIGHT CUP',640,149,11,muted,'700');
 text(c,`SUN ${s.score[0]}`,505,216,48,amber,'900');text(c,'-',640,216,36,muted);text(c,`${s.score[1]} ${r.short}`,778,216,48,teal,'900');
 text(c,half?'Fresh legs. Same ambition.':won?`${r.round} WON - ${r.opponent} beaten!`:s.score[0]===s.score[1]?'Level at full time. Replay the tie.':`${r.opponent} take the tie. Come back stronger.`,640,255,22,white,'800');
 const total=s.stats[0].possession+s.stats[1].possession||1,poss=Math.round(s.stats[0].possession/total*100);
 text(c,'SUNFIELD',425,291,10,amber);text(c,r.opponent.toUpperCase(),855,291,10,teal);
 [['SHOTS',s.stats[0].shots,s.stats[1].shots],['PASSES',s.stats[0].passes,s.stats[1].passes],['POSSESSION %',poss,100-poss],['TACKLES WON',s.stats[0].tackles,s.stats[1].tackles],['SAVES',s.stats[0].saves,s.stats[1].saves]].forEach(([label,a,b],i)=>{const y=320+i*30;c.fillStyle=i%2?'#15243b':'#101e33';c.fillRect(344,y-20,592,27);text(c,String(a),425,y,17,amber);text(c,label,640,y-2,10,muted,'700');text(c,String(b),855,y,17,teal);});
 graph(c,s,397,484,486,48);text(c,'SUNFIELD',397,547,8,amber,'600','left');text(c,'LAST 80 SECONDS',883,547,8,muted,'600','right');
 const motm=[...s.players].sort((a,b)=>b.goals-a.goals||b.rating-a.rating)[0];text(c,`★ MAN OF THE MATCH · ${motm.number} ${motm.name} · ${motm.goals?`${motm.goals} GOALS`:'RELENTLESS WORK RATE'}`,640,574,13,amber,'800');chips(c,s,592);
 const next=s.round<2?ROUNDS[s.round+1]:null;text(c,half?'PRESS ENTER · SECOND HALF':won?next?`PRESS ENTER · ${next.round} vs ${next.opponent.toUpperCase()}`:'PRESS ENTER · LIFT THE CUP':'PRESS ENTER · RETRY THIS MATCH',640,680,15,white,'800');
}
function nameplate(c,p){const q=project(p.x,p.y);const label=`${p.number} ${p.name} · ${p.rating}`,w=label.length*7.2+22;panel(c,q.x-w/2,q.y-66*q.scale,w,24,'#091d2bea');text(c,label,q.x,q.y-49*q.scale,12,p.team?teal:amber,'800');}
export function drawFrame(c,s,crowd,seed){
 drawCrowd(c,crowd,s.visualTime,s.phase==='goal'||s.phase==='champions');drawPitch(c,s);drawBoards(c);
 for(const p of [...s.players].sort((a,b)=>a.y-b.y)){const q=project(p.x,p.y);c.save();c.translate(q.x,q.y);c.scale(q.scale,q.scale);c.translate(-p.x,-p.y);drawPlayer(c,p,s.players[s.controlled]===p,s.visualTime);c.restore();}
 const b=s.ball;const pb=project(b.x,b.y);c.save();c.translate(pb.x,pb.y);c.scale(pb.scale,pb.scale);c.translate(-b.x,-b.y);drawBall(c,{...b,trail:[]});c.restore();
 // Trails are projected individually; no affine approximation across the pitch.
 for(let i=b.trail.length-1;i>=0;i--){const t=b.trail[i],p=project(t.x,t.y,t.z);c.fillStyle=`rgba(255,240,166,${(1-i/13)*.22})`;c.beginPath();c.arc(p.x,p.y,Math.max(1,4-i*.2),0,7);c.fill();}
 drawGoals(c);nameplate(c,s.players[s.controlled]);if(b.owner&&b.owner!==s.players[s.controlled])nameplate(c,b.owner);
 if(s.round===1){c.strokeStyle='#cce9ff66';c.lineWidth=1;for(const drop of rain){const x=(drop.x-s.visualTime*90%1280+1280)%1280,y=(drop.y+s.visualTime*320)%735;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+drop.length);c.stroke();}}
 // Subtle edge falloff kept clear of the match HUD.
 for(let i=0;i<7;i++){c.strokeStyle='#02081606';c.lineWidth=9;c.strokeRect(i*7,98+i*5,1280-i*14,635-i*10);}
 if(s.phase==='goal'||s.phase==='champions')drawConfetti(c,s.visualTime,seed);hud(c,s);
 if(s.phase==='kickoff'){panel(c,471,267,338,28);text(c,`${ROUNDS[s.round].round} · KICK-OFF`,640,286,11,amber,'800');}
 if(s.phase==='goal'){
  panel(c,720,188,532,30,'#bc8130f5');text(c,`REPLAY · ${s.replay.name} · ${s.replay.speed} KM/H · xG ${s.replay.xg.toFixed(2)}`,986,209,14,'#101e30','800');
  text(c,'GOAL!',644,420,106,'#523922','900');text(c,'GOAL!',640,414,106,white,'900');
  panel(c,330,444,620,42,'#0c172be8');text(c,`${s.scorerNumber} ${s.scorer} · ${s.scorerRating} · SUN ${s.score[0]} - ${s.score[1]} ${ROUNDS[s.round].short} · ${clock(s.goalClock)}`,640,471,19,amber,'800');
 }
 if(s.phase==='title'){
  panel(c,340,283,600,330,'#09172af5');text(c,'SUNFIELD',640,351,54,amber,'900');text(c,'S T R I K E R S',640,390,27,white,'800');text(c,'THREE MATCHES. ONE COMMON DREAM.',640,429,13,muted);chips(c,s,449);text(c,'Hold Z to build power. Release to finish.',640,533,15,white);text(c,'PRESS ENTER · START YOUR CUP RUN',640,579,18,amber,'800');
 }
 if(s.phase==='end'||s.phase==='half')endPanel(c,s,s.phase==='half');
 if(s.phase==='champions'){
  panel(c,305,224,670,405,'#0a172af5');text(c,'★',640,307,64,amber);text(c,'CUP CHAMPIONS',640,367,44,amber,'900');text(c,'SUNFIELD STRIKERS',640,413,27,white,'900');text(c,'The Common has its heroes. Three ties, one unforgettable run.',640,457,15,muted);chips(c,s,482);text(c,'PRESS ENTER · A NEW CUP RUN',640,589,17,amber,'800');
 }
 if(s.phase==='paused'){panel(c,435,334,410,132);text(c,'MATCH PAUSED',640,386,27,amber,'800');text(c,'ESC · BACK TO THE COMMON',640,429,14,white);}
}
