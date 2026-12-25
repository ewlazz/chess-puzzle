/* 보드 위 그림. 좌표는 한 칸 = 1 */
/* 다른 보드와 같은 화살표. gap: 칸 가운데에서 덜 가는 거리 */
window.boardArrow=([x1,y1],[x2,y2],color,{op=.8,gap=0}={})=>{
  const dc=Math.abs(x2-x1),dr=Math.abs(y2-y1),pts=[[x1,y1]];
  if(dc===1&&dr===2)pts.push([x1,y2]);else if(dc===2&&dr===1)pts.push([x2,y1]);
  const [px,py]=pts[pts.length-1],len=Math.hypot(x2-px,y2-py),ux=(x2-px)/len,uy=(y2-py)/len;
  const H=.44,W=.29,tx=x2-ux*gap,ty=y2-uy*gap,bx=tx-ux*H,by=ty-uy*H,j=p=>p.map(v=>+v.toFixed(3)).join(",");
  return `<g opacity="${op}"><polyline points="${pts.concat([[bx+ux*.02,by+uy*.02]]).map(j).join(" ")}" fill="none" stroke="${color}" stroke-width=".2"/><polygon points="${[[tx,ty],[bx-uy*W,by+ux*W],[bx+uy*W,by-ux*W]].map(j).join(" ")}" fill="${color}"/></g>`;
};
/* 킹이 못 가는 칸 */
window.boardCross=([x,y])=>{const r=.17;return `<rect x="${x-.5}" y="${y-.5}" width="1" height="1" fill="#C4302B" opacity=".22"/><path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}" stroke="#C4302B" stroke-width=".11" stroke-linecap="round"/>`};
/* 레슨 그림: 보드에서 at을 왼쪽 위로 하는 4×4칸만 크게 */
window.lessonPic=({fen,at,ar=[],stale})=>{
  const F="abcdefgh",g=new Chess(fen),f0=F.indexOf(at[0]),r0=Number(at[1]),xy=s=>[F.indexOf(s[0])-f0+.5,r0-Number(s[1])+.5];
  let h="";
  for(let i=0;i<16;i++){
    const f=f0+(i&3),r=r0-(i>>2),p=g.get(F[f]+r);
    h+=`<div class="s8 ${(f+r)%2?"d":"l"}">${p?`<i class="pc ${p.color}${p.type}"></i>`:""}</div>`;
  }
  return `<div class="lpic" aria-hidden="true"><div class="lpic8">${h}</div><svg class="amarks" viewBox="0 0 4 4">${stale?staleMarks(g,xy):""}${ar.map(([a,b])=>boardArrow(xy(a),xy(b),"#5C54D6")).join("")}</svg></div>`;
};
/* 스테일메이트 표시: 킹이 못 가는 빈 칸은 X, 그 칸을 공격하는 기물은 보라 화살표, 킹 앞에 묶인 기물은 남색 화살표.
   g: chess.js 게임, xy: 칸 이름 → 가운데 좌표 */
