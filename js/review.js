"use strict";
/* 복습과 이어서 하기. learn.html과 book.html이 같이 쓴다.
   틀린 문제는 다음 날 다시 나오고, 맞힐 때마다 3일, 7일 뒤로 미뤄지다가 빠진다.
   한 번도 안 틀리고 끝낸 레슨은 7일 뒤에 문제 하나가 나온다. */
window.REVIEW=(()=>{
  const KEY="hansu-review",AT="hansu-at",LAST="hansu-last",GAP=[1,3,7];
  const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return {}}};
  const write=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
  /* n일 뒤 0시 */
  const after=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return d.getTime()};
  const edit=(k,f)=>{const o=read(k);f(o);write(k,o)};
  return {
    all:()=>read(KEY),
    due:()=>Object.entries(read(KEY)).filter(([,x])=>x.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([id,x])=>({id,...x})),
    miss:(id,where)=>edit(KEY,o=>{o[id]={...where,lvl:0,due:after(GAP[0])}}),
    /* 날짜가 되기 전에 다시 맞힌 것은 세지 않는다 */
    hit:id=>edit(KEY,o=>{const x=o[id];if(!x||x.due>Date.now())return;if(++x.lvl<GAP.length)x.due=after(GAP[x.lvl]);else delete o[id]}),
    learned:(id,where)=>edit(KEY,o=>{o[id]??={...where,lvl:2,due:after(GAP[2])}}),
    drop:id=>edit(KEY,o=>{delete o[id]}),
    /* 레슨마다 보던 쪽 */
    page:id=>Number(read(AT)[id])||0,
    setPage:(id,n)=>edit(AT,o=>{if(n)o[id]=n;else delete o[id]}),
    /* 학습 홈의 "이어서 하기"가 여는 곳 */
    last:()=>read(LAST),
    setLast:(href,t)=>write(LAST,{href,t})
  };
})();
