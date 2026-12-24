"use strict";
/* 한 포지션의 엔진 평가, 수 통계, 고수 경기(js/master-games.js). 오프닝 페이지와 같은 표를 변화 나무에 붙인다.
   engine, stats: 그릴 자리, onLine(sans): 수를 눌렀을 때, onGame(game): 경기를 골랐을 때, power: 엔진을 켜고 끄는 단추, onArrows(list): 많이 둔 수 화살표가 바뀔 때, beforeLogin(): 리체스로 가기 직전 */
window.positionPanel=({engine:engEl,stats:statEl,onLine,onGame,power,onArrows,beforeLogin})=>{
  let fen=null,timer=0,tab="ex",src="m",speed="blitz,rapid";
  try{src=localStorage.getItem("hansu-src")||src;speed=localStorage.getItem("hansu-speed")||speed}catch(e){}
  const keep=()=>{try{localStorage.setItem("hansu-src",src);localStorage.setItem("hansu-speed",speed)}catch(e){}};

  /* 엔진 */
  const E={w:null,ready:null,fen:null,pending:0,searching:false,lines:[],
    init(){return this.ready||(this.ready=new Promise((res,rej)=>{
      this.w=new Worker("engine/stockfish-19-lite-single.js");this.w.onerror=rej;
      this.w.onmessage=e=>{
        const l=String(e.data);
        if(l==="uciok")["setoption name Hash value 32","setoption name MultiPV value 3","isready"].forEach(c=>this.w.postMessage(c));
        else if(l==="readyok")res();
        /* 멈춘 계산이 끝나기 전까지 오는 줄은 지난 자리의 것이다 */
        else if(l.startsWith("bestmove")){if(this.pending)this.pending--;else this.searching=false}
        else if(!this.pending&&l.startsWith("info")&&l.includes(" pv ")&&!/bound/.test(l))info(l);
      };
      this.w.postMessage("uci");
    }))},
    stop(){if(this.searching){this.pending++;this.searching=false;this.w.postMessage("stop")}},
    go(f){this.stop();this.fen=f;this.lines=[];this.w.postMessage("position fen "+f);this.w.postMessage("go depth 22");this.searching=true}
  };
  const winPct=cp=>100/(1+Math.exp(-0.00368208*cp));
  const score=({mate,v})=>mate?(v>0?"M":"-M")+Math.abs(v):(v>0?"+":"")+(v/100).toFixed(2);
  function info(l){
    if(E.fen!==fen)return;
    const m=/score (cp|mate) (-?\d+)/.exec(l),k=/ multipv (\d+)/.exec(l),d=/ depth (\d+)/.exec(l);if(!m)return;
    const g=new Chess(fen),v=Number(m[2])*(g.turn()==="b"?-1:1),san=[];
    for(const u of l.split(" pv ")[1].trim().split(" ").slice(0,10)){
      const x=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"});if(!x)break;san.push(x.san);
    }
    E.lines[(k?Number(k[1]):1)-1]={mate:m[1]==="mate",v,san,d:Number(d[1])};
    drawEngine();
  }
  function drawEngine(){
    const L=E.lines.filter(Boolean),top=L[0],[,side,,,,no]=fen.split(" "),first=(Number(no)-1)*2+(side==="b"?1:0);
    const num=(i,at)=>at%2===0?`<em>${at/2+1}.</em>`:i===0?`<em>${(at+1)/2}...</em>`:"";
    engEl.innerHTML=`<div class="oeh"><b>${score(top)}</b><span class="cnt">깊이 ${top.d}</span></div><div class="oevb"><i style="width:${winPct(top.mate?(top.v>0?1e4:-1e4):top.v).toFixed(1)}%"></i></div>`
      +L.map((x,j)=>`<div class="opv"><span class="pvs">${score(x)}</span><span class="pvm">${x.san.map((s,i)=>`${num(i,first+i)}<button data-pv="${j}" data-k="${i}">${esc(s)}</button>`).join(" ")}</span></div>`).join("");
  }
  engEl.onclick=e=>{
    const b=e.target.closest("[data-pv]"),x=b&&E.fen===fen&&E.lines[b.dataset.pv];
    if(x)onLine(x.san.slice(0,Number(b.dataset.k)+1));
  };
  const sw=engineSwitch(power,()=>{engEl.hidden=!sw.on;if(!fen)return;if(sw.on)waiting();E.stop();runEngine()});
  engEl.hidden=!sw.on;
  const waiting=()=>{engEl.innerHTML='<p class="cnt">엔진 계산 중</p>'};
  function runEngine(){
    if(!sw.on)return;
    const g=new Chess(fen),f=fen;
    if(g.game_over()){engEl.innerHTML=`<div class="oeh"><b>${g.in_checkmate()?"체크메이트":"무승부"}</b></div>`;return}
    E.init().then(()=>{if(f===fen&&sw.on)E.go(f)}).catch(()=>{engEl.innerHTML='<p class="cnt">엔진을 불러오지 못했다.</p>'});
  }

  /* 수 통계: 마스터 게임은 누구나, 레이팅 구간은 리체스 로그인이 있어야 본다 */
  const RATE=["m","1000","1200","1400","1600","1800","2000","2200","2500"],SPD=[["blitz,rapid","블리츠·래피드"],["bullet","불릿"],["blitz","블리츠"],["rapid","래피드"]];
  const cache=new Map(),sum=x=>x.white+x.draws+x.black;
  async function load(f,from){
    const key=[from,from==="m"?"":speed,f].join("|");if(cache.has(key))return cache.get(key);
    if(from!=="m"&&!LI.tok)throw new Error("login");
    const q=encodeURIComponent(f),r=from==="m"?await fetch(`https://explorer.lichess.ovh/masters?fen=${q}&moves=12&topGames=0`)
      :await fetch(`https://explorer.lichess.ovh/lichess?variant=standard&speeds=${speed}&ratings=${from}&moves=12&topGames=0&recentGames=0&fen=${q}`,{headers:{Authorization:"Bearer "+LI.tok}});
    if(r.status===401&&from!=="m"){LI.logout();throw new Error("login")}
    if(!r.ok)throw new Error(r.status);
    const x=await r.json();cache.set(key,x);return x;
  }
  const chip=(k,v,on,t)=>`<button class="chip" data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
  const head=()=>`<div class="otabs" role="tablist"><button class="tab" role="tab" data-t="ex" aria-selected="${tab==="ex"}">수 통계</button><button class="tab" role="tab" data-t="games" aria-selected="${tab==="games"}">GM 경기</button></div>`
    +(tab==="games"?"":`<div class="chips">${RATE.map(k=>chip("src",k,k===src,k==="m"?"마스터":k==="2500"?"2500+":k)).join("")}</div>${src==="m"?"":`<div class="chips">${SPD.map(([k,t])=>chip("spd",k,k===speed,t)).join("")}</div>`}`);
  const put=h=>{statEl.innerHTML=head()+h},note=t=>put(`<p class="cnt">${t}</p>`);
  const bar=x=>`<div class="wdb">${[["w",x.white],["d",x.draws],["l",x.black]].map(([c,n])=>{const p=n/sum(x)*100;return `<i class="${c}" style="width:${p}%">${p>12?Math.round(p)+"%":""}</i>`}).join("")}</div>`;
  function table(x){
    const all=sum(x),side=fen.split(" ")[1];
    return `<p class="cnt">${all.toLocaleString()}판</p><div class="scroll"><table class="xt"><thead><tr><th>수</th><th>판</th><th>백 승 · 무 · 흑 승</th><th>평균</th><th>오프닝</th></tr></thead><tbody>${x.moves.map(m=>{
      const g=new Chess(fen);g.move(m.san);
      const n=sum(m),book=Openings.at(g.fen()),name=book?.name||m.opening?.name||"",won=((side==="w"?m.white:m.black)+m.draws/2)/n;
      return `<tr data-san="${esc(m.san)}"><td class="sn"><button>${esc(m.san)}</button>${n>=(src==="m"?20:100)&&won>=.6?BEE(`${side==="w"?"백":"흑"} 승률 ${Math.round(won*100)}%`):""}${book?'<span class="bkt">정석</span>':""}</td><td>${n.toLocaleString()} <span class="cnt">${Math.round(n/all*100)}%</span></td><td>${bar(m)}</td><td>${m.averageRating||""}</td><td class="nm">${esc(Openings.ko(name)||name)}</td></tr>`;
    }).join("")}</tbody></table></div>`;
  }
  /* 경기를 보는 동안에는 자리가 바뀌어도 그 경기를 고른 목록을 둔다 */
  let asked=0,shown=null,shownFen="",watching=null;
  const games=()=>{const top=statEl.querySelector(".gml")?.scrollTop||0;put(masterGames.html(shown,watching));statEl.querySelector(".gml").scrollTop=top};
  function drawGames(id){
    const f=fen;
    if(watching){if(!statEl.querySelector(".gml"))games();return}
    masterGames.load(f,r=>{if(tab!=="games"||r!==shown&&(id!==asked||watching))return;shown=r;shownFen=f;games()});
  }
  async function drawStats(){
    const id=++asked,f=fen,from=src;
    onArrows([]);
    if(tab==="games"){drawGames(id);return}
    const wait=setTimeout(()=>{if(id===asked)note("불러오는 중")},150);
    let x,err;try{await Openings.load();x=await load(f,from)}catch(e){err=e.message}
    clearTimeout(wait);if(id!==asked)return;
    if(err==="login")put(`<div><button class="libtn" data-login>${window.LIIC||""}리체스 연결</button></div>`);
    else if(err)note(err==="429"?"요청이 많아 지금은 통계를 볼 수 없다.":"수 통계를 불러오지 못했다.");
    else if(!x.moves?.length)note("이 포지션이 나온 게임이 없다.");
    else{
      put(table(x));
      onArrows(x.moves.slice(0,3).map(m=>new Chess(f).move(m.san)).filter(Boolean));
    }
  }
  statEl.onclick=e=>{
    const b=e.target.closest("button"),d=b?.dataset||{},row=e.target.closest("[data-san]");
    if(d.game){onGame(masterGames.play(masterGames.find(d.game),shownFen));return}
    if(row){onLine([row.dataset.san]);return}
    if("login" in d){beforeLogin();LI.login();return}
    if(d.t)tab=d.t;else if(d.src)src=d.src;else if(d.spd)speed=d.spd;else return;
    keep();drawStats();
  };

  return {
    /* 자리가 바뀌면 잠깐 기다렸다가 계산한다. 수를 빨리 넘길 때 요청이 쌓이지 않게 */
    set(f){
      if(f===fen)return;
      fen=f;asked++;E.lines=[];E.stop();onArrows([]);
      waiting();
      clearTimeout(timer);timer=setTimeout(()=>{runEngine();drawStats()},200);
    },
    /* 보고 있는 경기. 없으면 null */
    watch(id){
      watching=id;
      if(tab!=="games"||!fen)return;
      if(id)games();else drawStats();
    },
    off(){fen=null;asked++;clearTimeout(timer);E.stop();onArrows([])}
  };
};
