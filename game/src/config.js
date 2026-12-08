export const W=1280,H=800;
export const P={left:132,right:1148,top:174,bottom:690,cy:432,goalTop:375,goalBottom:489};
export const HALF_SECONDS=90;
export const TEAMS=[{name:'SUNFIELD',short:'SUN',color:'#ffc544',dark:'#9b551d',names:['Moss','Vale','Reed','Sol','Finch']},{name:'GROVE',short:'GRO',color:'#48d8c5',dark:'#12636a',names:['Fern','Ash','Brook','Holt','Wren']}];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function randomSeed(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
