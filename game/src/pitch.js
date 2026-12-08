import {P} from './config.js';
// One projection for every ground point. Simulation and collisions stay in v1 space.
export function project(x,y,z=0){const t=(y-P.top)/(P.bottom-P.top),scale=.76+.4*t;return{x:640+(x-640)*scale,y:250+440*t-z*scale,scale};}
export function poly(c,points,fill,stroke){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.stroke();}}
function ground(c,points,fill,stroke){poly(c,points.map(([x,y])=>{const p=project(x,y);return[p.x,p.y];}),fill,stroke);}
function line(c,points){c.beginPath();points.forEach(([x,y],i)=>{const p=project(x,y);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);});c.stroke();}
function arc(c,x,y,r,start=0,end=Math.PI*2){line(c,Array.from({length:65},(_,i)=>[x+Math.cos(start+(end-start)*i/64)*r,y+Math.sin(start+(end-start)*i/64)*r]));}
export function drawPitch(c,s){
 ground(c,[[100,155],[1180,155],[1180,720],[100,720]],'#0b292d');
 for(let i=0;i<14;i++){const x=P.left+i*1016/14;ground(c,[[x,P.top],[x+1016/14,P.top],[x+1016/14,P.bottom],[x,P.bottom]],s.round===1?(i%2?'#205c49':'#286b53'):(i%2?'#246b49':'#2b7850'));}
 // Soft overlapping warm pools, not flat daytime ambient light.
 for(const [x,y] of [[390,350],[890,350],[500,555],[830,565]])for(let i=16;i>0;i--){const p=project(x,y);c.fillStyle=s.round===1?'#9ac9de02':s.round===2?'#ffe3a304':'#ffecb403';c.beginPath();c.ellipse(p.x,p.y,40+i*13,25+i*6,0,0,7);c.fill();}
 for(let i=0;i<950;i++){const p=project(134+i*193%1010,176+i*137%510);c.fillStyle=i%2?'#ffffff06':'#051e200c';c.fillRect(p.x,p.y,1.5,1);}
 c.strokeStyle='#d0e8c9';c.lineWidth=2.2;
 ground(c,[[132,174],[1148,174],[1148,690],[132,690]],null,'#d0e8c9');line(c,[[640,174],[640,690]]);arc(c,640,432,72);
 for(const side of [0,1]){const xx=x=>side?1280-x:x;
  line(c,[[xx(132),294],[xx(296),294],[xx(296),570],[xx(132),570]]);line(c,[[xx(132),369],[xx(190),369],[xx(190),495],[xx(132),495]]);
  arc(c,xx(246),432,72,side?Math.PI-1.05:-1.05,side?Math.PI+1.05:1.05);
  for(const [x,y] of [[xx(246),432],[640,432]]){const p=project(x,y);c.fillStyle='#e0eacd';c.beginPath();c.arc(p.x,p.y,3,0,7);c.fill();}
 }
 // Four corner flags sit exactly on the projected pitch corners.
 for(const x of [132,1148])for(const y of [174,690]){const p=project(x,y);c.strokeStyle='#d5dfd5';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-23);c.stroke();poly(c,[[p.x,p.y-23],[p.x+12,p.y-19],[p.x,p.y-14]],'#ffc544');}
}
export function drawGoals(c){
 for(const side of [0,1]){const x=side?1148:132,back=x+(side?39:-39),a=project(x,375),b=project(x,489),d=project(back,375),e=project(back,489),height=37;
  poly(c,[[a.x,a.y],[b.x,b.y],[e.x,e.y-height],[d.x,d.y-height]],'#def2e71c');
  poly(c,[[a.x,a.y-height],[b.x,b.y-height],[e.x,e.y-height],[d.x,d.y-height]],'#d9fff01d');
  c.strokeStyle='#b9dfd68c';c.lineWidth=.8;
  for(let i=0;i<=10;i++){const t=i/10,front=project(x,375+114*t),rear=project(back,375+114*t);c.beginPath();c.moveTo(front.x,front.y-height);c.lineTo(rear.x,rear.y-height);c.lineTo(rear.x,rear.y);c.stroke();}
  for(let i=0;i<=6;i++){const h=height*i/6;c.beginPath();c.moveTo(d.x,d.y-h);c.lineTo(e.x,e.y-h);c.stroke();}
  c.strokeStyle='#e3f5e9';c.lineWidth=3;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x,a.y-height);c.lineTo(b.x,b.y-height);c.lineTo(b.x,b.y);c.stroke();
  c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y-height);c.lineTo(d.x,d.y-height);c.lineTo(e.x,e.y-height);c.lineTo(b.x,b.y-height);c.stroke();
 }
}
