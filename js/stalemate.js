/* 스테일메이트 표시: 킹이 못 가는 빈 칸은 X, 그 칸을 공격하는 기물은 화살표, 킹 앞에 묶인 기물은 점선.
   g: chess.js 게임, xy: 칸 이름 → 보드 그림의 가운데 좌표(한 칸 = 1) */
window.staleMarks=(g,xy)=>{
  const RED="#C4302B",PIN="#242942",F="abcdefgh",me=g.turn(),men=[];let king;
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
  function arrow(a,b,color,dash=""){
    const [x1,y1]=xy(a),[x2,y2]=xy(b),l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,W=.17,H=.28,GAP=.3;
    const ex=x2-ux*GAP,ey=y2-uy*GAP,bx=ex-ux*H,by=ey-uy*H;
    return `<g opacity=".9"><line x1="${x1+ux*GAP}" y1="${y1+uy*GAP}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width=".12"${dash?` stroke-dasharray="${dash}"`:""}/><polygon points="${ex},${ey} ${bx-uy*W},${by+ux*W} ${bx+uy*W},${by-ux*W}" fill="${color}"/></g>`;
  }
  return no.map(s=>{const [x,y]=xy(s);return `<rect x="${x-.5}" y="${y-.5}" width="1" height="1" fill="${RED}" opacity=".22"/>`}).join("")
    +pins.map(p=>arrow(name(p.f,p.r),name(king.f,king.r),PIN,".16 .1")).join("")
    +far.map(a=>arrow(name(a.p.f,a.p.r),a.s,RED)).join("")
    +no.map(s=>{const [x,y]=xy(s),r=.17;return `<path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}" stroke="${RED}" stroke-width=".11" stroke-linecap="round"/>`}).join("");
};
