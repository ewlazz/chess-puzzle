/* 경기 불러오기: 체스닷컴·리체스 API의 게임과 PGN을 사이트에서 쓰는 한 가지 모양으로 바꾼다 (전적, 분석, 복기 노트) */
{
const API="https://api.chess.com/pub/";
const DRAW=new Set(["agreed","repetition","stalemate","insufficient","50move","timevsinsufficient"]);
const HOW={checkmated:"메이트",timeout:"시간",resigned:"기권",abandoned:"탈주",agreed:"합의",repetition:"반복",stalemate:"스테일메이트",insufficient:"기물 부족","50move":"50수",timevsinsufficient:"시간·기물 부족",kingofthehill:"킹 오브 더 힐",threecheck:"3체크",bughousepartnerlose:"파트너 패배"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url){
  for(let t=0;t<4;t++){
    let r;try{r=await fetch(url)}catch(e){await sleep(800);continue}
    if(r.status===429){await sleep(1500);continue}
    if(r.status===404||r.status===410){const e=new Error("notfound");e.code=404;throw e}
    if(!r.ok){await sleep(800);continue}
    return r.json();
  }
  throw new Error("network");
}
function opening(g){
  const u=g.eco||(/\[ECOUrl "([^"]+)"/.exec(g.pgn||"")||[])[1];if(!u)return {name:"",fam:""};
  let s=decodeURIComponent(u.split("/openings/")[1]||"").split("...")[0].replace(/-\d+\..*$/,"").replace(/-/g," ").trim();
  const w=s.split(" "),stop=["Defense","Opening","Game","Gambit","Attack","System","Countergambit","Variation"];
  let k=w.findIndex(x=>stop.includes(x));const fam=k>=0?w.slice(0,k+1).join(" "):s;
  return {name:s,fam};
}
function norm(g,user){
  const me=g.white.username.toLowerCase()===user?"w":"b",my=me==="w"?g.white:g.black,op=me==="w"?g.black:g.white;
  const abort=/abort/.test(my.result+op.result);/* 중단: 레이팅 반영 없이 끝난 판 */
  const res=abort?"abort":my.result==="win"?"win":DRAW.has(my.result)?"draw":"loss";
  const how=abort?"중단":HOW[res==="win"?op.result:my.result]||(res==="win"?op.result:my.result);
  const o=opening(g);
  const sd=/\[UTCDate "(\d+)\.(\d+)\.(\d+)"\]/.exec(g.pgn||""),stt=/\[UTCTime "(\d+):(\d+):(\d+)"\]/.exec(g.pgn||"");
  const start=sd&&stt?Date.UTC(+sd[1],+sd[2]-1,+sd[3],+stt[1],+stt[2],+stt[3])/1000:null;
  return {start,id:g.uuid,url:g.url,pgn:g.pgn,eco:g.eco,term:abort?"aborted":res==="win"?op.result:my.result,tc:g.time_control,tclass:g.time_class,rated:g.rated,rules:g.rules,end:g.end_time,me,res,how,
    my:{name:my.username,rating:my.rating},op:{name:op.username,rating:op.rating},
    open:o.name,fam:o.fam,acc:g.accuracies?{me:g.accuracies[me==="w"?"white":"black"],op:g.accuracies[me==="w"?"black":"white"]}:null,setup:g.initial_setup};
}
/* 리체스: 공개 API (프로필, 게임 NDJSON) */
const LIS={bullet:"bullet",blitz:"blitz",rapid:"rapid",classical:"rapid",correspondence:"daily",ultraBullet:"bullet"};
const LHOW={mate:"메이트",resign:"기권",outoftime:"시간",timeout:"탈주",stalemate:"스테일메이트",draw:"합의",cheat:"부정",variantEnd:"규칙"};
function normLi(g,user){
  const W=g.players.white,B=g.players.black,wn=(W.user&&W.user.name||"").toLowerCase(),me=wn===user?"w":"b",my=me==="w"?W:B,op=me==="w"?B:W;
  const abort=g.status==="aborted"||g.status==="noStart";
  const res=abort?"abort":!g.winner?"draw":(g.winner==="white")===(me==="w")?"win":"loss";
  const on=g.opening&&g.opening.name||"",fam=on.split(":")[0].trim();
  const cl=g.clock?`${g.clock.initial}+${g.clock.increment}`:g.daysPerTurn?`1/${g.daysPerTurn*86400}`:"";
  return {start:Math.round(g.createdAt/1000),id:"li-"+g.id,url:"https://lichess.org/"+g.id+(me==="b"?"/black":""),linkText:"리체스에서 보기",pgn:g.pgn,eco:"",term:g.status,tc:cl,tclass:LIS[g.speed]||g.speed,rated:g.rated,rules:g.variant==="standard"?"chess":g.variant,end:Math.round((g.lastMoveAt||g.createdAt)/1000),me,res,
    how:abort?"중단":LHOW[g.status]||g.status,my:{name:(my.user&&my.user.name)||"익명",rating:my.rating||""},op:{name:(op.user&&op.user.name)||(op.aiLevel?"Stockfish "+op.aiLevel:"익명"),rating:op.rating||""},
    open:on,fam,acc:my.analysis&&op.analysis&&my.analysis.accuracy!=null?{me:my.analysis.accuracy,op:op.analysis.accuracy}:null};
}
/* PGN과 리체스 게임 링크 */
const stripVar=s=>{while(/\([^()]*\)/.test(s))s=s.replace(/\([^()]*\)/g," ");return s};
function headers(pgn){const h={};for(const m of pgn.matchAll(/\[(\w+)\s+"([^"]*)"\]/g))h[m[1]]=m[2];return h}
function gameFromPgn(pgn,url,linkText,me){
  const h=headers(pgn),body=stripVar(pgn.replace(/^\[[^\]]*\]\s*$/gm,""));
  const t=new Chess();if(h.FEN&&!t.load(h.FEN))return null;
  const toks=body.replace(/\{[^}]*\}/g," ").replace(/;[^\n]*/g," ").replace(/\$\d+/g," ").replace(/\d+\.(\.\.)?/g," ").replace(/1-0|0-1|1\/2-1\/2|\*/g," ").trim().split(/\s+/).filter(Boolean);
  let n=0;for(const x of toks){if(!t.move(x,{sloppy:true}))break;n++}
  if(!n&&!h.FEN)return null;
  me=me||"w";
  const W={name:h.White&&h.White!=="?"?h.White:"백",rating:h.WhiteElo&&h.WhiteElo!=="?"?h.WhiteElo:""},B={name:h.Black&&h.Black!=="?"?h.Black:"흑",rating:h.BlackElo&&h.BlackElo!=="?"?h.BlackElo:""};
  const r=h.Result,wr=r==="1-0"?"win":r==="0-1"?"loss":r==="1/2-1/2"?"draw":"";
  const res=me==="w"?wr:wr==="win"?"loss":wr==="loss"?"win":wr;
  return {id:"paste",url:url||"",linkText,pgn,tc:h.TimeControl||"",rules:"chess",me,res,how:"",my:me==="w"?W:B,op:me==="w"?B:W,acc:null,setup:h.FEN||"",
    title:`${W.name} vs ${B.name}${r&&r!=="*"?" · "+r:""}`};
}
const LINK=/lichess\.org\/(?:embed\/(?:game\/)?)?([A-Za-z0-9]{8})(?:[A-Za-z0-9]{4})?(\/black)?/;
const lichessLink=t=>t.length<120?LINK.exec(t):null;
async function fromLichess(t){
  const li=lichessLink(t),r=await fetch(`https://lichess.org/game/export/${li[1]}?clocks=true&evals=false`,{headers:{Accept:"application/x-chess-pgn"}});if(!r.ok)throw new Error(r.status);
  const g=gameFromPgn(await r.text(),"https://lichess.org/"+li[1],"리체스에서 보기",li[2]?"b":"w");if(!g)throw new Error("pgn");
  return g;
}
window.GAMES={API,get,norm,normLi,stripVar,headers,gameFromPgn,lichessLink,fromLichess};
}
