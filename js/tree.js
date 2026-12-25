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
  const g=new Chess(fen),to=big&&S.sel?g.moves({square:S.sel,verbose:true}).map(x=>x.to):[];
  return order.map((s,i)=>{
    const p=g.get(s),dark=(F.indexOf(s[0])+Number(s[1]))%2===1;
    const cls=["s8",dark?"d":"l",m&&(m.from===s||m.to===s)?"lm":"",big&&p?.type==="k"&&p.color===g.turn()&&g.in_check()?"chk":"",big&&p?.color===g.turn()?"own":"",big&&S.sel===s?"sel":""].join(" ");
    const co=big?(i%8===0?`<span class="co r">${s[1]}</span>`:"")+(i>55?`<span class="co f">${s[0]}</span>`:""):"";
    return `<div class="${cls}"${big?` data-sq="${s}"`:""}>${big?draw.square(s):""}${co}${p?`<i class="pc ${p.color}${p.type}${big&&drag?.from===s?" ghost":""}"></i>`:""}${to.includes(s)?`<b class="${p?"cp8":"dt8"}"></b>`:""}</div>`;
  }).join("");
}
/* line: 판에 놓인 수순. 고른 가지의 수순이지만 판에서 직접 두면 달라진다. at: 그중 지금 보는 자리 */
const bEl=$("#tb8"),S={cur:null,game:null,line:[],at:0,timer:0,sel:null,arrows:[]};let drag=null,floatEl=null;
const xy=s=>{const f=F.indexOf(s[0]),r=Number(s[1]);return SIDE==="w"?[f+.5,8.5-r]:[7.5-f,r-.5]};
const sqAt=(x,y)=>{const b=bEl.getBoundingClientRect(),c=Math.floor((x-b.left)/b.width*8),r=Math.floor((y-b.top)/b.height*8);return c<0||c>7||r<0||r>7?null:order[r*8+c]};
const draw=userMarks({board:bEl,sqAt,xy,render:()=>board()});
function board(slide,back){
  bEl.innerHTML=squares(S.line[S.at],true);
  marks();
  if(slide)slideMove(bEl,slide,back);
  document.querySelectorAll("#tLine button").forEach(b=>b.classList.toggle("on",Number(b.dataset.at)===S.at));
  /* 긴 기보에서는 지금 수가 보이게 */
  const on=$("#tLine .on"),box=$("#tLine");if(on&&S.game)box.scrollTop=on.offsetTop-box.offsetTop-box.clientHeight/2+on.clientHeight/2;
  /* 판이 고른 자리를 벗어나 있으면 가지로 가는 선을 흐리게 */
  $("#tLinks").classList.toggle("off",S.line[S.at].fen!==S.cur.line.at(-1).fen);
}
/* 많이 둔 수 셋은 화살표로, 첫째가 진하다. 직접 그린 화살표는 그 위에 */
function marks(){$("#tmarks").innerHTML=S.arrows.map((m,i)=>boardArrow(xy(m.from),xy(m.to),"#5C54D6",{op:i?.4:.85})).reverse().join("")+draw.svg()}
const moves=()=>{$("#tLine").innerHTML=S.line.slice(1).map((x,i)=>`<button data-at="${i+1}">${esc((i%2?"":`${i/2+1}.`)+x.m.san)}</button>`).join(" ");if(S.game)$("#tNav [data-go=back]").hidden=S.line===S.game.line};
function show(at){
  const d=at-S.at,m=S.line[d>0?at:S.at].m;
  S.at=at;S.sel=null;draw.clear();
  /* 한 수 차이면 기물이 미끄러진다 */
  if(Math.abs(d)===1)board(m,d<0);else board();
  if(d)play(snd(S.line[at].m||m));
  if(!S.timer)look();
}
/* 고른 가지까지 한 수씩 둔다 */
function run(){
  if(S.at<S.line.length-1){show(S.at+1);S.timer=setTimeout(run,420)}
  else{S.timer=0;look()}
}
const halt=()=>{clearTimeout(S.timer);S.timer=0};

/* 엔진과 통계. 폰에서는 눌러서 펼친다 */
const wide=matchMedia("(min-width:701px)"),side=matchMedia("(min-width:1241px)"),now=$(".tnow");
let open=false;try{open=localStorage.getItem("hansu-tree-info")==="1"}catch(e){}
const panel=positionPanel({engine:$("#tEng"),stats:$("#tStat"),
  power:$("#tPower"),onGame:watch,
  onLine:sans=>{halt();sans.forEach((san,i)=>enter(san,true,i<sans.length-1))},
  onArrows:a=>{S.arrows=a;if(S.cur)marks()},
  beforeLogin:()=>{try{sessionStorage.setItem(AT+"-back","1")}catch(e){}}});
