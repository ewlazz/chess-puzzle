"use strict";
/* 오프닝 변화 나무: 왼쪽 큰 판, 오른쪽 가지. 누른 가지만 다음 갈림길이 열린다. 내용은 js/opening-trees.js에 있다 */
(()=>{
const Q=new URL(location.href).searchParams.get("b"),BID=TREES[Q]?Q:Object.keys(TREES)[0];
const OPEN=OPENINGS.flatMap(g=>g.list.map(o=>({...o,side:g.side}))).find(o=>o.id===BID),SIDE=OPEN.side;
const F="abcdefgh",AT="hansu-tree-"+BID;
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return {}}};
const wide=matchMedia("(min-width:861px)");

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
  $("#tPrev").disabled=!S.at;
  $("#tNext").disabled=S.at===S.cur.line.length-1;
  const sans=S.cur.line.slice(1).map(x=>x.m.san);
  $("#tLine").innerHTML=sans.map((san,i)=>{const t=esc((i%2?"":`${i/2+1}.`)+san);return i+1===S.at?`<b>${t}</b>`:t}).join(" ");
}
function step(d){
  const to=S.at+d;if(to<0||to>=S.cur.line.length)return;
  const m=S.cur.line[d>0?to:S.at].m;
  S.at=to;draw.clear();board(m,d<0);play(snd(m));
}
/* 고른 가지까지 한 수씩 둔다 */
function run(){
  clearTimeout(S.timer);
  if(S.at<S.cur.line.length-1){step(1);S.timer=setTimeout(run,420)}
}

