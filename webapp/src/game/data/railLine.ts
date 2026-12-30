import routes from './railLink.json';
export const stops=[
 {name:'Union',x:547,z:120,y:1.725},
 {name:'East Ridge',x:546,z:-312,y:0},
 {name:'Northgate Airport',x:285,z:-422,y:.064}
];
export function stationAt(x:number,z:number){
 return stops.findIndex(s=>Math.hypot(s.x-x,s.z-z)<5);
}
export function drawRail(ctx:CanvasRenderingContext2D,x:number,y:number,scale:number){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.strokeStyle='#f3bd52';ctx.lineWidth=2.6;
 for(const route of routes){
  ctx.beginPath();ctx.moveTo(route[0][0],198);
  for(const [a,b] of route)ctx.lineTo(a,b);
  ctx.stroke();
 }
 for(const stop of stops){
  ctx.fillStyle='#163542';ctx.beginPath();ctx.arc(stop.x,stop.z,6,0,Math.PI*2);ctx.fill();ctx.stroke();
  if(scale<1){ctx.font='bold '+(12/scale)+'px sans-serif';ctx.fillStyle='#fff2c8';ctx.fillText(stop.name,stop.x+10,stop.z-8)}
 }
 ctx.restore();
}
