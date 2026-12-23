"use strict";
/* 오프닝 페이지: 왼쪽 목차, 가운데 판, 오른쪽 기보와 해설.
   내용은 window.BOOKS에 있다. js/opening-books.js는 오프닝마다 하나, js/najdorf-book.js 같은 파일은 심화 레슨이다 */
(()=>{
const Q=new URL(location.href).searchParams,BID=BOOKS[Q.get("b")]?Q.get("b"):"najdorf",B=BOOKS[BID];
const OPENING=OPENINGS.flatMap(g=>g.list),HERE=OPENING.find(o=>o.id===BID),PARENT=OPENING.find(o=>o.deep.includes(BID));
/* 오프닝은 자기 레슨과 learn.html의 계획·함정 레슨, 심화 레슨을 한 목차로 묶는다. href가 있으면 다른 페이지다 */
if(HERE){
  const lesson=([id,t])=>({t,href:"learn.html?c="+id,learn:id});
  B.chapters=[
    {t:"소개와 기본 수순",list:B.start},
    {t:"계획",list:HERE.plan?[lesson([HERE.plan,"중요한 칸과 폰"])]:[]},
    {t:"변화",list:B.lines},
    {t:"함정",list:[...(B.traps||[]),...HERE.traps.map(lesson)]},
    {t:"실전 명국",list:B.games},
    {t:"심화 레슨",list:HERE.deep.filter(id=>BOOKS[id]).map(id=>({t:BOOKS[id].ko,href:"book.html?b="+id,deep:id}))}
  ].filter(c=>c.list.length);
}
const LESSONS=B.chapters.flatMap(c=>c.list).filter(l=>!l.href);
let L=LESSONS[0];
const KEY="hansu-book";
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return {}}};
/* 다른 페이지에 있는 레슨도 배웠으면 표시한다 */
const learned=l=>{
  if(l.learn){try{return !!JSON.parse(localStorage.getItem("hansu-egl")||"{}")[l.learn]}catch(e){return false}}
  const o=load()[l.deep||BID]||{};
  return l.deep?BOOKS[l.deep].chapters.every(c=>c.list.every(x=>o[x.id])):!!o[l.id];
};
const finish=()=>{const o=load();(o[BID]=o[BID]||{})[L.id]=1;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};