/* 가지 */
const tree=$("#tree"),box=$("#tBox"),W=272,GAP=46;
const small=new Map(),mini=n=>{if(!small.has(n))small.set(n,squares(n.line.at(-1)));return small.get(n)};
const check=on=>on?'<i class="ok" role="img" aria-label="끝냄"></i>':"";
function card(n){
  const L=n.lessons,open=S.cur.path.includes(n),sans=n.d.m.split(" ");
  return `<li><div class="tc${open?" on":""}${n===S.cur?" pick":""}" data-c="${n.id}"><button data-n="${n.id}"${n.kids.length?` aria-expanded="${open}"`:""}${n===S.cur?' aria-current="true"':""}><span class="ab8" aria-hidden="true">${mini(n)}</span>`
    +`<span class="tt"><b>${esc(numbered(sans,n.from))}</b>${n.d.ko?`<strong>${esc(n.d.ko)}</strong>`:""}<span>${esc(n.d.s)}</span>${L.length?`<em>레슨 ${L.length}${check(L.every(l=>l.done))}</em>`:""}</span></button>`
    +(n===S.cur&&L.length?`<div class="tls">${L.map(l=>`<a href="${l.href}"><span>${esc(l.t)}</span>${check(l.done)}</a>`).join("")}</div>`:"")
    +`</div>${open&&n.kids.length?column(n.kids):""}</li>`;
}
const column=list=>`<ul class="col">${list.map(card).join("")}</ul>`;
const cardEl=n=>tree.querySelector(`[data-c="${n.id}"]`);
/* 넓은 화면: 다음 칸을 누른 가지 옆에 놓고 선으로 잇는다 */
function place(){
  const svg=$("#tLinks");svg.innerHTML="";
  const cols=[...tree.querySelectorAll("ul.col")];
  if(!wide.matches){tree.style.height=tree.style.width="";cols.forEach(c=>c.style.left=c.style.top="");return}
  const tops=[0],mid=el=>el.offsetTop+el.querySelector("button").offsetHeight/2;
  let height=0,lines="";
  cols.forEach((c,i)=>{
    const up=S.cur.path[i-1];let y=0;
    if(up)y=tops[i-1]+mid(cardEl(up));
    const list=i?up.kids:[ROOT],h=c.offsetHeight;
    tops[i]=i?Math.max(0,Math.round(y-h/2)):0;
    /* ul이 겹쳐 있어서 바로 위 칸을 기준으로 자리를 잡는다 */
    c.style.left=i?W+GAP+"px":"0";c.style.top=tops[i]-(tops[i-1]||0)+"px";
    height=Math.max(height,tops[i]+h);
    if(i){
      const x1=(i-1)*(W+GAP)+W,x2=x1+GAP,xm=x1+GAP/2;
      const link=(n,on)=>{const t=tops[i]+mid(cardEl(n));return `<path${on?' class="on"':""} d="M${x1} ${y}C${xm} ${y} ${xm} ${t} ${x2} ${t}"/>`};
      const next=S.cur.path[i];
      lines+=list.filter(n=>n!==next).map(n=>link(n)).join("")+(next?link(next,true):"");
    }
  });
  const width=cols.length*(W+GAP)-GAP;
  tree.style.height=height+"px";tree.style.width=width+"px";
  svg.setAttribute("width",width);svg.setAttribute("height",height);svg.innerHTML=lines;
}
const smooth=()=>matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth";
function pick(n,first){
  const old=S.cur,left=box.scrollLeft;
  /* 두 가지가 갈라진 자리까지 되돌린 뒤 거기서부터 둔다 */
  let same=0;if(old)while(same+1<old.line.length&&same+1<n.line.length&&old.line[same+1].fen===n.line[same+1].fen)same++;
  S.cur=n;draw.clear();
  tree.innerHTML=column([ROOT])+'<svg id="tLinks" aria-hidden="true"></svg>';
  place();box.scrollLeft=left;
  history.replaceState(null,"",n===ROOT?location.pathname+location.search:"#"+n.key);
  try{sessionStorage.setItem(AT,n.key)}catch(e){}
  if(first){S.at=n.line.length-1;board()}
  else{
    clearTimeout(S.timer);
    const at=Math.min(S.at,same);S.at=n.line.length-1>same?at:n.line.length-1;
    board();S.timer=setTimeout(run,120);
  }
  if(wide.matches){
    /* 새로 열린 칸이 보이게 옆으로 넘긴다 */
    const cols=n.path.length+(n.kids.length?1:0),end=cols*(W+GAP)-GAP;
    if(end>left+box.clientWidth||(n.path.length-1)*(W+GAP)<left)box.scrollTo({left:Math.max(0,end-box.clientWidth),behavior:first?"auto":smooth()});
  }else if(!first||n!==ROOT){
    /* 접힌 가지 때문에 밀린 카드를 판 바로 아래로 데려온다 */
    const top=cardEl(n).getBoundingClientRect().top-$(".tmain").offsetHeight-10;
    scrollBy({top,behavior:first?"auto":smooth()});
  }
}
tree.addEventListener("click",e=>{
  const b=e.target.closest("button[data-n]");if(!b)return;
  const n=NODES[b.dataset.n];
  if(n!==S.cur){pick(n);cardEl(n).querySelector("button").focus({preventScroll:true})}
});
const stop=d=>()=>{clearTimeout(S.timer);step(d)};
$("#tPrev").onclick=stop(-1);
$("#tNext").onclick=stop(1);
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const b={ArrowLeft:"#tPrev",ArrowRight:"#tNext"}[e.key];
  if(b){e.preventDefault();$(b).click()}
});
const byKey=k=>NODES.find(n=>n.key===k);
addEventListener("hashchange",()=>pick(byKey(decodeURIComponent(location.hash.slice(1)))||ROOT));
wide.addEventListener("change",place);
document.fonts?.ready.then(place);

document.title=`${OPEN.ko} 변화 - 한 수`;
$("#tTitle").textContent=OPEN.ko;
$("#tBook").href="book.html?b="+BID;
/* 레슨에서 돌아오면 보던 가지를 다시 연다 */
let last="";try{last=sessionStorage.getItem(AT)||""}catch(e){}
pick(byKey(decodeURIComponent(location.hash.slice(1))||last)||ROOT,true);
})();