/* 고수 경기: 지금 자리부터 끝까지 넘겨 본다. 다른 수를 둬도 원래 기보로 돌아올 수 있다 */
function watch(g){
  halt();S.game=g;S.line=g.line;S.at=g.at;S.sel=null;S.arrows=[];draw.clear();
  heading();board();panel.watch(g.id);look();
  scrollTo({top:0});
}
function unwatch(){
  halt();S.game=null;S.line=S.cur.line;S.at=S.line.length-1;S.sel=null;S.arrows=[];draw.clear();
  heading();board();panel.watch(null);look();place();
}
function heading(){
  const n=S.cur,g=S.game;
  now.classList.toggle("game",!!g);$(".twrap").classList.toggle("watching",!!g);
  $("#tTitle").textContent=g?[g.white,g.black].map(x=>x.split(",")[0]).join(" 대 "):n.ko||n.d.ko||label(n);
  $("#tEvent").textContent=g?`${g.event} · ${g.res}`:"";
  $("#tMore").innerHTML=g?"":more(n.lessons);
  moves();
}
$("#tNav").onclick=e=>{
  const k=e.target.closest("button")?.dataset.go;if(!k)return;
  if(k==="close"){unwatch();return}
  if(k==="back"){const g=S.game;let i=0;while(S.line[i+1]&&i<S.at&&S.line[i+1].fen===g.line[i+1]?.fen)i++;halt();S.line=g.line;S.at=i;S.sel=null;draw.clear();moves();board();look();return}
  const at={first:0,prev:S.at-1,next:S.at+1,last:S.line.length-1}[k];
  if(S.line[at]&&at!==S.at){halt();show(at)}
};
const look=()=>{if(wide.matches||open)panel.set(S.line[S.at].fen);else panel.off()};
function fold(){now.classList.toggle("open",open);$("#tInfo").setAttribute("aria-expanded",String(open));look()}
$("#tInfo").onclick=()=>{open=!open;try{localStorage.setItem("hansu-tree-info",open?"1":"0")}catch(e){}fold()};
wide.addEventListener("change",()=>look());

