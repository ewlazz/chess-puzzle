/* Exact KQ v K distances (plies + 1; zero means no forced mate).
   Squares are a1=0..h8=63. Only the defending king can capture. */
"use strict";
const files=Array.from({length:64},(_,s)=>s&7), ranks=files.map((_,s)=>s>>3);
const near=(a,b)=>Math.max(Math.abs(files[a]-files[b]),Math.abs(ranks[a]-ranks[b]))<=1;
const king=files.map((_,s)=>files.flatMap((__,t)=>s!==t&&near(s,t)?[t]:[]));
const rays=files.map((_,s)=>[-1,0,1].flatMap(df=>[-1,0,1].flatMap(dr=>{
  if(!df&&!dr)return [];
  const ray=[];
  for(let f=files[s]+df,r=ranks[s]+dr;f>=0&&f<8&&r>=0&&r<8;f+=df,r+=dr)ray.push(r*8+f);
  return [ray];
})));
const end=(4**9)*2, distance=new Uint8Array(end), left=new Uint8Array(end>>1), queue=new Uint32Array(end);
const key=(w,q,b)=>(w<<12)|(q<<6)|b;
function check(q,b,w){
  const df=files[b]-files[q],dr=ranks[b]-ranks[q];
  if(df&&dr&&Math.abs(df)!==Math.abs(dr))return false;
  const step=Math.sign(df)+8*Math.sign(dr);
  for(let x=q+step;x!==b;x+=step)if(x===w)return false;
  return true;
}
let count=0;
function mark(i,d){distance[i]=d;queue[count++]=i}
// Seed checkmates. A legal capture of the queen counts as a drawing exit.
for(let w=0;w<64;w++)for(let q=0;q<64;q++)if(w!==q)for(let b=0;b<64;b++)if(q!==b&&!near(w,b)){
  const k=key(w,q,b);
  for(const t of king[b])if(!near(w,t)&&(t===q||!check(q,t,w)))left[k]++;
  if(!left[k]&&check(q,b,w))mark(k*2+1,1);
}
// Process in increasing distance: White needs one winning child; Black all.
for(let i=0;i<count;i++){
  const child=queue[i], d=distance[child]+1, b=(child>>1)&63,q=(child>>7)&63,w=child>>13;
  if(child&1){
    for(const from of king[w])if(from!==q&&!near(from,b)&&!check(q,b,from)){
      const parent=key(from,q,b)*2;
      if(!distance[parent])mark(parent,d);
    }
    for(const ray of rays[q])for(const from of ray){
      if(from===w||from===b)break;
      if(!check(from,b,w)){
        const parent=key(w,from,b)*2;
        if(!distance[parent])mark(parent,d);
      }
    }
  }else{
    for(const from of king[b])if(from!==q&&!near(w,from)){
      const k=key(w,q,from);
      if(--left[k]===0)mark(k*2+1,d);
    }
  }
}
self.postMessage(distance,[distance.buffer]);