/* 소리 */
let soundOn=true;try{soundOn=localStorage.getItem("hansu-sound")!=="off"}catch(e){}
const audio={},play=k=>{if(!soundOn)return;try{const a=audio[k]||(audio[k]=new Audio("sounds/"+k+".mp3"));a.currentTime=0;a.play().catch(()=>{})}catch(e){}};
const snd=n=>/[+#]/.test(n.m.san)?"move-check":/[kq]/.test(n.m.flags)?"castle":n.m.captured?"capture":n.m.color!==B.side?"move-opponent":"move-self";

/* 수를 나무로 잇는다. 본 수순은 MAIN, 변화는 갈라진 자리에서 이어진다 */
const START={id:0,fen:new Chess().fen(),m:null,prev:null,next:null};
let NODES=[START],MAIN=[START];
function add(prev,san){
  const g=new Chess(prev.fen),m=g.move(san);
  if(!m)throw new Error(`${L.id}: ${san} (${prev.fen})`);
  const n={id:NODES.length,fen:g.fen(),m,prev,next:null};
  NODES.push(n);return n;
}
const label=(n,first)=>{const [,t,,,,no]=n.prev.fen.split(" ");return t==="w"?`${no}.${n.m.san}`:first?`${no}...${n.m.san}`:n.m.san};
const token=(n,first)=>`<button class="kmv" data-n="${n.id}">${esc(label(n,first))}</button>`;
function variation(src){
  const list=src.trim().split(/\s+/),mark=list.shift(),last=MAIN.length-1;
  let n=MAIN[mark==="<"?last-1:mark===">"?last:Number(mark.slice(1))];
  return `<span class="var">${list.map((san,i)=>{const x=add(n,san);if(i)n.next=x;n=x;return token(x,!i)}).join(" ")}</span>`;
}
const prose=t=>esc(t).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\[\[(.+?)\]\]/g,(_,v)=>variation(v)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")
  .replace(/\[(\d)\]/g,'<button class="fn" data-tip="$1" aria-expanded="false" aria-controls="tip$1">[$1]</button>');
function article(){
  let broke=true;
  const h=L.body.map(x=>{
    if(typeof x==="string"){broke=true;return `<p>${prose(x)}</p>`}
    if(Array.isArray(x)){broke=true;return `<ul>${x.map(t=>`<li>${prose(t)}</li>`).join("")}</ul>`}
    const out=x.m.split(" ").map((san,i)=>{const p=MAIN.at(-1),n=add(p,san);p.next=n;MAIN.push(n);return token(n,!i&&broke)}).join(" ");
    MAIN.at(-1).show=x;broke=false;
    return `<p class="line">${out}</p>`;
  }).join("");
  return h+(L.end?`<p class="line res">${L.end}</p>`:"");
}

/* 판 */
const F="abcdefgh",bEl=$("#kb8"),mk=$("#kmarks");
const S={n:START,train:null,sel:null,bad:null,hint:0,busy:false,timer:0};
const order=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)order.push(B.side==="w"?F[c]+(8-r):F[7-c]+(r+1));
const xy=s=>{const f=F.indexOf(s[0]),r=Number(s[1]);return B.side==="w"?[f+.5,8.5-r]:[7.5-f,r-.5]};
const sqEl=s=>bEl.querySelector(`[data-sq="${s}"]`);
const sqAt=(x,y)=>{const b=bEl.getBoundingClientRect(),c=Math.floor((x-b.left)/b.width*8),r=Math.floor((y-b.top)/b.height*8);return c<0||c>7||r<0||r>7?null:order[r*8+c]};
let drag=null,floatEl=null,shown=null;
const draw=userMarks({board:bEl,sqAt,xy,render:()=>render()});
const live=()=>!!S.train&&!S.busy&&!S.train.over;
const goal=()=>S.train&&MAIN[S.train.at+1];
function render(slide,back){
  /* 다른 자리로 넘어가면 그려 둔 표시를 지운다 */
  if(shown!==S.n){draw.clear();shown=S.n}
  const g=new Chess(S.n.fen),last=S.n.m,show=!S.train&&S.n.show||{};
  const dots=S.sel&&live()?g.moves({square:S.sel,verbose:true}).map(m=>m.to):[];
  const from=live()&&S.hint?goal().m.from:null,to=live()&&S.hint>1?goal().m.to:null;
  bEl.innerHTML=order.map((s,i)=>{
    const p=g.get(s),dark=(F.indexOf(s[0])+Number(s[1]))%2===1;
    const cls=["s8",dark?"d":"l",last&&(last.from===s||last.to===s)?"lm":"",S.sel===s?"sel":"",S.bad===s?"lbad":"",g.in_check()&&p?.type==="k"&&p.color===g.turn()?"chk":"",live()&&p?.color===B.side?"own":""].join(" ");
    const co=(i%8===0?`<span class="co r">${s[1]}</span>`:"")+(i>55?`<span class="co f">${s[0]}</span>`:"");
    const guide=(show.sq?.includes(s)?'<span class="qcage"></span>':"")+(s===from?'<span class="qhint"></span>':s===to?'<span class="qhint to"></span>':"");
    return `<div class="${cls}" data-sq="${s}">${draw.square(s)}${guide}${co}${p?`<i class="pc ${p.color}${p.type}${drag?.from===s?" ghost":""}"></i>`:""}${dots.includes(s)?p?'<b class="cp8"></b>':'<b class="dt8"></b>':""}</div>`;
  }).join("");
  mk.innerHTML=(show.ar||[]).map(([a,b])=>boardArrow(xy(a),xy(b),"#5C54D6")).join("")+draw.svg();
  if(slide)slideMove(bEl,slide,back);
  $("#kFirst").disabled=$("#kPrev").disabled=S.n===START;
  $("#kNext").disabled=$("#kLast").disabled=!S.n.next;
  $("#kHint").disabled=!live()||S.hint>1;
}
/* 고른 수와 그 뒤의 해설이 함께 보이게 넘긴다. 휴대폰은 글 칸이 아니라 화면을 넘긴다 */
function reveal(b){
  const box=$("#kText"),r=b.getBoundingClientRect();
  const page=box.scrollHeight<=box.clientHeight+1&&matchMedia("(max-width:760px)").matches;
  const top=page?$(".kmain").getBoundingClientRect().bottom:box.getBoundingClientRect().top,end=page?innerHeight:box.getBoundingClientRect().bottom;
  if(r.top>=top+4&&r.bottom<=top+(end-top)*.6)return;
  (page?window:box).scrollBy({top:r.top-top-(end-top)*.2});
}
/* 읽기: 수를 누르거나 버튼, 방향키로 옮긴다 */
function go(n,quiet){
  if(!n||S.train||n===S.n)return;
  const old=S.n;S.n=n;
  document.querySelector(".kmv.on")?.classList.remove("on");
  const b=document.querySelector(`.kmv[data-n="${n.id}"]`);
  if(b){b.classList.add("on");reveal(b)}else $("#kText").scrollTop=0;
  if(!quiet&&n.m)play(snd(n));
  if(n.prev===old)render(n.m);else if(old.prev===n)render(old.m,true);else render();
}
function lastOf(n){while(n.next)n=n.next;return n}

