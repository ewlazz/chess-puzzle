/* 스테일메이트 예시.
   no: 킹이 못 가는 빈 칸, atk: 그 칸을 공격하는 기물 → 칸, pin: 킹 앞에 묶인 기물을 공격하는 기물 → 킹 */
(()=>{
const EX=[
  {fen:"rnb1kbnr/pppp1pp1/4p3/7p/7P/4qPKR/4P1PQ/5BNR w kq - 2 11",
   no:["f2","f4","g4"],atk:[["e3","f2"],["e3","f4"],["h5","g4"]],pin:["e3","g3"],
   text:["기물이 많지만 무승부.","백 차례이지만, 갈 수 있는 칸이 없어요."],
   key:{no:"킹이 못 가는 칸",atk:"그 칸을 공격하는 기물",pin:"f3 폰은 움직이면 킹이 잡혀서 못 움직임"}}
];
const F="abcdefgh",RED="#C4302B",PIN="#242942";
const xy=s=>[F.indexOf(s[0])+.5,8.5-Number(s[1])];
const cross=(x,y,r)=>`<path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}" stroke="${RED}" stroke-width=".11" stroke-linecap="round"/>`;
/* 화살표는 칸 가운데의 X를 가리지 않게 조금 앞에서 끝난다 */
function arrow([x1,y1],[x2,y2],color,{stop=.3,start=.3,dash=""}={}){
  const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,W=.17,H=.28;
  const ex=x2-ux*stop,ey=y2-uy*stop,bx=ex-ux*H,by=ey-uy*H;
  return `<g opacity=".9"><line x1="${x1+ux*start}" y1="${y1+uy*start}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width=".12"${dash?` stroke-dasharray="${dash}"`:""}/><polygon points="${ex},${ey} ${bx-uy*W},${by+ux*W} ${bx+uy*W},${by-ux*W}" fill="${color}"/></g>`;
}
const DASH=".16 .1";
function board(x){
  const rows=x.fen.split(" ")[0].split("/"),at={};
  rows.forEach((row,i)=>{let f=0;for(const ch of row){if(/\d/.test(ch))f+=Number(ch);else at[F[f++]+(8-i)]=(ch===ch.toUpperCase()?"w":"b")+ch.toLowerCase()}});
  let h="";
  for(let i=0;i<64;i++){
    const r=8-(i>>3),c=i&7,s=F[c]+r;
    h+=`<div class="s8 ${(r+c)%2?"d":"l"}">${c===0?`<span class="co r">${r}</span>`:""}${r===1?`<span class="co f">${F[c]}</span>`:""}${at[s]?`<i class="pc ${at[s]}"></i>`:""}</div>`;
  }
  const marks=x.no.map(s=>{const [a,b]=xy(s);return `<rect x="${a-.5}" y="${b-.5}" width="1" height="1" fill="${RED}" opacity=".22"/>`+cross(a,b,.17)}).join("")
    +(x.pin?arrow(xy(x.pin[0]),xy(x.pin[1]),PIN,{dash:DASH}):"")
    +x.atk.map(([a,b])=>arrow(xy(a),xy(b),RED)).join("");
  return `<div class="wood"><div class="aboard"><div class="ab8" role="img" aria-label="${x.text.join(" ")}">${h}</div><svg class="amarks" viewBox="0 0 8 8" aria-hidden="true">${marks}</svg></div></div>`;
}
const icon=s=>`<svg viewBox="0 0 1 1" aria-hidden="true">${s}</svg>`;
const ICON={no:icon(cross(.5,.5,.25)),atk:icon(arrow([0,.5],[1,.5],RED,{stop:0,start:0})),pin:icon(arrow([0,.5],[1,.5],PIN,{stop:0,start:0,dash:DASH}))};
document.querySelector("#exs").innerHTML=EX.map(x=>`<article class="ex">${board(x)}<div>${x.text.map(t=>`<p>${t}</p>`).join("")}<ul class="key">${Object.entries(x.key).map(([k,t])=>`<li>${ICON[k]}<span>${t}</span></li>`).join("")}</ul></div></article>`).join("");
})();
