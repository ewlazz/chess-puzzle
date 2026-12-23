"use strict";
/* 전적 리포트가 찾은 약점에 맞는 레슨을 고른다. 맞는 레슨이 없으면 빈 목록을 준다.
   오프닝은 js/opening-index.js의 is와 at으로 찾고, 나머지는 아래 표를 쓴다. 이름은 learn.html의 레슨 이름과 같다 */
window.LessonLinks=(()=>{
const NAME={
  "opening-center":"중앙 차지하기","opening-development":"기물 전개와 템포","castle-timing":"캐슬링 타이밍",
  fork:"포크","mate-safety":"한 수 메이트를 막는 법",
  "calc-checks":"강제 수 (1) 체크","calc-captures":"강제 수 (2) 잡는 수",
  "calc-free":"두기 전에 확인 (1) 공짜 기물","calc-leave":"두기 전에 확인 (2) 떠난 칸과 간 칸","calc-last-move":"두기 전에 확인 (3) 상대가 방금 둔 수",
  "mates-mix-1":"메이트 종합 (1)","mates-mix-2":"메이트 종합 (2)",
  convert:"이기는 판 굳히기 (1) 무엇을 바꿀까","convert-2":"이기는 판 굳히기 (2) 반격 막기","trade-4":"교환 판단 (4) 엔드게임으로 갈까",
  key:"핵심 칸 (1) 들어가면 이기는 칸","key-2":"핵심 칸 (2) 먼저 가는 길",opp:"오포지션 (1) 마주 보기",square:"스퀘어 규칙",breakthrough:"폰 돌파 (1) 3 대 3","outside-passer":"다른 쪽의 통과폰","spare-tempo":"여분의 템포",
  lucena:"루세나 (1) 이기는 자리",philidor:"필리도어 (1) 비기는 자리","rook-many-1":"폰이 많은 룩 엔드게임 (1) 킹이 올라간다","behind-1":"통과폰 뒤의 룩 (1) 내 폰","cutoff-1":"킹 차단 (1) 세로로 막기",longside:"옆선 수비",vancura:"바쿠라",rookpawnr:"맨 끝 줄 폰과 룩",
  "rook-pawn-1":"룩 대 폰 (1) 킹으로 잡기","rook-pawn-2":"룩 대 폰 (2) 킹 떼어놓기","rook-pawn-3":"룩 대 폰 (3) 비기는 방법",
  qvp:"퀸 대 폰 (1) 이기는 폰","queen-pawn-2":"퀸 대 폰 (2) 비기는 폰",
  "opposite-bishops":"색이 다른 비숍 (1) 비기는 이유","opposite-bishops-2":"색이 다른 비숍 (2) 이기는 방법",
  "bad-bishop":"좋은 비숍과 나쁜 비숍 (1) 지는 이유","bad-bishop-2":"좋은 비숍과 나쁜 비숍 (2) 이기고 버티는 방법",
  "knight-knight":"나이트 대 나이트","knight-guard":"폰을 지키는 나이트","knight-pawn":"나이트 대 폰 (1) 혼자 막기","knight-pawn-2":"나이트 대 폰 (2) 맨 끝 줄 폰",
  "bishop-knight":"비숍 대 나이트 (1) 비숍이 좋을 때","bishop-knight-2":"비숍 대 나이트 (2) 나이트가 좋을 때",
  "queen-end-1":"퀸 엔드게임 (1) 체크 피하기","queen-end-2":"퀸 엔드게임 (2) 통과폰","queen-end-3":"퀸 엔드게임 (3) 비기는 방법",
  "queen-rook-1":"퀸 대 룩 (1) 이기는 자리","queen-rook-3":"퀸 대 룩 (3) 룩으로 비기기",
  "rook-bishop":"룩 대 비숍","rook-knight":"룩 대 나이트","rook-bishop-rook-1":"룩과 비숍 대 룩 (1) 이기는 자리","rook-bishop-rook-2":"룩과 비숍 대 룩 (2) 비기는 방법"
};
const WEAK={
  opening:["opening-development","opening-center","castle-timing"],
  short:["opening-development","castle-timing","mate-safety"],
  convert:["convert","convert-2","trade-4"],
  gave:["calc-last-move","calc-leave","calc-free"],
  mate:["calc-checks","mates-mix-1","mates-mix-2"],
  take:["calc-captures"],
  fork:["fork"]
};
/* 엔드게임 종류: 이름과 레슨 */
const END={
  pawn:["폰 엔드게임",["key","opp","square","outside-passer","breakthrough","spare-tempo","key-2"]],
  rook:["룩 엔드게임",["lucena","philidor","rook-many-1","behind-1","cutoff-1","longside","vancura","rookpawnr"]],
  rookPawn:["룩 대 폰",["rook-pawn-1","rook-pawn-2","rook-pawn-3"]],
  queen:["퀸 엔드게임",["queen-end-1","queen-end-2","queen-end-3"]],
  queenPawn:["퀸 대 폰",["qvp","queen-pawn-2"]],
  queenRook:["퀸 대 룩",["queen-rook-1","queen-rook-3"]],
  oppositeBishops:["색이 다른 비숍",["opposite-bishops","opposite-bishops-2"]],
  bishops:["색이 같은 비숍",["bad-bishop","bad-bishop-2"]],
  knights:["나이트 대 나이트",["knight-knight","knight-guard"]],
  knightPawn:["나이트 대 폰",["knight-pawn","knight-pawn-2"]],
  bishopKnight:["비숍 대 나이트",["bishop-knight","bishop-knight-2"]],
  rookBishop:["룩 대 비숍",["rook-bishop"]],
  rookKnight:["룩 대 나이트",["rook-knight"]],
  rookBishopRook:["룩과 비숍 대 룩",["rook-bishop-rook-1","rook-bishop-rook-2"]]
};
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return {}}};
/* 안 배운 레슨을 앞에 둔다 */
function pick(ids,n=2){
  const done=read("hansu-egl"),L=[...new Set(ids)].map(id=>({t:NAME[id],href:"learn.html?c="+id,done:!!done[id]}));
  return [...L.filter(x=>!x.done),...L.filter(x=>x.done)].slice(0,n);
}
/* 엔드게임 종류. 양쪽에 남은 기물로 정하고, 레슨이 없는 모양은 null */
function endType(fen){
  const w=[],b=[];let wp=0,bp=0,dark=0;
  fen.split(" ")[0].split("/").forEach((row,r)=>{let f=0;for(const ch of row){if(/\d/.test(ch)){f+=+ch;continue}
    const t=ch.toLowerCase(),white=ch!==t;
    if(t==="p")white?wp++:bp++;
    else if(t!=="k"){(white?w:b).push(t);if(t==="b")dark+=(r+f)%2}
    f++}});
  if(w.length+b.length>3)return null;
  const pawns=wp+bp,W=w.sort().join(""),B=b.sort().join(""),two=[W,B].sort().join("-");
  /* 기물이 한쪽에만 있으면 그쪽에 폰이 없고 상대에게 폰이 있을 때만 */
  const alone=(x,max)=>(W===x&&!B&&!wp&&bp>0&&bp<=max)||(B===x&&!W&&!bp&&wp>0&&wp<=max);
  if(!W&&!B)return pawns?"pawn":null;
  if(alone("r",3))return "rookPawn";
  if(alone("q",1))return "queenPawn";
  if(alone("n",2))return "knightPawn";
  if(two==="r-r")return pawns?"rook":null;
  if(two==="q-q")return pawns?"queen":null;
  if(two==="b-b")return pawns?(dark===1?"oppositeBishops":"bishops"):null;
  if(two==="n-n")return pawns?"knights":null;
  if(two==="b-n")return pawns?"bishopKnight":null;
  if(!pawns)return {"q-r":"queenRook","b-r":"rookBishop","n-r":"rookKnight","br-r":"rookBishopRook"}[two]||null;
  return null;
}
/* 엔드게임 페이지의 '내 판의 엔드게임'에서 찾아 둔 개념을 먼저 보여 준다 */
function end(type,n,user){
  if(!END[type])return [];
  const ids=END[type][1],M=read("hansu-myeg"),count={};
  if(user&&M.user===user)Object.values(M.g||{}).forEach(x=>{const c=x&&x.k&&x.k.c;if(ids.includes(c))count[c]=(count[c]||0)+1});
  return pick([...Object.keys(count).sort((a,b)=>count[b]-count[a]),...ids],n);
}
/* 오프닝 이름(영어)과 내 색에 맞는 레슨. 변화 레슨이 있으면 앞에 둔다 */
const plain=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f'’:]/g,"").replace(/\s+/g," ").trim();
function opening(name,side,n=2){
  const s=plain(name),o=(window.OPENINGS||[]).filter(g=>g.side===side).flatMap(g=>g.list).find(o=>o.is&&o.is.test(s));
  if(!s||!o)return [];
  const done=read("hansu-book"),egl=read("hansu-egl");
  const L=(o.at||[]).filter(([re])=>re.test(s)).map(([,href,t])=>{const [,b,l]=/b=([^#]+)#(.+)/.exec(href)||[],c=(/c=(.+)/.exec(href)||[])[1];return {t,href,done:!!(l?(done[b]||{})[l]:c&&egl[c])}});
  return [...L,{t:o.ko,href:"book.html?b="+o.id,done:false}].slice(0,n);
}
const html=L=>L.length?`<div class="lsns">${L.map(x=>`<a class="lsn${x.done?" read":""}" href="${x.href}">${x.t}${x.done?'<i role="img" aria-label="배움"></i>':""}</a>`).join("")}</div>`:"";
return {weak:(k,n)=>pick(WEAK[k]||[],n),end,endType,endName:t=>END[t]?END[t][0]:"",opening,html,NAME,WEAK,END};
})();
