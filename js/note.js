"use strict";
/* 복기 노트: 내 경기를 넘기며 수마다 코멘트, 화살표, 변화를 남기고 나중에 엔진과 비교한다.
   노트 하나가 localStorage의 hansu-note-<id> 하나다. hansu-로 시작하므로 기록 내보내기에 같이 들어간다.
   {id, made, upd, game, eng: 엔진을 켰는지, sum: 배운 점,
    c: {자리: {t: 코멘트, r: 엔진을 본 뒤의 코멘트, d: 화살표와 칸 표시, p: 1이면 글에 판을 넣는다}},
    g: [[a, b]…]  a번째 수부터 b번째 수까지의 GIF,
    v: [{at, m: [san…]}]  at번째 수까지 둔 자리에서 갈라진 변화,
    e: {ev, best, cls}  엔진 분석 결과}
   자리 이름은 본 수순이면 "12"(12번째 수를 둔 뒤), 변화면 "12:Nf3_d5" */
(()=>{
const KEY="hansu-note-",NEW="hansu-note-new",F="abcdefgh",RL={win:"승",loss:"패",draw:"무",abort:"중단"};
const {engine,parse,whiteCp,evalText,CL,clIco,uciObj}=window.ANA;
const readNote=id=>{try{const n=JSON.parse(localStorage.getItem(KEY+id));return n&&n.game?n:null}catch(e){return null}};
const allNotes=()=>Object.keys(localStorage).filter(k=>k.startsWith(KEY)).map(k=>readNote(k.slice(KEY.length))).filter(Boolean).sort((a,b)=>b.upd-a.upd);
const day=t=>{if(!t)return "";const d=new Date(t);return `${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`};
const badge=g=>RL[g.res]?`<span class="res ${g.res}">${RL[g.res]}</span>`:"<span></span>";
const player=p=>esc(p.name)+(p.rating?" "+esc(p.rating):"");
const err=t=>{$("#nErr").textContent=t||""};

/* 같은 경기는 같은 노트로. PGN처럼 번호가 없는 경기는 수순으로 번호를 만든다 */
function noteId(g){
  if(g.id&&!["paste","play","fen"].includes(g.id))return String(g.id);
  let h=0;const s=[g.setup,g.my.name,g.op.name,...parse(g).moves.map(m=>m.san)].join(" ");
  for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;
  return `p${(h>>>0).toString(36)}-${s.length}`;
}
function start(game){
  if(game.rules&&game.rules!=="chess"){err("일반 체스만 복기할 수 있다.");return}
  try{sessionStorage.setItem(NEW,JSON.stringify(game))}catch(e){}
  location.href="note.html?new=1";
}

/* ── 첫 화면 ── */
function home(){
  $("#home").hidden=false;
  const list=allNotes();
  $("#notes").innerHTML=list.map(n=>{
    const g=n.game,cnt=Object.values(n.c).filter(c=>c.t||c.r).length;
    return `<a class="nc" href="note.html?id=${encodeURIComponent(n.id)}">${badge(g)}<b>${player(g.op)}</b><small>${[cnt?`코멘트 ${cnt}`:"",day(g.end?g.end*1000:n.made)].filter(Boolean).join(" · ")}</small>${n.sum?`<p>${esc(n.sum)}</p>`:""}</a>`;
  }).join("")||'<p class="empty">아직 쓴 노트가 없다.</p>';
  $("#bk").hidden=!list.length;$("#bk").onclick=()=>BACKUP.save();
  recent();
  let me="w";
  document.querySelectorAll("#pgnF [data-me]").forEach(b=>b.onclick=()=>{me=b.dataset.me;document.querySelectorAll("#pgnF [data-me]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  $("#pgnF").onsubmit=async e=>{
    e.preventDefault();err("");
    const t=$("#pgnT").value.trim();if(!t)return;
    let g=null;
    if(GAMES.lichessLink(t)){
      try{g=await GAMES.fromLichess(t+(me==="b"&&!/\/black/.test(t)?"/black":""))}catch(e){err("리체스 게임을 불러오지 못했다.");return}
    }else g=GAMES.gameFromPgn(t,"","",me);
    if(!g||!parse(g).moves.length){err("PGN을 읽지 못했다.");return}
    start(g);
  };
}
async function recent(){
  const box=$("#recentG"),me=ME.get(),li=LI.name;
  if(!me&&!li){
    box.innerHTML='<button type="button" class="ract">체스닷컴 닉네임 연결</button>';
    box.firstChild.onclick=e=>{e.stopPropagation();$("#acb").click();scrollTo({top:0})};return;
  }
  box.innerHTML='<p class="empty">불러오는 중</p>';
  let L=[];
  try{
    if(me){
      const user=me.toLowerCase(),ar=(await GAMES.get(`${GAMES.API}player/${encodeURIComponent(user)}/games/archives`)).archives||[];
      /* 달이 막 바뀌었으면 지난달까지 */
      for(const u of ar.slice(-2).reverse()){
        if(L.length>=8)break;
        L.push(...((await GAMES.get(u)).games||[]).filter(g=>g.white&&g.black).map(g=>GAMES.norm(g,user)).sort((a,b)=>b.end-a.end));
      }
    }else{
      const r=await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(li)}?pgnInJson=true&clocks=true&opening=true&max=12`,{headers:{Accept:"application/x-ndjson"}});if(!r.ok)throw new Error(r.status);
      L=(await r.text()).split("\n").filter(x=>x.trim()).map(x=>GAMES.normLi(JSON.parse(x),li.toLowerCase()));
    }
  }catch(e){box.innerHTML='<p class="empty">경기를 불러오지 못했다.</p>';return}
  L=L.filter(g=>g.pgn&&(!g.rules||g.rules==="chess")).slice(0,8);
  box.innerHTML=L.map((g,i)=>`<div class="nr">${badge(g)}<div><b>${player(g.op)}</b><small>${[day(g.end*1000),g.me==="w"?"백":"흑",esc(g.how)].join(" · ")}</small></div><button type="button" class="ab" data-i="${i}">${readNote(noteId(g))?"이어 쓰기":"복기"}</button></div>`).join("")||'<p class="empty">최근에 둔 경기가 없다.</p>';
  box.insertAdjacentHTML("beforeend",`<p><a class="lnk" href="stats.html?user=${encodeURIComponent(me||li)}${me?"":"&site=li"}&tab=games">전적에서 더 찾기</a></p>`);
  box.onclick=e=>{const b=e.target.closest("[data-i]");if(b)start(L[b.dataset.i])};
}

/* ── 노트 ── */
let N,G,saved=false,saveT=0,orient="w",pen=false,sel=null,drag=null,floatEl=null;
/* 지금 자리: 본 수순의 at번째, 변화를 보고 있으면 거기서 line의 i수를 더 둔 곳 */
let P={at:0,line:null,i:0};
const keyOf=(at,sans)=>sans.length?`${at}:${sans.join("_")}`:String(at);
const key=()=>keyOf(P.at,P.line?P.line.slice(0,P.i):[]);
const at=k=>N.c[k]||{};
function put(k,o){
  const c={...N.c[k],...o};for(const x in c)if(!c[x])delete c[x];
  if(Object.keys(c).length)N.c[k]=c;else delete N.c[k];
  save();
}
/* 처음 무언가 적을 때 노트가 생긴다 */
function save(){clearTimeout(saveT);saveT=setTimeout(flush,250)}
function flush(){
  if(!saveT)return;clearTimeout(saveT);saveT=0;N.upd=Date.now();
  try{
    localStorage.setItem(KEY+N.id,JSON.stringify(N));err("");
    if(!saved){saved=true;$("#nDel").hidden=false;sessionStorage.removeItem(NEW);history.replaceState(null,"","note.html?id="+encodeURIComponent(N.id))}
  }catch(e){err("저장 공간이 모자라서 저장하지 못했다.")}
}
addEventListener("pagehide",()=>N&&flush());
document.addEventListener("visibilitychange",()=>{if(N&&document.hidden)flush()});

function state(){
  if(!P.line||!P.i)return {fen:G.fens[P.at],mv:G.moves[P.at-1],prev:G.fens[P.at-1]};
  const g=new Chess(G.fens[P.at]);let mv,prev;
  for(const s of P.line.slice(0,P.i)){prev=g.fen();mv=g.move(s)}
  return {fen:g.fen(),mv,prev};
}
const numOf=(fen,san)=>{const p=fen.split(" ");return p[5]+(p[1]==="w"?". ":"... ")+san};

/* 소리 */
let soundOn=true;try{soundOn=localStorage.getItem("hansu-sound")!=="off"}catch(e){}
const audio={},play=k=>{if(!soundOn)return;try{const a=audio[k]||(audio[k]=new Audio("sounds/"+k+".mp3"));a.currentTime=0;a.play().catch(()=>{})}catch(e){}};
const snd=m=>/[+#]/.test(m.san)?"move-check":/[kq]/.test(m.flags)?"castle":m.captured?"capture":m.color!==N.game.me?"move-opponent":"move-self";

/* 판 */
const bEl=$("#nb8"),order=()=>Array.from({length:64},(_,i)=>{const r=i>>3,c=i&7;return orient==="w"?F[c]+(8-r):F[7-c]+(r+1)});
const xy=s=>{const f=F.indexOf(s[0]),r=Number(s[1]);return orient==="w"?[f+.5,8.5-r]:[7.5-f,r-.5]};
const sqAt=(x,y)=>{const b=bEl.getBoundingClientRect(),c=Math.floor((x-b.left)/b.width*8),r=Math.floor((y-b.top)/b.height*8);return c<0||c>7||r<0||r>7?null:order()[r*8+c]};
const draw=userMarks({board:bEl,sqAt,xy,pen:()=>pen,render:()=>{put(key(),{d:draw.get()});board();moves()}});
const clsAt=()=>N.eng&&N.e&&!P.line&&P.at?N.e.cls[P.at-1]:null;
const FINE=["best","brilliant","great","book","forced"];
function board(){
  const {fen,mv}=state(),g=new Chess(fen),to=sel?g.moves({square:sel,verbose:true}).map(m=>m.to):[],cl=clsAt();
  bEl.innerHTML=order().map((s,i)=>{
    const p=g.get(s),dark=(F.indexOf(s[0])+Number(s[1]))%2===1;
    const cls=["s8",dark?"d":"l",mv&&(mv.from===s||mv.to===s)?"lm":"",sel===s?"sel":"",p?.type==="k"&&p.color===g.turn()&&g.in_check()?"chk":"",p?.color===g.turn()?"own":""].join(" ");
    const co=(i%8===0?`<span class="co r">${s[1]}</span>`:"")+(i>55?`<span class="co f">${s[0]}</span>`:"");
    const bd=cl&&mv.to===s?clIco(cl,"badge"+(i<8?" t0":"")+(i%8===7?" r0":"")):"";
    return `<div class="${cls}" data-sq="${s}">${draw.square(s)}${co}${p?`<i class="pc ${p.color}${p.type}${drag?.from===s?" ghost":""}"></i>`:""}${bd}${to.includes(s)?`<b class="${p?"cp8":"dt8"}"></b>`:""}</div>`;
  }).join("");
  const b=cl&&!FINE.includes(cl)&&N.e.best[P.at-1];
  $("#nmarks").innerHTML=(b?boardArrow(xy(b.slice(0,2)),xy(b.slice(2,4)),"#1bada6"):"")+draw.svg();
  $("#nWipe").hidden=!draw.get();
  const who=c=>{const x=N.game.me===c?N.game.my:N.game.op,t=clock(c);return `<span>${esc(x.name)} <em>${esc(x.rating)}</em>${matBar(fen,c)}</span>${t==null?"":`<span class="clk">${mmss(t)}</span>`}`};
  $("#nwT").innerHTML=who(orient==="w"?"b":"w");$("#nwB").innerHTML=who(orient);
}
/* 시계: 기보에 수마다 남은 시간이 있을 때만 */
const timed=()=>G.clk.length===G.moves.length&&N.game.tclass!=="daily";
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
const turn=i=>G.fens[i].split(" ")[1];
function clock(c,to=P.at){if(!timed())return null;let v=G.base||null;for(let k=0;k<to;k++)if(turn(k)===c)v=G.clk[k];return v}
function spent(){
  if(P.line||!P.at||!timed())return null;
  const k=P.at-1,before=clock(turn(k),k),inc=Number(String(N.game.tc).split("+")[1])||0;
  return before==null?null:Math.max(0,Math.round(before-G.clk[k]+inc));
}

/* 코멘트 칸 */
const evt=v=>Math.abs(v)<9000?(v>0?"+":"")+(v/100).toFixed(2):Math.abs(v)===10000?"메이트":(v>0?"":"-")+"M"+Math.round((10000-Math.abs(v))/10);
function panel(){
  const {mv,prev}=state(),c=at(key()),cl=clsAt(),t=spent(),mine=mv&&mv.color===N.game.me;
  $("#nMove").innerHTML=(cl?clIco(cl,"dot"):"")+esc(mv?numOf(prev,mv.san):"시작");
  $("#nTime").textContent=t==null?"":t<60?`${t}초`:`${Math.floor(t/60)}분 ${t%60}초`;
  $("#nT").value=c.t||"";$("#nT").placeholder=!mv?"코멘트":P.line?"이 변화는 어땠을까?":mine?"무슨 생각으로 뒀나?":"상대는 무엇을 노렸나?";
  $("#nR").value=c.r||"";$("#nAfter").hidden=!N.eng&&!c.r;
  let h="";
  if(cl){
    h=`${CL[cl].l} · ${evt(N.e.ev[P.at-1])} → ${evt(N.e.ev[P.at])}`;
    const b=!FINE.includes(cl)&&N.e.best[P.at-1],m=b&&new Chess(prev).move(uciObj(b));
    if(m)h+=` · 최선 <button type="button" data-best="${b}">${esc(m.san)}</button>`;
  }
  $("#nBest").innerHTML=h;$("#nBest").hidden=!h;
  $("#nPic").textContent=c.p?"글에서 판 빼기":"글에 판 넣기";
}
$("#nBest").onclick=e=>{const b=e.target.closest("[data-best]");if(b){P={at:P.at-1,line:null,i:0};enter(uciObj(b.dataset.best),true)}};
$("#nT").oninput=e=>{put(key(),{t:e.target.value.trim()?e.target.value:""});moves();missed()};
$("#nR").oninput=e=>{put(key(),{r:e.target.value.trim()?e.target.value:""});moves();missed()};
$("#nSum").oninput=e=>{N.sum=e.target.value;save()};
$("#nWipe").onclick=()=>{draw.clear();put(key(),{d:null});board();moves()};

/* 코멘트나 그림이 있는 수에 붙는 표시. 글은 그 수로 가면 코멘트 칸에 나온다 */
const mark=k=>at(k).t||at(k).r||at(k).d?'<svg class="nmk" viewBox="0 0 16 16" role="img" aria-label="코멘트 있음"><path d="M2 2h12v9H8l-3.5 3.5V11H2z"/></svg>':"";
$("#nPic").onclick=()=>{put(key(),{p:at(key()).p?0:1});panel()};
/* 수순. 변화는 그 줄 아래에 */
function moves(){
  const here=key();let h="",wait="",row=null;
  const vars=i=>N.v.map((v,vi)=>{
    if(v.at!==i)return "";
    const g=new Chess(G.fens[i]);
    return `<div class="nvar">${v.m.map((s,j)=>{
      const p=g.fen().split(" "),k=keyOf(i,v.m.slice(0,j+1));g.move(s);
      const no=p[1]==="w"?`<em>${p[5]}.</em> `:j?"":`<em>${p[5]}...</em> `;
      return `${no}<button type="button" class="vm${k===here?" on":""}" data-v="${vi}" data-j="${j+1}">${esc(s)}${mark(k)}</button>`;
    }).join(" ")}<button type="button" class="vx" data-x="${vi}">지우기</button></div>`;
  }).join("");
  const gap='<span class="gap">…</span>',close=()=>{if(row){h+=`<div class="mrow"><span>${row.n}</span>${row.a}${row.b||"<span></span>"}</div>`;row=null}h+=wait;wait=""};
  if(N.c[0])h+=`<div class="mrow"><span></span><button type="button" class="mv${here==="0"?" on":""}" data-k="0">시작${mark("0")}</button><span></span></div>`;
  G.moves.forEach((m,i)=>{
    const k=String(i+1),w=turn(i)==="w",cl=N.eng&&N.e?.cls[i];
    const cell=`<button type="button" class="mv${k===here?" on":""}" data-k="${k}">${cl&&!["best","excellent","good","book","forced"].includes(cl)?clIco(cl,"mi"):""}${esc(m.san)}${mark(k)}</button>`;
    if(w)row={n:G.fens[i].split(" ")[5],a:cell};
    else{row=row||{n:G.fens[i].split(" ")[5],a:gap};row.b=cell}
    wait+=vars(i);if(!w)close();
  });
  close();h+=vars(G.moves.length);
  const el=$("#nMoves"),top=el.scrollTop;el.innerHTML=h;el.scrollTop=top;
  const on=el.querySelector(".on");
  if(on){const y=on.offsetTop;if(y<el.scrollTop||y>el.scrollTop+el.clientHeight-50)el.scrollTop=y-el.clientHeight/3}
}
$("#nMoves").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.k)go({at:Number(d.k),line:null,i:0});
  else if(d.v)go({at:N.v[d.v].at,line:N.v[d.v].m,i:Number(d.j)});
  else if(d.x){
    /* 이 변화에만 있던 자리의 코멘트도 같이 지운다 */
    const [v]=N.v.splice(Number(d.x),1),keep=new Set(N.v.flatMap(x=>x.m.map((_,j)=>keyOf(x.at,x.m.slice(0,j+1)))));
    v.m.forEach((_,j)=>{const k=keyOf(v.at,v.m.slice(0,j+1));if(!keep.has(k))delete N.c[k]});
    save();
    if(P.line&&!keep.has(key()))go({at:v.at,line:null,i:0});else moves();
  }
};

/* 이동 */
function go(p,slide,back){
  P=p;sel=null;draw.set(at(key()).d);
  board();panel();moves();look();
  if(slide){slideMove(bEl,slide,back);play(snd(slide))}
}
function step(d){
  const s=state();
  if(d<0){
    if(!P.line&&!P.at)return;
    go(!P.line?{at:P.at-1,line:null,i:0}:P.i>1?{...P,i:P.i-1}:{at:P.at,line:null,i:0},s.mv,true);
  }else{
    if(P.line?P.i>=P.line.length:P.at>=G.moves.length)return;
    P=P.line?{...P,i:P.i+1}:{...P,at:P.at+1};go(P,state().mv);
  }
}
/* 판에서 둔 수. 이미 있는 수면 그리로 가고, 없으면 변화로 남는다 */
function enter(mv,slide,quiet){
  const g=new Chess(state().fen),m=g.move(mv);if(!m)return false;
  let p;
  if(!P.line&&G.moves[P.at]?.san===m.san)p={at:P.at+1,line:null,i:0};
  else{
    const sans=[...(P.line?P.line.slice(0,P.i):[]),m.san],same=(a,n)=>sans.slice(0,n).every((s,j)=>a[j]===s);
    let v=N.v.find(v=>v.at===P.at&&v.m.length>=sans.length&&same(v.m,sans.length));
    if(!v){
      v=N.v.find(v=>v.at===P.at&&v.m.length===sans.length-1&&same(v.m,v.m.length));
      if(v)v.m.push(m.san);else N.v.push(v={at:P.at,m:sans});
      save();
    }
    p={at:P.at,line:v.m,i:sans.length};
  }
  if(quiet)P=p;else{go(p,slide&&m);if(!slide)play(snd(m))}
  return true;
}
$("#nCtl").onclick=e=>{
  const k=e.target.closest("button")?.dataset.go;
  if(k==="prev")step(-1);else if(k==="next")step(1);
  else if(k==="first")go({at:0,line:null,i:0});
  else if(k==="last")go(P.line?{...P,i:P.line.length}:{at:G.moves.length,line:null,i:0});
  else if(k==="flip"){orient=orient==="w"?"b":"w";board()}
  else if(k==="pen"){pen=!pen;sel=null;e.target.setAttribute("aria-pressed",String(pen));board()}
};
addEventListener("keydown",e=>{
  if(!N||e.ctrlKey||e.metaKey||e.altKey||drag)return;
  if(e.target.closest?.("input,select,textarea")){if(e.key==="Escape")e.target.blur();return}
  if($("#ana").classList.contains("on")||reading)return;
  if(e.key==="ArrowLeft"){step(-1);e.preventDefault()}else if(e.key==="ArrowRight"){step(1);e.preventDefault()}
});
const drop=()=>{floatEl?.remove();floatEl=null;document.body.classList.remove("grabbing")};
function tryMove(from,to,slide){
  const g=new Chess(state().fen),ms=g.moves({square:from,verbose:true}),k=g.get(from);
  /* 킹을 자기 룩 위에 놓아도 캐슬링 */
  if(k?.type==="k"&&g.get(to)?.type==="r"&&g.get(to).color===k.color&&to[1]===from[1])to=(to[0]>from[0]?"g":"c")+from[1];
  const hit=ms.filter(m=>m.to===to);
  sel=null;
  if(!hit.length){board();return}
  if(!hit[0].promotion){enter({from,to},slide);return}
  board();
  const box=$("#npromo");
  box.firstChild.innerHTML=["q","r","b","n"].map(t=>`<button type="button" data-t="${t}" aria-label="${{q:"퀸",r:"룩",b:"비숍",n:"나이트"}[t]}"><i class="pc ${k.color}${t}"></i></button>`).join("");
  box.classList.add("on");
  box.onclick=e=>{const b=e.target.closest("button");box.classList.remove("on");if(b)enter({from,to,promotion:b.dataset.t},slide)};
}
bEl.addEventListener("pointerdown",e=>{
  if(drag)return;
  if(draw.down(e)){if(sel){sel=null;board()}return}
  if(e.button)return;
  const s=sqAt(e.clientX,e.clientY);if(!s)return;
  e.preventDefault();document.activeElement?.blur();
  const g=new Chess(state().fen),p=g.get(s);
  if(sel&&sel!==s&&(p?.color!==g.turn()||g.get(sel)?.type==="k"&&p.type==="r"&&/[kq]/.test(g.moves({square:sel,verbose:true}).map(m=>m.flags).join("")))){tryMove(sel,s,true);return}
  if(p?.color!==g.turn()){if(sel){sel=null;board()}return}
  try{bEl.setPointerCapture(e.pointerId)}catch(_){}
  const w=bEl.getBoundingClientRect().width/8;
  drag={from:s,id:e.pointerId,was:sel===s,w,moved:false,x:e.clientX,y:e.clientY};sel=s;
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
  if(!to||d.was&&!d.moved)sel=null;
  board();
});
bEl.addEventListener("pointercancel",()=>{if(drag){drag=null;sel=null;drop();board()}});

/* ── 엔진 ── 노트마다 꺼진 채로 시작한다 */
const Live=engine(3);let L={fen:null,lines:[]},liveT=0,raf=0,scanning=false,scanMsg="";
Live.onInfo=x=>{L.lines[x.k-1]=x;if(!raf)raf=requestAnimationFrame(()=>{raf=0;lines()})};
function lines(){
  const dep=$("#nDep"),el=$("#nLines");
  if(!N.eng){dep.textContent=N.e?"":"내 생각을 먼저 적고 켜기";el.innerHTML="";return}
  dep.textContent=scanMsg||(L.lines[0]?"깊이 "+L.lines[0].d:"");
  const {fen}=state(),g=new Chess(fen);
  if(g.game_over()){el.innerHTML=`<p class="lempty">${g.in_checkmate()?"체크메이트":"무승부"}</p>`;return}
  if(L.fen!==fen||!L.lines.length){el.innerHTML='<p class="lempty">계산 중</p>';return}
  const t=fen.split(" ")[1];
  el.innerHTML=L.lines.map((x,li)=>{
    const c=new Chess(fen),out=[];
    for(let j=0;j<Math.min(x.pv.length,12);j++){
      const p=c.fen().split(" "),m=c.move(uciObj(x.pv[j]));if(!m)break;
      out.push(`${p[1]==="w"?`<em>${p[5]}.</em>`:j?"":`<em>${p[5]}...</em>`}<button type="button" data-l="${li}" data-j="${j}">${esc(m.san)}</button>`);
    }
    return `<div class="ln"><span class="pill ${whiteCp(x.score,t)>=0?"pw":"pb"}">${evalText(x.score,t)}</span><span class="lmv">${out.join(" ")}</span></div>`;
  }).join("");
}
$("#nLines").onclick=e=>{
  const b=e.target.closest("[data-l]"),x=b&&L.lines[b.dataset.l];if(!x||L.fen!==state().fen)return;
  const pv=x.pv.slice(0,Number(b.dataset.j)+1);
  pv.forEach((u,i)=>enter(uciObj(u),true,i<pv.length-1));
};
function look(){
  clearTimeout(liveT);
  const {fen}=state();
  if(!N.eng){if(Live.ready)Live.stop();L={fen:null,lines:[]};lines();return}
  if(L.fen===fen){lines();return}
  if(Live.ready)Live.stop();
  L={fen,lines:[]};lines();
  if(new Chess(fen).game_over())return;
  liveT=setTimeout(()=>Live.init().then(()=>{if(N.eng&&L.fen===fen)Live.go(fen,"go depth 20")}).catch(()=>{$("#nLines").innerHTML='<p class="lempty">엔진을 불러오지 못했다.</p>'}),150);
}
/* 경기 전체를 한 번 분석해 노트에 남긴다 */
async function scan(){
  if(N.e||scanning||G.moves.length<2)return;
  scanning=true;
  try{
    const X=await batchAnalyse(N.game,"go depth 14 movetime 500",(i,n)=>{scanMsg=`경기 분석 ${i}/${n}`;if(N.eng)lines()});
    if(X){N.e={ev:X.ev,best:X.best,cls:X.cls};save()}
  }catch(e){err("경기를 분석하지 못했다.")}
  scanning=false;scanMsg="";compare();
}
/* 내 실수 중에 코멘트를 달지 않은 수 */
function missed(){
  const L=N.eng&&N.e?N.e.cls.map((c,i)=>({c,i})).filter(({c,i})=>["miss","mistake","blunder"].includes(c)&&turn(i)===N.game.me&&!at(String(i+1)).t&&!at(String(i+1)).r):[];
  $("#nMiss").hidden=!L.length;
  $("#nMiss").innerHTML=`<span>코멘트 없는 내 실수</span>${L.map(({i})=>`<button type="button" data-k="${i+1}">${esc(numOf(G.fens[i],G.moves[i].san))}</button>`).join("")}`;
}
$("#nMiss").onclick=e=>{const b=e.target.closest("[data-k]");if(b)go({at:Number(b.dataset.k),line:null,i:0})};
function compare(){$("#nEng").setAttribute("aria-pressed",String(!!N.eng));board();
  /* 쓰는 중인 글은 건드리지 않는다 */
  const a=document.activeElement;if(a!==$("#nT")&&a!==$("#nR"))panel();
  moves();missed();look()}
$("#nEng").onclick=()=>{N.eng=!N.eng;save();compare();if(N.eng)scan()};

/* ── 그림과 GIF ── 글에는 고른 것만 나온다 */
const moveName=i=>i?numOf(G.fens[i-1],G.moves[i-1].san):"시작";
function frame(k){
  const [i,sans]=k.split(":"),d=at(k).d;
  if(!sans)return {fen:G.fens[i],mv:G.moves[i-1],d,cap:moveName(Number(i))};
  const g=new Chess(G.fens[i]);let mv,prev;
  for(const x of sans.split("_")){prev=g.fen();mv=g.move(x)}
  return {fen:g.fen(),mv,d,cap:numOf(prev,mv.san)};
}
/* 만든 그림은 판 모양이 같으면 다시 만들지 않는다 */
const made=new Map();
function image(kind,frames){
  const id=kind+orient+document.documentElement.style.cssText+JSON.stringify(frames);
  if(!made.has(id))made.set(id,boardImage[kind](kind==="gif"?frames:frames[0],orient).then(b=>URL.createObjectURL(b)));
  return made.get(id);
}
const range=([a,b])=>`${moveName(a)} ~ ${moveName(b)}`;
const gifFrames=([a,b])=>Array.from({length:b-a+2},(_,j)=>frame(String(a-1+j)));
/* 그림 자리를 먼저 놓고 다 만들어지면 채운다 */
function figure(kind,frames,name,tools){
  const el=document.createElement("figure");el.className="nfig";
  el.innerHTML=`<div class="nimg">만드는 중</div><figcaption><b>${kind==="gif"?esc(name):""}</b><a class="lnk" hidden>저장</a>${tools}</figcaption>`;
  image(kind,frames).then(url=>{
    const im=new Image();im.src=url;im.alt=name;im.width=560;im.height=604;el.firstChild.replaceWith(im);
    const a=el.querySelector("a");a.href=url;a.download=`${N.game.op.name} ${name}.${kind}`.replace(/[\\/:*?"<>|]/g,"");a.hidden=false;
  }).catch(()=>{el.firstChild.textContent="그림을 만들지 못했다."});
  return el;
}
const gifFig=x=>figure("gif",gifFrames(x),range(x),`<button type="button" class="lnk" data-ungif="${x.join("-")}">지우기</button>`);
function ungif(e){
  const id=e.target.closest("[data-ungif]")?.dataset.ungif;if(!id)return false;
  N.g=N.g.filter(x=>x.join("-")!==id);save();return true;
}
let shown="";
function gifs(){
  $("#nGifs").innerHTML=N.g.map(x=>`<button type="button" class="chip" data-gif="${x.join("-")}" aria-pressed="${x.join("-")===shown}">${esc(range(x))}</button>`).join("");
  const x=N.g.find(x=>x.join("-")===shown);$("#nGifV").replaceChildren(...(x?[gifFig(x)]:[]));
}
$("#nGif").ontoggle=()=>{
  if(!$("#nGif").open)return;
  const opts=G.moves.map((_,i)=>`<option value="${i+1}">${esc(moveName(i+1))}</option>`).join(""),from=Math.min(Math.max(P.at,1),G.moves.length);
  $("#gA").innerHTML=$("#gB").innerHTML=opts;$("#gA").value=from;$("#gB").value=Math.min(from+5,G.moves.length);
};
$("#gGo").onclick=()=>{
  const x=[Number($("#gA").value),Number($("#gB").value)].sort((a,b)=>a-b);shown=x.join("-");
  if(!N.g.some(y=>y.join("-")===shown)){N.g.push(x);N.g.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);save()}
  gifs();
};
$("#nGifs").onclick=e=>{const b=e.target.closest("[data-gif]");if(b){shown=shown===b.dataset.gif?"":b.dataset.gif;gifs()}};
$("#nGifV").onclick=e=>{if(ungif(e))gifs()};

/* ── 글로 읽기 ── 수순은 이어서 쓰고, 코멘트와 고른 그림이 있는 수에서 문단을 나눈다 */
let reading=false;
function read(){
  const el=$("#nRead"),out=[];let run=[];
  const add=(tag,cls,html)=>{const x=document.createElement(tag);x.className=cls;x.innerHTML=html;out.push(x)};
  const close=()=>{if(run.length){add("p","rmv",run.join(" "));run=[]}};
  /* 한 자리: 수, 그림, 글 */
  const spot=(k,name,sub)=>{
    const c=at(k);close();
    add("h3",sub?"sub":"",`<button type="button" data-k="${esc(k)}">${esc(name)}</button>${c.p?"":`<button type="button" class="lnk" data-pic="${esc(k)}">판 넣기</button>`}`);
    if(c.p)out.push(figure("png",[frame(k)],name,`<button type="button" class="lnk" data-pic="${esc(k)}">빼기</button>`));
    if(c.t)add("p",sub?"rt sub":"rt",esc(c.t));
    if(c.r)add("p",sub?"rt ra sub":"rt ra",`<small>엔진을 보고 나서</small>${esc(c.r)}`);
  };
  const has=k=>at(k).t||at(k).r||at(k).p;
  if(has("0"))spot("0","시작");
  G.moves.forEach((m,i)=>{
    const G2=N.g.filter(x=>x[0]===i+1);if(G2.length){close();G2.forEach(x=>out.push(gifFig(x)))}
    const k=String(i+1);
    if(has(k))spot(k,moveName(i+1));
    else run.push(esc(turn(i)==="w"||!run.length?moveName(i+1):m.san));
    const seen=new Set();
    N.v.filter(v=>v.at===i).forEach(v=>v.m.forEach((_,j)=>{
      const vk=keyOf(i,v.m.slice(0,j+1));if(!has(vk)||seen.has(vk))return;
      seen.add(vk);
      const g=new Chess(G.fens[i]);spot(vk,v.m.slice(0,j+1).map((s,n)=>{const f=g.fen();g.move(s);return n&&f.split(" ")[1]==="b"?s:numOf(f,s)}).join(" "),true);
    }));
  });
  close();
  if(N.sum)add("p","rsum",`<small>배운 점</small>${esc(N.sum)}`);
  el.replaceChildren(...out);
}
$("#nRead").onclick=e=>{
  const pic=e.target.closest("[data-pic]")?.dataset.pic,k=e.target.closest("[data-k]")?.dataset.k;
  if(pic!==undefined){put(pic,{p:at(pic).p?0:1});read();return}
  if(k!==undefined){
    const [i,sans]=k.split(":"),m=sans?sans.split("_"):null;view(false);
    /* 변화는 끝까지 넘길 수 있게 그 수가 든 줄로 */
    const v=m&&N.v.find(v=>v.at===Number(i)&&m.every((s,j)=>v.m[j]===s));
    go({at:Number(i),line:v?v.m:null,i:v?m.length:0});scrollTo({top:0});return;
  }
  if(ungif(e))read();
};
function view(on){
  reading=on;
  $("#nWrite").hidden=on;$("#nRead").hidden=!on;
  document.querySelectorAll("#nTabs button").forEach(b=>b.setAttribute("aria-selected",String((b.dataset.v==="read")===on)));
  if(on){if(Live.ready)Live.stop();clearTimeout(liveT);L={fen:null,lines:[]};read()}else{panel();gifs();look()}
}
$("#nTabs").onclick=e=>{const b=e.target.closest("button");if(b)view(b.dataset.v==="read")};

/* 지우기는 한 번 더 눌러야 한다 */
$("#nDel").onclick=e=>{
  const b=e.target;
  if(!b.dataset.sure){b.dataset.sure="1";b.textContent="정말 지우기";setTimeout(()=>{delete b.dataset.sure;b.textContent="노트 지우기"},4000);return}
  clearTimeout(saveT);saveT=0;localStorage.removeItem(KEY+N.id);N=null;location.href="note.html";
};
function open(n){
  N=n;N.g=N.g||[];G=parse(N.game);saved=!!readNote(N.id);orient=N.game.me==="b"?"b":"w";
  const g=N.game;
  $("#page").hidden=false;$("#nDel").hidden=!saved;
  document.title=`${g.op.name} 복기 - 한 수`;
  $("#nTitle").textContent=`${g.my.name} 대 ${g.op.name}`;
  $("#nInfo").textContent=[RL[g.res],g.how,g.end&&day(g.end*1000)].filter(Boolean).join(" · ");
  $("#nLink").hidden=!/^https:\/\//.test(g.url||"");if(!$("#nLink").hidden){$("#nLink").href=g.url;$("#nLink").textContent=g.linkText||"체스닷컴에서 보기"}
  $("#nSum").value=N.sum||"";
  go({at:0,line:null,i:0});compare();gifs();if(N.eng)scan();
}
function fresh(game){
  const id=noteId(game),old=readNote(id);if(old){history.replaceState(null,"","note.html?id="+encodeURIComponent(id));return old}
  const g={};["id","url","linkText","pgn","eco","tc","tclass","rules","end","me","res","how","my","op","setup"].forEach(k=>{if(game[k]!=null&&game[k]!=="")g[k]=game[k]});
  return {id,made:Date.now(),upd:Date.now(),game:g,eng:false,sum:"",c:{},v:[],g:[]};
}
const q=new URL(location.href).searchParams;
let n=null;
if(q.has("id"))n=readNote(q.get("id"));
else if(q.has("new")){try{const g=JSON.parse(sessionStorage.getItem(NEW));if(g)n=fresh(g)}catch(e){}}
if(n)open(n);else{if(q.has("id"))err("이 브라우저에 없는 노트다.");home()}
})();
