"use strict";
/* 판을 그림 파일로: 한 자리는 PNG, 여러 자리는 GIF. 복기 노트가 쓴다.
   자리 하나는 {fen, mv: 방금 둔 수, d: 화살표와 칸 표시(userMarks의 get), cap: 판 아래 글} */
window.boardImage=(()=>{
const F="abcdefgh",Q=70,S=Q*8,BAR=44;
const load=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
let men=null;
/* 기물 그림은 pieces.css의 것을 그대로 */
const pieces=()=>men||(men=Promise.all([..."wb"].flatMap(c=>[..."pnbrqk"].map(async t=>{
  const el=document.createElement("i");el.className=`pc ${c}${t}`;el.style.display="none";document.body.append(el);
  const url=/url\(["']?(.*?)["']?\)/.exec(getComputedStyle(el).backgroundImage)[1];el.remove();
  return [c+t,await load(url)];
}))).then(Object.fromEntries));
const HEX=/^#[0-9a-f]{6}$/i,SQ=/^[a-h][1-8]$/,AR=/^([a-h][1-8]){2}$/;
async function paint(ctx,{fen,mv,d,cap},orient){
  const im=await pieces(),css=getComputedStyle(document.documentElement),light=css.getPropertyValue("--lsq").trim(),dark=css.getPropertyValue("--dsq").trim();
  const at=s=>{const f=F.indexOf(s[0]),r=Number(s[1]);return orient==="w"?[f,8-r]:[7-f,r-1]},g=new Chess(fen);
  const fill=(s,c,a)=>{const [x,y]=at(s);ctx.globalAlpha=a;ctx.fillStyle=c;ctx.fillRect(x*Q,y*Q,Q,Q);ctx.globalAlpha=1};
  ctx.textBaseline="alphabetic";
  for(const f of F)for(let r=1;r<9;r++){
    const s=f+r,isDark=(F.indexOf(f)+r)%2===1,[x,y]=at(s);
    fill(s,isDark?dark:light,1);
    if(mv&&(mv.from===s||mv.to===s))fill(s,"#5C54D6",.25);
    for(const [k,c] of d?.s||[])if(k===s&&SQ.test(k)&&HEX.test(c))fill(s,c,.8);
    ctx.fillStyle=isDark?light:dark;ctx.font='700 13px "Inter",sans-serif';
    ctx.textAlign="left";if(x===0)ctx.fillText(r,x*Q+4,y*Q+15);
    ctx.textAlign="right";if(y===7)ctx.fillText(f,x*Q+Q-4,y*Q+Q-5);
    const p=g.get(s);if(p)ctx.drawImage(im[p.color+p.type],x*Q,y*Q,Q,Q);
  }
  const xy=s=>at(s).map(v=>v+.5),ar=(d?.a||[]).filter(([k,c])=>AR.test(k)&&HEX.test(c)).map(([k,c])=>boardArrow(xy(k.slice(0,2)),xy(k.slice(2)),c)).join("");
  if(ar)ctx.drawImage(await load("data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 8 8">${ar}</svg>`)),0,0);
  ctx.fillStyle="#EFF0F6";ctx.fillRect(0,S,S,BAR);
  ctx.fillStyle="#242942";ctx.font='800 22px "Inter","Pretendard",sans-serif';ctx.textAlign="left";ctx.fillText(cap,8,S+30);
}
function canvas(){const c=document.createElement("canvas");c.width=S;c.height=S+BAR;return c.getContext("2d",{willReadFrequently:true})}
async function png(frame,orient){
  const ctx=canvas();await paint(ctx,frame,orient);
  return new Promise(res=>ctx.canvas.toBlob(res,"image/png"));
}
/* GIF는 색을 256개까지만 쓴다. 많이 나온 색을 그대로 두고 나머지는 가장 가까운 색으로 */
function palette(pics){
  const n=new Map();
  for(const p of pics)for(let i=0;i<p.length;){const c=p[i];let j=i+1;while(j<p.length&&p[j]===c)j++;n.set(c,(n.get(c)||0)+j-i);i=j}
  const top=[...n].sort((a,b)=>b[1]-a[1]).slice(0,256).map(x=>x[0]),to=new Map(top.map((c,i)=>[c,i]));
  const near=c=>{
    let best=0,min=1e9;
    top.forEach((t,i)=>{const r=(c&255)-(t&255),g=(c>>8&255)-(t>>8&255),b=(c>>16&255)-(t>>16&255),d=r*r+g*g+b*b;if(d<min){min=d;best=i}});
    to.set(c,best);return best;
  };
  return {top,index:c=>{const i=to.get(c);return i===undefined?near(c):i}};
}
function lzw(px,out){
  let bits=0,nb=0,size=9,next=258,cur=px[0];const dict=new Int16Array(4096*256).fill(-1),buf=[];
  const emit=c=>{bits|=c<<nb;nb+=size;while(nb>7){buf.push(bits&255);bits>>>=8;nb-=8}};
  out.push(8);emit(256);
  for(let i=1;i<px.length;i++){
    const k=cur*256+px[i];
    if(dict[k]>=0){cur=dict[k];continue}
    emit(cur);
    if(next<4096){dict[k]=next++;if(next>1<<size&&size<12)size++}
    else{emit(256);dict.fill(-1);size=9;next=258}
    cur=px[i];
  }
  emit(cur);emit(257);if(nb)buf.push(bits&255);
  for(let i=0;i<buf.length;i+=255){const b=buf.slice(i,i+255);out.push(b.length);for(const x of b)out.push(x)}
  out.push(0);
}
/* 한 수에 1.2초, 마지막은 3초 멈춘 뒤 처음부터 다시 */
async function gif(frames,orient){
  const ctx=canvas(),W=S,H=S+BAR,pics=[];
  for(const f of frames){await paint(ctx,f,orient);pics.push(new Uint32Array(ctx.getImageData(0,0,W,H).data.buffer))}
  const {top,index}=palette(pics),u16=v=>[v&255,v>>8],parts=[];
  const head=[...[..."GIF89a"].map(c=>c.charCodeAt(0)),...u16(W),...u16(H),0xf7,0,0];
  for(let i=0;i<256;i++){const c=top[i]||0;head.push(c&255,c>>8&255,c>>16&255)}
  head.push(0x21,0xff,11,...[..."NETSCAPE2.0"].map(c=>c.charCodeAt(0)),3,1,0,0,0);
  parts.push(new Uint8Array(head));
  for(let n=0;n<pics.length;n++){
    /* 앞 그림과 달라진 네모만 담는다 */
    const p=pics[n],q=pics[n-1];let x0=0,y0=0,x1=W-1,y1=H-1;
    if(q){
      x0=W;y0=H;x1=y1=0;
      for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)if(p[i]!==q[i]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}
      if(x0>x1){x0=y0=x1=y1=0}
    }
    const w=x1-x0+1,h=y1-y0+1,px=new Uint8Array(w*h);let last=-1,li=0;
    for(let y=0,o=0;y<h;y++)for(let x=0,i=(y0+y)*W+x0;x<w;x++,i++){if(p[i]!==last){last=p[i];li=index(last)}px[o++]=li}
    const out=[0x21,0xf9,4,4,...u16(n===pics.length-1?300:120),0,0,0x2c,...u16(x0),...u16(y0),...u16(w),...u16(h),0];
    lzw(px,out);parts.push(new Uint8Array(out));
    await new Promise(r=>setTimeout(r));
  }
  parts.push(new Uint8Array([0x3b]));
  return new Blob(parts,{type:"image/gif"});
}
return {png,gif};
})();
