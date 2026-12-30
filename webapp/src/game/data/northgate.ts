import summitRoute from './summitRoute.json';
export function drawNorthgate(ctx: CanvasRenderingContext2D, x:number, y:number, scale:number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  ctx.fillStyle='#556657';
  ctx.fillRect(-350,-655,680,225);
  ctx.fillStyle='#89949c';
  for (const [a,b,w,d] of [
    [-37,-443,14,100],[-137,-446,182,16],[-183,-442,50,8],[-312,-515,144,45],
    [-39,-545,18,25],[124,-543,156,52],[-150,-522,240,45],[-309,-559,578,16],[-320,-621,600,42],
  ]) ctx.fillRect(a,b,w,d);
  for (const a of [-301,-30,261]) ctx.fillRect(a-8,-600,16,58);
  ctx.fillStyle='#e0e5dc';
  for(let a=-300;a<260;a+=30) ctx.fillRect(a,-601,16,2);
  for(const [a,b,w,d] of [[-76,-477,92,26],[54,-476,12,12],[134,-536,62,42],[209,-536,62,42],[-261,-476,42,42]])
    ctx.fillRect(a,b,w,d);
  ctx.fillStyle='#89949c';
  ctx.fillRect(540,-514,12,152);
  for(const s of [-1,1]){
    ctx.fillRect(455,-442.5+s*76,182,9);
    for(const t of [-1,1]){
      ctx.strokeStyle='#89949c';
      ctx.lineWidth=7;
      ctx.beginPath();
      ctx.moveTo(546+t*102,-438+s*8);
      ctx.bezierCurveTo(546+t*72,-438+s*8,546+t*40,-438+s*35,546+t*10,-438+s*35);
      ctx.stroke();
      for(let j=0;j<4;j++) for(const f of [-1,1])
        ctx.fillRect(540+t*(20+18*j),-442.5+s*76+f*16.5,12,9);
    }
    ctx.beginPath();
    ctx.arc(546,-438+s*35,13,0,2*Math.PI);
    ctx.fill();
  }
  ctx.fillRect(42,-448,618,20);
  ctx.beginPath();
  ctx.arc(660,-438,15,0,2*Math.PI);
  ctx.fill();
  ctx.fillStyle='#e0e5dc';
  ctx.fillRect(52,-439,590,2);
  ctx.beginPath();
  for(const p of summitRoute) ctx.lineTo(p.x,p.z);
  ctx.lineWidth=9;
  ctx.strokeStyle='#89949c';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(720,-470,16,0,2*Math.PI);
  ctx.fill();
  ctx.strokeStyle='#89949c';
  ctx.lineWidth=10;
  ctx.beginPath();
  ctx.moveTo(455,-362);ctx.lineTo(446,-362);ctx.lineTo(446,-110);
  ctx.bezierCurveTo(446,-88,490,-67,490,-45);
  ctx.lineTo(490,211);ctx.lineTo(649,211);ctx.lineTo(649,-76);
  ctx.lineTo(720,-76);ctx.lineTo(720,164);ctx.lineTo(649,164);
  ctx.moveTo(422,-168);ctx.lineTo(446,-168);
  ctx.moveTo(448,0);ctx.lineTo(533,0);ctx.lineTo(533,174);ctx.lineTo(490,174);
  ctx.moveTo(649,-13);ctx.lineTo(720,-13);
  ctx.stroke();
  ctx.fillStyle='#dcc7a4';ctx.fillRect(506,98,18,44);
  ctx.fillRect(659,9,32,56);ctx.fillRect(659,81,32,66);
  ctx.fillStyle='#e4e1cd';
  for(const a of [537,579])ctx.fillRect(a,40,14,140);
  ctx.fillStyle='#504843';
  for(const a of [556,574])ctx.fillRect(a-1,-99,2,297);
  for(let j=0;j<5;j++)ctx.fillRect(604+j*7,-43+j*26,2,232-j*26);
  ctx.fillStyle='#89949c';
  ctx.fillRect(343,329,313,14);ctx.fillRect(450,246,205,12);
  for(const a of [490,569,649]) ctx.fillRect(a-5,a===569?252:211,10,a===569?84:125);
  ctx.fillStyle='#e5c59c';ctx.fillRect(-230,349,560,14);
  ctx.fillRect(53,363,14,29);ctx.fillRect(50,392,20,108);
  ctx.fillStyle='#2f918e';ctx.fillRect(-230,349,560,4);
  ctx.beginPath();ctx.arc(60,486,6,0,Math.PI*2);ctx.fill();
  ctx.restore();
}