/* 연습: 상대 수와 쉬운 수는 저절로 두고, 핵심 수만 직접 둔다 */
const say=(t,c)=>{const e=$("#kMsg");e.className="kmsg"+(c?" "+c:"");e.innerHTML=t};
const later=(f,ms)=>{clearTimeout(S.timer);S.timer=setTimeout(f,ms)};
function trainMoves(){
  const from=L.train.from;
  $("#kDone").innerHTML=MAIN.slice(from+1,S.train.at+1).map((n,i)=>`<span class="${L.train.keys.includes(from+1+i)?"key":""}">${esc(label(n,!i))}</span>`).join(" ");
}
const hrefOf=l=>`book.html?b=${BID}#${l.id}`,rid=()=>`${BID}/${L.id}`;
const missed=()=>{S.train.missed=true;REVIEW.miss(rid(),{b:BID,l:L.id,t:`${B.ko}: ${L.t}`})};
const nextOf=()=>LESSONS[LESSONS.indexOf(L)+1];
const nextLink=()=>{const n=nextOf();if(n)return `<a href="#${n.id}">다음: ${esc(n.t)}</a>`;
  /* 마지막 레슨이면 심화 레슨이나 학습 홈으로 */
  const deep=HERE?.deep.find(id=>BOOKS[id]);
  return deep?`<a href="book.html?b=${deep}">심화 레슨: ${esc(BOOKS[deep].ko)}</a>`:'<a href="learn.html">학습 홈</a>'};
