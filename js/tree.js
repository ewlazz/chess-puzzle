"use strict";
/* 오프닝 변화 나무: 고른 자리가 위에 크게 있고 다음 변화가 아래로 이어진다. 내용은 js/opening-trees.js에 있다 */
(()=>{
const Q=new URL(location.href).searchParams.get("b"),BID=TREES[Q]?Q:Object.keys(TREES)[0];
const OPEN=OPENINGS.flatMap(g=>g.list.map(o=>({...o,side:g.side}))).find(o=>o.id===BID),SIDE=OPEN.side;
const F="abcdefgh",AT="hansu-tree-"+BID;
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return {}}};

/* 가지마다 시작부터의 모든 자리를 갖는다. line[i]는 i번째 수를 둔 뒤 */
const NODES=[];
const numbered=(list,from)=>list.map((san,i)=>(from+i)%2?(i?san:`${(from+i+1)/2}...${san}`):`${(from+i)/2+1}.${san}`).join(" ");
(function build(d,up){
  const g=new Chess(up?up.line.at(-1).fen:undefined),line=up?[...up.line]:[{fen:g.fen(),m:null}],sans=d.m.split(" ");
  for(const san of sans){
    const m=g.move(san);
    if(!m)throw new Error(`${BID}: ${san} (${g.fen()})`);
    line.push({fen:g.fen(),m});
  }
  const n={d,up,line,id:NODES.length,from:line.length-1-sans.length,kids:[]};
  n.key=(up&&up.up?up.key+"_":"")+(up?sans.join("-").replace(/[+#]/g,""):"");
  n.path=[...(up?up.path:[]),n];
  NODES.push(n);
  n.kids=(d.n||[]).map(k=>build(k,n));
  return n;
})(TREES[BID],null);
const ROOT=NODES[0];

/* 이어지는 레슨: 제목, 주소, 끝냈는지 */
const booksDone=read("hansu-book"),learnDone=read("hansu-egl");
const LEARN={[OPEN.plan]:"중요한 칸과 폰",...Object.fromEntries(OPEN.traps)};
const lesson=ref=>{
  const [b,id]=ref.split("/");
  if(b==="learn")return {t:LEARN[id],href:"learn.html?c="+id,done:!!learnDone[id]};
  const B=BOOKS[b],l=(B.chapters?B.chapters.flatMap(c=>c.list):[...B.start,...B.lines,...(B.traps||[]),...B.games]).find(l=>l.id===id);
  return {t:l.t,href:`book.html?b=${b}#${id}`,done:!!(booksDone[b]||{})[id]};
};
for(const n of NODES)n.lessons=(n.d.l||[]).map(lesson);
/* 다른 순서로 이미 나온 자리에 오면 그 자리의 이름, 레슨, 가지를 같이 쓴다 */
const spot=n=>n.line.at(-1).fen.split(" ").slice(0,4).join(" "),FIRST=new Map();
for(const n of NODES)if(n.kids.length&&!FIRST.has(spot(n)))FIRST.set(spot(n),n);
for(const n of NODES){
  const t=!n.kids.length&&FIRST.get(spot(n));if(!t)continue;
  n.kids=t.kids;n.ko=n.d.ko||t.d.ko;if(!n.lessons.length)n.lessons=t.lessons;
}

/* 소리 */
let soundOn=true;try{soundOn=localStorage.getItem("hansu-sound")!=="off"}catch(e){}
const audio={},play=k=>{if(!soundOn)return;try{const a=audio[k]||(audio[k]=new Audio("sounds/"+k+".mp3"));a.currentTime=0;a.play().catch(()=>{})}catch(e){}};
const snd=m=>/[+#]/.test(m.san)?"move-check":/[kq]/.test(m.flags)?"castle":m.captured?"capture":m.color!==SIDE?"move-opponent":"move-self";

/* 판 */
const order=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)order.push(SIDE==="w"?F[c]+(8-r):F[7-c]+(r+1));
function squares({fen,m},big){
  const g=new Chess(fen);
  return order.map((s,i)=>{
    const p=g.get(s),dark=(F.indexOf(s[0])+Number(s[1]))%2===1;
    const cls=["s8",dark?"d":"l",m&&(m.from===s||m.to===s)?"lm":"",big&&p?.type==="k"&&p.color===g.turn()&&g.in_check()?"chk":""].join(" ");
    const co=big?(i%8===0?`<span class="co r">${s[1]}</span>`:"")+(i>55?`<span class="co f">${s[0]}</span>`:""):"";
    return `<div class="${cls}"${big?` data-sq="${s}"`:""}>${big?draw.square(s):""}${co}${p?`<i class="pc ${p.color}${p.type}"></i>`:""}</div>`;
  }).join("");
}
const bEl=$("#tb8"),S={cur:null,at:0,timer:0};
const xy=s=>{const f=F.indexOf(s[0]),r=Number(s[1]);return SIDE==="w"?[f+.5,8.5-r]:[7.5-f,r-.5]};
const sqAt=(x,y)=>{const b=bEl.getBoundingClientRect(),c=Math.floor((x-b.left)/b.width*8),r=Math.floor((y-b.top)/b.height*8);return c<0||c>7||r<0||r>7?null:order[r*8+c]};
const draw=userMarks({board:bEl,sqAt,xy,render:()=>board()});
bEl.addEventListener("pointerdown",e=>{if(!draw.down(e)&&!e.button&&draw.clear())board()});
function board(slide,back){
  bEl.innerHTML=squares(S.cur.line[S.at],true);
  $("#tmarks").innerHTML=draw.svg();
  if(slide)slideMove(bEl,slide,back);
  document.querySelectorAll("#tLine button").forEach(b=>b.classList.toggle("on",Number(b.dataset.at)===S.at));
}
function show(at){
  const d=at-S.at,m=S.cur.line[d>0?at:S.at].m;
  S.at=at;draw.clear();
  /* 한 수 차이면 기물이 미끄러진다 */
  if(Math.abs(d)===1)board(m,d<0);else board();
  if(d)play(snd(S.cur.line[at].m||m));
}
/* 고른 가지까지 한 수씩 둔다 */
function run(){
  if(S.at<S.cur.line.length-1){show(S.at+1);S.timer=setTimeout(run,420)}
}

/* 화면 */
const check=on=>on?'<i class="ok" role="img" aria-label="끝냄"></i>':"";
const label=n=>numbered(n.d.m.split(" "),n.from),href=n=>"#"+n.key,box=$("#tNext");
const card=n=>`<li><a href="${href(n)}"><div class="ab8" aria-hidden="true">${squares(n.line.at(-1))}</div><b>${esc(label(n))}${check(n.lessons.length&&n.lessons.every(l=>l.done))}</b>${(n.ko||n.d.ko)?`<span>${esc(n.ko||n.d.ko)}</span>`:""}</a></li>`;
/* 레슨이 하나면 바로 열고, 여럿이면 목록을 편다 */
const more=L=>!L.length?"":L.length===1?`<a class="tdet" href="${L[0].href}">자세히 보기${check(L[0].done)}</a>`
  :`<button class="tdet" aria-expanded="false" aria-controls="tList">자세히 보기</button><div class="tls" id="tList" hidden>${L.map(l=>`<a href="${l.href}"><span>${esc(l.t)}</span>${check(l.done)}</a>`).join("")}</div>`;
/* 한 줄에 놓을 판의 수와 크기를 정하고 위 판에서 선을 긋는다 */
function place(){
  const N=S.cur.kids.length,svg=$("#tLinks");
  svg.style.display=N?"":"none";if(!N)return;
  const W=box.clientWidth,phone=W<660,gap=phone?12:24,fit=phone?2:W<960?3:4,per=N>fit?N<7?Math.min(3,fit):fit:Math.max(N,phone?2:1);
  const w=Math.min(300,(W-gap*(per-1))/per),x0=(W-(w*per+gap*(per-1)))/2,H=svg.clientHeight,up=bEl.getBoundingClientRect(),x=up.left+up.width/2-box.getBoundingClientRect().left;
  const y=Math.min(0,up.bottom-svg.getBoundingClientRect().top);
  box.style.gridTemplateColumns=`repeat(${per},${w}px)`;
  svg.innerHTML=S.cur.kids.slice(0,per).map((_,i)=>`<path d="M${x} ${y}V${H/2}H${x0+w/2+i*(w+gap)}V${H-4}"/>`).join("");
}
function pick(n,first){
  const old=S.cur;
  clearTimeout(S.timer);
  /* 두 가지가 갈라진 자리까지 되돌린 뒤 거기서부터 둔다 */
  let same=0;if(old)while(same+1<old.line.length&&same+1<n.line.length&&old.line[same+1].fen===n.line[same+1].fen)same++;
  S.cur=n;draw.clear();
  $("#tPath").innerHTML=n.path.map(p=>`<a href="${href(p)}"${p===n?' aria-current="page"':""}>${esc(p===ROOT?p.d.ko:label(p))}</a>`).join("");
  $("#tTitle").textContent=n.ko||n.d.ko||label(n);
  $("#tLine").innerHTML=n.line.slice(1).map((x,i)=>`<button data-at="${i+1}">${esc((i%2?"":`${i/2+1}.`)+x.m.san)}</button>`).join(" ");
  $("#tMore").innerHTML=more(n.lessons);
  $(".tnow").classList.toggle("leaf",!n.kids.length);
  box.innerHTML=n.kids.map(card).join("");
  try{sessionStorage.setItem(AT,n.key)}catch(e){}
  if(first||n.line.length-1<=same){S.at=n.line.length-1;board()}
  else{S.at=Math.min(S.at,same);board();S.timer=setTimeout(run,150)}
  place();
  if(!first){scrollTo({top:0});$("#tTitle").focus({preventScroll:true})}
}
$("#tLine").onclick=e=>{const b=e.target.closest("button");if(b){clearTimeout(S.timer);show(Number(b.dataset.at))}};
$("#tMore").onclick=e=>{const b=e.target.closest("button");if(b){const l=$("#tList");l.hidden=!l.hidden;b.setAttribute("aria-expanded",String(!l.hidden));place()}};
const byHash=()=>NODES.find(n=>n.key===decodeURIComponent(location.hash.slice(1)))||ROOT;
addEventListener("hashchange",()=>{const n=byHash();if(n!==S.cur)pick(n)});
new ResizeObserver(place).observe(box);

document.title=`${OPEN.ko} 변화 - 한 수`;
$("#tBook").href="book.html?b="+BID;
pick(byHash(),true);
})();