/* 판에서 둔 수. 나무에 있는 자리면 그 가지로 가고, 없으면 수순에만 잇는다 */
const sameLine=n=>n.line.length===S.at+1&&n.line.every((x,i)=>x.fen===S.line[i].fen);
function enter(mv,slide,quiet){
  const g=new Chess(S.line[S.at].fen),m=g.move(mv);if(!m)return;
  if(S.line[S.at+1]?.m.san!==m.san)S.line=[...S.line.slice(0,S.at+1),{fen:g.fen(),m}];
  S.at++;S.sel=null;draw.clear();S.arrows=[];moves();board(slide&&m);
  if(quiet)return;
  play(snd(m));
  if(S.game){look();return}
  const n=S.cur.kids.find(k=>spot(k)===spot({line:[S.line[S.at]]}))||NODES.find(sameLine);
  if(n&&n!==S.cur)location.hash=n.key;else look();
}
const drop=()=>{floatEl?.remove();floatEl=null;document.body.classList.remove("grabbing")};
const tryMove=(from,to,slide)=>{
  if(new Chess(S.line[S.at].fen).moves({square:from,verbose:true}).some(m=>m.to===to))enter({from,to,promotion:"q"},slide);
  else{S.sel=null;board()}
};
bEl.addEventListener("pointerdown",e=>{
  if(drag)return;
  if(draw.down(e)){if(S.sel){S.sel=null;board()}return}
  if(e.button)return;
  if(S.timer){halt();look()}
  const s=sqAt(e.clientX,e.clientY);if(!s)return;
  draw.clear();
  const g=new Chess(S.line[S.at].fen),p=g.get(s);
  if(p?.color!==g.turn()){if(S.sel)tryMove(S.sel,s,true);else board();return}
  e.preventDefault();try{bEl.setPointerCapture(e.pointerId)}catch(_){}
  const w=bEl.getBoundingClientRect().width/8;
  drag={from:s,id:e.pointerId,was:S.sel===s,w,moved:false,x:e.clientX,y:e.clientY};S.sel=s;
  floatEl=document.createElement("i");floatEl.className=`pc ${p.color}${p.type} float`;floatEl.style.width=floatEl.style.height=w+"px";
  floatEl.style.transform=`translate(${e.clientX-w/2}px,${e.clientY-w/2}px)`;
  document.body.append(floatEl);document.body.classList.add("grabbing");board();
});
addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId)return;
  floatEl.style.transform=`translate(${e.clientX-drag.w/2}px,${e.clientY-drag.w/2}px)`;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>3)drag.moved=true;
});
addEventListener("pointerup",e=>{
  if(drag?.id!==e.pointerId)return;
  const d=drag,to=sqAt(e.clientX,e.clientY);drag=null;drop();
  if(to&&to!==d.from){tryMove(d.from,to,false);return}
  if(!to||d.was&&!d.moved)S.sel=null;
  board();
});
bEl.addEventListener("pointercancel",()=>{if(drag){drag=null;S.sel=null;drop();board()}});
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||drag||e.target.closest?.("input,select,textarea"))return;
  const at={ArrowLeft:S.at-1,ArrowRight:S.at+1}[e.key];
  if(at===undefined||!S.line[at])return;
  e.preventDefault();halt();show(at);
});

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
  svg.style.display=N?"":"none";if(!N||S.game)return;
  const W=box.clientWidth,phone=W<660,gap=phone?12:24,fit=phone?2:W<960?3:4,per=N>fit?N<7?Math.min(3,fit):fit:Math.max(N,phone?2:1);
  const w=Math.min(300,(W-gap*(per-1))/per),x0=(W-(w*per+gap*(per-1)))/2,H=svg.clientHeight,up=bEl.getBoundingClientRect(),under=side.matches;
  /* 판 밑에 통계가 오는 폭에서는 선이 표를 지나지 않게 표 아래 가운데서 시작한다 */
  const x=under?up.left+up.width/2-box.getBoundingClientRect().left:W/2,y=under?Math.min(0,up.bottom-svg.getBoundingClientRect().top):4;
  box.style.gridTemplateColumns=`repeat(${per},${w}px)`;
  svg.innerHTML=S.cur.kids.slice(0,per).map((_,i)=>`<path d="M${x} ${y}V${H/2}H${x0+w/2+i*(w+gap)}V${H-4}"/>`).join("");
}
function pick(n,first){
  const old=S.cur&&S.line.slice(0,S.at+1);
  halt();drag=null;drop();
  /* 두 가지가 갈라진 자리까지 되돌린 뒤 거기서부터 둔다 */
  let same=0;if(old)while(same+1<old.length&&same+1<n.line.length&&old[same+1].fen===n.line[same+1].fen)same++;
  if(S.game){S.game=null;panel.watch(null)}
  S.cur=n;S.line=n.line;S.sel=null;S.arrows=[];draw.clear();
  $("#tPath").innerHTML=n.path.map(p=>`<a href="${href(p)}"${p===n?' aria-current="page"':""}>${esc(p===ROOT?p.d.ko:label(p))}</a>`).join("");
  heading();
  now.classList.toggle("leaf",!n.kids.length);
  box.innerHTML=n.kids.map(card).join("");
  try{sessionStorage.setItem(AT,n.key)}catch(e){}
  if(first||n.line.length-1<=same){S.at=n.line.length-1;board();look()}
  else{S.at=same;board();S.timer=setTimeout(run,150)}
  place();
  if(!first){scrollTo({top:0});$("#tTitle").focus({preventScroll:true})}
}
$("#tLine").onclick=e=>{const b=e.target.closest("button");if(b){halt();show(Number(b.dataset.at))}};
$("#tMore").onclick=e=>{const b=e.target.closest("button");if(b){const l=$("#tList");l.hidden=!l.hidden;b.setAttribute("aria-expanded",String(!l.hidden));place()}};
const byHash=()=>NODES.find(n=>n.key===decodeURIComponent(location.hash.slice(1)))||ROOT;
$("#tPath").addEventListener("click",e=>{if(S.game&&e.target.closest("[aria-current]")){e.preventDefault();unwatch()}});
addEventListener("hashchange",()=>{const n=byHash();if(n!==S.cur)pick(n)});
const sizes=new ResizeObserver(place);sizes.observe(box);sizes.observe(now);

document.title=`${OPEN.ko} 변화 - 한 수`;
$("#tBook").href="book.html?b="+BID;
/* 리체스 로그인은 주소 뒤쪽을 지우고 돌아온다. 보던 자리로 */
try{if(sessionStorage.getItem(AT+"-back")){sessionStorage.removeItem(AT+"-back");history.replaceState(null,"","#"+(sessionStorage.getItem(AT)||""))}}catch(e){}
pick(byHash(),true);fold();
LI.ready.then(()=>{if(LI.fresh){panel.off();look()}});
})();
