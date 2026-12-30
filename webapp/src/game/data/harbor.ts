import market from './market.json';
import point from './point.json';
import freight from './freight.json';
import marina from './marinaDecks.json';
import marinaSolids from './marinaSolids.json';
import harbor from './harbor.json';
import quays from './quays.json';
import solids from './harborSolids.json';
export { harbor };

const footprint = [...harbor.decks, ...quays.land, ...marina, ...freight.land, ...point.land, ...market.land];
export function onMarina(x:number,z:number) {
  return z>=335 && x<=-357 && marina.some(([l,r,a,b])=>x>=l && x<=r && z>=a && z<=b);
}
export function quayRoad(x: number, z: number, margin = 0) {
  if(x<=-476+margin && z<=-104+margin && market.roads.some(([l,r,a,b])=>
    x>=l-margin && x<=r+margin && z>=a-margin && z<=b+margin))return true;
  if (x<=-545+margin && z>=-104-margin && z<=58+margin) {
    const radius=Math.hypot(x+563,z);
    if(radius<6-margin)return false;
    if(radius<=13.6+margin || point.roads.some(([l,r,a,b])=>x>=l-margin&&x<=r+margin&&z>=a-margin&&z<=b+margin))return true;
  }
  if (x<=-476+margin && z>=58-margin && z<=247+margin &&
      freight.roads.some(([l,r,a,b])=>x>=l-margin && x<=r+margin && z>=a-margin && z<=b+margin)) return true;
  if (z>=316-margin && z<=355+margin && x<=-330+margin) {
    if (x>=-490-margin && x<=-350+margin && Math.abs(z-350)<=5+margin) return true;
    if (z<=350 && (Math.abs(x+482)<=5+margin || Math.abs(x+410)<=5+margin)) return true;
    if (x>=-350 && z>=336 && Math.abs(Math.hypot(x+350,z-336)-14)<=5+margin) return true;
  }
  const u = Math.abs(z);
  return x <= -343 + margin && u >= 247 - margin && quays.roads.some(([l,r,a,b]) =>
    x >= l-margin && x <= r+margin && u >= a-margin && u <= b+margin);
}
export function quayName(x: number,z: number) {
  return x <= -343 && Math.abs(z) >= 210 && Math.abs(z) <= 336 &&
    (onHarborDeck(x,z) || quayRoad(x,z)) ? (z < 0 ? 'North Market' : 'Solana Quay') : '';
}
export function quayStreet(x: number,z: number) {
  const u = Math.abs(z);
  if (x > -405 || Math.abs(u-252) < 6) return z < 0 ? 'Market Street' : 'Solana Avenue';
  if (Math.abs(u-316) < 6) return 'Breakwater Lane';
  return x < -446 ? 'Wharf Road' : 'Arcade Street';
}

const [quay] = harbor.decks;
export function onHarborDeck(x: number, z: number): boolean {
  return x <= -357 && footprint.some(([l,r,a,b]) => x >= l && x <= r && z >= a && z <= b);
}

// Resolve sideways movement against the nearest edge, never snap back to land.
export function constrainHarbor(p: {x: number; z: number}, shore: number): void {
  if (p.x >= shore) return;
  if (onMarina(p.x,p.z) && p.x>=-509.5 && p.z<=397.5) return;
  const margin = 0.45;
  let bestX = shore, bestZ = p.z, distance = shore - p.x;
  for (const [l,r,a,b] of footprint) {
    // Overlap the inland end with its neighbor so the junction stays open.
    const x = Math.max(l+margin, Math.min(r+(r === quay[1] || r===-357 ? 5 : -margin), p.x));
    const joinsQuay = x >= quay[0]+margin && x <= quay[1]+margin;
    const low = joinsQuay && Math.abs(a) === 210 ? a-1 : a+margin;
    const high = joinsQuay && Math.abs(b) === 210 ? b+1 : b-margin;
    const z = Math.max(low, Math.min(high, p.z));
    const d = Math.hypot(x-p.x, z-p.z);
    if (d < distance) {
      distance = d;
      bestX = x;
      bestZ = z;
    }
  }
  p.x = bestX;
  p.z = bestZ;
}

export function drawHarbor(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  ctx.fillStyle = '#a99573';
  for (const [l,r,a,b] of footprint) ctx.fillRect(l,a,r-l+2,b-a);
  ctx.fillStyle = '#59636a';
  for (const [l,r,a,b] of quays.roads) {
    ctx.fillRect(l,a,r-l,b-a);
    ctx.fillRect(l,-b,r-l,b-a);
  }
  ctx.fillStyle = '#736457';
  for (const [cx,cz,w,d,h] of solids) {
    if (Math.abs(cz)>210 && h>6) ctx.fillRect(cx-w/2,cz-d/2,w,d);
  }
  ctx.fillStyle='#a77356';
  for(const [x,z,w,d] of market.solids)if(w>9&&d>7)ctx.fillRect(x-w/2,z-d/2,w,d);
  ctx.fillStyle='#228781';
  for(const x of [-604,-554])ctx.fillRect(x,-199,38,18);
  ctx.fillStyle='#a77356';
  for(const [x,z,w,d] of point.solids) if(w>7 && d>7)ctx.fillRect(x-w/2,z-d/2,w,d);
  for(const [x,z,w,d] of freight.solids) if(w>=6 && d>2)ctx.fillRect(x-w/2,z-d/2,w,d);
  ctx.fillStyle='#59636a';
  for(const [l,r,a,b] of market.roads)ctx.fillRect(l,a,r-l,b-a);
  for(const [l,r,a,b] of point.roads)ctx.fillRect(l,a,r-l,b-a);
  ctx.beginPath();ctx.arc(-563,0,13.6,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#67825b';ctx.beginPath();ctx.arc(-563,0,6,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#59636a';
  for(const [l,r,a,b] of freight.roads)ctx.fillRect(l,a,r-l,b-a);
  ctx.fillRect(-490,345,140,10);
  for(const x of [-482,-410])ctx.fillRect(x-5,316,10,34);
  ctx.beginPath();ctx.arc(-350,336,14,0,Math.PI/2);ctx.lineWidth=10;ctx.strokeStyle='#59636a';ctx.stroke();
  ctx.fillStyle='#b97454';
  for(const [x,z,w,d] of marinaSolids) if(w>10)ctx.fillRect(x-w/2,z-d/2,w,d);
  ctx.fillStyle='#d4b588';ctx.fillRect(-508,356,278,9);
  ctx.fillStyle = '#ffda83';
  ctx.beginPath();
  ctx.arc(harbor.beacon[0], harbor.beacon[1], 6, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();
}
