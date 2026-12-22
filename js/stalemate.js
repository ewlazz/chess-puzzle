/* 스테일메이트 예시.
   no: 킹이 못 가는 빈 칸, atk: 그 칸을 공격하는 기물 → 칸, pin: 킹 앞에 묶인 기물을 공격하는 기물 → 킹 */
(()=>{
const EX=[
  {fen:"rnb1kbnr/pppp1pp1/4p3/7p/7P/4qPKR/4P1PQ/5BNR w kq - 2 11",
   no:["f2","f4","g4"],atk:[["e3","f2"],["e3","f4"],["h5","g4"]],pin:["e3","g3"],
   text:["기물이 많지만 무승부.","백 차례이지만, 갈 수 있는 칸이 없어요."]},
  {fen:"k7/2Q5/1K6/8/8/8/8/8 b - - 0 1",no:["b8","a7","b7"],atk:[["c7","b8"],["c7","b7"],["b6","a7"]]},
  {fen:"4k3/4P3/4K3/8/8/8/8/8 b - - 0 1",no:["d8","f8","d7","f7"],atk:[["e7","d8"],["e7","f8"],["e6","d7"],["e6","f7"]]},
  {fen:"7k/8/6Q1/8/8/8/8/K7 b - - 0 1",no:["g8","g7","h7"],atk:[["g6","g8"],["g6","h7"]]}
];
const F="abcdefgh",RED="#C4302B",PIN="#242942";
const xy=s=>[F.indexOf(s[0])+.5,8.5-Number(s[1])];
const cross=(x,y,r)=>`<path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}" stroke="${RED}" stroke-width=".11" stroke-linecap="round"/>`;
/* 화살표는 칸 가운데의 X를 가리지 않게 조금 앞에서 끝난다 */
function arrow([x1,y1],[x2,y2],color,dash=""){
  const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,W=.17,H=.28,GAP=.3;
  const ex=x2-ux*GAP,ey=y2-uy*GAP,bx=ex-ux*H,by=ey-uy*H;
  return `<g opacity=".9"><line x1="${x1+ux*GAP}" y1="${y1+uy*GAP}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width=".12"${dash?` stroke-dasharray="${dash}"`:""}/><polygon points="${ex},${ey} ${bx-uy*W},${by+ux*W} ${bx+uy*W},${by-ux*W}" fill="${color}"/></g>`;
}
function board(x){
  const rows=x.fen.split(" ")[0].split("/"),at={};
  rows.forEach((row,i)=>{let f=0;for(const ch of row){if(/\d/.test(ch))f+=Number(ch);else at[F[f++]+(8-i)]=(ch===ch.toUpperCase()?"w":"b")+ch.toLowerCase()}});
  let h="";
  for(let i=0;i<64;i++){
    const r=8-(i>>3),c=i&7,s=F[c]+r;
    h+=`<div class="s8 ${(r+c)%2?"d":"l"}">${c===0?`<span class="co r">${r}</span>`:""}${r===1?`<span class="co f">${F[c]}</span>`:""}${at[s]?`<i class="pc ${at[s]}"></i>`:""}</div>`;
  }
  const marks=x.no.map(s=>{const [a,b]=xy(s);return `<rect x="${a-.5}" y="${b-.5}" width="1" height="1" fill="${RED}" opacity=".22"/>`}).join("")
    +(x.pin?arrow(xy(x.pin[0]),xy(x.pin[1]),PIN,".16 .1"):"")
    +x.atk.map(([a,b])=>arrow(xy(a),xy(b),RED)).join("")
    +x.no.map(s=>cross(...xy(s),.17)).join("");
  return `<div class="wood"><div class="aboard"><div class="ab8" role="img" aria-label="${(x.text||["스테일메이트"]).join(" ")}">${h}</div><svg class="amarks" viewBox="0 0 8 8" aria-hidden="true">${marks}</svg></div></div>`;
}
const [first,...rest]=EX;
document.querySelector("#exs").innerHTML=`<article class="ex">${board(first)}<div>${first.text.map(t=>`<p>${t}</p>`).join("")}</div></article><div class="more-ex">${rest.map(board).join("")}</div>`;
})();