function startTrain(){
  clearTimeout(S.timer);
  S.train={at:L.train.from,over:false};S.n=MAIN[L.train.from];S.sel=S.bad=null;S.hint=0;S.busy=true;
  document.body.classList.add("train");
  say("");trainMoves();render();later(step,500);
}
function stopTrain(){
  clearTimeout(S.timer);const n=S.n;
  S.train=S.sel=S.bad=null;S.busy=false;S.n=START;
  document.body.classList.remove("train");go(n,true);render();
}
function forward(slide){
  S.train.at++;S.n=MAIN[S.train.at];S.sel=S.bad=null;S.hint=0;
  play(snd(S.n));trainMoves();render(slide?S.n.m:null);
}
function step(){
  const KEYS=L.train.keys,left=KEYS.filter(k=>k>S.train.at);
  if(!left.length){
    S.train.over=true;S.busy=false;finish();contents();
    const next=nextOf();
    if(next)REVIEW.setLast(hrefOf(next),`${B.ko}: ${next.t}`);
    if(!S.train.missed){if(REVIEW.all()[rid()])REVIEW.hit(rid());else REVIEW.learned(rid(),{b:BID,l:L.id,t:`${B.ko}: ${L.t}`})}
    say(`<b>핵심 수를 모두 뒀다.</b><div class="kacts"><button data-a="again">다시 두기</button>${nextLink()}</div>`,"good");
    render();return;
  }
  if(left[0]===S.train.at+1){S.busy=false;say(`<b>${B.side==="w"?"백":"흑"} 차례</b> ${KEYS.length-left.length+1} / ${KEYS.length}`);render();return}
  S.busy=true;forward(true);later(step,650);
}
function attempt(from,to,slide){
  const g=new Chess(S.n.fen),want=goal(),legal=g.moves({square:from,verbose:true}).filter(m=>m.to===to);
  S.sel=null;
  if(!legal.length){render();return}
  const m=legal.find(x=>x.san===want.m.san)||legal.find(x=>!x.promotion||x.promotion==="q");
  if(m.san===want.m.san){S.busy=true;forward(slide);later(step,700);return}
  if(L.train.alt?.[S.train.at+1]?.includes(m.san)){say(`<b>${esc(m.san)}도 좋은 수다.</b> 이 레슨에서 둔 수를 찾아 보세요.`);render();return}
  missed();S.bad=to;S.busy=true;play("incorrect");say("<b>다른 수를 찾아 보세요.</b>","bad");render();
  later(()=>{S.bad=null;S.busy=false;render()},400);
}

/* 조작 */
function drop(){floatEl?.remove();floatEl=null;document.body.classList.remove("grabbing")}
bEl.addEventListener("pointerdown",e=>{
  if(drag)return;
  if(draw.down(e)){if(S.sel){S.sel=null;render()}return}
  if(e.button)return;
  if(draw.clear())render();
  if(!live())return;
  const s=sqAt(e.clientX,e.clientY);if(!s)return;
  e.preventDefault();try{bEl.setPointerCapture(e.pointerId)}catch(_){}
  const p=new Chess(S.n.fen).get(s);
  if(p?.color!==B.side){if(S.sel)attempt(S.sel,s,true);return}
  const w=bEl.getBoundingClientRect().width/8;
  drag={from:s,id:e.pointerId,was:S.sel===s,w,moved:false,x:e.clientX,y:e.clientY};S.sel=s;
  floatEl=document.createElement("i");floatEl.className=`pc ${p.color}${p.type} float`;floatEl.style.width=floatEl.style.height=w+"px";
  floatEl.style.transform=`translate(${e.clientX-w/2}px,${e.clientY-w/2}px)`;
  document.body.append(floatEl);document.body.classList.add("grabbing");render();
});
addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId)return;
  floatEl.style.transform=`translate(${e.clientX-drag.w/2}px,${e.clientY-drag.w/2}px)`;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>3)drag.moved=true;
});
addEventListener("pointerup",e=>{
  if(drag?.id!==e.pointerId)return;
  const d=drag,to=sqAt(e.clientX,e.clientY);drag=null;drop();
  if(to&&to!==d.from){attempt(d.from,to,false);return}
  if(to===d.from&&d.was&&!d.moved)S.sel=null;
  render();
});
bEl.addEventListener("pointercancel",()=>{if(drag){drag=null;S.sel=null;drop();render()}});
$("#kFirst").onclick=()=>go(START);
$("#kPrev").onclick=()=>go(S.n.prev);
$("#kNext").onclick=()=>go(S.n.next);
$("#kLast").onclick=()=>go(lastOf(S.n));
$("#kTrain").onclick=startTrain;
$("#kStop").onclick=stopTrain;
$("#kHint").onclick=()=>{if(live()){S.hint++;if(S.hint===2)missed();render()}};
$("#kMsg").onclick=e=>{if(e.target.closest("[data-a=again]"))startTrain()};
$("#kText").addEventListener("click",e=>{const b=e.target.closest(".kmv");if(b)go(NODES[b.dataset.n])});
addEventListener("keydown",e=>{
  if(S.train||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.("input,select,textarea"))return;
  const f={ArrowLeft:"#kPrev",ArrowRight:"#kNext",Home:"#kFirst",End:"#kLast"}[e.key];
  if(f){e.preventDefault();$(f).click()}
});

