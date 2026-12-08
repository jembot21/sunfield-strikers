export const W=1280,H=800;
export const P={left:132,right:1148,top:174,bottom:690,cy:432,goalTop:375,goalBottom:489};
export const HALF_SECONDS=90;
export const TEAMS=[{name:'SUNFIELD',short:'SUN',color:'#ffc544',dark:'#9b551d',names:['BAGAS','DIMAS','RIZKY','GALIH','RAKA'],ratings:[84,82,85,87,89]},{name:'NORTH END',short:'NOR',color:'#48d8c5',dark:'#12636a',names:['WARD','ELLIS','COLE','BLAKE','REID'],ratings:[81,79,82,83,85]}];
export const ROUNDS=[
 {round:'QUARTER-FINAL',opponent:'North End',short:'NOR',weather:'CLEAR NIGHT',names:['WARD','ELLIS','COLE','BLAKE','REID'],ratings:[81,79,82,83,85]},
 {round:'SEMI-FINAL',opponent:'Harbor City',short:'HAR',weather:'RAIN',names:['COSTA','SILVA','NUNES','ROCHA','LUIS'],ratings:[84,83,84,86,88]},
 {round:'FINAL',opponent:'Kingsway',short:'KIN',weather:'GOLDEN NIGHT',names:['HAYES','STONE','PRICE','GRANT','KING'],ratings:[87,85,87,89,91]}
];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function randomSeed(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
