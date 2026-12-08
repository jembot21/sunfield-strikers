import {P} from './config.js';
export function drawPitch(c){
 c.fillStyle='#153e35';c.fillRect(0,0,1280,800);
 // Warm concrete terraces and a deep green running apron.
 c.fillStyle='#294c42';c.fillRect(18,102,1244,644);c.fillStyle='#c4ad7a';c.fillRect(83,144,1114,576);c.fillStyle='#47794d';c.fillRect(96,154,1088,550);
 c.shadowColor='#082a2480';c.shadowBlur=17;c.fillStyle='#448c51';c.fillRect(P.left,P.top,1016,516);c.shadowBlur=0;
 for(let i=0;i<12;i++){c.fillStyle=i%2?'#509958':'#589f5d';c.fillRect(P.left+i*1016/12,P.top,1016/12,516);}
 // Fine, deterministic turf flecks stay quiet under the white markings.
 for(let i=0;i<1650;i++){const x=134+(i*193%1010),y=176+(i*137%510);c.fillStyle=i%2?'#ffffff08':'#143d2010';c.fillRect(x,y,2,2);}
 c.strokeStyle='#e4efc4';c.lineWidth=2.5;c.strokeRect(P.left,P.top,1016,516);c.beginPath();c.moveTo(640,174);c.lineTo(640,690);c.stroke();
 circle(c,640,432,72);dot(c,640,432,4);
 for(const side of [0,1]){c.save();if(side){c.translate(1280,0);c.scale(-1,1);}c.strokeRect(132,294,164,276);c.strokeRect(132,369,58,126);dot(c,246,432,3.5);c.beginPath();c.arc(246,432,72,-1.05,1.05);c.stroke();
 for(const [x,y,a] of [[132,174,0],[132,690,-Math.PI/2]]){c.beginPath();c.arc(x,y,17,a,a+Math.PI/2);c.stroke();}
 drawGoal(c);c.restore();}
 // Corner pennants and two technical areas.
 for(const x of [126,1154])for(const y of [168,696]){c.strokeStyle='#efdfb5';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-21);c.stroke();c.fillStyle='#ffd05a';c.beginPath();c.moveTo(x,y-21);c.lineTo(x+13,y-17);c.lineTo(x,y-12);c.fill();}
 c.strokeStyle='#efe3b380';c.lineWidth=1;c.strokeRect(437,700,130,14);c.strokeRect(713,700,130,14);
}
function circle(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();}
function dot(c,x,y,r){c.fillStyle='#e4efc4';c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function drawGoal(c){
 c.fillStyle='#153f3eaa';c.fillRect(91,375,41,114);c.strokeStyle='#c4e4d28c';c.lineWidth=1;
 for(let x=92;x<=132;x+=8){c.beginPath();c.moveTo(x,375);c.lineTo(x,489);c.stroke();}for(let y=375;y<=489;y+=9){c.beginPath();c.moveTo(91,y);c.lineTo(132,y);c.stroke();}
 c.strokeStyle='#9ebcaf';c.lineWidth=3;c.strokeRect(91,375,41,114);c.strokeStyle='#fff7d9';c.lineWidth=5;c.beginPath();c.moveTo(132,373);c.lineTo(132,491);c.stroke();c.fillStyle='#fff8de';for(const y of [375,489]){c.beginPath();c.arc(132,y,4,0,7);c.fill();}
}
