export function createInput(unlock){
 const held=new Set(),pressed=new Set();
 window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab','Space'].includes(e.code))e.preventDefault();unlock();if(!held.has(e.code))pressed.add(e.code);held.add(e.code);});
 window.addEventListener('keyup',e=>held.delete(e.code));
 window.addEventListener('blur',()=>held.clear());
 return {held,take(code){const yes=pressed.has(code);pressed.delete(code);return yes;},clear(){pressed.clear();},direction(){let x=Number(held.has('ArrowRight')||held.has('KeyD'))-Number(held.has('ArrowLeft')||held.has('KeyA'));let y=Number(held.has('ArrowDown')||held.has('KeyS'))-Number(held.has('ArrowUp')||held.has('KeyW'));const l=Math.hypot(x,y)||1;return{x:x/l,y:y/l};}};
}