window.staleMarks=(g,xy)=>{
  const arrow=(a,b,color,o)=>boardArrow(xy(a),xy(b),color,o);
  const F="abcdefgh",me=g.turn(),men=[];let king;
  g.board().forEach((row,r)=>row.forEach((p,f)=>{if(p){const m={...p,f,r:8-r};if(p.color!==me)men.push(m);else if(p.type==="k")king=m}}));
  const name=(f,r)=>f>=0&&f<8&&r>0&&r<9?F[f]+r:null;
  /* p에서 (f,r)까지 가는 길에 있는 기물들. 갈 수 없는 모양이면 null */
  function path(p,f,r){
    const df=f-p.f,dr=r-p.r,a=Math.abs(df),b=Math.abs(dr);
    if(!a&&!b)return null;
    if(p.type==="p")return a===1&&dr===(p.color==="w"?1:-1)?[]:null;
    if(p.type==="n")return a*b===2?[]:null;
    if(p.type==="k")return Math.max(a,b)===1?[]:null;
    const straight=!a||!b,diagonal=a===b;
    if(!(straight&&p.type!=="b"||diagonal&&p.type!=="r"))return null;
    const sf=Math.sign(df),sr=Math.sign(dr),on=[];
    for(let i=1;i<Math.max(a,b);i++){const q=g.get(name(p.f+sf*i,p.r+sr*i));if(q&&!(q.color===me&&q.type==="k"))on.push(q)}
    return on;
  }
  const no=[],atk=[];
  for(let df=-1;df<2;df++)for(let dr=-1;dr<2;dr++){
    const f=king.f+df,r=king.r+dr,s=name(f,r);
    if(!s||g.get(s))continue;
    no.push(s);
    for(const p of men)if(path(p,f,r)?.length===0)atk.push({p,f,r,s});
  }
  /* 같은 기물이 같은 방향으로 두 칸을 공격하면 먼 쪽 화살표 하나만 */
  const far=atk.filter(a=>!atk.some(b=>{
    const x=a.f-a.p.f,y=a.r-a.p.r,u=b.f-b.p.f,v=b.r-b.p.r;
    return b.p===a.p&&b!==a&&x*v===y*u&&x*u+y*v>0&&Math.hypot(u,v)>Math.hypot(x,y)}));
  const pins=men.filter(p=>{const on=path(p,king.f,king.r);return on?.length===1&&on[0].color===me});
  return no.map(s=>boardCross(xy(s))).join("")
    +pins.map(p=>arrow(name(p.f,p.r),name(king.f,king.r),"#242942",{op:.5})).join("")
    +far.map(a=>arrow(name(a.p.f,a.p.r),a.s,"#5C54D6",{gap:.2})).join("");
};
/* 오른쪽 버튼 화살표·칸 표시. 엔드게임, 오프닝 책, 복기 노트 보드가 쓴다.
   sqAt: 화면 좌표 → 칸 이름, xy: 칸 이름 → 가운데 좌표, render: 보드 다시 그리기, pen: true면 왼쪽 버튼과 손가락으로도 그린다 */
window.userMarks=({board,sqAt,xy,render,pen=()=>false})=>{
  const COLS={n:["#5C54D6","#6A80B4"],s:["#505A82","#505A82"],c:["#242942","#5C54D6"],a:["#6A80B4","#6A80B4"]};
  const arrows=new Map(),squares=new Map();let from=null,cols,pid;
  const toggle=(map,key,color)=>{if(map.get(key)===color)map.delete(key);else map.set(key,color)};
  board.addEventListener("contextmenu",e=>e.preventDefault());
  addEventListener("pointerup",e=>{
    if(!from||e.pointerId!==pid)return;
    const a=from,b=sqAt(e.clientX,e.clientY);from=null;
    if(!b)return;
    if(a===b)toggle(squares,a,cols[1]);else toggle(arrows,a+b,cols[0]);
    render();
  });
  board.addEventListener("pointercancel",e=>{if(e.pointerId===pid)from=null});
  return {
    /* 표시를 그리기 시작하는 누름이면 true. 맥에서는 Ctrl+클릭도 오른쪽 버튼이다 */
    down(e){
      const mac=e.button===0&&e.ctrlKey&&/Mac/i.test(navigator.platform),s=sqAt(e.clientX,e.clientY);
      if(!s||e.button!==2&&!mac&&!pen())return false;
      e.preventDefault();try{board.setPointerCapture(e.pointerId)}catch(_){}
      from=s;pid=e.pointerId;cols=COLS[e.shiftKey?"s":!mac&&(e.ctrlKey||e.metaKey)?"c":e.altKey?"a":"n"];
      return true;
    },
    /* 지운 것이 있으면 true */
    clear(){const had=arrows.size+squares.size>0;arrows.clear();squares.clear();return had},
    /* 저장했다가 다시 그릴 때: {a:[["e2e4",색]],s:[["e4",색]]}, 없으면 null */
    get:()=>arrows.size+squares.size?{a:[...arrows],s:[...squares]}:null,
    set(d){
      const put=(map,list,key)=>{map.clear();(list||[]).forEach(([k,c])=>{if(key.test(k)&&/^#[0-9a-f]{6}$/i.test(c))map.set(k,c)})};
      put(arrows,d?.a,/^([a-h][1-8]){2}$/);put(squares,d?.s,/^[a-h][1-8]$/);
    },
    square:s=>squares.has(s)?`<span class="mk" style="background:${squares.get(s)}"></span>`:"",
    svg:()=>Array.from(arrows,([k,color])=>boardArrow(xy(k.slice(0,2)),xy(k.slice(2)),color)).join("")
  };
};
