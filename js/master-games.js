"use strict";
/* 지금 포지션이 나온 고수 경기. Lichess 마스터 대국에서 레이팅이 높은 경기를 받아 스탠다드, 래피드 순으로 보여 준다.
   대국 시간은 기보에 없어서 대회 이름과 장소로 가른다. 블리츠와 눈 가리고 두는 경기는 뺀다.
   load(fen, draw): 찾는 대로 draw(res)를 부른다. res: {std, rapid, done, err}. html(res, id): 목록, id는 지금 보는 경기
   play(game, fen): 경기를 {fen, m} 줄로 풀고 fen이 나온 자리를 at에 적는다 */
window.masterGames=(()=>{
  const API="https://explorer.lichess.ovh/masters",MAX={std:10,rapid:5};
  const FAST=/blitz|bullet|blindfold|armageddon|titled|speed ?chess|chess\.com speed|sat \d+ mix|\btb\b/i;
  const RAPID=/rapid|clutch|pro league|global chess league|\bgcl\b|\bcct\b|\bgct\b|carlsen (inv|tour)|meltwater|airthings|crypto cup|lindores|corporate/i;
  const ONLINE=/chess24|chess\.com|lichess|playchess|chessbase|tornelo|\bINT$/i;
  const kind=h=>FAST.test(h.Event)?"":RAPID.test(h.Event)||ONLINE.test(h.Site)
    /* 월드컵은 세 번째 판부터 타이브레이크다 */
    ||/world cup/i.test(h.Event)&&Number(h.Round?.split(".")[1])>2?"rapid":"std";
  const lists=new Map(),pgns=new Map();
  async function get(url,json){
    const r=await fetch(url);if(!r.ok)throw new Error(r.status);
    return json?r.json():r.text();
  }
  const name=s=>s.replace(/\.{2,}/g,".");
  function read(t,pgn){
    const h=Object.fromEntries([...pgn.matchAll(/^\[(\w+) "(.*)"\]/gm)].map(x=>x.slice(1)));
    return {id:t.id,white:name(t.white.name),black:name(t.black.name),wr:t.white.rating,br:t.black.rating,
      res:t.winner==="white"?"1-0":t.winner==="black"?"0-1":"½-½",event:[h.Event,!h.Event?.includes(t.year)&&t.year].filter(Boolean).join(", "),kind:kind({Event:"",Site:"",...h}),
      sans:pgn.replace(/^\[.*\]$/gm,"").replace(/\{[^}]*\}/g," ").replace(/\d+\.+/g," ").trim().split(/\s+/).filter(s=>!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(s))};
  }
  function load(fen,draw){
    const old=lists.get(fen);if(old){old.draws.add(draw);draw(old);return}
    const res={std:[],rapid:[],done:false,err:null,draws:new Set([draw])};lists.set(fen,res);
    const tell=()=>res.draws.forEach(d=>d(res));
    (async()=>{
      /* 온라인 래피드가 많은 요즘 경기만 나오지 않게 2019년까지의 경기도 같이 받는다 */
      const q=`${API}?moves=0&topGames=15&fen=${encodeURIComponent(fen)}`;
      const G=new Map((await Promise.all([q,q+"&until=2019"].map(u=>get(u,true)))).flatMap(x=>x.topGames||[]).map(g=>[g.id,g]));
      const all=[...G.values()].sort((a,b)=>b.white.rating+b.black.rating-a.white.rating-a.black.rating);
      const gm=all.filter(g=>Math.min(g.white.rating,g.black.rating)>=2500),list=gm.length>2?gm:all;
      for(let i=0;i<list.length&&res.std.length<MAX.std;i+=5){
        const got=await Promise.all(list.slice(i,i+5).map(async g=>{
          if(!pgns.has(g.id))pgns.set(g.id,read(g,await get(`${API}/pgn/${g.id}`)));
          return pgns.get(g.id);
        }));
        for(const g of got)if(g.kind&&res[g.kind].length<MAX[g.kind])res[g.kind].push(g);
        tell();
      }
    })().catch(e=>{res.err=e.message;lists.delete(fen)}).finally(()=>{res.done=true;tell()});
  }
  const row=(g,id)=>`<button class="gmg" data-game="${esc(g.id)}"${g.id===id?' aria-current="true"':""}><b>${esc(g.white)} <i>${g.wr||""}</i><br>${esc(g.black)} <i>${g.br||""}</i></b><em>${g.res}</em><small>${esc(g.event)}</small></button>`;
  function html(res,id){
    const part=(t,L)=>L.length?`<h3>${t}</h3>${L.map(g=>row(g,id)).join("")}`:"",body=part("스탠다드",res.std)+part("래피드",res.rapid);
    return `<div class="scroll gml">${body||`<p class="cnt">${!res.done?"불러오는 중":res.err==="429"?"요청이 많아 지금은 경기를 볼 수 없다.":res.err?"경기를 불러오지 못했다.":"이 포지션이 나온 경기가 없다."}</p>`}</div>`;
  }
  const spot=f=>f.split(" ").slice(0,3).join(" ");
  function play(g,fen){
    const c=new Chess(),line=[{fen:c.fen(),m:null}];
    for(const s of g.sans){const m=c.move(s,{sloppy:true});if(!m)break;line.push({fen:c.fen(),m})}
    return {...g,line,at:Math.max(0,line.findIndex(x=>spot(x.fen)===spot(fen)))};
  }
  return {load,html,play,find:id=>pgns.get(id)};
})();
/* 엔진 평가 켜고 끄기. 오프닝 페이지와 변화 나무가 같은 설정을 쓴다. btn: 단추, change: 바뀐 뒤 할 일 */
window.engineSwitch=(btn,change)=>{
  const S={on:true};try{S.on=localStorage.getItem("hansu-engine")!=="off"}catch(e){}
  const draw=()=>{btn.setAttribute("aria-pressed",String(S.on));btn.textContent=S.on?"켜짐":"꺼짐"};
  btn.onclick=()=>{S.on=!S.on;try{localStorage.setItem("hansu-engine",S.on?"on":"off")}catch(e){}draw();change()};
  draw();return S;
};