/* 목차 */
function contents(){
  $("#kToc").innerHTML=B.chapters.map((c,i)=>`<li><details${HERE||c.list.includes(L)?" open":""}><summary><b><i>${i+1}</i>${esc(c.t)}</b></summary><ol>${c.list.map(l=>`<li><a href="${l.href||"#"+l.id}"${l===L?' aria-current="page"':""}><span>${esc(l.t)}</span>${learned(l)?'<i class="ok" role="img" aria-label="끝냄"></i>':""}</a></li>`).join("")}</ol></details></li>`).join("");
}
/* 레슨은 주소의 # 뒤 이름으로 연다 (book.html?b=najdorf#why-a6) */
function openLesson(l){
  clearTimeout(S.timer);
  draw.clear();
  L=l;START.next=null;NODES=[START];MAIN=[START];
  Object.assign(S,{n:START,train:null,sel:null,bad:null,hint:0,busy:false});
  document.body.classList.remove("train");
  document.title=`${L.t} - ${B.ko} - 한 수`;
  $("#kTitle").textContent=L.t;
  $("#kText").innerHTML=article();$("#kText").scrollTop=0;
  for(const b of [...document.querySelectorAll("#kText .fn")].reverse()){
    const t=document.createElement("p");
    t.id="tip"+b.dataset.tip;t.className="tipbox";t.hidden=true;t.textContent=[].concat(L.tip)[b.dataset.tip-1];b.closest("p").after(t);
    b.onclick=()=>{t.hidden=!t.hidden;b.setAttribute("aria-expanded",String(!t.hidden));if(!t.hidden)t.scrollIntoView({block:"nearest"})};
  }
  $("#kTrain").hidden=!L.train;
  REVIEW.setLast(hrefOf(L),`${B.ko}: ${L.t}`);
  if(!L.train){
    finish();
    $("#kText").insertAdjacentHTML("beforeend",`<div class="kacts">${nextLink()}</div>`);
  }
  if(!wide.matches)$("#kSide").open=false;
  contents();render();
}
/* 주소에 레슨이 없으면 아직 안 끝낸 첫 레슨을 연다 */
const byHash=()=>LESSONS.find(l=>l.id===location.hash.slice(1))||LESSONS.find(l=>!learned(l))||LESSONS[0];
document.addEventListener("click",e=>{
  const a=e.target.closest('#kToc a[href^="#"],.kacts a[href^="#"]');if(!a)return;
  e.preventDefault();
  const l=LESSONS.find(x=>"#"+x.id===a.getAttribute("href"));
  history.pushState(null,"","#"+l.id);openLesson(l);scrollTo({top:0});
});
addEventListener("popstate",()=>openLesson(byHash()));
$("#kBook").textContent=B.ko;
/* 변화 나무가 있는 오프닝은 나무에서 보던 자리로 돌아간다 */
const TREE=[HERE,PARENT].find(o=>o?.tree);
let spot="";try{spot=TREE&&sessionStorage.getItem("hansu-tree-"+TREE.id)||""}catch(e){}
$("#kBack").href=TREE?`tree.html?b=${TREE.id}${spot&&"#"+spot}`:PARENT?"book.html?b="+PARENT.id:"learn.html";
$("#kBack").textContent="← "+(TREE?TREE.ko+" 변화":PARENT?PARENT.ko:"학습 홈");
const wide=matchMedia("(min-width:1101px)"),fold=()=>{$("#kSide").open=wide.matches};
wide.addEventListener("change",fold);fold();
L=byHash();history.replaceState(null,"","#"+L.id);openLesson(L);
})();
