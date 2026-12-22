/* 개념마다 설명과 따라 두기 → 확인 문제 → 실전 연습 링크.
   모든 자리와 수순은 리체스 테이블베이스로 확인한 것만 씀 */
(()=>{
const CON=[
 {id:"act",grp:"pawn",ko:"킹 앞세우기",prac:"kpk",steps:[
  {fen:"4k3/8/8/8/8/8/4P3/4K3 w - - 0 1",ar:[["e1","d2"],["e1","f2"]],t:"폰만 밀면 흑 킹이 앞에서 막고 비겨요. 엔드게임에서 킹은 싸우는 기물이에요. 킹이 먼저 나가서 폰 길을 열어 줘요."},
  {fen:"3k4/8/8/8/8/8/3P4/3K4 w - - 0 1",ar:[["d1","c2"],["d1","e2"]],t:"폰 앞으로 킹을 올리는 게 기본이에요. 폰은 킹 뒤에서 천천히 따라와요."}],
 qz:[
  {fen:"4k3/8/8/8/8/8/4P3/4K3 w - - 0 1",q:"폰을 밀지 말고 이기는 수를 찾아요.",why:"Kd2나 Kf2로 킹이 먼저 나가요. e4를 먼저 밀면 흑 킹이 앞을 막아 비겨요."},
  {fen:"3k4/8/8/8/8/8/3P4/3K4 w - - 0 1",q:"이기는 수는?",why:"Kc2나 Ke2로 킹을 앞으로 보내요."},
  {fen:"3k4/8/8/8/8/8/2P5/2K5 w - - 0 1",q:"이기는 수는?",why:"Kb2나 Kd2로 킹부터 움직여요."}]},
 {id:"dist",grp:"pawn",ko:"원거리 오포지션",prac:"opp",steps:[
  {fen:"4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",hl:["e1","e8"],ar:[["e1","e2"]],t:"킹 사이가 세 칸, 다섯 칸처럼 홀수 칸 떨어져 마주 봐도 오포지션이에요. 멀리서 잡아 두면 가까워질 때 그대로 이어져요."},
  {m:"Ke2 Ke7",hl:["e2","e7"],t:"Ke2. 다섯 칸 띄우고 마주 봤어요."},
  {m:"Ke3 Ke6",hl:["e3","e6"],t:"흑이 따라오면 백도 같이 올라가요. 계속 홀수 칸이에요."},
  {m:"Ke4",hl:["e4","e6"],t:"한 칸 사이 오포지션이 됐고 흑 차례예요. 흑 킹이 비키면 백 킹이 폰을 잡으러 가요."}],
 qz:[
  {fen:"4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",q:"이기는 유일한 수는?",why:"Ke2로 e8 킹과 다섯 칸 띄우고 마주 봐요."},
  {fen:"8/8/8/5kp1/8/8/8/6K1 w - - 0 1",q:"비기는 유일한 수는?",why:"Kf1로 f5 킹과 세 칸 띄우고 마주 봐요. 원거리 오포지션을 잡아야 g폰을 막아요."}]},
 {id:"diag",grp:"pawn",ko:"대각 오포지션",prac:"opp",o:"w",steps:[
  {fen:"8/8/8/2k5/8/4K3/3P4/8 b - - 0 1",hl:["e3","c5"],t:"킹이 대각선으로 한 칸 띄우고 마주 봐도 오포지션이에요. 흑 차례라 흑이 비켜야 해요."},
  {m:"Kd5 Kd3",hl:["d3","d5"],t:"흑이 d5로 오면 백은 Kd3로 바로 마주 봐요."},
  {m:"Kd6 Kd4",hl:["d4","d6"],t:"흑이 물러나면 백은 따라 올라가요."},
  {m:"Ke6 Kc5",t:"흑 킹이 비키는 순간 백 킹이 앞으로 들어가요."}],
 qz:[
  {fen:"8/8/8/2k5/8/4K3/3P4/8 w - - 0 1",q:"백 차례예요. 이기는 유일한 수는?",why:"Ke4로 앞으로 나가요. 흑 킹이 어디로 가든 다음 수에 다시 마주 볼 수 있어요."},
  {fen:"8/3p4/4k3/8/2K5/8/8/8 b - - 0 1",q:"이번엔 흑이에요. 이기는 유일한 수는?",why:"Ke5로 앞으로 나가요. 방향만 바뀐 같은 원리예요."}]},
 {id:"rookp",grp:"pawn",ko:"룩 폰",prac:"kpkd",steps:[
  {fen:"8/8/8/8/pk6/8/3K4/8 w - - 0 1",hl:["a1","b1","c1"],ar:[["d2","c1"]],t:"a줄, h줄 폰은 상대 킹이 구석에 들어가면 이길 수 없어요. 폰 하나 적어도 구석만 차지하면 비겨요."}],
 qz:[
  {fen:"8/8/8/8/pk6/8/3K4/8 w - - 0 1",q:"비기는 수는?",why:"Kc1, Kd1, Kc2처럼 a1 구석 쪽으로 킹을 보내요."}]},
 {id:"zug",grp:"pawn",ko:"추크츠방",prac:"opp",o:"w",steps:[
  {fen:"8/8/4k3/8/4K3/4P3/8/8 b - - 0 1",hl:["e4","e6"],t:"둘 차례인 쪽이 손해인 자리를 추크츠방이라고 해요. 체스엔 패스가 없어서 흑은 비켜야 하고, 그게 지는 원인이에요."},
  {fen:"8/8/3k4/1p1p4/1P6/2P1K3/8/8 w - - 0 1",ar:[["e3","d4"]],t:"Kd4로 들어가면 흑 킹은 d5 폰을 지키느라 자리를 못 비워요. 흑은 둘 수 있는 수가 다 손해예요."}],
 qz:[
  {fen:"8/8/3k4/1p1p4/1P6/2P1K3/8/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Kd4. 흑 킹이 d5를 지키는 동안 흑 차례가 계속 돌아와요."},
  {fen:"8/8/4k3/8/2PK4/8/8/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Kc5로 앞으로 나가요. 흑 킹이 비키면 백 킹이 b6나 d6로 들어가요."}]},
 {id:"shoulder",grp:"pawn",ko:"어깨치기",prac:"kpk",steps:[
  {fen:"8/8/8/8/2k5/8/5P2/3K4 w - - 0 1",hl:["d3","e3"],ar:[["d1","e2"]],t:"킹으로 상대 킹이 오는 길을 몸으로 막는 걸 어깨치기라고 해요. 흑 킹은 d3, e3를 지나 f폰을 노려요."},
  {m:"Ke2 Kd4 Kf3",t:"Ke2로 길을 막고 Kf3로 폰 옆에 붙었어요. 흑 킹은 돌아가느라 늦어요."}],
 qz:[
  {fen:"8/8/8/8/2k5/8/5P2/3K4 w - - 0 1",q:"이기는 유일한 수는?",why:"Ke2로 흑 킹이 d3로 오는 길을 막아요."},
  {fen:"8/4K3/8/3k4/3p4/8/8/3R4 w - - 0 1",q:"룩 대 폰이에요. 이기는 유일한 수는?",why:"Kd7로 흑 킹 옆을 돌아 폰 쪽으로 다가가요."}]},
 {id:"reti",grp:"pawn",ko:"레티 기동",prac:"square",steps:[
  {fen:"7K/8/k1P5/7p/8/8/8/8 w - - 0 1",ar:[["h8","g7"]],t:"h폰은 못 따라잡을 것 같고 c폰은 흑 킹이 잡을 것 같아요. 그런데 킹이 대각선으로 가면 두 일을 한꺼번에 해요."},
  {m:"Kg7 h4 Kf6",t:"킹이 h폰 사각형 쪽으로 가면서 c폰과도 가까워져요."},
  {m:"h3 Ke6 h2 c7",t:"흑이 h폰을 밀면 백 킹은 c폰을 도와 승진을 노려요."},
  {m:"Kb7 Kd7 h1=Q c8=Q+",t:"둘 다 퀸이 됐어요. 지는 자리를 비겼어요."}],
 qz:[
  {fen:"7K/8/k1P5/7p/8/8/8/8 w - - 0 1",q:"비기는 유일한 수는?",why:"Kg7로 대각선을 타요. h폰을 쫓으면서 c폰 쪽으로도 가요."},
  {fen:"K7/8/5P1k/p7/8/8/8/8 w - - 0 1",q:"좌우만 바뀌었어요. 비기는 유일한 수는?",why:"Kb7로 대각선을 타요."}]},
 {id:"rvp",grp:"rook",ko:"룩 대 폰",steps:[
  {fen:"6K1/6R1/2k5/1p6/8/8/8/8 w - - 0 1",hl:["a5","b5","c5","d5","e5","f5","g5","h5"],ar:[["g7","g5"]],t:"룩으로 상대 킹을 한 줄 밖으로 막으면 폰이 혼자 남아요. Rg5로 5단을 막아요."},
  {m:"Rg5 b4 Kf7",t:"흑 킹이 폰을 못 도우니 백 킹이 천천히 다가와요."},
  {m:"b3 Rg3 Kc5 Rxb3",t:"룩이 폰을 잡았어요."}],
 qz:[
  {fen:"6K1/6R1/2k5/1p6/8/8/8/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Rg5로 5단을 막아 흑 킹이 폰 옆으로 못 오게 해요."},
  {fen:"8/8/8/3K4/8/p7/7R/1k6 w - - 0 1",q:"이기는 유일한 수는?",why:"Kc4로 다가가요. a2 Kb3 a1=Q 다음 Rh1이 메이트예요."},
  {fen:"8/1R6/8/8/8/p2K4/1k6/8 b - - 0 1",q:"흑이에요. 비기는 유일한 수는?",why:"Kc1. 킹이 폰 옆을 떠나지 않으면 백이 폰을 못 잡아요."}]},
 {id:"stale",grp:"pawn",ko:"스테일메이트 함정",prac:"kq",steps:[
  {fen:"7k/4K3/6P1/8/8/8/8/8 w - - 0 1",hl:["f7"],ar:[["e7","f6"]],t:"Kf7은 자연스러워 보이지만 흑이 둘 곳이 없는 스테일메이트예요. 이기던 판이 비겨요. Kf6로 g7을 비워 둬요."},
  {m:"Kf6 Kg8 g7 Kh7 Kf7",t:"킹이 f7에 오면 g8 승진을 막을 수 없어요."},
  {fen:"k7/8/1K1Q4/8/8/8/8/8 w - - 0 1",hl:["c7"],ar:[["d6","d8"]],t:"퀸 메이트 마지막에도 조심해요. Qc7은 스테일메이트, Qd8은 메이트예요. 상대 킹에게 한 칸은 남겨 두고 몰아요."}],
 qz:[
  {fen:"7k/4K3/6P1/8/8/8/8/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Kf6. Kf7은 스테일메이트예요."},
  {fen:"k7/8/1K1Q4/8/8/8/8/8 w - - 0 1",q:"한 수에 메이트하세요.",mate:1,why:"Qd8이나 Qf8. Qc7은 스테일메이트예요."},
  {fen:"7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",q:"한 수에 메이트하세요.",mate:1,why:"Qf8. Qf7은 스테일메이트예요."}]},
 {id:"behind",grp:"rook",ko:"룩은 통과폰 뒤에",prac:"rup",steps:[
  {fen:"r5k1/8/8/P7/8/8/5PK1/1R6 w - - 0 1",ar:[["b1","a1"]],t:"룩은 통과폰 뒤에 둬요. 폰이 나갈수록 내 룩이 다닐 길은 길어지고, 폰 앞의 상대 룩은 갇혀요."},
  {m:"Ra1",t:"Ra1. 흑 룩은 a8에 묶이고 백 킹은 자유롭게 움직여요."},
  {fen:"8/7k/P7/8/8/6K1/4r3/1R6 b - - 0 1",ar:[["e2","a2"]],t:"막는 쪽도 같아요. 흑 룩이 폰 뒤로 가면 폰을 계속 노려서 백 룩이 지키기만 해야 해요."}],
 qz:[
  {fen:"r5k1/8/8/P7/8/8/5PK1/1R6 w - - 0 1",q:"이기는 수는?",why:"Ra1로 폰 뒤에 붙거나 Rb5로 폰을 옆에서 지켜요."},
  {fen:"8/7k/P7/8/8/6K1/4r3/1R6 b - - 0 1",q:"흑이에요. 비기는 수는?",why:"Ra2로 폰 뒤에 붙어요."},
  {fen:"4k3/R7/3K4/4P3/8/8/8/7r b - - 0 1",q:"흑이에요. 비기는 유일한 수는?",why:"Re1. 룩을 폰 뒤로 보내야 e6 전진을 막을 수 있어요."}]},
 {id:"cutoff",grp:"rook",ko:"킹 차단",prac:"lucena",steps:[
  {fen:"4k3/8/6r1/2P5/2K5/8/5R2/8 w - - 0 1",hl:["d1","d2","d3","d4","d5","d6","d7","d8"],ar:[["f2","d2"]],t:"룩 대 룩 엔드게임에서 제일 먼저 할 일은 룩으로 상대 킹을 폰에서 떼어 놓는 거예요. Rd2로 d줄을 막으면 흑 킹은 c폰 쪽으로 못 와요."},
  {m:"Rd2 Rg4+",t:"흑 룩이 체크하면"},
  {m:"Kb5 Rg5 Kb6",t:"킹은 폰 옆으로 피하면서 앞으로 가요. 흑 킹이 안 오니 폰이 계속 나가요."},
  {m:"Rg1 c6",t:"이렇게 가면 결국 루세나 자리가 돼요."}],
 qz:[
  {fen:"4k3/8/6r1/2P5/2K5/8/5R2/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Rd2로 d줄을 막아요. 흑 킹이 c폰에 닿지 못해요."},
  {fen:"4k3/8/8/2P5/2K3r1/8/3R4/8 w - - 0 1",q:"체크를 받았어요. 이기는 유일한 수는?",why:"Kb5. 폰 옆에 붙어서 앞으로 나가요. d줄 쪽으로 가면 룩의 차단이 풀려요."},
  {fen:"4r3/8/3k4/1P6/K7/8/R7/8 w - - 0 1",q:"이기는 유일한 수는?",why:"Rc2로 c줄을 막아요. 흑 킹이 b폰 쪽으로 못 와요."}]},
 {id:"umbrella",grp:"rook",ko:"우산",prac:"rup",steps:[
  {fen:"5k2/1R6/5P2/6p1/r5K1/8/8/8 w - - 0 1",ar:[["g4","f5"]],t:"내 킹이 체크를 피할 곳은 상대 폰 뒤일 때도 있어요. 상대 폰이 우산처럼 아래쪽 체크를 막아 줘요."},
  {m:"Kf5 Ra8 Kg6",hl:["g5","g6"],t:"Kg6. g5 폰 때문에 흑 룩은 g줄 아래에서 체크할 수 없어요."},
  {m:"Rd8 Rh7",t:"이제 Rh8 메이트를 노려요."},
  {m:"Ke8 Rh8+ Kd7 Rxd8+ Kxd8 Kxg5",t:"룩을 바꾼 폰 엔드게임은 백이 이겨요."}],
 qz:[
  {fen:"5k2/1R6/5P2/6p1/r5K1/8/8/8 w - - 0 1",q:"이기는 수는?",why:"Kf5나 Kh5로 킹을 g6 쪽으로 보내요. g5 폰 뒤가 체크를 피할 자리예요."}]},
 {id:"rookpawnr",grp:"rook",ko:"룩 a폰",o:"w",steps:[
  {fen:"K7/P4k2/8/8/8/8/4R3/1r6 w - - 0 1",ar:[["e2","c2"]],t:"a폰 앞에 내 킹이 갇혀 있어요. 흑 룩이 b줄을 막는 동안은 못 나와요. 룩을 c8로 보내서 b8 쪽 길을 막아 주면 킹이 나올 수 있어요."},
  {m:"Rc2 Ke6 Rc8",t:"Rc8."},
  {m:"Kd6 Rb8",t:"Rb8로 b줄을 막으면 킹이 b7로 나와요. 흑 킹이 멀리 있어서 통하는 방법이에요."},
  {fen:"K7/P3k3/8/8/8/8/3R4/1r6 b - - 0 1",t:"흑 킹이 c7까지 올 수 있으면 이 방법은 안 통해요. 흑 룩은 b줄에서 버티기만 하면 비겨요."}],
 qz:[
  {fen:"K7/P7/4k3/8/8/8/2R5/1r6 w - - 0 1",q:"이기는 유일한 수는?",why:"Rc8. 다음에 Rb8로 b줄을 막고 킹을 꺼내요."},
  {fen:"K7/P3k3/8/8/8/8/3R4/1r6 b - - 0 1",q:"흑이에요. 비기는 수는?",why:"Rb3처럼 룩을 b줄에 두거나 Ke8로 기다려요. 백 킹이 a8에 갇혀 있는 한 비겨요."}]}
];
const GRP={tactic:"전술",mate:"메이트 패턴",pawn:"엔드게임 · 킹과 폰",rook:"엔드게임 · 룩",minor:"엔드게임 · 비숍과 퀸"};
const lp=()=>{try{return JSON.parse(localStorage.getItem("hansu-egl")||"{}")}catch(e){return {}}};
const lsave=o=>{try{localStorage.setItem("hansu-egl",JSON.stringify(o))}catch(e){}};
const nextOf=id=>{const P=lp(),i=CON.findIndex(c=>c.id===id);return CON.slice(i+1).concat(CON.slice(0,i)).find(c=>!P[c.id])||null};
const MATE_SAFETY={
  id:"mate-safety",
  pic:{fen:"6k1/8/8/8/8/8/5PPP/3r2K1 w - - 0 1",at:"d4",ar:[["d1","g1"]]},
  ko:"한 수 메이트를 막는 법",
  steps:[],
  qz:[
    {fen:"3r2k1/p4ppp/Q7/8/8/8/5PPP/6K1 w - - 0 1",pre:["Qxa7","Rd1#"],ar:[["d1","g1"]],text:["공짜 폰을 잡았더니 메이트다.","두기 전에 한 번 더 본다. **이 수를 두면 상대가 어디서 메이트할까?**"]},
    {fen:"3r2k1/p4ppp/Q7/8/8/8/5PPP/6K1 w - - 0 1",ar:[["d8","d1"]],goal:"line",guard:1,line:["h3|g3|g4|h4|f3|f4|Kf1|Qf1|Qe2|Qa4|Qa1"],text:["킹이 나갈 칸을 만들거나, 메이트당할 칸을 지키면 된다."],q:"메이트를 막으세요."},
    {fen:"4k3/pp3ppp/8/2b5/7q/2N5/PPPPPPPP/3QKB1R w - - 0 1",ar:[["h4","f2"],["c5","f2"]],goal:"line",guard:1,line:["g3|e3|Ne4|d4|Qb1|Qc1|Qa1"],text:["길을 막아도 된다. 두 기물이 같이 노리면 하나만 막아도 메이트가 안 된다."],q:"메이트를 막으세요."},
    {fen:"1r4k1/5ppp/7Q/8/8/8/1B3PPP/6K1 b - - 0 1",ar:[["h6","g7"],["b2","g7"]],goal:"line",guard:1,line:["gxh6"],end:"−+",text:["제일 간단한 방법은 노리는 기물을 잡는 것이다."],q:"메이트를 막으세요."},
    {fen:"6k1/1b3ppp/8/8/8/7q/5PPP/3QR1K1 w - - 0 1",ar:[["h3","g2"],["b7","g2"]],goal:"mate",text:["막기 전에 내가 먼저 끝낼 수 있는지도 본다."],q:"먼저 메이트하세요."},
    {fen:"r4rk1/5pp1/2pq1n1B/pp1pp3/8/PB4QP/1PP2PP1/R3R1K1 b - - 0 21",goal:"line",guard:1,line:["Nh5"],hit:[["h5","g3"],["d6","h6"]],end:"",text:["막으면서 상대 기물을 공격하면 더 좋다."],q:"메이트를 막으세요."},
    {fen:"r3r2k/1p2b3/pP2R2p/n1PpP3/3P1P1P/B1N5/8/4K1R1 b - - 2 43",goal:"line",guard:1,line:["Bxh4+","Ke2","Rxe6"],hit:[["h4","e1"],["e8","e6"]],end:"",text:["체크부터 하면 상대는 메이트할 틈이 없다."],q:"메이트를 막으세요."}
  ]
};
const QUEEN_MATE={
  id:"queen-mate",
  pic:{fen:"6k1/6Q1/5K2/8/8/8/8/8 b - - 0 1",at:"e8"},
  ko:"킹과 퀸으로 메이트하기",
  steps:[],
  qz:[
    {fen:"7k/8/5QK1/8/8/8/8/8 w - - 0 1",pre:"Qg7#",ar:[["g6","g7"],["g7","h8"]],no:["g8","h7"],text:["퀸 메이트는 상대의 킹이 구석에 몰린 채로 퀸이 붙으면 메이트됩니다."]},
    {fen:"8/8/8/4k3/8/8/8/3QK3 w - - 0 1",goal:"knight",room:true,text:["구석에 몰리게 하는 방법으로 제일 쉬운 것은 퀸으로 상대 킹이랑 나이트 포지션을 잡아서 상대가 구석으로 갈 수밖에 없게 만들면 됩니다."],q:"나이트 위치에 퀸을 두세요."},
    {fen:"7k/8/8/5Q2/8/8/8/4K3 w - - 0 1",pre:"Qg6",ar:[["g6","g8"],["g6","h7"]],no:["g8","g7","h7"],text:["단 이 상황처럼 킹이 맨 구석에서 갈 수 없으면 스테일메이트가 나옵니다."]},
    {fen:"7k/8/8/5Q2/8/8/8/4K3 w - - 0 1",goal:"two",room:true,text:["그러므로 퀸은 마지막에 두 칸까지 목표로 합니다."],q:"두 칸만 남기세요."},
    {fen:"8/8/8/4k3/8/8/8/3QK3 w - - 0 1",goal:"drive",room:true,text:["킹이 움직이면 퀸도 똑같이 따라갑니다."],q:"구석의 두 칸까지 모세요."},
    {fen:"8/7k/8/6Q1/8/8/8/4K3 w - - 0 1",goal:"bring",room:true,text:["퀸은 그대로 두고, 킹을 가져온 후에 메이트 시키면 됩니다."],q:"메이트하세요."},
    {goal:"real",text:["이건 실전입니다."],q:"메이트하세요."}
  ]
};
/* 책처럼 한 장씩 넘긴다. goal이 없는 장은 읽기만 하고, 있으면 보드에서 직접 둔다.
   stale: 스테일메이트 만들기, mate: 메이트, line: 정해진 수순(내 수는 "|"로 여러 개), sac: 마지막 기물을 버려 스테일메이트, ep: 앙파상, castle: 캐슬링
   text: 글, tip: 글 속 [1]에 올리거나 누르면 나오는 각주, pre: 장을 열면 상대가 먼저 두는 수, plain: 스테일메이트 표시 숨기기, no: 킹이 못 가는 칸, room: 상대 킹이 다닐 수 있는 칸 칠하기(퀸·룩·비숍),
   hit: 첫 수를 둔 뒤 보여 줄 공격 화살표, end: 수순 뒤에 적을 평가, after: 풀고 난 뒤에만 보여 줄 글,
   guard: 메이트를 막는 문제. 틀리면 메이트를 화살표로 보여 준다 */
const STALEMATE={
  id:"stalemate",
  ko:"스테일메이트",
  pic:{fen:"k7/2Q5/1K6/8/8/8/8/8 b - - 0 1",at:"a8",stale:1},
  steps:[],
  qz:[
    {fen:"rnb1kbnr/pppp1pp1/4p3/7p/7P/4qPKR/4P1PQ/5BNR w kq - 2 11",plain:1,text:["기물이 이렇게 많은데 왜 무승부일까요?","체스에는 스테일메이트가 있습니다."]},
    {fen:"rnb1kbnr/pppp1pp1/4p3/7p/7P/4qPKR/4P1PQ/5BNR w kq - 2 11",text:["체크가 아닌 상황에서 둘 수 있는 수가 없으면 스테일메이트입니다.","스테일메이트 즉시, 무승부입니다."]},
    {fen:"7k/8/6Q1/8/8/8/8/K7 b - - 0 1",text:["흑 차례, 킹이 갈 곳이 없습니다.","스테일메이트"]},
    {fen:"k7/8/1K1Q4/8/8/8/8/8 w - - 0 1",goal:"stale",q:"스테일메이트를 만드세요."},
    {fen:"k7/8/1K1Q4/8/8/8/8/8 w - - 0 1",goal:"mate",q:"메이트하세요."},
    {fen:"7k/4K3/6P1/8/8/8/8/8 w - - 0 1",goal:"line",line:["Kf6","Kg8","g7","Kh7","Kf7"],q:"이기세요."},
    {fen:"8/4k3/4P3/3K4/8/8/8/8 b - - 0 1",goal:"line",line:["Ke8","Kd6","Kd8","e7+","Ke8","Ke6"],q:"비기세요."},
    {fen:"5r1k/5p1p/5p2/3p4/8/1q6/8/K5Q1 w - - 0 1",goal:"sac",q:"비기세요."}
  ]
};
const EN_PASSANT={
  id:"en-passant",
  ko:"앙파상",
  pic:{fen:"4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2",at:"c7",ar:[["e5","d6"]]},
  steps:[],
  qz:[
    {fen:"4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1",pre:"d5",ar:[["e5","d6"]],sq:{from:["e5"],to:["d6"]},text:["앙파상은 상대방의 폰이 첫 이동으로 2칸을 전진했는데 그 바로 옆 칸에 자신의 폰이 있을 경우에 사용할 수 있다.","바로 다음 수에만 가능하다."]},
    {fen:"4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1",pre:"d5",ar:[["e5","d6"]],sq:{from:["e5"],to:["d6"]},goal:"ep",text:["상대 폰을 잡을 수 있는데 이는 선택수[1]이며 폰을 잡은 대각선 방향으로 이동하고, 턴이 끝난다."],tip:"체스밈으로 앙파상은 강제라는 밈이 있다. 운영자도 동의한다!"},
    {fen:"rnbqkbnr/ppp1pppp/8/8/3p4/P4N2/1PPPPPPP/RNBQKB1R w KQkq - 0 3",pre:"e4",goal:"ep",q:"앙파상하세요."},
    {fen:"r1bq1r2/pp2n1p1/4N2k/3pPp1P/1b1n2Q1/2N5/PP3PP1/R1B1K2R b KQ - 0 14",pre:"g5",goal:"ep",q:"앙파상하세요."}
  ]
};
const CASTLING={
  id:"castling",
  ko:"캐슬링",
  pic:{fen:"4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1",at:"e4",ar:[["e1","g1"]]},
  steps:[],
  qz:[
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:"O-O",sq:{from:["e1","h1"],to:["g1","f1"]},text:["한 번도 움직이지 않은 킹과 룩을 한 턴에 움직이는 특수 행마법이다."]},
    {fen:"r3k2r/pppqbppp/2npbn2/4p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 9",ar:[["e1","g1"],["e1","c1"]],sq:{from:["e1"],to:["g1","c1"]},text:["킹사이드, 퀸사이드 둘 다 가능하다."]},
    {fen:"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5",goal:"castle",side:"k",text:["캐슬링의 목적은 킹의 안전. 룩의 전개에 있어서 아주 큰 도움이 된다."],q:"킹사이드 캐슬링하세요."},
    {fen:"r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 3 9",goal:"castle",side:"q",q:"퀸사이드 캐슬링하세요."},
    {fen:"r1b1kb1r/ppp1qppp/2np4/8/8/2PB1N2/PPP2PPP/R1BQK2R w KQkq - 3 8",ar:[["e7","e1"]],text:["**체크를 당하거나,** 킹이 이동하는 칸을 다른 기물이 공격 중이면 불가능이다."]},
    {fen:"r2qkbnr/p1p2ppp/bpp5/4p3/4P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 6",ar:[["a6","f1"]],no:["f1"],text:["체크를 당하거나, **킹이 이동하는 칸을 다른 기물이 공격 중이면** 불가능이다."]},
    {fen:"r2q1rk1/ppp1bppp/2n1pn2/3p1b2/3P1B2/2P1PN1P/PP1NQPP1/R3KB1R w KQ - 0 9",goal:"castle",ar:[["f5","b1"]],cage:["e1","d1","c1"],text:["b1은 밝은 비숍이 보고 있다.","놀랍게도 캐슬링이 가능하다! b1은 킹이 가는 곳이 아니기 때문이다."]},
    {fen:"r3k2r/p1pq1ppp/bpn1pn2/3p4/3P1B2/2N1PN2/PPPQ1PPP/R3K2R w KQkq - 0 9",goal:"castle",text:["다음 예제들을 통해 킹의 안전을 확보하자"],q:"캐슬링하세요."},
    {fen:"3r1rk1/ppp1qppp/2n1bn2/4p3/2B1P3/2N1BN2/PPP1QPPP/R3K2R w KQ - 0 10",goal:"castle",q:"캐슬링하세요."},
    {fen:"r3k2r/pppq1ppp/2n1bn2/4p3/4P3/BP3N2/P1PN1PPP/R2QK2R b KQkq - 0 9",goal:"castle",q:"캐슬링하세요."}
  ]
};
const FORK={
  id:"fork",
  ko:"포크",
  pic:{fen:"r1k5/8/1N6/8/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["b6","a8"],["b6","c8"]]},
  steps:[],
  qz:[
    {fen:"r3k3/8/8/1N6/8/8/7P/4K3 w - - 0 1",pre:"Nc7+",ar:[["c7","e8"],["c7","a8"]],text:["기물 하나로 둘 이상을 동시에 공격하는 수다."]},
    {fen:"r3k3/2N5/8/8/8/8/7P/4K3 b - - 1 1",pre:"Kd7",ar:[["c7","a8"]],goal:"line",line:["Nxa8"],end:"+−",text:["체크라서 킹이 먼저 피해야 한다.","킹이 피하면? 룩이 잡힌다."]},
    {fen:"8/6k1/p1p3p1/4P3/PP1r1N2/6P1/6K1/8 w - - 0 47",goal:"line",line:["Ne6+","Kf7","Nxd4"],hit:[["e6","g7"],["e6","d4"]],end:"+−",q:"포크하세요."},
    {fen:"r1b1k1nr/p1pn2p1/7p/1p2pN1q/1P1p4/P2P2P1/1BP1PP2/R2QKR2 w Qkq - 1 16",goal:"line",line:["Nxg7+","Kd8","Nxh5"],hit:[["g7","e8"],["g7","h5"]],end:"+−",q:"포크하세요."},
    {fen:"5bk1/Q2pqp2/1p4pp/2p5/2P5/6P1/PP3PKP/1R6 b - - 0 27",goal:"line",line:["Qe4+","Kg1","Qxb1+"],hit:[["e4","g2"],["e4","b1"]],end:"−+",text:["나이트만 하는 게 아니다. 퀸도 한다."],q:"포크하세요."},
    {fen:"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq - 0 5",goal:"line",line:["d5","Bd3","dxe4"],hit:[["d5","c4"],["d5","e4"]],end:"",text:["폰도 한다."],q:"포크하세요."}
  ]
};
const PIN={
  id:"pin",
  ko:"핀",
  pic:{fen:"8/3k4/2n5/1B6/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["b5","d7"]]},
  steps:[],
  qz:[
    {fen:"4k3/8/2n5/8/3P4/8/4B3/4K3 w - - 0 1",pre:"Bb5",ar:[["b5","e8"]],text:["상대 기물을 뒤에 있는 기물 앞에 묶는 수다."]},
    {fen:"4k3/8/2n5/1B6/3P4/8/8/4K3 b - - 1 1",ar:[["b5","e8"]],no:["a5","b4","a7","b8","d8","e7","e5"],text:["나이트가 움직이면 킹이 잡히기 때문에 움직일 수 없다."]},
    {fen:"4k3/8/2n5/1B6/3P4/8/8/4K3 b - - 1 1",pre:"Kd7",goal:"line",line:["d5","Kc7","dxc6|Bxc6"],hit:[["d5","c6"]],text:["묶인 기물은 도망을 못 가서 폰으로 공격하면 잡힌다."],q:"나이트를 잡으세요."},
    {fen:"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",pre:"Bg5",ar:[["g5","d8"]],text:["뒤에 있는 게 퀸이면 움직일 수는 있지만 퀸이 잡힌다."]},
    {fen:"2br4/5kpp/p4b2/5N1P/2p1R3/2P1B3/PP6/1K5R b - - 0 31",goal:"line",line:["Bxf5","Kc1","Bxe4"],hit:[["f5","b1"]],end:"−+",q:"핀하세요."},
    {fen:"r3kb1r/p1pp1p1p/b1p3p1/3nq3/2P1N3/8/PP2QPPP/R1B1KB1R w KQkq - 0 11",goal:"line",line:["Nf6+","Nxf6","Qxe5+"],hit:[["e2","e8"]],q:"핀을 이용하세요."},
    {fen:"6r1/R5pk/3R4/7K/5p1P/6r1/8/8 w - - 0 43",goal:"mate",hit:[["a7","h7"]],q:"핀을 이용해 메이트하세요."}
  ]
};
const SKEWER={
  id:"skewer",
  ko:"스큐어",
  pic:{fen:"3q4/2k5/8/B7/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["a5","d8"]]},
  steps:[],
  qz:[
    {fen:"4k2q/8/8/8/8/8/8/R3K3 w - - 0 1",pre:"Ra8+",ar:[["a8","h8"]],text:["앞에 있는 기물을 비키게 하고 뒤에 있는 기물을 잡는 수다.","핀의 반대다."]},
    {fen:"R3k2q/8/8/8/8/8/8/4K3 b - - 1 1",pre:"Kd7",ar:[["a8","h8"]],goal:"line",line:["Rxh8"],text:["킹이 비키면 뒤에 있던 퀸이 잡힌다."],q:"퀸을 잡으세요."},
    {fen:"r5k1/5ppp/8/3q4/8/8/4BPPP/5RK1 w - - 0 1",pre:"Bf3",ar:[["f3","a8"]],text:["앞에 있는 게 킹이 아니어도 된다. 여기서는 퀸이 비키면 룩이 잡힌다."]},
    {fen:"7R/p4p2/r4k2/5p1p/7P/6P1/5K2/8 w - - 0 47",goal:"line",line:["Rh6+","Ke5","Rxa6"],hit:[["h6","a6"]],q:"스큐어하세요."},
    {fen:"3k3r/3n4/p1R2r1p/P2p4/3P4/4P3/1P2K1P1/2R5 w - - 1 29",goal:"line",line:["Rc8+","Ke7","Rxh8"],hit:[["c8","h8"]],q:"스큐어하세요."},
    {fen:"2q2k2/5p2/3p2p1/1P4Pn/2P4P/2Q5/5PK1/8 w - - 0 41",goal:"line",line:["Qh8+","Ke7","Qxc8"],hit:[["h8","c8"]],q:"스큐어하세요."}
  ]
};
const DISCOVERED={
  id:"discovered",
  ko:"디스커버드 어택",
  pic:{fen:"k7/3q4/8/RB6/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["a5","a8"],["b5","d7"]]},
  steps:[],
  qz:[
    {fen:"4k3/8/8/8/3q4/3B4/8/3QK3 w - - 0 1",pre:"Bb5+",ar:[["d1","d4"]],text:["앞에 있는 기물이 비키면서 뒤에 있는 기물이 공격하는 수다."]},
    {fen:"4k3/8/8/1B6/3q4/8/8/3QK3 b - - 1 1",pre:"Ke7",ar:[["d1","d4"]],goal:"line",line:["Qxd4"],text:["비숍은 체크, 뒤에 있던 퀸은 퀸을 공격한다.","킹이 체크를 피하는 동안 퀸이 잡힌다."],q:"퀸을 잡으세요."},
    {fen:"r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9",goal:"line",line:["Bb5+","Bd7","Qxd4|Bxd7+"],hit:[["b5","e8"],["d1","d4"]],text:["프렌치 디펜스에서 나오는 유명한 함정이다."],q:"디스커버드 어택하세요."},
    {fen:"b1r3k1/5p1p/p7/4pp2/2B5/8/P4PPP/2R3K1 w - - 1 29",goal:"line",line:["Bxf7+","Kxf7","Rxc8"],hit:[["c1","c8"]],q:"디스커버드 어택하세요."},
    {fen:"r1bq3k/ppp3p1/1bp4p/6r1/2BP3Q/2P5/PP3PPP/R1B2RK1 b - - 0 15",goal:"line",line:["Rxg2+","Kxg2","Qxh4"],hit:[["d8","h4"]],end:"−+",q:"디스커버드 어택하세요."},
    {fen:"8/pp1k4/1bp5/3p4/1P2p2P/P5K1/6P1/2RB1r2 w - - 1 30",goal:"line",line:["Bg4+","Ke7","Rxf1"],hit:[["g4","d7"],["c1","f1"]],q:"디스커버드 어택하세요."}
  ]
};
const DOUBLE_CHECK={
  id:"doublecheck",
  ko:"더블 체크",
  pic:{fen:"1k6/3N4/8/1R6/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["b5","b8"],["d7","b8"]]},
  steps:[],
  qz:[
    {fen:"4kb2/6p1/8/8/4N3/8/8/4R1K1 w - - 0 1",pre:"Nf6+",ar:[["e1","e8"],["f6","e8"]],text:["두 기물이 동시에 체크하는 수다."]},
    {fen:"4kb2/6p1/5N2/8/8/8/8/4R1K1 b - - 1 1",ar:[["e1","e8"],["f6","e8"]],text:["나이트를 잡아도 룩이 체크하고, 룩을 막아도 나이트가 체크한다.","그래서 킹이 움직여야 한다."]},
    {fen:"2kr1bnr/p2b2pp/2p2p2/8/8/1BN5/PPP2PPP/R1BKR3 b - - 2 12",goal:"mate",hit:[["g4","d1"],["d8","d1"]],q:"더블 체크로 메이트하세요."},
    {fen:"r2q2k1/p1p3bp/1p1pR1p1/2n5/3r4/1Q4N1/PPP2PPP/6K1 w - - 2 19",goal:"mate",hit:[["e8","g8"],["b3","g8"]],q:"더블 체크로 메이트하세요."},
    {fen:"r2q1rk1/ppp4p/2n1p1pB/3pPb2/3P3b/2PB3P/PP4P1/RN1Q1KNR b - - 0 12",goal:"mate",hit:[["d3","f1"],["f8","f1"]],q:"더블 체크로 메이트하세요."},
    {fen:"rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9",goal:"line",line:["Qd8+","Kxd8","Bg5+","Kc7","Bd8#"],end:"1–0",text:["더블 체크를 위해서라면 퀸도 희생한다.[1]"],tip:"1910년 빈, 레티 대 타르타코버.",q:"3수 메이트하세요."}
  ]
};
const DEFENDER={
  id:"defender",
  ko:"수비수 잡기",
  pic:{fen:"8/3r4/1n6/B2R4/8/8/8/4K3 w - - 0 1",at:"a8",ar:[["a5","b6"],["d5","d7"]]},
  steps:[],
  qz:[
    {fen:"6k1/5ppp/5n2/3b2B1/8/8/5PPP/3R2K1 w - - 0 1",ar:[["g5","f6"]],text:["상대 기물을 지키는 기물부터 없애는 수다."]},
    {fen:"6k1/5ppp/5n2/3b2B1/8/8/5PPP/3R2K1 w - - 0 1",ar:[["d1","d5"]],goal:"line",line:["Bxf6","gxf6","Rxd5"],hit:[["d1","d5"]],text:["비숍을 바로 잡으면 나이트가 되잡는다.","나이트부터 없애야 비숍을 잡을 수 있다."],q:"비숍을 잡으세요."},
    {fen:"5b2/pp3kp1/4n3/2pq4/3pQB2/P2P4/1PP4R/6K1 b - - 15 34",goal:"line",line:["Qxe4","dxe4","Nxf4"],hit:[["e6","f4"]],end:"−+",q:"수비수부터 없애세요."},
    {fen:"r4rk1/2q1ppb1/nn4pp/1R1P4/4P3/5NP1/P1Q2PKP/2B1R3 w - - 2 22",goal:"line",line:["Qxc7","Nxc7","Rxb6"],hit:[["b5","b6"]],q:"수비수부터 없애세요."},
    {fen:"r1b2rk1/2q2ppp/p3p3/3nN3/1PQP4/P1N5/5PPP/R3R1K1 b - - 0 19",goal:"line",line:["Qxc4","Nxc4","Nxc3"],hit:[["d5","c3"]],end:"−+",q:"수비수부터 없애세요."},
    {fen:"2b1r3/p4Bk1/2p5/2p1q1p1/4N3/2PP2QP/PP4P1/4R2K b - - 0 27",goal:"line",line:["Qxg3","Nxg3","Rxe1+"],hit:[["e8","e1"]],end:"−+",q:"수비수부터 없애세요."}
  ]
};
const BACK_RANK={
  id:"backrank",
  ko:"백랭크 메이트",
  pic:{fen:"4R1k1/5ppp/8/8/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["e8","g8"]]},
  steps:[],
  qz:[
    {fen:"6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",pre:"Rd8#",ar:[["d8","g8"]],text:["맨 뒷줄에 갇힌 킹을 룩이나 퀸으로 메이트하는 수다.","킹을 가둔 건 자기 폰이다."]},
    {fen:"6k1/5pp1/7p/8/8/8/5PPP/3R2K1 w - - 0 1",pre:"Rd8+",ar:[["d8","g8"]],text:["폰을 한 칸 밀어 두면 메이트가 아니라 그냥 체크다."]},
    {fen:"6k1/1q3ppp/3p4/r3R3/1P6/2Pp4/3B1PPP/6K1 w - - 0 29",goal:"mate",hit:[["e8","g8"]],q:"메이트하세요."},
    {fen:"r5k1/pb3ppp/1p3r2/8/3Qp3/7P/PPP2PPq/3RRKN1 w - - 0 21",goal:"line",line:["Qd8+","Rxd8","Rxd8#"],end:"1–0",text:["룩이 뒷줄을 지키고 있어도 퀸을 희생하면 메이트할 수 있다."],q:"2수 메이트하세요."},
    {fen:"6k1/1rRNbppp/q3p3/5n2/P7/6P1/1P3P1P/2R3K1 w - - 0 28",goal:"line",line:["Rc8+","Bd8","Rxd8#"],end:"1–0",q:"2수 메이트하세요."}
  ]
};
const SMOTHERED={
  id:"smothered",
  ko:"스머더드 메이트",
  pic:{fen:"6rk/5Npp/8/8/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["f7","h8"]]},
  steps:[],
  qz:[
    {fen:"6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",pre:"Nf7#",ar:[["f7","h8"]],text:["자기 기물에 갇힌 킹을 나이트로 메이트하는 수다."]},
    {fen:"6rk/pR4pp/5p1N/8/2pP2P1/P1P1P3/2q2PP1/5K2 w - - 0 30",goal:"mate",hit:[["f7","h8"]],q:"메이트하세요."},
    {fen:"rn1qr1nk/ppp3pp/3b3N/8/8/8/PPP2PPP/RNB1R1K1 w - - 0 16",goal:"mate",hit:[["f7","h8"]],q:"메이트하세요."},
    {fen:"4N1k1/3p4/7p/6p1/PB1N1p2/2P4n/1P4PP/6RK b - - 0 35",goal:"mate",hit:[["f2","h1"]],q:"메이트하세요."},
    {fen:"r5k1/5Npp/8/8/2Q5/8/5PPP/6K1 w - - 0 1",goal:"line",line:["Nh6+","Kh8","Qg8+","Rxg8","Nf7#"],hit:[["h6","g8"],["c4","g8"]],end:"1–0",text:["킹 옆이 비어 있으면 퀸을 희생해서 룩으로 채운다."],q:"3수 메이트하세요."}
  ]
};
const DEFLECTION={
  id:"deflection",
  ko:"디플렉션",
  pic:{fen:"5rRk/5p1p/8/6N1/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["g8","h8"],["g5","f7"]]},
  steps:[],
  qz:[
    {fen:"3r1r1k/3P1p1p/5P1N/p7/P7/2P4p/1P6/2K3R1 w - - 0 34",pre:"Rg8+",ar:[["g8","h8"]],text:["지키는 기물을 다른 데로 쫓아내는 수다."]},
    {fen:"3r1rRk/3P1p1p/5P1N/p7/P7/2P4p/1P6/2K5 b - - 1 34",pre:"Rxg8",goal:"line",line:["Nxf7#"],hit:[["f7","h8"]],end:"1–0",text:["f7을 지키던 룩이 비켜서 메이트가 된다."],q:"메이트하세요."},
    {fen:"2r1r3/5pk1/p4qp1/3R4/2nQ2p1/2N1P3/PP3P2/1K5R w - - 3 27",goal:"line",line:["Rh7+","Kxh7","Qxf6"],hit:[["d4","f6"]],q:"디플렉션하세요."},
    {fen:"4r3/p5kp/5Rp1/1pp1q3/3p1Q2/1P1P4/P1P4P/6K1 w - - 0 30",goal:"line",line:["Rf7+","Kg8","Rf8+","Rxf8","Qxe5"],q:"디플렉션하세요."},
    {fen:"2r4k/6pp/5p2/1R2n3/p2N4/Pp5P/1K3PP1/2B5 b - - 10 36",goal:"line",line:["Nd3+","Ka1","Rxc1#"],end:"0–1",q:"2수 메이트하세요."}
  ]
};
const ATTRACTION={
  id:"attraction",
  ko:"어트랙션",
  pic:{fen:"6k1/7R/8/6N1/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["g8","h7"]]},
  steps:[],
  qz:[
    {fen:"4R1rk/p5pp/1p6/4Q3/7K/5P2/PP3nq1/8 w - - 2 32",pre:"Rxg8+",ar:[["g8","h8"]],text:["상대 기물을 나쁜 칸으로 끌어들이는 수다.","디플렉션은 쫓아내고, 어트랙션은 끌어들인다."]},
    {fen:"6Rk/p5pp/1p6/4Q3/7K/5P2/PP3nq1/8 b - - 0 32",pre:"Kxg8",goal:"line",line:["Qe8#"],hit:[["e8","g8"]],end:"1–0",text:["킹이 룩을 잡으면 메이트가 된다."],q:"메이트하세요."},
    {fen:"5r1k/p6r/1q1b4/3p4/6Q1/2P1p1P1/PP3PK1/R6R w - - 0 30",goal:"line",line:["Rxh7+","Kxh7","Rh1#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"1R3rk1/q3pp1p/3p2p1/2nP4/3Q4/7P/2P1BPP1/6K1 w - - 0 31",goal:"line",line:["Rxf8+","Kxf8","Qh8#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"1n3rk1/1b4q1/r1p1p2p/p4p1P/3P4/PR2PBQ1/1P4P1/2R3K1 w - - 11 33",goal:"line",line:["Qxg7+","Kxg7","Rxb7+"],hit:[["b7","g7"]],q:"킹을 끌어들이세요."},
    {fen:"1k1n3r/pp2qpp1/4p3/1P1p4/3P4/1NP2Qp1/P5P1/4RRK1 b - - 1 23",goal:"line",line:["Rh1+","Kxh1","Qh4+","Kg1","Qh2#"],end:"0–1",q:"3수 메이트하세요."}
  ]
};
const OVERLOAD={
  id:"overload",
  ko:"과부하",
  pic:{fen:"2r5/8/2b5/R1R5/8/8/8/4K3 w - - 0 1",at:"a8",ar:[["c8","c6"],["c8","a8"]]},
  steps:[],
  qz:[
    {fen:"3r2k1/5ppp/8/3b4/8/8/5PPP/3RR1K1 w - - 0 1",ar:[["d8","d5"],["d8","e8"]],text:["기물 하나가 두 가지를 지키는 상태다. 둘 다 지킬 수 없어서 하나는 놓친다."]},
    {fen:"3r2k1/5ppp/8/3b4/8/8/5PPP/3RR1K1 w - - 0 1",goal:"line",line:["Rxd5","Rxd5","Re8#"],hit:[["d5","d8"]],end:"1–0",text:["룩이 비숍을 잡으면 뒷줄이 빈다."],q:"과부하를 이용하세요."},
    {fen:"r3k1r1/pp1q1pbp/2nppQp1/1N6/4P3/2N1P3/PPP3PP/R4RK1 w q - 4 14",goal:"line",line:["Nxd6+","Qxd6","Qxf7+"],q:"과부하를 이용하세요."},
    {fen:"2kr1b1r/pppqpppp/5n2/1Q3bB1/3n4/2N2N2/PP2PPPP/R3KB1R w KQ - 0 9",goal:"line",line:["Nxd4","Qxd4","Qxf5+"],q:"과부하를 이용하세요."},
    {fen:"r2qr3/ppp2kpp/5n2/3n4/8/1PN5/P2QBPPP/R4RK1 b - - 1 16",goal:"line",line:["Nxc3","Qxc3","Rxe2"],end:"−+",q:"과부하를 이용하세요."}
  ]
};
const ZWISCHENZUG={
  id:"zwischenzug",
  ko:"사잇수",
  pic:{fen:"2k5/R7/2n5/1P6/8/8/8/4K3 w - - 0 1",at:"a8",ar:[["a7","a8"],["b5","c6"]]},
  steps:[],
  qz:[
    {fen:"8/p7/1p2p3/3pk3/5Npn/2P3P1/PP3K2/8 w - - 0 38",pre:"Nd3+",ar:[["d3","e5"]],text:["바로 되잡지 않고 한 수 끼워 넣는 수다.[1]"],tip:"독일어로 츠비셴추크(Zwischenzug)."},
    {fen:"8/p7/1p2p3/3pk3/6pn/2PN2P1/PP3K2/8 b - - 1 38",pre:"Kf5",goal:"line",line:["gxh4"],text:["바로 잡으면 내 나이트도 잡힌다. 체크부터 했기 때문에 나만 잡는다."],q:"나이트를 잡으세요."},
    {fen:"b2k1bnr/3p1pp1/R7/1P2n3/1P2P3/6P1/2P2PB1/3qR1K1 w - - 0 22",goal:"line",line:["Rxa8+","Kc7","Rxd1"],hit:[["a8","d8"],["e1","d1"]],text:["체크부터 해도 퀸은 그대로 잡을 수 있다."],q:"한 수 끼워 넣으세요."},
    {fen:"2r3k1/pp3pp1/1n2p3/3pPp2/3P1B2/1q4PP/PPR2PK1/3R4 w - - 0 25",goal:"line",line:["Rxc8+","Nxc8","axb3"],hit:[["c8","g8"],["a2","b3"]],q:"한 수 끼워 넣으세요."},
    {fen:"r3rbk1/1p1R2pp/2p2pN1/1q6/1P3Q2/2P3NP/5PP1/4R1K1 b - - 0 27",goal:"line",line:["Rxe1+","Kh2","hxg6"],hit:[["e1","g1"],["h7","g6"]],end:"−+",q:"한 수 끼워 넣으세요."}
  ]
};
const DISCOVERED_CHECK={
  id:"discoveredcheck",
  ko:"디스커버드 체크",
  pic:{fen:"k7/8/8/R1N5/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["a5","a8"]]},
  steps:[],
  qz:[
    {fen:"4k3/1q6/8/8/4N3/8/8/4R1K1 w - - 0 1",pre:"Nc5+",ar:[["e1","e8"]],text:["앞에 있는 기물이 비키면서 뒤에 있는 기물이 체크하는 수다."]},
    {fen:"4k3/1q6/8/2N5/8/8/8/4R1K1 b - - 1 1",pre:"Kd8",ar:[["c5","b7"]],goal:"line",line:["Nxb7+"],text:["체크는 룩이 하고, 비킨 나이트는 퀸을 노린다.","킹이 체크를 피하면 나이트가 퀸을 잡는다."],q:"퀸을 잡으세요."},
    {fen:"rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",goal:"line",line:["Nc6+","Be7","Nxd8"],hit:[["e2","e8"],["c6","d8"]],text:["놀랍게도 6수 만에 퀸이 잡힌다!"],q:"디스커버드 체크하세요."},
    {fen:"8/7p/2p3p1/r1bk1p2/3Bp3/4P2P/3R1KP1/8 w - - 0 45",goal:"line",line:["Bc3+","Ke6","Bxa5"],hit:[["d2","d5"],["c3","a5"]],q:"디스커버드 체크하세요."},
    {fen:"8/8/p1R5/P1P5/3PkB2/4P2K/6r1/5b2 b - - 0 62",goal:"line",line:["Rg6+","Kh4","Rxc6"],hit:[["f1","h3"],["g6","c6"]],end:"−+",q:"디스커버드 체크하세요."},
    {fen:"1r3r1k/p1p4B/1p2pq1Q/8/3P4/2P5/PP3PPp/5R1K w - - 1 30",goal:"line",line:["Bg6+","Kg8","Qh7#"],hit:[["h6","h8"]],end:"1–0",q:"2수 메이트하세요."}
  ]
};
const WINDMILL={
  id:"windmill",
  ko:"풍차",
  pic:{fen:"7k/1b3pR1/5B2/8/8/8/8/4K3 w - - 0 1",at:"e8",ar:[["f6","h8"],["g7","f7"]]},
  steps:[],
  qz:[
    {fen:"r4n1k/pb3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1",pre:"Rxf7+",ar:[["f6","h8"]],text:["디스커버드 체크를 반복하면서 계속 잡는 수다."]},
    {fen:"r4n1k/pb3R2/5B1p/8/8/8/5PPP/6K1 b - - 0 1",pre:"Kg8",goal:"line",line:["Rg7+","Kh8","Rxb7+","Kg8","Rg7+","Kh8","Rxa7+","Kg8","Rxa8"],text:["킹이 두 칸만 왔다 갔다 하는 동안 기물이 하나씩 다 잡힌다."],q:"풍차를 돌리세요."},
    {fen:"r3rnk1/pb3pp1/3ppB1p/7q/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 26",goal:"line",line:["Rxg7+","Kh8","Rxf7+","Kg8","Rg7+","Kh8","Rxb7+","Kg8","Rg7+","Kh8","Rg5+","Kh7","Rxh5"],text:["퀸을 희생하고 돌린 풍차다.[1]"],tip:"1925년 모스크바, 토레 대 라스커.",q:"풍차를 돌리고 퀸을 되찾으세요."}
  ]
};
const GREEK_GIFT={
  id:"greekgift",
  ko:"그릭 기프트",
  pic:{fen:"6k1/5ppB/8/8/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["h7","g8"]]},
  steps:[],
  qz:[
    {fen:"rnbq1rk1/ppp2ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8",pre:"Bxh7+",ar:[["h7","g8"]],text:["캐슬링한 킹 앞 h7에 비숍을 희생하는 수다.[1]"],tip:"트로이 목마에서 온 이름이라는 말이 있다."},
    {fen:"rnbq1rk1/ppp2ppB/4p3/3pP3/1b1P4/2N2N2/PPP2PPP/R1BQK2R b KQ - 0 8",pre:"Kxh7",goal:"line",line:["Ng5+","Kg8","Qh5|Qd3"],hit:[["g5","h7"]],text:["킹이 비숍을 잡으면 나이트와 퀸이 공격하러 온다."],q:"공격하세요."},
    {fen:"rnbq1rk1/ppp2pp1/4p3/3pP1NQ/1b1P4/2N5/PPP2PPP/R1B1K2R b KQ - 3 10",pre:"Re8",goal:"line",line:["Qxf7+","Kh8","Qh5+","Kg8","Qh7+","Kf8","Qh8+","Ke7","Qxg7#"],end:"1–0",text:["룩이 비켜서 킹이 도망갈 칸이 생겨도 늦었다."],q:"5수 메이트하세요."},
    {fen:"rnbq1r2/ppp2pp1/4p1k1/3pP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 2 10",pre:"Qg4",ar:[["g4","g6"]],text:["킹이 앞으로 나오면 퀸이 따라간다."]}
  ]
};
const TRAPPING={
  id:"trapping",
  ko:"기물 트래핑",
  pic:{fen:"8/8/8/8/8/1P6/b1P5/2K5 b - - 0 1",at:"a4",ar:[["c1","b2"]]},
  steps:[],
  qz:[
    {fen:"6k1/pp3ppp/8/8/8/8/bPP2PPP/2K4R w - - 0 1",pre:"b3",no:["b1"],text:["갈 곳이 없는 기물을 잡는 수다."]},
    {fen:"6k1/pp3ppp/8/8/8/1P6/b1P2PPP/2K4R b - - 0 1",pre:"h6",goal:"line",line:["Kb2","Kh7","Kxa2"],text:["갇힌 기물은 도망을 못 가서 천천히 잡으면 된다."],q:"비숍을 잡으세요."},
    {fen:"r1b1kb1r/1p3ppp/p1n1pn2/2ppN3/3P1B2/P1N1P3/1qP1BPPP/R2QK2R w KQkq - 0 9",goal:"line",line:["Na4","Qxa1","Qxa1"],hit:[["a4","b2"]],text:["b2 폰에는 독이 들어 있다."],q:"퀸을 가두세요."},
    {fen:"3rr3/Qp3pk1/2qP2p1/2n1PpNp/7P/P7/5PP1/3RR1K1 b - - 2 26",goal:"line",line:["Ra8","Qxc5","Qxc5"],hit:[["a8","a7"]],end:"−+",q:"퀸을 가두세요."},
    {fen:"r2qkb1r/1Qpp1ppp/1pn1p3/p1P1P3/3P4/2P5/P4PPP/R1B1KBNR b KQkq - 0 9",goal:"line",line:["Ra7","Qxa7","Nxa7"],hit:[["a7","b7"]],end:"",q:"퀸을 가두세요."},
    {fen:"8/3b1pkp/n2pp1p1/r1p5/p1P1P3/2NP1P1P/R2NK1P1/8 w - - 4 39",goal:"line",line:["Nb3","axb3","Rxa5"],hit:[["b3","a5"]],q:"룩을 가두세요."}
  ]
};
const ZUGZWANG={
  id:"zugzwang",
  ko:"추크추방",
  pic:{fen:"8/8/3pK3/2kP4/8/8/8/8 b - - 0 1",at:"b7",ar:[]},
  steps:[],
  qz:[
    {fen:"8/8/8/3pK3/2kP4/8/8/8 b - - 0 1",text:["둘 수밖에 없어서 지는 상태다.","스테일메이트는 둘 곳이 없어서 비긴다. 추크추방은 둘 곳이 있어서 진다."]},
    {fen:"8/8/8/3pK3/2kP4/8/8/8 b - - 0 1",pre:"Kc3",goal:"line",line:["Kxd5"],text:["흑 차례라서 흑이 폰을 놓친다."],q:"폰을 잡으세요."},
    {fen:"8/8/8/3pK3/2kP4/8/8/8 w - - 0 1",pre:"Ke6",goal:"line",line:["Kxd4"],end:"−+",text:["같은 자리에서 백 차례면 백이 폰을 놓친다.","체스에는 패스가 없다."],q:"폰을 잡으세요."},
    {fen:"8/5p2/3k4/6K1/4P3/8/8/8 b - - 2 62",goal:"line",line:["Ke5","Kg4","Kxe4"],end:"−+",q:"추크추방으로 만드세요."},
    {fen:"8/6p1/8/7K/5kP1/8/8/8 b - - 4 49",goal:"line",line:["g5","Kh6","Kxg4"],end:"−+",q:"추크추방으로 만드세요."},
    {fen:"8/8/1k6/1p1p2p1/3P2P1/1KP5/8/8 w - - 10 50",goal:"line",line:["Kb4","Kc6","Ka5"],q:"추크추방으로 만드세요."}
  ]
};
const PROMOTION={
  id:"promotion",
  ko:"프로모션",
  pic:{fen:"8/4P3/8/8/8/2k5/8/6K1 w - - 0 1",at:"d8",ar:[["e7","e8"]]},
  steps:[],
  qz:[
    {fen:"8/4P3/8/8/8/2k5/8/6K1 w - - 0 1",pre:"e8=Q",sq:{from:["e7"],to:["e8"]},text:["폰이 맨 끝 칸에 도착하면 다른 기물로 바뀐다. 승진이라고도 한다.","퀸, 룩, 비숍, 나이트 중에서 고른다."]},
    {fen:"8/4P3/8/8/8/2k5/8/6K1 w - - 0 1",goal:"line",line:["e8=Q"],text:["선택수가 아니다. 도착하면 무조건 바꿔야 하고, 턴이 끝난다."],q:"퀸으로 승진하세요."},
    {fen:"7k/Q1P5/8/8/8/8/8/6K1 w - - 0 1",goal:"mate",text:["퀸이 이미 있어도 된다. 그러면 퀸이 두 개가 된다.[1]"],tip:"폰이 8개라서 이론상 퀸을 9개까지 가질 수 있다.",q:"메이트하세요."},
    {fen:"3nr1k1/3P1ppp/8/8/8/8/5PPP/6K1 w - - 0 1",goal:"mate",text:["앞이 막혀 있어도 옆 기물을 잡으면서 승진할 수 있다."],q:"메이트하세요."},
    {fen:"8/2P1k3/1q6/8/8/8/6PP/7K w - - 0 1",pre:"c8=N+",ar:[["c8","e7"],["c8","b6"]],text:["거의 항상 퀸으로 바꾼다.","가끔은 퀸이 아니어야 한다. 그게 언더프로모션이다."]},
    {fen:"8/3P4/2K5/2R5/5kp1/8/8/3r4 w - - 0 74",goal:"line",line:["Rd5","Rxd5","Kxd5","g3","d8=Q"],text:["승진 칸을 룩이 지키고 있다. 룩을 희생해서 길을 연다."],q:"승진하세요."},
    {fen:"4r2k/ppq1P2r/2b4Q/3p1p2/8/8/4R1PP/4R2K w - - 5 39",goal:"line",line:["Qf8+","Rxf8","exf8=Q#"],end:"1–0",q:"승진하세요."},
    {fen:"8/1RR3pk/8/8/4K3/7p/6r1/8 b - - 1 36",goal:"line",line:["h2","Rb1","Rg1","Rxg1","hxg1=Q"],end:"−+",q:"승진하세요."}
  ]
};
const UNDERPROMOTION={
  id:"underpromotion",
  ko:"언더프로모션",
  pic:{fen:"2N5/4k3/1q6/8/8/8/8/7K b - - 0 1",at:"b8",ar:[["c8","e7"],["c8","b6"]]},
  steps:[],
  qz:[
    {fen:"8/2P1k3/1q6/8/8/8/6PP/7K w - - 0 1",pre:"c8=N+",ar:[["c8","e7"],["c8","b6"]],text:["폰을 퀸이 아닌 기물로 승진시키는 수다."]},
    {fen:"8/2P1k3/1q6/8/8/8/6PP/7K w - - 0 1",goal:"line",line:["c8=N+","Kd7","Nxb6+"],hit:[["c8","e7"],["c8","b6"]],text:["퀸으로 승진하면 메이트당한다.","나이트로 승진하면 체크하면서 퀸을 잡을 수 있다."],q:"승진하세요."},
    {fen:"6R1/pp3P1k/5p1p/8/P3pP2/7P/BpP4K/5q2 w - - 0 36",goal:"mate",hit:[["f8","h7"]],q:"메이트하세요."},
    {fen:"4rr2/8/1Q2P2k/5p1q/8/8/P4PP1/4R1K1 w - - 0 38",goal:"line",line:["e7+","Kh7","exf8=N+"],q:"승진하세요."},
    {fen:"8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1",goal:"line",line:["c8=R","Ra4","Kb3"],text:["퀸으로 승진하면 스테일메이트로 비긴다.[1]"],tip:"1895년에 나온 사베드라 포지션.",q:"이기세요."}
  ]
};
const PERPETUAL={
  id:"perpetual",
  ko:"퍼페추얼 체크",
  pic:{fen:"6k1/5p2/8/6Q1/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["g5","g8"]]},
  steps:[],
  qz:[
    {fen:"5rk1/5p2/8/7Q/8/1p6/qr6/7K w - - 0 1",pre:"Qg5+",ar:[["g5","g8"]],text:["체크를 계속해서 비기는 수다."]},
    {fen:"5rk1/5p2/8/6Q1/8/1p6/qr6/7K b - - 1 1",pre:"Kh7",goal:"line",line:["Qh5+|Qh4+|Qf5+","Kg7","Qg5+|Qg4+","Kh7","Qh5+|Qh4+|Qf5+"],end:"½–½",text:["체크를 멈추면 지고, 계속하면 비긴다."],q:"비기세요."},
    {fen:"6k1/6p1/8/7Q/8/8/qr6/7K w - - 0 1",goal:"line",line:["Qe8+","Kh7","Qh5+","Kg8","Qe8+"],end:"½–½",q:"비기세요."},
    {fen:"5rk1/5pp1/8/8/7Q/6R1/qr6/7K w - - 0 1",goal:"line",line:["Rxg7+","Kxg7","Qg5+","Kh7","Qh5+|Qh4+|Qf5+","Kg7","Qg5+|Qg4+"],end:"½–½",text:["룩을 희생해서라도 비긴다."],q:"비기세요."}
  ]
};
const INTERFERENCE={
  id:"interference",
  ko:"간섭",
  pic:{fen:"4r3/4N3/8/4n3/8/8/8/4K3 b - - 0 1",at:"c8",ar:[["c6","e7"]]},
  steps:[],
  qz:[
    {fen:"4r1k1/5ppp/8/3N4/4n3/B7/5PPP/4R1K1 w - - 0 1",pre:"Ne7+",ar:[["e7","g8"]],text:["상대 기물 사이에 끼어들어서 길을 끊는 수다."]},
    {fen:"4r1k1/4Nppp/8/8/4n3/B7/5PPP/4R1K1 b - - 1 1",pre:"Kh8",ar:[["e1","e4"]],goal:"line",line:["Rxe4"],text:["룩이 지키던 나이트가 길이 끊겨서 잡힌다."],q:"나이트를 잡으세요."},
    {fen:"2r3k1/1b2q1pp/p2p2r1/4p3/1Np1np2/P1P2B1P/1P3PP1/R2Q1RK1 w - - 4 21",goal:"line",line:["Nd5","Qe6","Bxe4"],hit:[["d5","e7"],["f3","e4"]],q:"간섭하세요."},
    {fen:"r2qkb1r/1bBn1pp1/pp2p2p/8/3P4/4P3/PP2NPPP/2RQKB1R b Kkq - 0 12",goal:"line",line:["Bb4+","Nc3","Qxc7"],hit:[["b4","e1"]],end:"−+",text:["상대가 스스로 끼어들게 만들 수도 있다."],q:"비숍을 잡으세요."},
    {fen:"1r1qr1k1/1b1n1nbp/p2p4/1P1NpP2/8/4BQP1/1P1N2BP/2R1R1K1 b - - 2 21",goal:"line",line:["e4","Qd1","Bxd5"],hit:[["b7","d5"]],end:"−+",q:"간섭하세요."}
  ]
};
const CLEARANCE={
  id:"clearance",
  ko:"클리어런스",
  pic:{fen:"6k1/5ppp/5N2/4R3/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["e5","e8"]]},
  steps:[],
  qz:[
    {fen:"6k1/5p1p/p7/1p5N/3bN3/Pb3P2/2r3PP/4RK2 w - - 0 31",pre:"Nef6+",ar:[["e1","e8"]],text:["내 길을 막는 내 기물을 비키는 수다."]},
    {fen:"6k1/5p1p/p4N2/1p5N/3b4/Pb3P2/2r3PP/4RK2 b - - 1 31",pre:"Bxf6",goal:"line",line:["Re8#"],hit:[["e8","g8"]],end:"1–0",text:["비키면서 체크하면 상대는 길을 막을 틈이 없다."],q:"메이트하세요."},
    {fen:"2r1kb2/5pp1/p1N1bp2/3N2p1/4R3/8/PPP2Pr1/2KR4 w - - 2 19",goal:"line",line:["Nc7+","Rxc7","Rd8#"],hit:[["d1","d8"]],end:"1–0",q:"2수 메이트하세요."},
    {fen:"r1bk1b1r/pp1n1Bp1/2p4p/3NN2K/3PQp2/8/PPP2q1P/R7 w - - 0 21",goal:"line",line:["Nxc6+","bxc6","Qe8#"],hit:[["e4","e8"]],end:"1–0",q:"2수 메이트하세요."},
    {fen:"4r1k1/1R6/R7/4n3/8/7P/PP1r2P1/6K1 b - - 0 32",goal:"line",line:["Nf3+","gxf3","Re1#"],hit:[["e8","e1"]],end:"0–1",q:"2수 메이트하세요."},
    {fen:"b7/4bN1k/6pp/2p5/2Qpq3/1B5P/1PP3P1/6K1 w - - 4 34",goal:"line",line:["Ng5+","hxg5","Qg8+","Kh6","Qh8#"],hit:[["c4","g8"]],end:"1–0",q:"3수 메이트하세요."}
  ]
};
const XRAY={
  id:"xray",
  ko:"엑스레이",
  pic:{fen:"r7/8/r7/R7/8/8/8/4K3 w - - 0 1",at:"a8",ar:[["a5","a8"]]},
  steps:[],
  qz:[
    {fen:"2r4k/6pp/p2pQ3/4p3/2r5/8/P2q1PPP/2RR2K1 w - - 0 28",ar:[["c1","c8"]],text:["상대 기물 너머까지 공격하거나 지키는 것이다."]},
    {fen:"2r4k/6pp/p2pQ3/4p3/2r5/8/P2q1PPP/2RR2K1 w - - 0 28",goal:"line",line:["Qxc8+","Rxc8","Rxc8#"],hit:[["c1","c8"]],end:"1–0",text:["룩이 퀸을 잡으면 뒤에 있는 룩의 길이 열린다."],q:"2수 메이트하세요."},
    {fen:"6k1/5pp1/p3pn1p/1p2N3/3Pb3/PQ4P1/1qrR1PP1/6K1 w - - 0 32",goal:"line",line:["Qxb2","Rxb2","Rxb2"],hit:[["d2","b2"]],q:"엑스레이를 이용하세요."},
    {fen:"8/2p1Q2p/p5pk/1p4q1/2nP3b/P7/1PP5/1K5R w - - 7 37",goal:"line",line:["Rxh4+","Qxh4","Qxh4+"],hit:[["e7","h4"]],q:"엑스레이를 이용하세요."},
    {fen:"R4r1k/4q2p/3p2p1/1p1Qprn1/3p4/1B1P2PP/1PP4K/4R3 w - - 4 27",goal:"line",line:["Qg8+","Rxg8","Rxg8#"],hit:[["a8","g8"]],end:"1–0",q:"2수 메이트하세요."},
    {fen:"1k1r4/pp1R4/8/2p3Qp/2Bq1P2/8/PPP3PP/7K b - - 0 27",goal:"line",line:["Qd1+","Rxd1","Rxd1+","Bf1","Rxf1#"],hit:[["d8","d1"]],end:"0–1",q:"3수 메이트하세요."}
  ]
};
const ANASTASIA={
  id:"anastasia",
  ko:"아나스타시아 메이트",
  pic:{fen:"8/4Nppk/8/7R/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["h5","h7"]]},
  steps:[],
  qz:[
    {fen:"5r2/4Nppk/8/8/8/8/6P1/K2R4 w - - 0 1",pre:"Rh1#",ar:[["h1","h7"]],text:["나이트가 퇴로를 막고, 룩이 판 끝에서 메이트하는 수다.[1]"],tip:"소설 『아나스타시아와 체스』에서 온 이름이다."},
    {fen:"4r3/5rpp/kp1N4/2pn4/8/6P1/5R1P/6K1 w - - 0 32",goal:"mate",hit:[["a2","a6"]],q:"메이트하세요."},
    {fen:"6k1/p4r2/1pp3p1/3pN3/1P1P4/P1P3n1/6P1/R5K1 b - - 3 29",goal:"line",line:["Ne2+","Kh2","Rh7#"],hit:[["e2","g1"]],end:"0–1",q:"2수 메이트하세요."},
    {fen:"5rk1/5pp1/p7/q2Np1p1/4P3/1P4Q1/2r3PP/3R3K w - - 0 26",goal:"line",line:["Ne7+","Kh7","Qh3#"],hit:[["e7","g8"]],end:"1–0",text:["룩 대신 퀸도 된다."],q:"2수 메이트하세요."},
    {fen:"r4rk1/1b1n1ppp/ppN1p3/2pp4/8/2P3P1/PP2KPP1/R6R w - - 4 19",goal:"line",line:["Ne7+","Kh8","Rxh7+","Kxh7","Rh1#"],end:"1–0",text:["h줄이 막혀 있으면 룩을 희생해서 연다."],q:"3수 메이트하세요."}
  ]
};
const ARABIAN={
  id:"arabian",
  ko:"아라비안 메이트",
  pic:{fen:"7k/7R/5N2/8/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["h7","h8"],["f6","h7"]]},
  steps:[],
  qz:[
    {fen:"7k/6R1/5N2/8/8/8/8/6K1 w - - 0 1",pre:"Rh7#",ar:[["h7","h8"],["f6","h7"]],text:["구석에 몰린 킹을 룩과 나이트로 메이트하는 수다.","룩은 나이트가 지키고 있어서 잡을 수 없다."]},
    {fen:"7k/4R3/5N1p/5p2/4b1P1/7r/8/5K2 w - - 0 51",goal:"mate",hit:[["h7","h8"],["f6","h7"]],q:"메이트하세요."},
    {fen:"4brk1/4R3/1p5p/p1pN1p2/2B3p1/8/P4PP1/2q2NK1 w - - 2 32",goal:"line",line:["Nf6+","Kh8","Rh7#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"6r1/pppk4/7R/3pB1np/3P4/2P4P/PP5K/8 b - - 1 31",goal:"line",line:["Nf3+","Kh1","Rg1#"],end:"0–1",q:"2수 메이트하세요."},
    {fen:"3r1r1k/p2b2qp/1p2pN2/2p1P1PQ/2P1Bn2/1PB4R/P7/6K1 w - - 0 37",goal:"line",line:["Qxh7+","Qxh7","Rxh7#"],end:"1–0",text:["퀸을 희생해도 룩과 나이트면 충분하다."],q:"2수 메이트하세요."}
  ]
};
const BODEN={
  id:"boden",
  ko:"보덴 메이트",
  pic:{fen:"2kr4/3p4/B1p5/5B2/8/8/8/4K3 b - - 0 1",at:"a8",ar:[["a6","c8"]]},
  steps:[],
  qz:[
    {fen:"2kr4/p2p4/2p5/8/5B2/8/4B3/6K1 w - - 0 1",pre:"Ba6#",ar:[["a6","c8"],["f4","b8"]],text:["비숍 두 개의 대각선이 엇갈리면서 메이트하는 수다.[1]"],tip:"1853년 런던에서 보덴이 둔 판에서 온 이름이다."},
    {fen:"2kr3r/3b2pp/2p2p2/p1b1B3/Pp2P3/7P/1P2BPP1/R4RK1 w - - 0 24",goal:"mate",hit:[["a6","c8"],["e5","b8"]],q:"메이트하세요."},
    {fen:"2kr1bnr/pp1n3p/2p1bpq1/8/3P1B2/5Q2/PPP1BPPP/R4RK1 w - - 6 13",goal:"line",line:["Qxc6+","bxc6","Ba6#"],hit:[["c6","c8"]],end:"1–0",text:["폰이 막고 있으면 퀸을 희생해서 연다."],q:"2수 메이트하세요."},
    {fen:"r4k1r/pp3ppp/2Bb4/2qQ1b2/8/2N5/PP1N1PPP/2KRR3 b - - 0 17",goal:"line",line:["Qxc3+","bxc3","Ba3#"],hit:[["c3","c1"]],end:"0–1",q:"2수 메이트하세요."},
    {fen:"r4rk1/2qnbpp1/p5b1/1p1pp1NP/3P4/2P1B3/PP1N1P2/2KQ2RR b - - 0 20",goal:"line",line:["Qxc3+","bxc3","Ba3#"],hit:[["c3","c1"]],end:"0–1",q:"2수 메이트하세요."}
  ]
};
const DAMIANO={
  id:"damiano",
  ko:"다미아노 메이트",
  pic:{fen:"5rk1/6pQ/6P1/8/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["h7","g8"],["g6","h7"]]},
  steps:[],
  qz:[
    {fen:"5rk1/6p1/6P1/7Q/8/8/5PP1/6K1 w - - 0 1",pre:"Qh7#",ar:[["h7","g8"],["g6","h7"]],text:["폰이 지키는 칸에 퀸이 들어가서 메이트하는 수다."]},
    {fen:"1kr5/2p5/1P6/8/8/8/8/QK6 w - - 0 1",goal:"mate",hit:[["a7","b8"],["b6","a7"]],q:"메이트하세요."},
    {fen:"5rk1/1p4p1/p3p1P1/3p4/8/8/Pr3PK1/3Q3R w - - 0 1",goal:"line",line:["Rh8+","Kxh8","Qh1+|Qh5+","Kg8","Qh7#"],end:"1–0",text:["룩이 자리를 막고 있으면 룩을 희생하고 퀸이 들어간다."],q:"3수 메이트하세요."},
    {fen:"5rk1/1p4p1/p3p1P1/2np4/8/8/Pr3PK1/3QR2R w - - 0 1",goal:"line",line:["Rh8+","Kxh8","Rh1+","Kg8","Rh8+","Kxh8","Qh1+|Qh5+","Kg8","Qh7#"],end:"1–0",text:["룩이 두 개면 두 번 희생한다."],q:"5수 메이트하세요."}
  ]
};
/* 기본 메이트 */
const TWO_ROOKS={
  id:"two-rooks",
  ko:"룩 두 개로 메이트하기",
  pic:{fen:"1R2k3/2R5/8/8/8/8/8/6K1 b - - 0 1",at:"b8",ar:[["b8","e8"]]},
  steps:[],
  qz:[
    {fen:"4k3/R7/8/8/8/8/8/1R4K1 w - - 0 1",pre:"Rb8#",ar:[["b8","e8"]],no:["d7","e7","f7"],text:["룩 하나는 7단을 막고, 다른 하나는 8단에서 체크한다.","룩이 두 개면 내 킹이 도와주지 않아도 메이트할 수 있다."]},
    {fen:"8/8/8/4k3/8/8/8/R5KR w - - 0 1",goal:"line",line:["Ra4|Rh4"],room:true,end:"",text:["먼저 룩 하나로 줄을 막는다. 상대 킹은 이 줄을 못 넘어온다."],q:"4단을 막으세요."},
    {fen:"8/8/8/4k3/R7/8/8/1R4K1 w - - 0 1",goal:"line",line:["Rb5+","Ke6","Ra6+","Ke7","Rb7+","Ke8","Ra8#"],end:"1–0",room:true,text:["나머지 룩으로 바로 윗줄에서 체크하면 킹은 한 줄 물러난다.","룩 두 개가 번갈아 올라가면 킹은 판 끝까지 밀린다."],q:"끝까지 밀어내세요."},
    {fen:"8/2k5/R7/1R6/8/8/8/6K1 w - - 0 1",pre:["Rb7+","Kxb7"],text:["킹이 룩 가까이 있을 때 그대로 체크하면 룩이 잡힌다."]},
    {fen:"8/2k5/R7/1R6/8/8/8/6K1 w - - 0 1",goal:"line",line:["Rh5|Rg5|Rf5"],room:true,end:"",text:["이때는 룩을 같은 줄 반대쪽 끝으로 보낸다. 막은 줄은 그대로다."],q:"체크할 룩을 킹에게서 멀리 보내세요."},
    {fen:"8/1k6/R7/7R/8/8/8/6K1 w - - 0 1",goal:"line",line:["Rg6|Rf6","Kc7","Rh7+","Kd8","Rg8#|Rf8#"],end:"1–0",room:true,text:["킹이 다른 룩까지 쫓아오면 그 룩도 반대쪽으로 보낸다.","두 룩은 서로 다른 세로줄에 둔다. 같은 세로줄에 있으면 뒤에 있는 룩이 앞으로 못 지나간다."],q:"메이트하세요."},
    {fen:"8/8/8/4k3/8/8/8/R5KR w - - 0 1",goal:"win",room:true,text:["처음부터 끝까지 둔다. 줄을 막고, 번갈아 체크하고, 킹이 다가오면 반대쪽으로 간다."],q:"메이트하세요."},
    {fens:[
      "3R4/8/5k2/K7/8/8/8/3R4 w - - 0 1",
      "8/1R2K3/8/3k4/8/7R/8/8 w - - 0 1",
      "2R5/8/4k3/R7/6K1/8/8/8 w - - 0 1",
      "8/5K2/8/8/8/2k5/8/4R2R w - - 0 1",
      "2R5/5K2/8/5k2/8/2R5/8/8 w - - 0 1",
      "8/R2K4/8/8/8/2k5/6R1/8 w - - 0 1",
      "8/8/8/3k4/8/8/8/R3K2R w - - 0 1"
    ],goal:"win",text:["이건 실전이다."],q:"메이트하세요."}
  ]
};
const ROOK_MATE={
  id:"rook-mate",
  ko:"룩 하나로 메이트하기",
  pic:{fen:"1R2k3/8/4K3/8/8/8/8/8 b - - 0 1",at:"b8",ar:[["b8","e8"]]},
  steps:[],
  qz:[
    {fen:"4k3/8/4K3/8/8/8/8/R7 w - - 0 1",pre:"Ra8#",ar:[["a8","e8"]],no:["d7","e7","f7"],text:["룩 메이트는 상대 킹이 판 끝에 있고 내 킹이 한 칸 띄우고 마주 섰을 때 나온다.","앞쪽 세 칸은 킹이 막고, 옆줄은 룩이 막는다."]},
    {fen:"7k/8/6K1/8/8/8/8/R7 w - - 0 1",goal:"mate",hit:[["a8","h8"]],text:["구석에서는 정면이 아니라 나이트 위치에 서 있어도 된다."],q:"메이트하세요."},
    {fen:"8/8/5k2/8/3K4/8/8/R7 w - - 0 1",goal:"line",line:["Re1|Ra5"],room:true,end:"",text:["이제 상대 킹을 판 끝으로 몰아야 한다.","룩은 가로든 세로든 줄 하나를 통째로 막는다. **그 줄로 상대 킹이 다닐 수 있는 네모를 만든다.**"],q:"룩으로 가장 작은 네모를 만드세요."},
    {fen:"8/8/5k2/8/3KR3/8/8/8 w - - 0 1",goal:"line",line:["Re5"],room:true,end:"",text:["룩만으로는 네모를 계속 줄일 수 없다. 상대 킹이 룩을 공격하기 때문이다.","그래서 내 킹이 옆에서 룩을 지켜 준다."],q:"네모를 더 줄이세요."},
    {fen:"8/8/8/5k2/3KR3/8/8/8 w - - 0 1",goal:"line",line:["Kd5|Kd3|Ke3"],room:true,end:"",text:["지금은 룩이 어디로 가도 네모가 커진다.","이럴 때는 룩을 그대로 두고 킹을 움직인다. 룩을 계속 지키는 칸이어야 한다."],q:"룩을 지키면서 킹을 움직이세요."},
    {fen:"k7/8/2K5/8/8/8/8/1R6 w - - 0 1",pre:"Rb7",text:["네모를 줄이다가 한 칸만 남기면 스테일메이트가 나온다."]},
    {fen:"k7/8/2K5/8/8/8/8/1R6 w - - 0 1",goal:"line",line:["Kc7","Ka7","Ra1#"],end:"1–0",text:["킹이 구석에 있으면 룩은 가만히 두고 내 킹을 붙인다."],q:"2수 메이트하세요."},
    {fen:"6k1/R7/5K2/8/8/8/8/8 w - - 0 1",goal:"line",line:["Rb7|Rc7|Rd7","Kh8","Kg6","Kg8","Rb8#|Rc8#|Rd8#"],end:"1–0",text:["상대 킹은 판 끝까지 밀렸는데 두 킹이 마주 보고 있지 않다. 지금 체크하면 다시 빠져나간다.","**룩은 7단을 계속 막으면서 한 수 기다린다.** 그러면 상대 킹이 움직여야 한다."],q:"3수 메이트하세요."},
    {fen:"8/8/5k2/8/3K4/8/8/R7 w - - 0 1",goal:"win",room:true,text:["처음부터 끝까지 둔다. 네모를 줄이고, 못 줄이면 킹을 붙이고, 끝에서 마주 보면 체크한다."],q:"메이트하세요."},
    {fens:[
      "8/8/5k2/K7/8/8/8/3R4 w - - 0 1",
      "8/3R4/5k2/8/8/8/8/2K5 w - - 0 1",
      "8/8/3R4/8/2k5/8/3K4/8 w - - 0 1",
      "8/8/3R2K1/8/8/2k5/8/8 w - - 0 1",
      "5K2/8/8/8/8/4k3/8/6R1 w - - 0 1",
      "8/8/4k3/R7/6K1/8/8/8 w - - 0 1",
      "8/8/2K5/8/2k5/R7/8/8 w - - 0 1",
      "8/8/8/3k4/8/8/8/R3K3 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 50수 안에 끝내야 한다."],q:"메이트하세요."}
  ]
};
const TWO_BISHOPS={
  id:"two-bishops",
  ko:"비숍 두 개로 메이트하기",
  pic:{fen:"7k/8/4B1K1/4B3/8/8/8/8 b - - 0 1",at:"e8",ar:[["e5","h8"],["e6","g8"]]},
  steps:[],
  qz:[
    {fen:"7k/8/4B1K1/2B5/8/8/8/8 w - - 0 1",pre:"Bd4#",ar:[["d4","h8"],["e6","g8"]],no:["g8","g7","h7"],text:["비숍 두 개 메이트는 구석에서 나온다. 네 구석 중 어디든 된다.","내 킹은 구석에서 나이트 위치에 서고, 비숍 하나는 옆 칸을 막고, 다른 하나가 체크한다."]},
    {fen:"6k1/3B2B1/6K1/8/8/8/8/8 w - - 0 1",goal:"mate",hit:[["e6","g8"]],text:["구석 바로 옆 칸에서도 된다."],q:"메이트하세요."},
    {fen:"8/8/4k3/8/3B4/3K4/8/7B w - - 0 1",goal:"line",line:["Be4"],room:true,end:"",text:["비숍 하나는 한 가지 색만 막아서 킹이 다른 색 칸으로 빠져나간다.","**비숍 두 개를 나란히 놓으면 빈틈없는 벽이 된다.**"],q:"비숍을 나란히 놓으세요."},
    {fen:"8/5k2/8/8/2KBB3/8/8/8 w - - 0 1",goal:"line",line:["Be5","Ke7","Bf5"],room:true,end:"",text:["상대 킹이 물러나면 비숍을 한 칸씩 앞으로 옮긴다.","두 비숍이 다시 나란히 서면 여섯 칸만 남는다."],q:"비숍을 e5와 f5로 옮기세요."},
    {fen:"5k2/8/5B2/5B2/2K5/8/8/8 w - - 0 1",goal:"line",line:["Be6|Bg6"],room:true,end:"",text:["비숍은 여기까지만 한다. 상대 킹에게 두 칸만 남기면 된다."],q:"두 칸만 남기세요."},
    {fen:"5k2/8/4BB2/5K2/8/8/8/8 w - - 0 1",goal:"line",line:["Kg6"],room:true,end:"",text:["이제 비숍은 그대로 두고 킹을 데려온다.","킹이 갈 자리는 구석에서 나이트 위치인 g6이다."],q:"킹을 제자리에 놓으세요."},
    {fen:"7k/3B4/6KB/8/8/8/8/8 w - - 0 1",pre:"Be6",text:["마지막에 순서를 틀리면 스테일메이트가 된다.","구석의 킹에게 갈 칸이 없을 때는 반드시 체크여야 한다."]},
    {fen:"6k1/3B4/6K1/6B1/8/8/8/8 w - - 0 1",goal:"line",line:["Bh6","Kh8","Bg7+","Kg8","Be6#"],end:"1–0",text:["킹이 g8에 있을 때 f8을 막으면 구석으로 들어갈 수밖에 없다.","그다음은 체크 두 번이면 메이트다."],q:"3수 메이트하세요."},
    {fen:"5k2/8/4B1K1/6B1/8/8/8/8 w - - 0 1",goal:"line",line:["Bd7","Kg8","Bh6","Kh8","Bg7+","Kg8","Be6#"],end:"1–0",text:["이번에는 킹이 아직 f8에 있다. e8은 막고 g8은 열어 줘야 구석 쪽으로 간다."],q:"4수 메이트하세요."},
    {fen:"8/8/4k3/8/3BB3/3K4/8/8 w - - 0 1",goal:"win",room:true,text:["처음부터 끝까지 둔다. 벽을 세우고, 두 칸만 남기고, 킹을 데려와서 구석에서 메이트한다."],q:"메이트하세요."},
    {fens:[
      "8/8/8/2B5/5k2/8/K1B5/8 w - - 0 1",
      "8/2B5/8/8/3k4/7B/8/4K3 w - - 0 1",
      "4K3/8/8/B7/8/3k4/6B1/8 w - - 0 1",
      "8/8/4k3/8/8/8/1B2B3/4K3 w - - 0 1",
      "8/8/8/2k4K/8/5B2/1B6/8 w - - 0 1",
      "5B2/1K6/8/8/5k2/8/4B3/8 w - - 0 1",
      "8/8/2k4B/8/8/3B4/3K4/8 w - - 0 1",
      "8/8/8/3k4/8/8/8/2B1KB2 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 50수 안에 끝내야 한다."],q:"메이트하세요."}
  ]
};
/* 메이트 패턴 */
const OPERA={
  id:"opera",
  ko:"오페라 메이트",
  pic:{fen:"3Rk3/3p1p2/8/6B1/8/8/8/4K3 b - - 0 1",at:"d8",ar:[["d8","e8"],["g5","d8"]]},
  steps:[],
  qz:[
    {fen:"1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17",pre:"Rd8#",ar:[["d8","e8"],["g5","d8"]],text:["뒷줄에 있는 킹 바로 옆에 룩이 붙어서 메이트하는 수다.[1]","룩은 비숍이 지키고 있어서 잡을 수 없다."],tip:"1858년 파리의 오페라 극장에서 모피가 둔 판에서 온 이름이다."},
    {fen:"rn2k2r/1ppR1ppp/p3p3/6B1/6n1/2N5/PPP2PPP/5RK1 w kq - 0 15",goal:"mate",hit:[["d8","e8"],["g5","d8"]],q:"메이트하세요."},
    {fen:"7r/pp1k4/1q4p1/3pP1B1/4b3/6Q1/PP3R2/3R2K1 b - - 3 27",goal:"mate",hit:[["h1","g1"],["e4","h1"]],q:"메이트하세요."},
    {fen:"r3kb1r/1pB1ppp1/p4n1p/1q6/8/2N2n2/PPPQ1P1P/2KR3R w kq - 0 15",goal:"line",line:["Qd8+","Rxd8","Rxd8#"],end:"1–0",text:["상대 룩이 뒷줄을 지키고 있으면 퀸을 희생해서 끌어낸다."],q:"2수 메이트하세요."},
    {fen:"3rr1k1/ppp1qpp1/7P/8/2BB3P/5Qb1/PPP3P1/R4K1R b - - 0 21",goal:"line",line:["Qe1+","Rxe1","Rxe1#"],end:"0–1",q:"2수 메이트하세요."},
    {fen:"3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13",pre:["Rxd7","Rxd7","Rd1","Qe6","Bxd7+","Nxd7"],goal:"line",line:["Qb8+","Nxb8","Rd8#"],end:"1–0",text:["이름이 나온 바로 그 판이다. 백은 모피다."],q:"2수 메이트하세요."}
  ]
};
const LEGAL={
  id:"legal",
  ko:"레갈 메이트",
  pic:{fen:"3q1b2/4kB2/3p4/3NN3/8/8/8/4K3 b - - 0 1",at:"d8",ar:[["d5","e7"]]},
  steps:[],
  qz:[
    {fen:"rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",pre:["Nxe5","Bxd1","Bxf7+","Ke7","Nd5#"],text:["퀸을 내주고 나이트 두 개와 비숍으로 메이트하는 수다.[1]"],tip:"18세기 프랑스 선수 레갈의 이름에서 왔다."},
    {fen:"rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",goal:"line",line:["Nxe5","Bxd1","Bxf7+","Ke7","Nd5#"],end:"1–0",text:["f3 나이트는 핀에 걸려 있다. 그런데 뒤에 있는 게 킹이 아니라 퀸이라서 움직일 수 있다."],q:"핀을 무시하고 메이트하세요."},
    {fen:"rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",goal:"line",line:["Nxe5","dxe5","Qxg4"],end:"",text:["상대가 퀸 대신 나이트를 잡으면 퀸으로 비숍을 잡는다. 메이트는 아니지만 폰 하나를 벌었다."],q:"폰을 버세요."},
    {fen:"r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5",pre:["Nxe5","Nxe5"],ar:[["e5","g4"],["e5","c4"]],text:["**상대 나이트가 c6에 있으면 안 된다.**","c6 나이트가 e5를 잡으면서 g4 비숍까지 지킨다. 백은 나이트만 잃었다."]},
    {fen:"r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6",goal:"line",line:["Nxe5","Nxe5","Qxh5","Nxc4","Qb5+","c6","Qxc4"],end:"",text:["h3으로 쫓아서 비숍이 h5로 갔으면 이야기가 다르다. 이번에는 c6 나이트가 h5를 못 지킨다.","c4 비숍이 잡혀도 b5 체크로 나이트를 다시 잡는다."],q:"폰을 버세요."},
    {fen:"r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6",goal:"line",line:["Nxe5","Bxd1","Bxf7+","Ke7","Nd5#"],end:"1–0",text:["같은 자리에서 상대가 퀸을 잡으면 그대로 메이트다."],q:"퀸을 내주고 메이트하세요."},
    {fen:"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/4P3/P2P3P/1PP2PP1/RN1QKBNR b KQkq - 0 5",goal:"line",line:["Nxe4","Bxd8","Bxf2+","Ke2","Nd4#"],end:"0–1",text:["흑도 할 수 있다."],q:"퀸을 내주고 메이트하세요."}
  ]
};
const EPAULETTE={
  id:"epaulette",
  ko:"에폴렛 메이트",
  pic:{fen:"3rkr2/8/4Q3/8/8/8/8/4K3 b - - 0 1",at:"c8",ar:[["e6","e8"]]},
  steps:[],
  qz:[
    {fen:"3rkr2/8/7Q/8/8/8/5PPP/6K1 w - - 0 1",pre:"Qe6#",ar:[["e6","e8"]],no:["d7","e7","f7"],text:["킹의 양옆이 자기 기물로 막혀 있을 때 퀸으로 메이트하는 수다.[1]","앞쪽 세 칸은 퀸 혼자 다 막는다."],tip:"에폴렛은 군복 어깨에 다는 장식이다. 킹 양옆의 룩이 어깨 장식처럼 보여서 붙은 이름이다."},
    {fen:"5rkr/8/p2Q2q1/1p1P4/8/8/PP4P1/K3R2n w - - 2 36",goal:"mate",hit:[["g6","g8"]],q:"메이트하세요."},
    {fen:"r1b4r/pppp3k/6pp/8/4q3/1Q2n3/PPP2PPP/RN3RK1 w - - 0 17",goal:"mate",hit:[["f7","h7"]],text:["옆줄에서도 된다. 이때는 킹의 위아래가 막혀 있다."],q:"메이트하세요."},
    {fen:"6k1/1p3rp1/p2pQ3/8/4Pq1P/7K/PP3P1R/8 b - - 4 35",goal:"mate",hit:[["f3","h3"]],q:"메이트하세요."},
    {fen:"r3B1k1/pbp2r1p/1p2Q1p1/3P3q/8/2N1P2P/PP4K1/R6R b - - 0 28",goal:"line",line:["Qf3+","Kh2","Qf2#"],end:"0–1",text:["체크로 킹을 자기 룩과 폰 사이에 밀어 넣는다."],q:"2수 메이트하세요."},
    {fen:"3rr3/7p/6pk/1R6/1P4P1/P4P2/3p2KP/Q2q4 w - - 0 38",goal:"line",line:["Rh5+","gxh5","Qf6#"],end:"1–0",text:["옆이 비어 있으면 룩을 희생해서 채운다."],q:"2수 메이트하세요."}
  ]
};
const HOOK={
  id:"hook",
  ko:"후크 메이트",
  pic:{fen:"8/5R2/4pk2/4Np2/5P2/8/6K1/8 b - - 0 1",at:"d7",ar:[["f4","e5"],["e5","f7"],["f7","f6"]]},
  steps:[],
  qz:[
    {fen:"8/2R5/4pk2/4Np2/5P2/8/6K1/8 w - - 0 1",pre:"Rf7#",ar:[["f4","e5"],["e5","f7"],["f7","f6"]],text:["룩이 킹 바로 옆에 붙어서 메이트하는 수다.","룩은 나이트가 지키고, 나이트는 폰이 지킨다. 남은 길은 상대의 폰이 막고 있다."]},
    {fen:"8/2R3p1/1p2pk1p/1b1pN3/r2P1P2/5P2/6PP/6K1 w - - 2 33",goal:"mate",hit:[["e5","f7"],["f7","f6"]],q:"메이트하세요."},
    {fen:"8/3RBk2/p4p2/1p4p1/2p2nP1/5PK1/PP2r3/3R4 b - - 0 40",goal:"mate",hit:[["g5","f4"],["f4","g2"],["g2","g3"]],q:"메이트하세요."},
    {fen:"1k6/1p1R1p2/1Np3n1/2P1q1Pp/1P3bnP/P6K/5r2/7R w - - 2 34",goal:"line",line:["Rd8+","Ka7","Ra8#"],end:"1–0",text:["먼저 체크해서 킹을 나이트 옆으로 부른다."],q:"2수 메이트하세요."},
    {fen:"8/1p3p1R/1k6/1p1pnp2/1P1N4/K1P5/6rP/4R3 b - - 0 33",goal:"line",line:["Nc4+","Kb3","Rb2#"],end:"0–1",text:["나이트가 아직 자리에 없으면 체크하면서 들어간다."],q:"2수 메이트하세요."},
    {fen:"r2q1r1k/ppp2pb1/2n2Npp/4P3/3p1P2/6N1/PPP2PbQ/R3K2R w KQ - 0 18",goal:"line",line:["Qxh6+","Bxh6","Rxh6+","Kg7","Rh7#"],end:"1–0",text:["h줄이 막혀 있으면 퀸을 희생해서 연다."],q:"3수 메이트하세요."}
  ]
};
const GRECO={
  id:"greco",
  ko:"그레코 메이트",
  pic:{fen:"5r1k/6p1/4B3/7Q/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["h5","h8"],["e6","g8"]]},
  steps:[],
  qz:[
    {fen:"5r1k/6p1/8/8/2B5/8/5PP1/3Q2K1 w - - 0 1",pre:"Qh5#",ar:[["h5","h8"],["c4","g8"]],text:["구석에 있는 킹을 판 끝 줄에서 메이트하는 수다.[1]","옆 칸은 비숍이 막고, 대각선 앞 칸은 자기 폰이 막는다."],tip:"17세기 이탈리아 선수 그레코의 이름에서 왔다."},
    {fen:"5r1k/pp3Bp1/2p1p3/3bP1p1/6P1/5P2/PP3R2/6K1 w - - 3 33",goal:"mate",hit:[["h2","h8"],["f7","g8"]],text:["퀸 대신 룩도 된다."],q:"메이트하세요."},
    {fen:"5rk1/pbQ2ppp/8/P7/5P1q/1B5P/1PP1NbP1/R1B4K b - - 0 22",goal:"mate",hit:[["h3","h1"],["f2","g1"]],text:["g폰은 핀에 걸려서 퀸을 못 잡는다."],q:"메이트하세요."},
    {fen:"2kr4/1p6/p1q3p1/2bp1n2/8/2NQ1P2/PPP3PP/3RR2K b - - 4 21",goal:"line",line:["Ng3+","hxg3","Rh8#"],end:"0–1",text:["h줄이 막혀 있으면 나이트를 희생해서 폰을 끌어낸다."],q:"2수 메이트하세요."},
    {fen:"3r3k/ppp3pp/6n1/4N3/2B1P1R1/8/PPP2r2/2K1n3 w - - 0 21",goal:"line",line:["Nxg6+","hxg6","Rh4#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"5r1k/1N4pp/1r6/1p1Q4/4n3/8/PP3bPP/R3R2K b - - 0 26",goal:"line",line:["Ng3+","hxg3","Rh6+","Qh5","Rxh5#"],end:"0–1",q:"3수 메이트하세요."}
  ]
};
const PILLSBURY={
  id:"pillsbury",
  ko:"필스버리 메이트",
  pic:{fen:"5rk1/5p1p/5B2/6R1/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["g5","g8"],["f6","h8"]]},
  steps:[],
  qz:[
    {fen:"5rk1/5p1p/5B2/8/8/8/5P1P/3R3K w - - 0 1",pre:"Rg1#",ar:[["g1","g8"],["f6","h8"]],text:["g폰이 없는 킹을 룩이 g줄에서 메이트하는 수다.[1]","구석은 비숍이 막고, 나머지는 자기 룩과 폰이 막는다."],tip:"미국 선수 필스버리의 이름에서 왔다."},
    {fen:"r4rk1/p1p2p1p/2p5/3PB3/8/P2KPq2/1P6/R7 w - - 0 22",goal:"line",line:["Rg1+","Qg4","Rxg4#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"r2q1r1k/4bp1p/p6B/3pPp2/2p5/2P5/PP3P1P/R5RK w - - 2 23",goal:"line",line:["Bg7+","Kg8","Bf6#"],end:"1–0",text:["룩이 이미 g줄에 있으면 비숍이 비키면서 메이트한다."],q:"2수 메이트하세요."},
    {fen:"5B1k/7p/6p1/1r2p3/8/2b2P2/PnP1R1PP/1K3R2 b - - 0 27",goal:"line",line:["Nd3+","Bb4","Rxb4#"],end:"0–1",text:["b줄에서도 된다."],q:"2수 메이트하세요."},
    {fen:"2r2rk1/pp3ppp/4p3/1P6/n1b5/5K2/PB1q4/R5R1 w - - 0 24",goal:"line",line:["Rxg7+","Kh8","Rg8+","Kxg8","Rg1+","Qg2+","Rxg2#"],end:"1–0",text:["g폰이 있으면 룩으로 잡고 들어간다.","그 룩까지 희생하면 남은 룩이 g줄로 온다."],q:"4수 메이트하세요."}
  ]
};
const DOVETAIL={
  id:"dovetail",
  ko:"도브테일 메이트",
  pic:{fen:"8/8/4p3/3pk3/5Q2/6P1/8/4K3 b - - 0 1",at:"d6",ar:[["g3","f4"],["f4","e5"]]},
  steps:[],
  qz:[
    {fen:"8/8/4p3/3pk3/8/6P1/6K1/5Q2 w - - 0 1",pre:"Qf4#",ar:[["g3","f4"],["f4","e5"]],text:["퀸이 킹에게 대각선으로 붙어서 메이트하는 수다.[1]","퀸이 못 막는 칸은 두 개뿐인데, 그 두 칸을 상대 기물이 막고 있다."],tip:"1766년에 나온 코치오의 문제에서 와서 코치오 메이트라고도 한다."},
    {fen:"r1b5/ppk2p2/7Q/8/2q2P2/8/P5PP/3R2K1 w - - 11 31",goal:"mate",hit:[["d6","c7"]],q:"메이트하세요."},
    {fen:"8/7p/p2Q2pk/1p2p3/4P3/P1PP2KP/6P1/5q2 b - - 4 39",goal:"mate",hit:[["f4","g3"]],q:"메이트하세요."},
    {fen:"6k1/p1p4p/1p2R1p1/8/2Pq4/P7/r5PP/5Q1K w - - 1 31",goal:"line",line:["Re8+","Kg7","Qf8#"],end:"1–0",text:["체크로 킹을 자기 폰 사이로 부른다."],q:"2수 메이트하세요."},
    {fen:"5Q2/6pk/3p2qp/1pb2B2/4P3/4r3/2P3PK/8 w - - 4 29",goal:"line",line:["Bxg6+","Kxg6","Qf5#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"1r4rk/pp2pp1p/8/2p4R/3b4/3P3P/q2B2P1/1R1Q3K w - - 3 23",goal:"line",line:["Rxh7+","Kxh7","Qh5+","Kg7","Qh6#"],end:"1–0",q:"3수 메이트하세요."}
  ]
};
const SWALLOWTAIL={
  id:"swallowtail",
  ko:"스왈로우 테일 메이트",
  pic:{fen:"8/4p1p1/5k2/5Q2/6P1/8/8/4K3 b - - 0 1",at:"d7",ar:[["g4","f5"],["f5","f6"]]},
  steps:[],
  qz:[
    {fen:"2Q5/4p1p1/5k2/8/6P1/8/6K1/8 w - - 0 1",pre:"Qf5#",ar:[["g4","f5"],["f5","f6"]],text:["퀸이 킹 바로 앞에 붙어서 메이트하는 수다.[1]","킹의 대각선 뒤 두 칸은 자기 기물이 막고 있다."],tip:"스왈로우 테일은 제비 꼬리라는 뜻이다. 킹과 뒤의 두 기물이 V자 모양이라 붙은 이름이다."},
    {fen:"rn1q3r/ppp1k1b1/3p3p/5Q2/3PP3/2P4P/PP4P1/RN3RK1 w - - 1 15",goal:"mate",hit:[["f7","e7"]],q:"메이트하세요."},
    {fen:"1k5r/1pp3p1/8/4p3/4N2q/2QP1P2/PP4K1/R4R2 b - - 0 27",goal:"mate",hit:[["h2","g2"]],text:["옆에 붙어도 똑같다."],q:"메이트하세요."},
    {fen:"3r3r/2p1q1pp/2k4n/Q7/2Pp2p1/P6P/1P2PP2/R4RK1 w - - 0 21",goal:"line",line:["Qb5+","Kd6","Qd5#"],end:"1–0",q:"2수 메이트하세요."},
    {fen:"r5k1/1pp2ppp/p5N1/2p2q2/3P1P2/P1P1B1Kb/P2Q3P/1R2R3 b - - 0 21",goal:"line",line:["Qg4+","Kf2","Qg2#"],end:"0–1",q:"2수 메이트하세요."},
    {fen:"8/5p2/4p1pk/p7/P1PQ4/1P2p1P1/4q3/7K w - - 8 55",goal:"line",line:["Qh8+","Kg5","Qh4+","Kf5","Qf4#"],end:"1–0",text:["퀸 혼자 체크하면서 킹을 자기 폰 앞까지 몰고 간다."],q:"3수 메이트하세요."}
  ]
};
/* 수비 */
const LUFT={
  id:"luft",
  ko:"백랭크 숨구멍",
  pic:{fen:"k7/8/8/8/8/7P/5PP1/4r1K1 w - - 0 1",at:"e4",ar:[["g1","h2"]]},
  steps:[],
  qz:[
    {fen:"3r2k1/5ppp/8/8/8/8/PR3PPP/6K1 w - - 0 1",pre:"h3",ar:[["g1","h2"]],text:["킹이 뒷줄에서 나갈 칸을 미리 만들어 두는 수다."]},
    {fen:"3r2k1/5ppp/8/8/8/7P/PR3PP1/6K1 b - - 0 1",pre:"Rd1+",goal:"line",line:["Kh2"],end:"",text:["폰을 안 밀었으면 메이트다. 밀어 두면 그냥 체크다."],q:"체크를 피하세요."},
    {fen:"5r2/2R5/1p1P2kp/1PpP4/P1P5/8/6PP/2n3K1 w - - 3 30",goal:"line",line:["h3|h4|g3|g4"],text:["승진이 급해 보여도 킹부터 본다. d7을 두면 두 수 만에 메이트당한다."],q:"숨구멍을 만드세요."},
    {fen:"4r1k1/5ppp/3b4/N7/8/1R6/5PPP/6K1 w - - 0 1",pre:["h3","Re1#"],ar:[["d6","h2"]],text:["아무 폰이나 민다고 되는 건 아니다.","비숍이 h2를 보고 있으면 h3는 소용없다."]},
    {fen:"4r1k1/5ppp/3b4/N7/8/1R6/5PPP/6K1 w - - 0 1",goal:"line",line:["g3|g4"],end:"",text:["비숍이 못 보는 색 칸을 열어야 한다."],q:"숨구멍을 만드세요."},
    {fen:"r5k1/5pp1/2Q4p/3R4/3Pp1q1/8/1P3PPP/r1R3K1 w - - 1 27",goal:"line",line:["h3"],hit:[["h3","g4"]],end:"",text:["상대 기물을 공격하면서 만들면 한 수를 번다."],q:"퀸을 공격하면서 숨구멍을 만드세요."},
    {fen:"5r1k/pp4pp/2p1Q3/8/1P3q2/P1N1R3/6PP/6K1 w - - 3 29",goal:"line",guard:1,line:["h3|h4|Rf3"],q:"메이트를 막으세요."},
    {fen:"1rr4k/6pp/5p2/q6P/4Q3/1pp5/3B1PP1/2R1R1K1 b - - 1 39",goal:"line",line:["h6"],end:"",text:["비숍이 공짜로 보이지만 잡으면 뒷줄이 뚫린다."],q:"숨구멍을 만드세요."},
    {fen:"1k1r4/1pp5/p1p5/5QR1/8/4r3/PPP1qP2/2K3R1 w - - 1 26",goal:"line",line:["b3"],end:"",text:["퀸사이드도 똑같다. 여기서는 룩을 잡으면 메이트당한다."],q:"숨구멍을 만드세요."}
  ]
};
const SCHOLAR={
  id:"scholar",
  ko:"학자 메이트 막기",
  pic:{fen:"4k3/5p1p/6p1/7Q/8/8/8/4K3 b - - 0 1",at:"e8",ar:[["g6","h5"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",pre:"Qxf7#",ar:[["c4","f7"],["f7","e8"]],text:["퀸과 비숍으로 f7을 노려서 4수 만에 끝내는 메이트다.","f7은 킹 혼자 지키는 칸이라 제일 약하다."]},
    {fen:"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",pre:["g6","Qxe5+"],ar:[["e5","e8"],["e5","h8"]],text:["퀸을 바로 쫓으면 e5 폰이 잡히면서 룩까지 걸린다."]},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",pre:"Qh5",ar:[["h5","e5"]],goal:"line",line:["Nc6|d6|Qe7|Qf6|Bd6"],end:"",text:["그래서 순서가 있다. **폰부터 지키고, 그다음에 퀸을 쫓는다.**"],q:"e5 폰을 지키세요."},
    {fen:"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3",pre:"Bc4",ar:[["h5","f7"],["c4","f7"]],goal:"line",line:["g6"],end:"",text:["Nf6도 퀸을 공격하지만 f7을 못 막는다."],q:"퀸을 쫓으면서 메이트를 막으세요."},
    {fen:"r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",pre:"Qf3",ar:[["f3","f7"],["c4","f7"]],goal:"line",line:["Nf6"],end:"",text:["퀸이 물러나면서 한 번 더 노린다."],q:"나이트로 길을 막으세요."},
    {fen:"r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 2 5",pre:"Qb3",goal:"line",line:["Nd4","Bxf7+","Ke7","Qc4","b5|c6"],hit:[["d4","b3"]],end:"−+",text:["또 f7이다. 이번에는 f7을 내주고 퀸을 공격한다.","퀸 혼자 너무 일찍 나오면 계속 쫓겨 다닌다."],q:"퀸을 공격하세요."},
    {fen:"rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3",pre:"Qh5",ar:[["h5","e5"],["h5","f7"]],goal:"line",guard:1,line:["Qe7|Qf6"],end:"",text:["나이트 대신 비숍을 먼저 꺼냈으면 g6를 둘 수 없다. e5 폰이 잡힌다."],q:"f7과 e5를 한꺼번에 지키세요."},
    {fen:"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/2NP4/PPP2PPP/R1BQKBNR b KQkq - 0 3",pre:"Qf6",ar:[["f6","f2"],["c5","f2"]],goal:"line",guard:1,line:["Nf3|f4|Qf3|Be3|Qd2|Nh3|Qe2|f3|d4"],end:"",text:["백도 똑같이 당한다. 백은 f2가 약하다."],q:"메이트를 막으세요."},
    {fen:"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/2NP4/PPP2PPP/R1BQKBNR b KQkq - 0 3",pre:"Qh4",ar:[["h4","f2"],["c5","f2"]],goal:"line",guard:1,line:["g3|Qd2|Qf3|Qe2|Nh3|Be3|d4"],end:"",text:["퀸이 h4에 있으면 Nf3로는 못 막는다."],q:"메이트를 막으세요."}
  ]
};
const FORTRESS={
  id:"fortress",
  ko:"요새",
  pic:{fen:"6k1/6p1/5r2/4Q3/8/8/8/4K3 w - - 0 1",at:"e8",ar:[["f6","h6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"6k1/6p1/5r2/8/4Q3/4K3/8/8 w - - 0 1",cage:["f6","h6"],text:["**기물이 모자라도 상대가 뚫지 못하는 자리다.**","지는 판을 비기는 방법이다. 룩은 폰이 지키는 f6과 h6에 서고, 킹은 폰 옆에 붙어 있는다."]},
    {fen:"6k1/6p1/5r2/8/4Q3/4K3/8/8 b - - 0 1",pre:["Rf1","Qc4+"],ar:[["c4","g8"],["c4","f1"]],text:["룩이 밖으로 나가면 퀸의 포크에 걸린다."]},
    {fen:"6k1/6p1/5r2/6K1/4Q3/8/8/8 b - - 0 1",goal:"line",line:["Rh6","Qe8+","Kh7","Qe4+","Kg8|Kh8","Kf5","Rf6+"],end:"½–½",text:["공격할 필요가 없다. 킹이 다가와도 f6과 h6을 왔다 갔다 하면 된다."],q:"룩을 f6과 h6에만 두면서 버티세요."},
    {fen:"6bk/8/6K1/8/8/8/4R3/8 w - - 0 1",pre:"Re8",text:["룩 대 비숍도 비길 수 있다. 킹이 비숍과 다른 색 구석에 들어가면 된다.","비숍을 묶어도 스테일메이트다."]},
    {fen:"5b1k/8/6K1/8/8/8/4R3/8 b - - 0 1",pre:["Kg8","Re8","Kh8","Rxf8#"],text:["비숍과 같은 색 구석이면 진다."]},
    {fen:"5k2/8/5K2/8/5R2/8/8/3b4 b - - 0 1",goal:"hold",hold:10,text:["구석 색부터 본다."],q:"10수 버티세요."},
    {fen:"8/4k3/8/6KP/8/3B4/8/8 b - - 0 1",goal:"hold",hold:8,text:["맨 끝 줄 폰은 비숍이 승진 칸과 다른 색이면 못 이긴다.","킹이 구석에 먼저 들어가면 쫓아낼 방법이 없다."],q:"8수 버티세요."},
    {fen:"3B4/1r2p3/r2p1p2/bkp1P1p1/1p1P1PPp/p1P1K2P/PPB5/8 w - - 0 1",goal:"line",line:["Ba4+","Kxa4","b3+","Kb5","c4+","Kc6","d5+","Kd7","e6+","Kxd8","f5"],end:"½–½",text:["폰만으로도 요새를 만들 수 있다.[1]","비숍 두 개를 희생하고 폰으로 벽을 쌓는다. 벽이 완성되면 룩이 두 개여도 못 들어온다."],tip:"1911년에 루돌프가 만든 문제다.",q:"체크를 이어서 벽을 쌓으세요."}
  ]
};
/* 룩 엔드게임 */
const LUCENA={
  id:"lucena",
  ko:"루세나 (1) 이기는 자리",
  pic:{fen:"6K1/3k2P1/8/4R3/8/8/8/7r w - - 0 1",at:"e8",ar:[["e5","g5"]]},
  steps:[],
  qz:[
    {fen:"6K1/4k1P1/8/8/8/7r/8/5R2 w - - 0 1",cage:["f1","f2","f3","f4","f5","f6","f7","f8"],text:["**룩과 폰 대 룩에서 이기는 자리다.**[1]","폰은 승진 바로 앞 칸까지 왔고, 킹은 그 앞에 서 있다. 상대 킹은 룩에 막혀서 폰 쪽으로 못 온다.","이기는 쪽은 이 자리를 만드는 게 목표다. 만들면 이긴다."],tip:"이름은 루세나인데 1497년 루세나의 책에는 이 자리가 없다. 남아 있는 가장 오래된 기록은 1634년 살비오의 책이다."},
    {fen:"6K1/4k1P1/8/8/8/7r/8/5R2 w - - 0 1",ar:[["h3","h8"],["e7","f7"],["e7","f8"]],no:["h7","h8","f7","f8"],text:["그런데 문제가 하나 있다. 내 킹이 폰 앞을 막고 있다.","킹이 비켜야 폰이 승진하는데, 나갈 칸이 없다."]},
    {fen:"6K1/3k2P1/8/8/8/7r/8/4R3 w - - 2 2",pre:["Kf7","Rf3+","Kg6","Rg3+","Kf6","Rf3+","Kg5","Rg3+","Kf4","Rxg7"],text:["킹만 급하게 나가면 체크가 계속 온다.","체크를 피하려고 룩을 쫓아가면 폰이 잡혀서 비긴다."]},
    {fen:"6K1/4k1P1/8/8/8/7r/8/5R2 w - - 0 1",goal:"line",line:["Re1+"],end:"",text:["그래서 순서가 있다. **킹 밀어내기, 다리 놓기, 내려오기.**","먼저 체크로 상대 킹을 한 줄 더 밀어낸다. 그러면 내 킹이 나갈 f7이 열린다."],q:"e줄에서 체크하세요."},
    {fen:"6K1/3k2P1/8/8/8/7r/8/4R3 w - - 2 2",goal:"line",line:["Re4"],cage:["a4","b4","c4","d4","e4","f4","g4","h4"],end:"",text:["이제 룩을 4단에 올린다. 이걸 **다리 놓기**라고 한다.[1]","왜 4단일까? 킹이 g5까지 내려왔을 때 룩이 g4에서 체크를 막아주기 때문이다."],tip:"체스 책 『나의 시스템』으로 유명한 님조비치가 이렇게 불렀다.",q:"다리를 놓으세요."},
    {fen:"6K1/3k2P1/8/8/4R3/8/8/7r w - - 4 3",goal:"line",line:["Kf7","Rf1+","Kg6","Rg1+","Kf6","Rf1+","Kg5","Rg1+","Rg4"],text:["이제 킹이 나온다. 체크가 와도 폰 옆에 붙어서 g5까지 내려온다.","마지막 체크는 룩으로 막는다. 룩을 바꿔도 폰은 승진한다."],q:"g5까지 내려오세요."},
    {fen:"6K1/3k2P1/8/8/4R3/8/8/7r w - - 4 3",pre:["Kf7","Rf1+","Rf4","Rxf4+"],text:["룩으로 너무 빨리 막으면 킹이 룩을 지킬 수 없어서 룩만 잡히고 비긴다.","킹이 룩 옆에 왔을 때 막아야 한다."]},
    {fen:"8/3k2P1/5K2/8/4R3/8/6r1/8 w - - 0 1",goal:"line",line:["Re5","Rg1","Rg5"],cage:["a5","b5","c5","d5","e5","f5","g5","h5"],text:["상대가 체크를 안 하고 기다리면 룩을 한 칸 더 올린다.","이번에는 g5에서 막는다."],q:"룩을 5단으로 올리세요."},
    {fen:"1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",goal:"win",text:["반대쪽에서도 똑같다. 킹 밀어내기, 다리 놓기, 내려오기."],q:"폰을 승진시키세요."},
    {fen:"K7/P3k3/8/8/8/8/3R4/1r6 w - - 0 1",ar:[["b1","b8"]],no:["b7","b8"],text:["단, 맨 끝 줄 폰은 다르다. 킹이 나올 길이 한쪽뿐이라 룩 하나에 막힌다.","상대 킹이 이만큼 가까우면 비긴다."]},
    {fens:[
      "8/4k3/8/6P1/6K1/8/7r/5R2 w - - 0 1",
      "1r6/8/4k3/2K5/2P5/8/3R4/8 w - - 0 1",
      "8/2k5/8/8/3KP3/7r/8/3R4 w - - 0 1",
      "8/6k1/8/8/3PK3/2r5/8/4R3 w - - 0 1",
      "1r6/5k2/8/3PK3/8/8/4R3/8 w - - 0 1",
      "8/2k5/8/3KP3/5r2/8/8/3R4 w - - 0 1",
      "r7/3k4/8/1K6/1P6/8/8/2R5 w - - 0 1",
      "6r1/8/8/2k5/4KP2/4R3/8/8 w - - 0 1",
      "8/5k2/8/8/2PK4/3R4/8/1r6 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 아직 루세나가 아니다.","상대 킹을 막아두고, 킹과 폰을 같이 올려서 루세나를 만든다."],q:"이기세요."}
  ]
};
const LUCENA_2={
  id:"lucena-2",
  ko:"루세나 (2) 가는 방법",
  pic:{fen:"4k3/8/8/2P5/2K5/8/5R2/8 w - - 0 1",at:"c5",ar:[["f2","d2"]]},
  steps:[],
  qz:[
    {fen:"2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1",cage:["d1","d2","d3","d4","d5","d6","d7","d8"],text:["루세나에 필요한 건 세 가지다. **룩에 막힌 상대 킹, 폰 앞에 선 내 킹, 7단에 온 폰.**","만드는 순서도 똑같다. 상대 킹을 막고, 내 킹이 올라가고, 폰이 따라간다."]},
    {fen:"4k3/8/6r1/2P5/2K5/8/5R2/8 w - - 0 1",pre:["Kb5","Kd7"],text:["상대 킹을 안 막고 내 킹부터 올라가면 상대 킹이 폰 앞으로 온다.","흑 룩은 이미 6단에 있다. 상대가 필리도어를 만들어서 비긴다."]},
    {fen:"4k3/8/6r1/2P5/2K5/8/5R2/8 w - - 0 1",goal:"line",line:["Rd2"],end:"",text:["**그래서 룩으로 막는 게 먼저다.** 폰 바로 옆 줄을 막는다.","여기서 이기는 수는 하나뿐이다."],q:"상대 킹을 막으세요."},
    {fen:"4k3/8/6r1/2P5/2K5/8/3R4/8 b - - 0 1",pre:"Rg4+",goal:"line",line:["Kb5"],cage:["d1","d2","d3","d4","d5","d6","d7","d8"],end:"",text:["이제 킹이 올라간다. 체크가 오면 폰 옆으로 올라가면서 피한다.","뒤로 물러나면 비긴다."],q:"체크를 피하세요."},
    {fen:"4k3/8/1K6/2P5/8/8/3R4/6r1 b - - 0 1",pre:"Rb1+",goal:"line",line:["Kc7|Kc6"],end:"",text:["뒤에서 체크하면 폰 앞으로 들어간다. 폰이 뒤에서 오는 체크를 막아준다."],q:"폰 앞에 숨으세요."},
    {fen:"8/2K1k3/8/2P5/8/8/3R4/6r1 w - - 0 1",goal:"line",line:["c6","Rb1","Kc8","Rb3","c7"],end:"",text:["킹이 앞에 섰으니 이제 폰이 따라간다.","폰이 6단에 가면 킹이 승진할 칸으로 들어가고, 폰을 한 번 더 민다. 루세나다."],q:"폰, 킹, 폰 순서로 올라가세요."},
    {fen:"4k3/8/6r1/2P5/2K5/8/5R2/8 w - - 0 1",goal:"win",text:["처음부터 끝까지 둔다. 루세나가 되면 (1)에서 한 대로 다리를 놓는다."],q:"폰을 승진시키세요."},
    {fens:[
      "3k4/8/7R/5P2/4K3/8/1r6/8 w - - 0 1",
      "8/4k3/8/1K6/2P2r2/8/8/1R6 w - - 0 1",
      "5k2/8/8/3P4/2K5/8/1r6/6R1 w - - 0 1",
      "4k3/8/8/r7/6P1/2R3K1/8/8 w - - 0 1",
      "8/8/2k5/8/4PK2/4R3/8/7r w - - 0 1",
      "8/4k3/8/8/1KP5/5r2/8/R7 w - - 0 1",
      "3k4/8/2R5/5P2/6K1/8/8/1r6 w - - 0 1",
      "2k5/8/4R3/4P3/3K4/6r1/8/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 첫 수에 상대 킹을 못 막으면 못 이긴다."],q:"이기세요."}
  ]
};
const LUCENA_3={
  id:"lucena-3",
  ko:"루세나 (3) 유지하는 방법",
  pic:{fen:"8/8/4k3/3R4/2P5/2K5/8/r7 w - - 0 1",at:"b6",ar:[["c4","d5"]]},
  steps:[],
  qz:[
    {fen:"8/4k3/6r1/2P5/2K5/8/3R4/8 w - - 0 1",pre:["Re2+","Kd7"],text:["**루세나가 될 때까지 룩은 막은 줄을 지킨다.**","체크할 수 있다고 막 체크하면 안 된다. 룩이 줄을 떠나면 상대 킹이 바로 넘어온다."]},
    {fen:"4k3/3R4/8/8/2P5/2K5/8/r7 w - - 0 1",goal:"line",line:["Rd5"],end:"",text:["상대 킹이 룩을 공격하면 같은 줄에서 피한다.","아무 데나 가면 안 된다. 폰이 지켜주는 칸이 제일 든든하다. 여기서 이기는 수는 하나뿐이다."],q:"룩을 피하세요."},
    {fen:"8/2K5/8/2P5/2r5/4k3/3R4/8 w - - 0 1",goal:"line",line:["Rd5"],end:"",text:["이번에는 킹이 룩을, 룩이 폰을 공격한다.","룩이 피하면서 폰까지 지키면 된다."],q:"한 수로 둘 다 지키세요."},
    {fen:"8/3r4/4k3/2P5/2K5/8/3R4/8 w - - 0 1",pre:["Rxd7","Kxd7","Kb5","Kc7"],text:["막은 줄에 상대 룩이 들어와서 바꾸자고 한다.","내 킹이 아직 폰 뒤에 있으면 바꿨을 때 비긴다. 상대 킹이 폰 앞을 막는다."]},
    {fen:"8/3r4/4k3/2P5/2K5/8/3R4/8 w - - 0 1",goal:"line",line:["Re2+"],end:"",text:["이때는 체크한다. d5는 내 킹이, d6은 폰이, d7은 흑 룩이 막고 있어서 상대 킹은 f줄로 밀려난다.","막은 줄이 d줄에서 e줄로 바뀌었다. 전보다 더 좋다."],q:"룩을 바꾸지 말고 체크하세요."},
    {fen:"3r4/4k3/8/1KP5/8/8/3R4/8 w - - 0 1",goal:"line",line:["Rxd8","Kxd8","Kb6|Kc6"],text:["킹이 폰 옆까지 올라왔으면 바꿔도 이긴다.","바꾼 다음에는 킹이 폰보다 앞으로 간다."],q:"룩을 바꾸세요."},
    {fen:"3r4/4k3/8/2PR4/2K5/8/8/8 w - - 0 1",goal:"line",line:["c6","Rxd5","Kxd5","Kd8","Kd6"],text:["킹이 룩을 지키고 있으면 내가 먼저 바꾸지 않는다.","상대가 바꾸는 동안 폰은 6단으로, 킹은 d5로 올라간다."],q:"폰을 미세요."},
    {fens:[
      "8/8/8/1K5r/2PR4/4k3/8/8 w - - 0 1",
      "3R4/4k3/8/2PK4/8/8/6r1/8 w - - 0 1",
      "5k2/4R3/8/8/3PK3/8/7r/8 w - - 0 1",
      "4R3/5k2/8/8/3P4/3K4/1r6/8 w - - 0 1",
      "8/4r3/5k2/3P4/3K4/8/8/4R3 w - - 0 1",
      "3r4/4k3/8/2PR4/3K4/8/8/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 룩이 공격받거나, 상대가 룩을 바꾸자고 하는 자리다."],q:"이기세요."}
  ]
};
const LUCENA_4={
  id:"lucena-4",
  ko:"루세나 (4) 조심할 수",
  pic:{fen:"4k3/8/8/2P5/3K4/8/3R4/7r w - - 0 1",at:"b5",ar:[["d4","c4"]]},
  steps:[],
  qz:[
    {fen:"4k3/8/8/2P5/3K4/8/3R4/7r w - - 0 1",pre:["Kd5","Kd7"],text:["**내 킹이 룩 앞에 서면 막은 줄이 열린다.**","킹이 앞으로 갔는데도 비긴다. 상대 킹이 d7로 들어왔기 때문이다."]},
    {fen:"4k3/8/8/2P5/3K4/8/3R4/7r w - - 0 1",goal:"line",line:["Kc4"],end:"",text:["킹이 옆으로 비켜야 룩이 다시 d줄을 막는다.","앞으로 못 가는 것 같아도 이기는 수는 이것뿐이다."],q:"룩의 길을 열어주세요."},
    {fen:"8/4k3/2P5/3K4/7r/8/3R4/8 w - - 0 1",goal:"line",line:["Kc5"],end:"",text:["폰이 6단에 있어도 똑같다. 두 칸 남았다고 폰부터 밀면 비긴다."],q:"이기는 수를 두세요."},
    {fen:"r7/4k3/8/2P5/1K6/8/8/3R4 w - - 0 1",pre:["c6","Rd8","Rxd8","Kxd8","Kb5","Kc7"],text:["**폰이 킹보다 먼저 가도 안 된다.**","상대가 룩을 바꾸면 킹이 폰을 따라가지 못해서 비긴다."]},
    {fen:"r7/4k3/8/2P5/1K6/8/8/3R4 w - - 0 1",goal:"line",line:["Kb5","Rd8","Rxd8","Kxd8","Kb6|Kc6"],text:["킹부터 올라간다. 이러면 상대가 룩을 바꿔도 이긴다."],q:"킹을 먼저 올리세요."},
    {fen:"K7/P3k3/8/8/8/8/2R5/1r6 w - - 0 1",goal:"line",line:["Rc8","Kd7","Rb8"],end:"",text:["맨 끝 줄 폰은 비길 때가 많다. 여기서도 상대 킹이 한 칸 더 가까운 d7에 있었으면 비겼다.","상대 킹이 오기 전에 룩을 c8을 거쳐 b8로 보낸다. 그래야 킹이 나올 수 있다."],q:"룩을 b8로 보내세요."},
    {fens:[
      "4k3/8/8/2PK4/7r/8/3R4/8 w - - 0 1",
      "8/5k2/r7/8/3P4/3K4/8/4R3 w - - 0 1",
      "8/5k2/8/3PK3/7r/8/4R3/8 w - - 0 1",
      "r7/4k3/8/2P5/1K1R4/8/8/8 w - - 0 1",
      "6r1/5k2/8/8/3PK3/8/4R3/8 w - - 0 1",
      "8/4k3/2P3r1/3K4/8/3R4/8/8 w - - 0 1",
      "7K/3k3P/8/8/8/8/5R2/6r1 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 모두 이기는 첫 수가 하나뿐이다."],q:"이기세요."}
  ]
};
const PHILIDOR={
  id:"philidor",
  ko:"필리도어 (1) 비기는 자리",
  pic:{fen:"4k3/8/7r/3KP3/8/8/8/8 b - - 0 1",at:"e8",ar:[["h6","e6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"4k3/R7/7r/3KP3/8/8/8/8 w - - 0 1",cage:["a6","b6","c6","d6","e6","f6","g6","h6"],text:["**룩과 폰 대 룩에서 비기는 자리다.**[1]","킹은 폰이 승진할 칸에 서 있고, 룩은 6단을 지킨다.","폰이 하나 모자라도 이 자리만 만들면 비긴다."],tip:"1777년에 필리도어가 분석한 자리다. “폰은 체스의 영혼이다”라고 한 그 사람이 맞다."},
    {fen:"4k3/R7/4K3/4P3/8/8/8/7r w - - 0 1",pre:"Ra8#",text:["왜 6단일까? 백 킹이 6단에 올라오면 뒷줄 메이트가 생기기 때문이다."]},
    {fen:"4k3/R7/8/3KP3/8/8/8/7r b - - 0 1",goal:"line",line:["Rh6"],end:"",text:["그래서 룩부터 6단에 둔다. 이러면 킹이 못 올라온다."],q:"6단을 지키세요."},
    {fen:"4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1",goal:"line",line:["Rg6|Rb6","Kd4","Rh6|Rg6|Rb6|Rc6"],cage:["a6","b6","c6","d6","e6","f6","g6","h6"],end:"",text:["그다음에는 6단에서 왔다 갔다 하면서 기다리면 된다.","룩이 6단에 있는 한 백 킹은 못 올라온다."],q:"6단에서 두 번 기다리세요."},
    {fen:"4k3/R7/7r/3KP3/8/8/8/8 w - - 0 1",pre:"e6",text:["백이 해볼 수 있는 건 하나다. 폰을 6단으로 미는 것이다.","그런데 폰이 가면 킹이 숨을 자리를 폰이 차지해버린다."]},
    {fen:"4k3/R7/4P2r/3K4/8/8/8/8 b - - 0 1",goal:"line",line:["Rh1|Rh2","Kd6","Rd1+|Rd2+","Ke5","Re1+|Re2+"],end:"½–½",text:["**폰이 6단에 온 바로 그때,** 룩을 맨 뒤로 보낸다.","킹이 올라오면 뒤에서 체크한다. 킹이 숨을 곳이 없어서 체크가 끝나지 않는다."],q:"맨 뒤로 내려가세요."},
    {fen:"4k3/R7/4P2r/3K4/8/8/8/8 b - - 0 1",pre:["Rg6","Kd6","Rg1","Ra8#"],text:["폰이 왔는데도 6단에서 기다리면 킹이 폰 옆으로 올라온다.","그때 내려가면 이미 늦었다."]},
    {fen:"3k4/7R/8/2KP4/8/r7/8/8 b - - 0 1",goal:"hold",hold:8,text:["폰이 d줄에 있어도 똑같다.","6단을 지키고, 폰이 6단에 오면 맨 뒤로."],q:"8수 버티세요."},
    {fens:[
      "4k3/7R/8/3KP3/8/8/8/r7 b - - 0 1",
      "4k3/8/8/4P3/5K2/6r1/1R6/8 b - - 0 1",
      "3k4/8/8/2PK4/7R/8/8/5r2 b - - 0 1",
      "3k4/6R1/8/2P5/2K5/r7/8/8 b - - 0 1",
      "2k5/8/8/KP6/8/8/5R2/3r4 b - - 0 1",
      "2k5/5R2/8/KP6/8/6r1/8/8 b - - 0 1",
      "2k5/6R1/8/1PK5/8/5r2/8/8 b - - 0 1",
      "3k4/8/8/1KP5/4R3/8/6r1/8 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다. 룩이 6단에 갈 수 있는지부터 본다."],q:"12수 버티세요."}
  ]
};
const PHILIDOR_2={
  id:"philidor-2",
  ko:"필리도어 (2) 가는 방법",
  pic:{fen:"8/5k1r/8/3KP3/8/8/R7/8 b - - 0 1",at:"e8",ar:[["f7","e8"],["h7","h6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"8/5k2/8/3KP3/8/8/R7/7r b - - 0 1",ar:[["f7","e8"],["h1","h6"]],text:["필리도어로 가려면 두 가지가 필요하다.","**킹은 폰이 승진할 칸으로, 룩은 6단으로.**"]},
    {fen:"7k/8/8/3KP3/8/8/7r/6R1 b - - 0 1",cage:["g1","g2","g3","g4","g5","g6","g7","g8"],text:["킹이 룩에 막혀서 폰 앞으로 못 가면 진다.","이때는 백이 폰을 밀어서 루세나를 만든다."]},
    {fen:"2k5/5R2/1r6/3KP3/8/8/8/8 b - - 0 1",goal:"line",line:["Kd8","Rh7","Ke8"],end:"",text:["룩은 이미 6단에 있다. 남은 건 킹이다.","여기서 비기는 수는 하나뿐이다."],q:"킹을 폰 앞으로 보내세요."},
    {fen:"4k3/R7/8/8/3KP3/8/8/7r b - - 0 1",goal:"line",line:["Rh6","e5","Rg6|Rb6|Rc6"],end:"",text:["폰이 아직 4단이면 여유가 있다. 룩을 6단에 미리 갖다 둔다.","폰이 5단에 오면 그대로 필리도어다."],q:"룩을 6단으로 보내세요."},
    {fen:"4k3/R7/8/8/3KP3/8/8/4r3 b - - 0 1",goal:"line",line:["Rh1|Rg1|Rb1","Kd5","Rh6|Rg6|Rb6"],end:"",text:["룩이 폰 뒤에 있으면 바로 6단에 갈 수 없다. 옆으로 비켰다가 올라간다."],q:"두 수 만에 6단으로 가세요."},
    {fen:"r3k3/8/4K3/4P3/8/8/8/7R w - - 0 1",pre:"Rh7",goal:"line",line:["Ra6+","Kd5","Rb6|Rg6"],end:"",text:["백 킹이 먼저 6단에 올라왔다. 다음 수는 h8 메이트다.","이럴 때는 6단에서 체크해서 킹을 쫓아낸다. 룩은 이미 6단에 와 있다."],q:"킹을 쫓아내세요."},
    {fens:[
      "2k5/5R2/1r6/3KP3/8/8/8/8 b - - 0 1",
      "8/5k2/8/3KP3/8/8/R7/7r b - - 0 1",
      "r3k3/7R/4K3/4P3/8/8/8/8 b - - 0 1",
      "8/8/4k3/8/3KP3/8/R7/7r b - - 0 1",
      "2k5/R7/8/3PK3/8/8/8/1r6 b - - 0 1",
      "4k3/R7/8/8/2KP4/8/8/3r4 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다. 킹과 룩 중에 뭐가 더 급한지부터 본다."],q:"12수 버티세요."}
  ]
};
const PHILIDOR_3={
  id:"philidor-3",
  ko:"필리도어 (3) 유지하는 방법",
  pic:{fen:"4k3/8/1r1R4/3KP3/8/8/8/8 b - - 0 1",at:"b6",ar:[["d6","b6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"4k3/7R/1r6/3KP3/8/8/8/8 w - - 0 1",cage:["a6","b6","c6","d6","e6","f6","g6","h6"],text:["**폰이 5단에 있으면 룩은 6단, 폰이 6단에 오면 룩은 맨 뒤.**","지키는 방법은 이게 전부다. 이제 백이 이걸 깨려고 한다."]},
    {fen:"4k3/7R/1r6/3KP3/8/8/8/8 w - - 0 1",pre:"Kc5",goal:"line",line:["Ra6|Rg6|Re6"],end:"",text:["킹이 룩을 공격해도 6단은 떠나지 않는다.","h6은 백 룩이 지키고 있다."],q:"6단에서 피하세요."},
    {fen:"4k3/3R4/1r6/3KP3/8/8/8/8 w - - 0 1",pre:["Rd6","Rxd6+","Kxd6","Kd8","e6","Ke8","e7","Kf7","Kd7"],text:["백이 룩을 바꾸자고 할 때 바꿔주면 진다.","룩이 없으면 킹 혼자서는 폰을 못 막는다."]},
    {fen:"4k3/3R4/1r6/3KP3/8/8/8/8 w - - 0 1",pre:"Rd6",goal:"line",line:["Rb1|Rb2|Rb3|Rb4|Rb5+|Rb7|Rb8"],end:"",text:["룩을 바꾸지 말고 피한다. b줄이면 어디로 피해도 비긴다."],q:"룩을 바꾸지 마세요."},
    {fen:"4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1",pre:["Rh1","Kd6"],text:["폰이 아직 5단인데 룩이 먼저 내려가면 백 킹이 6단에 올라온다."]},
    {fen:"4k3/R7/8/3KP3/8/8/8/7r w - - 0 1",pre:"Kd6",goal:"line",line:["Re1"],end:"",text:["그래도 아직 안 졌다. 폰 뒤로 가서 폰을 공격하면 비긴다.","비기는 수는 이것 하나뿐이다."],q:"폰 뒤로 가세요."},
    {fen:"4k3/R7/4P2r/3K4/8/8/8/8 b - - 0 1",pre:["Rh5+","Kd6","Rh1","Ra8#"],text:["폰이 6단에 왔을 때 급하게 옆에서 체크해도 진다.","킹이 폰 옆으로 올라오고, 룩은 내려갈 시간이 없다. **내려가는 게 먼저, 체크는 그다음이다.**"]},
    {fen:"4k3/R7/4P2r/5K2/8/8/8/8 b - - 0 1",goal:"line",line:["Rh1|Rh2","Kf6","Rf1+|Rf2+","Ke5","Re1+|Re2+"],end:"½–½",text:["킹이 반대쪽으로 와도 똑같다. 내려간 다음, 킹이 있는 줄에서 체크한다."],q:"맨 뒤로 내려가서 체크하세요."},
    {fens:[
      "4k3/7R/1r6/2K1P3/8/8/8/8 b - - 0 1",
      "4k3/8/1r1R4/3KP3/8/8/8/8 b - - 0 1",
      "4k3/R7/3K4/4P3/8/8/8/7r b - - 0 1",
      "4k3/R7/4P2r/5K2/8/8/8/8 b - - 0 1",
      "3k4/7R/r7/2KP4/8/8/8/8 b - - 0 1",
      "2k5/R7/2P4r/3K4/8/8/8/8 b - - 0 1"
    ],goal:"hold",hold:14,text:["이건 실전이다. 자리마다 조심할 게 다르다."],q:"14수 버티세요."}
  ]
};
/* 레슨 칸 표시용: 왼쪽 아래 a부터 오른쪽 위 b까지의 네모 */
const box=(a,b)=>{const out=[];for(let f=a.charCodeAt(0);f<=b.charCodeAt(0);f++)for(let r=+a[1];r<=+b[1];r++)out.push(String.fromCharCode(f)+r);return out};
const SQUARE={
  id:"square",
  ko:"스퀘어 규칙",
  pic:{fen:"8/8/8/8/p7/3K4/8/7k w - - 0 1",at:"a4",ar:[["a4","a1"]]},
  steps:[],
  qz:[
    {fen:"8/8/8/8/p7/8/4K3/7k w - - 0 1",cage:box("a1","d4"),text:["**킹이 혼자 뛰는 폰을 따라잡을 수 있는지 한눈에 아는 방법이다.**","폰에서 승진 칸까지를 한 변으로 정사각형을 그린다. 킹이 그 안에 들어가면 잡고, 못 들어가면 놓친다."]},
    {fen:"8/8/8/8/p7/8/4K3/7k w - - 0 1",cage:box("a1","d4"),goal:"line",line:["Kd1|Kd2|Kd3"],end:"",text:["킹 차례라면 바로 옆 칸에 있어도 된다. 한 수에 들어가면 되니까."],q:"정사각형 안으로 들어가세요."},
    {fen:"8/8/8/8/p7/3K4/8/7k b - - 1 1",pre:["a3","Kc2","a2","Kb2","a1=Q+","Kxa1"],text:["폰이 한 칸 갈 때마다 정사각형도 한 칸 줄어든다. 킹도 한 칸씩 따라가니까 계속 안에 있다.","그래서 수를 셀 필요가 없다."]},
    {fen:"8/8/8/8/p7/8/8/5K1k w - - 0 1",pre:["Ke2","a3","Kd3","a2","Kc2","a1=Q"],text:["한 줄만 더 멀어도 놓친다. 밖에서 출발하면 끝까지 밖이다."]},
    {fen:"8/8/8/p7/5K2/8/8/7k b - - 0 1",pre:"a4",cage:box("a1","d4"),text:["누구 차례인지도 봐야 한다.","폰이 a5에 있을 때 킹은 정사각형 바로 옆이었다. 그런데 폰이 먼저 뛰어서 이제 두 칸 밖이다. 못 잡는다."]},
    {fen:"7k/p7/8/8/6K1/8/8/8 w - - 0 1",cage:box("a1","f6"),goal:"line",line:["Kf3|Kf4|Kf5"],end:"",text:["처음 자리에 있는 폰은 두 칸을 뛸 수 있다. 그래서 한 칸 앞에 있다고 보고 그린다."],q:"정사각형 안으로 들어가세요."},
    {fen:"8/8/8/p2pK3/3P4/8/8/7k b - - 0 1",pre:["a4","Kxd5","a3","Kc4","a2","Kb3","a1=Q"],text:["안에 있는데 놓치는 경우도 있다.","킹이 가야 할 대각선을 내 폰이 막고 있으면 돌아가야 해서 늦는다. 정사각형을 그린 다음 길이 비었는지도 본다."]},
    {fen:"8/8/8/8/1P4k1/8/8/7K w - - 0 1",goal:"win",text:["내 폰이 뛸 때도 똑같다. 상대 킹이 못 들어오면 킹은 놔두고 폰만 민다."],q:"승진하세요."},
    {fen:"7K/8/k1P5/7p/8/8/8/8 w - - 0 1",cage:box("d1","h5"),text:["이 자리는 백이 비긴다.[1]","킹은 정사각형에서 한참 밖에 있고, 내 폰은 흑 킹 바로 옆이다. 둘 다 늦은 것 같은데 비긴다."],tip:"리하르트 레티가 1921년에 발표한 문제다. 체스에서 제일 유명한 엔드게임 문제 중 하나다."},
    {fen:"7K/8/k1P5/7p/8/8/8/8 w - - 0 1",goal:"line",line:["Kg7","h4","Kf6","Kb6","Ke5","Kxc6","Kf4|Ke4"],end:"½–½",text:["대각선으로 내려가면 상대 폰을 쫓으면서 내 폰에도 가까워진다.","흑이 내 폰을 잡으러 한 수를 쓰는 동안 킹이 정사각형 안에 들어간다."],q:"비기세요."},
    {fens:[
      "7k/8/8/8/1p6/8/8/5K2 w - - 0 1",
      "7k/8/8/2p5/8/8/8/7K w - - 0 1",
      "k7/8/8/8/6p1/8/8/2K5 w - - 0 1",
      "k7/7p/8/8/1K6/8/8/8 w - - 0 1",
      "8/8/8/K1p5/8/8/8/7k w - - 0 1",
      "k7/5p2/8/8/8/K7/8/8 w - - 0 1"
    ],goal:"hold",hold:14,text:["이건 실전이다. 수를 세지 말고 정사각형부터 그린다."],q:"폰을 잡으세요."}
  ]
};
const OPPOSITION={
  id:"opp",
  ko:"오포지션 (1) 마주 보기",
  pic:{fen:"8/8/4k3/8/4K3/8/8/8 b - - 0 1",at:"c7",ar:[["e6","e5"],["e4","e5"]]},
  steps:[],
  qz:[
    {fen:"8/8/4k3/8/4K3/4P3/8/8 b - - 0 1",no:["d5","e5","f5"],text:["**두 킹이 한 칸을 사이에 두고 마주 보는 것이다.**","킹끼리는 붙을 수 없으니 가운데 세 칸은 아무도 못 들어간다. 둘 차례인 쪽이 먼저 비켜야 한다.","그래서 상대 차례일 때 마주 보고 있으면 오포지션을 잡았다고 한다."]},
    {fen:"8/8/4k3/8/4K3/4P3/8/8 b - - 0 1",pre:"Kd6",goal:"line",line:["Kf5","Ke7","Ke5"],end:"",text:["흑이 비키면 반대쪽으로 들어간다. 그리고 다시 마주 본다."],q:"한 칸 올라가서 다시 오포지션을 잡으세요."},
    {fen:"8/4k3/8/4K3/8/4P3/8/8 b - - 0 1",pre:"Kd7",goal:"win",text:["마주 보고, 비키면 들어가고, 또 마주 본다. 킹이 폰의 길을 다 열면 폰은 그냥 걸어간다."],q:"승진하세요."},
    {fen:"8/8/4k3/8/4K3/4P3/8/8 w - - 0 1",pre:["Kd4","Kd6","Ke4","Ke6"],text:["처음 자리에서 백 차례면 비긴다. 이번에는 백이 비켜야 하고, 흑은 따라와서 마주 보기만 하면 된다.","기물은 똑같다. 차례 하나로 결과가 바뀐다."]},
    {fen:"8/8/8/4k3/8/3K4/4P3/8 w - - 0 1",goal:"line",line:["Ke3"],end:"",text:["그래서 킹과 폰만 남으면 폰을 밀기 전에 오포지션부터 잡는다."],q:"오포지션을 잡으세요."},
    {fen:"8/8/4k3/8/4K3/8/4P3/8 w - - 0 1",goal:"line",line:["e3"],end:"",text:["마주 봤는데 하필 내 차례일 때가 있다.","폰이 뒤에 남아 있으면 폰을 한 칸 밀어서 차례를 넘긴다. **여유 수**라고 한다. 그래서 폰은 아껴둘수록 좋다."],q:"폰으로 차례를 넘기세요."},
    {fen:"8/3k4/3P4/4K3/8/8/8/8 b - - 0 1",pre:["Ke8","Ke6","Kd8","d7","Kc7","Ke7"],text:["막는 쪽도 오포지션으로 버틴다.","물러날 때 비스듬히 가면 백이 먼저 마주 본다. 폰이 체크 없이 7단에 들어오면 진다."]},
    {fen:"8/3k4/3P4/4K3/8/8/8/8 b - - 0 1",goal:"line",line:["Kd8","Ke6","Ke8","d7+","Kd8","Kd6"],end:"½–½",text:["폰 앞으로 곧게 물러난다. 그래야 백이 어느 쪽으로 올라와도 마주 볼 수 있다.","끝까지 가면 스테일메이트다."],q:"비기세요."},
    {fens:[
      "8/8/3k4/5P2/6K1/8/8/8 b - - 0 1",
      "8/6k1/8/5K2/4P3/8/8/8 b - - 0 1",
      "8/8/4k3/2P5/2K5/8/8/8 b - - 0 1",
      "8/8/4k3/8/5KP1/8/8/8 b - - 0 1",
      "3k4/8/1K6/3P4/8/8/8/8 b - - 0 1",
      "8/8/7K/8/5P1k/8/8/8 b - - 0 1"
    ],goal:"hold",hold:14,text:["이건 실전이다. 먼저 막는 쪽이다."],q:"14수 버티세요."},
    {fens:[
      "8/8/8/8/4P2k/8/5K2/8 w - - 0 1",
      "8/2k5/8/8/3K4/1P6/8/8 w - - 0 1",
      "8/8/8/8/1k6/8/2PK4/8 w - - 0 1",
      "8/7k/8/5K2/6P1/8/8/8 w - - 0 1",
      "8/8/5k2/8/8/4K3/6P1/8 w - - 0 1",
      "8/4k3/8/5K2/8/3P4/8/8 w - - 0 1",
      "8/8/8/8/6k1/8/3P4/5K2 w - - 0 1"
    ],goal:"win",text:["이번에는 이기는 쪽이다. 첫 수에 이기는 수는 하나뿐이다."],q:"이기세요."}
  ]
};
const OPPOSITION_2={
  id:"opp-2",
  ko:"오포지션 (2) 멀리서 잡기",
  pic:{fen:"8/2k5/8/4K3/8/8/8/8 b - - 0 1",at:"b8"},
  steps:[],
  qz:[
    {fen:"4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",pre:"Ke2",cage:["e3","e4","e5","e6","e7"],text:["**멀리 떨어져 있어도 오포지션이다.**","같은 줄에서 사이가 한 칸, 세 칸, 다섯 칸이면 된다. 홀수 칸이고 상대 차례면 내가 잡은 것이다.","멀리서 잡아두면 가까워져도 그대로 남는다."]},
    {fen:"4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",goal:"line",line:["Ke2","Ke7","Ke3","Ke6","Ke4"],end:"",text:["흑이 한 칸 오면 나도 한 칸 간다. 다섯 칸이 세 칸이 되고, 세 칸이 한 칸이 된다."],q:"오포지션을 끝까지 유지하세요."},
    {fen:"8/8/4k3/1p5p/1P2K2P/8/8/8 b - - 0 1",pre:"Kd6",goal:"line",line:["Kd4","Ke6","Kc5"],text:["흑이 옆으로 비켜도 급하게 들어가지 말고 다시 마주 본다. 지금 바로 h폰을 잡으러 가면 흑도 b폰을 잡아서 비긴다.","흑이 더 못 따라올 때 들어간다."],q:"마주 본 다음 폰을 잡으러 들어가세요."},
    {fen:"4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",pre:["Kd2","Kd8"],text:["첫 수에 줄을 잘못 고르면 이번에는 흑이 마주 본다. 이러면 비긴다."]},
    {fen:"2k5/8/8/1p5p/1P5P/8/8/3K4 w - - 0 1",pre:"Ke2",cage:["c2","e2","c8","e8"],text:["같은 줄이 아닐 때는 네모를 그린다.","두 킹을 귀퉁이로 하는 네모에서 **네 귀퉁이 색이 모두 같으면** 오포지션이다. 여기서는 전부 밝은 칸이다."]},
    {fen:"8/8/8/2k5/8/4K3/3P4/8 b - - 0 1",cage:["c3","e3","c5","e5"],text:["가까운 대각선도 마찬가지다. 이걸 대각 오포지션이라고 한다.","흑이 어디로 와도 바로 마주 볼 수 있다."]},
    {fen:"8/8/8/2k5/8/4K3/3P4/8 b - - 0 1",pre:"Kd5",goal:"line",line:["Kd3"],end:"",q:"마주 보세요."},
    {fen:"8/8/8/2k5/8/4K3/3P4/8 b - - 0 1",pre:"Kc4",goal:"line",line:["Ke4"],end:"",text:["세로로만 마주 보는 게 아니다. 옆으로 마주 봐도 된다."],q:"마주 보세요."},
    {fen:"8/8/8/5kp1/8/8/8/6K1 w - - 0 1",goal:"line",line:["Kf1","Kf4","Kf2"],end:"½–½",text:["비겨야 할 때도 멀리서 잡는다. 여기서 비기는 수는 하나뿐이다."],q:"비기세요."},
    {fens:[
      "4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1",
      "3k4/8/8/1p5p/1P5P/8/8/3K4 w - - 0 1",
      "2k5/8/8/1p5p/1P5P/8/8/3K4 w - - 0 1",
      "5k2/8/8/1p5p/1P5P/8/8/6K1 w - - 0 1",
      "5k2/8/8/1p5p/1P5P/8/2K5/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 첫 수가 제일 중요하다."],q:"이기세요."}
  ]
};
const KEY_SQUARES={
  id:"key",
  ko:"핵심 칸 (1) 들어가면 이기는 칸",
  pic:{fen:"8/8/3K4/8/2P5/8/8/8 w - - 0 1",at:"b7",ar:[["d6","c6"]]},
  steps:[],
  qz:[
    {fen:"8/8/k7/4K3/2P5/8/8/8 w - - 0 1",cage:["b6","c6","d6"],text:["**킹이 들어가기만 하면, 누구 차례든 이기는 칸이다.**","폰보다 두 칸 앞에 있는 칸과 그 양옆, 세 칸이다. 폰이 c4에 있으면 b6, c6, d6이다."]},
    {fen:"2k5/8/2K5/8/2P5/8/8/8 w - - 0 1",cage:["b6","c6","d6"],goal:"line",line:["c5|Kb6|Kd6"],end:"",text:["오포지션을 뺏겨도 이긴다. 마주 봤는데 내 차례라도 폰을 밀어서 차례를 넘기거나, 옆 핵심 칸으로 가면 된다."],q:"이기는 수를 두세요."},
    {fen:"8/8/8/1k6/8/4K3/2P5/8 w - - 0 1",cage:["b4","c4","d4"],goal:"line",line:["Kd4"],end:"",text:["폰이 c2면 핵심 칸도 내려와서 b4, c4, d4다."],q:"핵심 칸에 들어가세요."},
    {fen:"1k6/8/8/2PK4/8/8/8/8 w - - 0 1",cage:["b6","c6","d6","b7","c7","d7"],text:["폰이 5단에 오면 여섯 칸으로 늘어난다. 바로 앞 단까지 들어간다.","폰이 멀리 갈수록 이기기 쉬워진다."]},
    {fen:"4k3/8/8/8/8/8/4P3/4K3 w - - 0 1",pre:["e4","Ke7","e5","Ke6"],text:["그렇다고 폰부터 밀면 안 된다.","폰이 한 칸 가면 핵심 칸도 한 칸 멀어진다. 킹은 아직 1단인데 흑 킹이 앞을 막아서 비긴다."]},
    {fen:"4k3/8/8/8/8/8/4P3/4K3 w - - 0 1",goal:"win",text:["**킹이 먼저, 폰은 그다음이다.** 폰은 e2에 그대로 두고 킹을 d4, e4, f4 중 하나로 올린다."],q:"이기세요."},
    {fens:[
      "8/8/5k2/8/8/8/3PK3/8 w - - 0 1",
      "8/1k6/8/8/8/4P3/8/3K4 w - - 0 1",
      "4k3/8/8/8/8/4P2K/8/8 w - - 0 1",
      "3k4/8/8/8/8/8/3P4/3K4 w - - 0 1",
      "8/8/8/1k6/8/4K3/2P5/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 핵심 칸이 어디인지부터 찾는다."],q:"이기세요."}
  ]
};
const KEY_SQUARES_2={
  id:"key-2",
  ko:"핵심 칸 (2) 먼저 가는 길",
  pic:{fen:"8/8/8/8/8/2P5/2K5/8 w - - 0 1",at:"a5",ar:[["c2","b3"],["b3","b4"]]},
  steps:[],
  qz:[
    {fen:"5k2/8/8/8/8/2P5/8/3K4 w - - 0 1",cage:["b5","c5","d5"],text:["핵심 칸은 두 킹의 달리기다.","세 칸을 전부 노릴 필요는 없다. **상대 킹에서 제일 먼 칸으로 간다.** 여기서는 b5다."]},
    {fen:"5k2/8/8/8/8/2P5/8/3K4 w - - 0 1",pre:["Kd2","Ke7","Kd3","Kd7","Kd4","Kd6"],text:["가까운 d5로 곧장 가면 흑 킹이 먼저 와서 마주 본다. 비긴다."]},
    {fen:"5k2/8/8/8/8/2P5/8/3K4 w - - 0 1",cage:["b5","c5","d5"],goal:"line",line:["Kc2","Ke7","Kb3","Kd6","Kb4","Kc6","Kc4"],end:"",text:["폰을 돌아서 먼 쪽으로 간다. 흑이 겨우 따라와도 마지막에 내가 마주 본다."],q:"b줄로 돌아가세요."},
    {fen:"8/8/2k5/8/8/1K6/1P6/8 b - - 0 1",cage:["a4","b4","c4"],goal:"line",line:["Kb5"],end:"",text:["막는 쪽은 그 칸들을 먼저 막는다. 마주 보고 서면 세 칸이 한 번에 막힌다."],q:"핵심 칸을 막으세요."},
    {fen:"8/8/8/3k4/P7/8/1K6/8 w - - 0 1",cage:["b7","b8"],text:["맨 끝 줄 폰은 다르다. 핵심 칸이 b7, b8 두 칸뿐이다.","이 두 칸을 못 차지하면 폰이 아무리 앞에 있어도 비긴다."]},
    {fen:"5k2/8/8/8/P7/8/6K1/8 b - - 0 1",goal:"hold",hold:10,text:["막는 쪽은 구석으로만 가면 된다. a8에 들어간 킹은 쫓아낼 방법이 없다."],q:"비기세요."},
    {fen:"K7/8/P2k4/8/8/8/8/8 b - - 0 1",goal:"line",line:["Kc7","a7","Kc8"],end:"½–½",text:["백 킹이 먼저 구석에 있어도 비길 수 있다.","흑 킹이 c7이나 c8에 서면 백 킹은 못 나오고, 자기 폰이 갈 길을 자기가 막는다."],q:"비기세요."},
    {fens:[
      "2k5/8/8/3K4/2P5/8/8/8 b - - 0 1",
      "8/4k3/1K6/8/8/3P4/8/8 b - - 0 1",
      "8/2K5/8/8/5P2/2k5/8/8 b - - 0 1",
      "4k3/8/8/8/3K4/6P1/8/8 b - - 0 1",
      "8/8/7K/8/8/8/1k1P4/8 b - - 0 1",
      "8/8/7k/8/8/7K/4P3/8 b - - 0 1"
    ],goal:"hold",hold:14,text:["이건 실전이다. 먼저 막는 쪽이다."],q:"14수 버티세요."},
    {fens:[
      "8/5K2/k7/8/8/2P5/8/8 w - - 0 1",
      "8/7k/8/8/8/4P3/8/K7 w - - 0 1",
      "8/8/5k2/8/8/3P4/K7/8 w - - 0 1",
      "k7/5K2/8/8/8/8/1P6/8 w - - 0 1",
      "4k3/8/8/8/8/6P1/6K1/8 w - - 0 1"
    ],goal:"win",text:["이번에는 이기는 쪽이다. 어느 쪽으로 돌아갈지 먼저 정한다."],q:"이기세요."}
  ]
};
const BREAKTHROUGH={
  id:"breakthrough",
  ko:"폰 돌파 (1) 3 대 3",
  pic:{fen:"8/ppp5/8/PPP5/8/8/8/8 w - - 0 1",at:"a8",ar:[["b5","b6"]]},
  steps:[],
  qz:[
    {fen:"8/ppp5/8/PPP5/8/6k1/8/6K1 w - - 0 1",text:["**폰을 희생해서 남은 폰 하나를 통과시키는 것이다.**","폰은 세 개씩이고 통과폰은 없다. 그런데 백이 이긴다."]},
    {fen:"8/ppp5/8/PPP5/8/6k1/8/6K1 w - - 0 1",goal:"line",line:["b6","axb6","c6","bxc6","a6"],text:["가운데 폰부터 민다. a폰으로 잡으면 이번에는 c폰을 민다.","두 개를 주면 a폰 앞이 비어 있다."],q:"돌파하세요."},
    {fen:"8/ppp5/1P6/P1P5/8/6k1/8/6K1 b - - 0 1",pre:"cxb6",goal:"line",line:["a6","bxa6","c6"],text:["c폰으로 잡으면 반대다. 이번에는 a폰을 밀어서 c폰을 통과시킨다.","**잡은 폰의 반대쪽을 민다.**"],q:"돌파하세요."},
    {fen:"8/ppp5/8/PPP5/8/6k1/8/6K1 w - - 0 1",pre:["a6","b6"],text:["옆 폰부터 밀면 안 된다. 흑이 b6으로 버티면 뚫리는 데가 없고, 흑 킹이 폰을 잡으러 간다."]},
    {fen:"8/ppp5/8/PPP5/8/6k1/8/6K1 b - - 0 1",goal:"line",line:["b6"],end:"",text:["막는 쪽이면 가운데 폰을 먼저 민다. 이러면 돌파가 없다.","안 지는 수는 이것 하나뿐이다."],q:"돌파를 막으세요."},
    {fen:"3k4/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",pre:["b6","axb6","c6","bxc6","a6","Kc8","a7","Kb7"],text:["상대 킹이 가까우면 하지 않는다. 폰 두 개를 주고 통과한 폰까지 잡힌다.","돌파하기 전에 통과할 폰으로 **스퀘어 규칙**을 그려본다."]},
    {fen:"8/5ppp/8/5PPP/8/k7/8/K7 w - - 0 1",goal:"line",line:["g6","hxg6","f6","gxf6","h6"],text:["킹사이드도 똑같다."],q:"돌파하세요."},
    {fen:"8/5ppp/8/5PPP/8/k7/8/K7 w - - 0 1",goal:"line",line:["g6","fxg6","h6","gxh6","f6"],q:"돌파하세요."}
  ]
};
const BREAKTHROUGH_2={
  id:"breakthrough-2",
  ko:"폰 돌파 (2) 실전 모양",
  pic:{fen:"8/8/8/8/5ppp/5P2/6PP/8 b - - 0 1",at:"e5",ar:[["h4","h3"]]},
  steps:[],
  qz:[
    {fen:"8/8/2k5/4p3/PPK1Pppp/5P2/6PP/8 b - - 0 38",text:["실전에서는 3 대 3이 예쁘게 나오지 않는다. 대신 두 가지를 본다.","**내 폰이 상대 폰보다 앞에 있는가. 통과한 폰을 상대 킹이 못 잡는가.**","둘 다 맞으면 희생할 폰을 찾는다."]},
    {fen:"8/8/2k5/4p3/PPK1Pppp/5P2/6PP/8 b - - 0 38",goal:"line",line:["h3","gxh3","g3","hxg3","fxg3"],end:"−+",text:["백은 퀸사이드에 통과폰이 두 개나 있다. 흑이 기다리면 진다."],q:"돌파하세요."},
    {fen:"8/1p6/8/2P2p2/P3k3/8/8/5K2 w - - 1 47",goal:"line",line:["c6","bxc6","a5","c5","a6"],text:["폰 두 개로도 된다. 하나를 주고 상대 폰을 옆 줄로 끌어낸다."],q:"돌파하세요."},
    {fen:"8/pp6/8/2P5/1P6/k2K4/8/8 w - - 1 46",goal:"line",line:["b5","Kb4","c6","bxc6","bxc6","Kc5","c7"],text:["흑 킹이 바로 옆에 있어도 폰이 더 앞에 있으면 된다. 먼저 폰을 나란히 세운다."],q:"돌파하세요."},
    {fen:"8/6p1/p6p/P2k1PP1/2p5/2K5/8/8 w - - 0 47",goal:"line",line:["f6","gxf6","gxh6"],text:["g7 폰을 끌어내면 h6 폰을 지킬 기물이 없다."],q:"돌파하세요."},
    {fen:"8/8/3k1p2/2p3pp/1pP1PP2/3K2PP/8/8 b - - 3 38",goal:"line",line:["h4","gxh4","gxf4"],end:"−+",text:["서로 폰을 잡을 수 있을 때도 잡기 전에 돌파부터 찾는다."],q:"돌파하세요."}
  ]
};
const TRIANGULATION={
  id:"triangulation",
  ko:"삼각법",
  pic:{fen:"8/8/8/3K4/8/8/8/8 w - - 0 1",at:"b6",ar:[["d5","d4"],["d4","c4"],["c4","d5"]]},
  steps:[],
  qz:[
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",pre:["Kd4","Kd8","Kc4","Kc8","Kd5"],ar:[["d5","d4"],["d4","c4"],["c4","d5"]],text:["**킹이 세모로 돌아서 차례를 상대에게 넘기는 방법이다.**","백 킹은 세 수를 써서 돌아왔고, 흑 킹은 두 수를 써서 돌아왔다. 자리는 똑같은데 이제 흑 차례다."]},
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",pre:["Kc5","Kc7"],text:["왜 차례를 넘겨야 할까? 그냥 들어가면 흑이 마주 보고, 더 들어갈 데가 없다.","폰으로 차례를 넘기고 싶어도 밀 만한 폰이 없다."]},
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 b - - 0 1",pre:"Kc7",goal:"line",line:["Kc5","Kd8","Kd6"],end:"",text:["같은 자리에서 흑 차례면 뚫린다. c7로 오면 내가 마주 보고, 흑이 비켜야 한다."],q:"들어가세요."},
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 b - - 0 1",pre:"Kd8",goal:"line",line:["Kd6","Kc8","c7","Kb7","Kd7"],text:["d8로 가면 d6으로 바로 들어간다. 그다음은 폰이 걸어간다."],q:"승진할 길을 여세요."},
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",no:["b7","d7"],text:["흑도 똑같이 세모로 돌면 되지 않을까?","못 한다. b7과 d7은 c6 폰이 막고 있어서 흑은 c7 말고는 맨 뒤 단에서 왔다 갔다 할 뿐이다. 내 킹이 쓸 수 있는 칸이 더 많을 때만 되는 방법이다."]},
    {fen:"2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",goal:"line",line:["Kd4|Kc4","Kd8","Kc4|Kd4","Kc8","Kd5"],end:"",text:["c4와 d4를 거쳐서 돌아온다. 어느 쪽부터 돌아도 된다."],q:"차례를 넘기세요."},
    {fen:"8/k1p5/2P5/1K6/P7/8/8/8 w - - 0 1",goal:"line",line:["Ka5","Kb8","Kb4","Ka7","Kb5"],end:"",text:["언제 써야 하는지는 이렇게 안다. **지금 상대 차례였으면 좋겠다** 싶은데 여유 수가 없을 때다."],q:"세모로 돌아 b5로 돌아오세요."},
    {fen:"8/8/1k1p4/3P4/2PK4/8/8/8 w - - 0 1",goal:"line",line:["Ke4|Ke3","Kc5","Kd3","Kb6","Kd4"],end:"",text:["가운데에서도 똑같다. 흑이 c5로 나오면 d3에서 막는다."],q:"차례를 넘기세요."},
    {fens:[
      "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",
      "8/k1p5/2P5/1K6/P7/8/8/8 w - - 0 1",
      "8/8/1k1p4/3P4/2PK4/8/8/8 w - - 0 1",
      "8/8/k1p5/2P5/1PK5/8/8/8 w - - 0 1",
      "5k2/8/5P1p/4K2P/8/8/8/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 차례를 넘긴 다음 끝까지 간다."],q:"이기세요."}
  ]
};
const LONGSIDE={
  id:"longside",
  ko:"옆선 수비",
  pic:{fen:"8/1r2K1k1/4P3/8/8/8/8/8 w - - 0 1",at:"b8",ar:[["b7","e7"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"3R4/4K1k1/4P3/8/8/8/8/r7 b - - 0 1",pre:"Ra7+",ar:[["a7","e7"]],text:["**멀리 떨어진 옆에서 체크해서 비기는 수비다.**[1]","백 킹이 6단까지 올라와서 필리도어를 못 만들 때 쓴다."],tip:"폰이 e6, 킹이 g7, 룩이 a1이고 흑 차례라고 하자. 체크에 걸린 자리만 빼고 백 킹과 룩을 아무 데나 놓으면 1862가지가 나오는데, 흑이 지는 건 10가지뿐이다."},
    {fen:"4k3/1R6/4K3/4P3/8/8/8/5r2 b - - 0 1",cage:["f","g","h"].flatMap(f=>[..."12345678"].map(r=>f+r)),text:["폰을 기준으로 보드를 나누면 짧은 쪽과 긴 쪽이 생긴다. e폰이면 짧은 쪽은 f~h줄, 긴 쪽은 a~d줄이다.","**킹은 짧은 쪽, 룩은 긴 쪽.** 이것만 외우면 된다."]},
    {fen:"4k3/1R6/4K3/4P3/8/8/8/5r2 b - - 0 1",goal:"line",line:["Kf8","Rb8+","Kg7"],end:"",text:["백이 b8 메이트를 노린다. 킹이 비켜야 한다."],q:"킹을 짧은 쪽으로 보내세요."},
    {fen:"4k3/1R6/4K3/4P3/8/8/8/5r2 b - - 0 1",pre:["Kd8","Rb8+","Kc7","Rb2","Re1","Rd2"],cage:["d1","d2","d3","d4","d5","d6","d7","d8"],text:["긴 쪽으로 가면 진다. 킹이 쫓겨난 뒤에 백 룩이 d줄을 막으면 돌아올 수 없다.","킹이 룩의 길까지 막고 있어서 옆에서 체크할 수도 없다."]},
    {fen:"4R3/6k1/4K3/4P3/8/8/8/5r2 b - - 0 1",goal:"line",line:["Ra1"],end:"",text:["킹이 자리를 잡았으면 다음은 룩이다. 긴 쪽 맨 끝, a줄로 간다."],q:"룩을 a줄로 보내세요."},
    {fen:"3R4/4K1k1/4P3/8/8/8/8/r7 b - - 0 1",goal:"line",line:["Ra7+","Kd6","Ra6+","Kd7","Ra7+"],end:"½–½",text:["폰이 6단까지 와도 괜찮다. 이제 옆에서 체크한다.","킹이 폰을 지키는 동안에는 체크를 피할 칸이 없다."],q:"옆에서 계속 체크하세요."},
    {fen:"3R4/4K1k1/4P3/8/8/8/8/2r5 b - - 0 1",pre:["Rc7+","Kd6","Rb7","e7"],text:["룩이 c줄에 있으면 진다. 킹이 룩을 공격하면서 체크를 피하고, 폰이 7단으로 간다.","그래서 멀어야 한다. **룩과 폰 사이에 세 줄은 비어 있어야 한다.** e폰이면 a줄이다."]},
    {fen:"8/1R2K1k1/4P3/8/8/8/8/2r5 b - - 0 1",goal:"line",line:["Ra1"],end:"",text:["비기는 수는 하나뿐이다."],q:"비기세요."},
    {fen:"3R4/r3K1k1/4P3/8/8/8/8/8 w - - 0 1",pre:"Rd7",goal:"line",line:["Ra8|Ra1|Ra2|Ra3|Ra4|Ra5","Rd8","Ra7+"],end:"½–½",text:["백이 룩으로 체크를 막았다. 여기서 룩을 바꾸면 폰이 승진한다.","a줄에서 피하면 백은 할 게 없다. 막은 룩이 움직이면 다시 체크한다."],q:"a줄에서 피하고, 다시 체크하세요."},
    {fen:"3RK3/r5k1/4P3/8/8/8/8/8 b - - 0 1",goal:"line",line:["Kf6","e7","Rxe7+|Ke6"],end:"½–½",text:["백 킹이 체크를 피해 e8에 숨으면 폰 옆이 빈다. 이때는 체크 말고 킹이 간다."],q:"폰을 잡으러 가세요."},
    {fen:"3k4/6R1/3K4/3P4/8/8/8/2r5 b - - 0 1",goal:"hold",hold:8,text:["폰이 d줄이면 반대다. 짧은 쪽이 a~c줄, 긴 쪽이 e~h줄이다.","킹은 b7로, 룩은 h줄로 간다."],q:"8수 버티세요."},
    {fens:[
      "4k3/1R6/4K3/4P3/8/8/8/5r2 b - - 0 1",
      "3k4/8/3K4/3P4/8/2r5/R7/8 b - - 0 1",
      "4K3/6k1/4P3/8/8/1r6/7R/8 b - - 0 1",
      "8/3K2k1/4P3/2r5/1R6/8/8/8 b - - 0 1",
      "3K4/6k1/4P3/7R/8/8/8/2r5 b - - 0 1",
      "8/1k1KR3/3P4/8/6r1/8/8/8 b - - 0 1",
      "8/1k2K3/3P4/2R5/8/5r2/8/8 b - - 0 1",
      "8/3K2k1/3RP3/8/8/8/8/r7 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다. 짧은 쪽이 어디인지부터 본다."],q:"12수 버티세요."}
  ]
};
const CHECKS_BEHIND={
  id:"checks-behind",
  ko:"뒤에서 체크하기",
  pic:{fen:"4k3/8/3KP3/3r4/8/8/8/8 w - - 0 1",at:"c8",ar:[["d5","d6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"4k3/R7/3KP3/8/8/8/8/5r2 b - - 0 1",pre:["Rd1+","Ke5","Re1+","Kf6","Rf1+"],ar:[["f1","f6"]],text:["**룩이 폰 뒤쪽으로 내려가서 백 킹을 계속 체크하는 수비다.**","필리도어도 마지막에는 이걸로 비긴다."]},
    {fen:"4k3/R7/8/3KP3/8/8/8/3r4 w - - 0 1",pre:"Ke6",text:["아무 때나 되는 건 아니다. 폰이 5단이면 킹이 폰 앞에 숨는다.","뒤에서 체크하려고 해도 폰이 룩을 막아준다."]},
    {fen:"4k3/R7/3KP3/8/8/8/8/5r2 b - - 0 1",ar:[["e8","e7"]],text:["폰이 6단이면 폰 앞은 e7이다. 그런데 거기는 흑 킹이 지키고 있다.","그래서 백 킹은 숨을 곳이 없다. **킹은 폰 앞, 룩은 폰 뒤.**"]},
    {fen:"4k3/R7/3KP3/8/8/8/8/5r2 b - - 0 1",goal:"line",line:["Rd1+","Ke5","Re1+","Kf6","Rf1+"],end:"½–½",text:["백은 a8 메이트를 노리고 있다. 쉬면 진다.","킹이 있는 줄로 룩을 옮기면서 체크한다."],q:"계속 체크하세요."},
    {fen:"4k3/R7/2K1P3/8/8/8/8/3r4 b - - 0 1",goal:"line",line:["Re1","Kd6","Rd1+"],end:"½–½",text:["킹이 폰에서 떨어지면 체크를 멈추고 폰 뒤로 간다.","폰을 잡겠다고 하면 킹은 돌아와야 하고, 돌아오면 다시 체크한다."],q:"폰을 공격하세요."},
    {fen:"R7/6k1/3KP3/8/8/8/8/5r2 b - - 0 1",pre:["Rd1+","Ke7"],text:["흑 킹이 폰 앞에 없으면 백 킹이 거기 숨는다. 뒤에서 하는 체크는 이걸로 끝이고, 흑이 진다."]},
    {fen:"R7/P5k1/8/1K6/8/8/8/r7 w - - 0 1",ar:[["a1","a7"]],text:["a폰이 7단까지 왔고, 백 룩이 그 앞을 막고 있다.","룩이 비켜야 폰이 승진하는데, 비키면 폰이 잡힌다. 그래서 백은 킹으로 폰을 지키러 간다."]},
    {fen:"R7/P5k1/1K6/8/8/8/8/r7 b - - 0 1",goal:"line",line:["Rb1+","Kc7","Ra1|Rc1+","Kb7","Rb1+"],end:"½–½",text:["킹이 폰 옆에 오면 뒤에서 체크해서 쫓아낸다. 멀어지면 다시 폰 뒤로 간다."],q:"킹을 쫓아내세요."},
    {fen:"R7/P5k1/8/2K5/8/8/8/r7 b - - 0 1",pre:["Kf7","Rh8","Rxa7","Rh7+","Ke6","Rxa7"],text:["이때 흑 킹은 g7과 h7만 왔다 갔다 한다.","f7로 나가면 백 룩이 h8로 빠진다. 폰을 잡으면 h7에서 체크당하고 룩이 잡힌다."]},
    {fen:"R7/P5k1/8/2K5/8/8/8/r7 b - - 0 1",goal:"hold",hold:8,q:"8수 버티세요."},
    {fen:"R7/6k1/P7/1K6/8/8/8/r7 b - - 0 1",pre:["Rb1+","Kc6","Rc1+","Kb7","Rb1+","Ka7"],text:["폰이 a7이 아니라 a6에 있으면 이 방법으로는 진다. 킹이 숨을 a7이 비어 있기 때문이다.","이때 쓰는 수비가 바쿠라다."]},
    {fens:[
      "4k3/8/4PK2/8/7R/8/8/1r6 b - - 0 1",
      "3k4/8/2KP4/8/1R6/8/8/7r b - - 0 1",
      "2k5/8/2PK4/R7/8/8/4r3/8 b - - 0 1",
      "5k2/8/4KP2/2R5/8/8/5r2/8 b - - 0 1",
      "2k5/8/1KP5/8/8/8/R7/5r2 b - - 0 1",
      "R7/P5k1/8/3K4/1r6/8/8/8 b - - 0 1",
      "R7/PK4k1/8/8/8/8/8/7r b - - 0 1",
      "R7/P6k/8/2K5/8/8/8/3r4 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다."],q:"12수 버티세요."}
  ]
};
const FRONTAL={
  id:"frontal",
  ko:"정면 수비",
  pic:{fen:"2r5/8/8/2K5/3P4/8/8/8 w - - 0 1",at:"b8",ar:[["c8","c5"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"3r4/8/5k2/8/2KP4/8/8/4R3 b - - 0 1",cage:["e1","e2","e3","e4","e5","e6","e7","e8"],text:["**킹이 폰 앞으로 못 갈 때, 룩 혼자 앞에서 막는 수비다.**","백 룩이 e줄을 막아서 흑 킹은 건너가지 못한다. 필리도어도 옆선 수비도 안 된다."]},
    {fen:"3r4/8/5k2/8/2KP4/8/8/4R3 b - - 0 1",ar:[["d8","d4"]],text:["백은 킹과 폰을 같이 올리고 싶다. 흑이 할 일은 두 가지다.","**킹이 나오면 앞에서 체크하고, 킹이 비키면 폰을 공격한다.**"]},
    {fen:"3r4/8/5k2/8/2KP4/8/8/4R3 b - - 0 1",goal:"line",line:["Rc8+","Kb5","Rd8","Kc5","Rc8+","Kb6","Rd8"],end:"½–½",text:["수마다 비기는 수가 하나씩밖에 없다. 순서대로 체크, 공격, 체크, 공격이다."],q:"체크와 공격을 반복하세요."},
    {fen:"3r4/8/1K3k2/8/3P4/8/8/4R3 w - - 0 1",pre:"Re4",goal:"line",line:["Kf5","Re1","Rxd4"],end:"½–½",text:["백 룩이 폰을 지키러 왔다. 이때는 킹이 나선다."],q:"룩을 쫓아내세요."},
    {fen:"3r4/5k2/8/8/2KP4/8/8/4R3 b - - 0 1",pre:["Rc8+","Kb5","Rd8","Kc5","Rc8+","Kb6","Rd8","Re4","Kf6","Kc7"],text:["그래서 킹 자리가 중요하다. f7에서 시작하면 똑같이 둬도 진다.","백 룩이 e4에 왔을 때 킹이 한 칸 멀어서 쫓아내지 못한다. **폰이 d4면 킹은 f5나 f6에 있어야 한다.**"]},
    {fen:"3r4/5k2/8/8/3P4/2K5/8/4R3 b - - 0 1",goal:"line",line:["Kf6","Kc4","Rc8+"],end:"",text:["백 킹이 아직 3단이다. 지금은 체크보다 킹 자리가 먼저다."],q:"킹을 제자리에 두세요."},
    {fen:"3r4/8/5k2/8/2KP4/8/8/3R4 b - - 0 1",goal:"line",line:["Ke7|Ke6"],end:"",text:["백 룩이 폰 뒤로 가서 지키면 e줄이 열린다.","이제 정면 수비가 끝나고, 킹이 폰 앞을 막으러 갈 수 있다."],q:"킹을 e줄로 보내세요."},
    {fen:"3r4/8/5k2/2KP4/8/8/8/4R3 b - - 0 1",pre:["Rc8+","Kb6","Rd8","Kc6","Rc8+","Kb7"],text:["폰이 5단이면 진다. 룩과 폰 사이가 두 칸뿐이라 킹이 금방 룩에 닿는다.","**룩과 폰 사이에 세 칸은 있어야 한다.** 폰이 4단까지일 때 쓰는 수비다."]},
    {fen:"8/2r5/4k3/8/1K6/2P5/8/3R4 b - - 0 1",goal:"hold",hold:8,text:["폰이 3단이면 훨씬 쉽다. 그래도 룩은 8단에 있는 게 좋다. 멀수록 체크하기 편하다."],q:"8수 버티세요."},
    {fens:[
      "3r4/8/8/5k2/2KP4/8/4R3/8 b - - 0 1",
      "2r5/8/4k3/8/1KP5/8/8/3R4 b - - 0 1",
      "3r4/8/8/2K2k2/3P4/8/8/4R3 b - - 0 1",
      "8/3r4/5k2/8/3P4/2K5/8/4R3 b - - 0 1",
      "2r5/8/8/4k3/2P5/1K1R4/8/8 b - - 0 1",
      "8/3r4/5k2/8/2K5/3P4/8/4R3 b - - 0 1",
      "8/2r5/8/4k3/1K6/2P5/8/3R4 b - - 0 1",
      "r7/8/8/1K1k4/8/1PR5/8/8 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다. 체크할 때인지, 폰을 공격할 때인지, 킹을 옮길 때인지 본다."],q:"12수 버티세요."}
  ]
};
const VANCURA={
  id:"vancura",
  ko:"바쿠라",
  pic:{fen:"R7/8/P2r4/8/8/8/8/8 w - - 0 1",at:"a8",ar:[["d6","a6"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"R7/6k1/P4r2/8/3K4/8/8/8 w - - 0 1",ar:[["f6","a6"]],text:["**a폰이나 h폰이 6단에 있을 때 비기는 자리다.**[1]","킹은 g7이나 h7, 룩은 6단에서 폰을 옆으로 공격한다."],tip:"체코의 스터디 작가 요세프 바쿠라(Vančura)의 이름이다. 스물세 살에 세상을 떠났고, 이 자리는 3년 뒤인 1924년 프라하의 신문에 실렸다."},
    {fen:"R7/6k1/P4r2/8/3K4/8/8/8 w - - 0 1",pre:["Rb8","Rxa6"],text:["백 룩은 a줄을 못 떠난다. 떠나면 폰이 잡힌다.","폰이 자기 룩을 가두고 있으니, 백이 이기려면 킹이 와서 룩 대신 폰을 지켜야 한다."]},
    {fen:"R7/6k1/P4r2/2K5/8/8/8/8 w - - 0 1",pre:"Kb5",goal:"line",line:["Rf5+","Kb6","Rf6+","Kb7","Rf7+"],end:"½–½",text:["킹이 폰을 지키러 왔다. 바로 그때 옆에서 체크한다.","룩이 f줄에 있어서 멀리서 계속 체크할 수 있다. 킹은 숨을 곳이 없다."],q:"옆에서 계속 체크하세요."},
    {fen:"R7/6k1/P7/1K3r2/8/8/8/8 w - - 0 1",pre:"Kb4",goal:"line",line:["Rf6"],end:"",text:["킹이 폰에서 멀어지면 체크를 멈추고 6단으로 돌아간다. 다시 폰을 공격하면 백 룩이 또 묶인다."],q:"제자리로 돌아가세요."},
    {fen:"R7/6k1/P4r2/3K4/8/8/8/8 w - - 0 1",pre:"a7",goal:"line",line:["Ra6","Kc5","Ra1|Ra2|Ra3","Kb6","Rb1+|Rb2+|Rb3+"],end:"½–½",text:["폰이 7단으로 가면 룩은 폰 뒤로 간다.","이제부터는 뒤에서 체크하기와 똑같다. 킹이 폰 옆에 오면 체크한다."],q:"폰 뒤로 가세요."},
    {fen:"R7/5k2/P4r2/2K5/8/8/8/8 w - - 0 1",pre:["a7","Ra6","Rh8","Rxa7","Rh7+","Ke6","Rxa7"],text:["킹이 f7에 있으면 진다. 백 룩이 h8로 빠지고, 폰을 잡으면 h7 체크에 룩이 잡힌다.","g7이나 h7에 있으면 이 수가 안 통한다."]},
    {fen:"R7/6k1/P7/8/8/5K2/8/r7 b - - 0 1",goal:"line",line:["Rf1+","Ke4","Rf6"],end:"",text:["룩은 보통 폰 뒤에 있다가 이 자리로 온다.","폰이 6단에 오면 백 킹이 멀리 있을 때 바로 옮긴다. 체크하면서 옮기면 한 수를 번다."],q:"체크하고 6단으로 가세요."},
    {fen:"R7/6k1/P7/8/4K3/8/8/r7 b - - 0 1",pre:["Rf1","Ke5","Rb1","Rd8","Rb6","Rd6"],text:["백 킹이 여기까지 왔으면 이미 늦었다. 6단으로 가는 길을 킹이 막는다."]},
    {fen:"7R/1k6/2r4P/8/4K3/8/8/8 b - - 0 1",goal:"hold",hold:8,text:["h폰도 똑같다. 킹은 b7이나 a7에 둔다."],q:"8수 버티세요."},
    {fens:[
      "R7/7k/P7/3K4/8/8/5r2/8 b - - 0 1",
      "R7/6k1/P7/8/8/1K6/8/7r b - - 0 1",
      "R7/7k/P7/4r3/3K4/8/8/8 b - - 0 1",
      "R7/6k1/P7/1K6/4r3/8/8/8 b - - 0 1",
      "R7/6k1/P7/4K3/8/8/6r1/8 b - - 0 1",
      "R7/7k/P7/8/8/3K4/8/5r2 b - - 0 1",
      "R7/6k1/P7/8/8/3r4/2K5/8 b - - 0 1"
    ],goal:"hold",hold:12,text:["이건 실전이다."],q:"12수 버티세요."}
  ]
};
const OUTSIDE_PASSER={
  id:"outside-passer",
  ko:"다른 쪽의 통과폰",
  pic:{fen:"8/8/3k4/8/P7/8/8/8 w - - 0 1",at:"a7",ar:[["a4","a5"],["d6","b5"]]},
  steps:[],
  qz:[
    {fen:"8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",ar:[["a4","a8"]],text:["**다른 폰들과 멀리 떨어져 있는 통과폰이다.** 아웃사이드 통과폰이라고도 한다.","승진까지 못 가도 된다. 상대 킹을 멀리 끌고 가기만 하면 이긴다."]},
    {fen:"8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",goal:"line",line:["a5","Kc6","Ke5","Kb5","Kf6","Kxa5","Kxg6"],text:["폰을 밀어서 흑 킹을 부르고, 내 킹은 반대쪽으로 간다.","a폰은 미끼다. 잡히는 동안 킹사이드 폰을 잡는다."],q:"a폰을 주고 g폰을 잡으세요."},
    {fen:"8/8/6K1/k6p/7P/6P1/8/8 b - - 0 1",pre:"Kb5",goal:"win",text:["흑 킹이 돌아오기에는 너무 멀다."],q:"승진하세요."},
    {fen:"8/8/3k2p1/P6p/3K3P/6P1/8/8 b - - 0 1",pre:"Ke6",goal:"win",text:["흑 킹이 안 쫓아오면 a폰이 그대로 승진한다. 그래서 흑은 갈 수밖에 없다."],q:"승진하세요."},
    {fen:"8/4k2p/pp3pp1/8/1PP2P2/3P4/6PP/6K1 b - - 0 28",goal:"line",line:["a5","bxa5","bxa5","Kf2","a4"],end:"−+",text:["없으면 만든다. 폰을 하나씩 바꿔서 멀리 있는 폰만 남긴다.","킹이 정사각형 밖이면 미끼로 쓸 필요도 없다."],q:"통과폰을 만드세요."},
    {fens:[
      "8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",
      "8/8/1p2k3/p7/P3K2P/1P6/8/8 w - - 0 1",
      "8/5p2/3k4/6p1/P2K2P1/5P2/8/8 w - - 0 1",
      "8/2p5/4k3/1p6/1P2K2P/2P5/8/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 상대 킹을 어디로 부를지 먼저 본다."],q:"이기세요."}
  ]
};
const PROTECTED_PASSER={
  id:"protected-passer",
  ko:"보호받는 통과폰",
  pic:{fen:"8/8/3k4/3P4/2P5/8/8/8 w - - 0 1",at:"b7",ar:[["c4","d5"]]},
  steps:[],
  qz:[
    {fen:"8/8/3k4/2pP2p1/2P3P1/4K3/8/8 w - - 0 1",ar:[["c4","d5"]],text:["**다른 폰이 지켜주는 통과폰이다.**","킹은 폰이 지키는 폰을 잡을 수 없다. 내 킹이 옆에 없어도 d폰은 안전하다."]},
    {fen:"8/8/3k4/2pP2p1/2P3P1/4K3/8/8 w - - 0 1",cage:[...box("a5","c8"),...box("d5","g8")],text:["흑 킹은 d폰의 정사각형 밖으로 나갈 수 없다. 나가면 폰이 뛴다.","폰 하나가 상대 킹을 묶어둔다. 내 킹은 어디든 갈 수 있다."]},
    {fen:"8/8/3k4/2pP2p1/2P3P1/4K3/8/8 w - - 0 1",goal:"line",line:["Ke4","Kd7","Kf5","Kd6","Kxg5"],text:["그래서 킹이 폰을 하나 더 잡으러 간다. 흑 킹은 못 따라온다."],q:"g폰을 잡으세요."},
    {fen:"8/8/8/2pP4/1kP3p1/6P1/4K3/8 b - - 0 1",pre:"Kxc4",goal:"win",text:["지켜주던 c폰을 잡으러 가면 그때는 d폰을 민다. 흑 킹이 c폰을 잡는 사이에 늦는다."],q:"승진하세요."},
    {fen:"8/8/4k3/1p2Pp2/1P3P2/4K3/8/8 w - - 0 1",goal:"line",line:["Kd4","Kd7","Kd5","Ke7","Kc5","Ke6","Kxb5"],text:["반대쪽 폰도 똑같이 잡는다. 서두를 필요가 없다. 흑은 기다리는 것 말고 할 게 없다."],q:"b폰을 잡으세요."},
    {fens:[
      "8/8/3k4/2pP2p1/2P3P1/4K3/8/8 w - - 0 1",
      "8/8/4k3/1p2Pp2/1P3P2/4K3/8/8 w - - 0 1",
      "8/8/4k3/1p2Pp2/5P2/4K3/8/8 w - - 0 1",
      "8/8/2k5/2Pp3p/3P4/4K3/8/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 통과폰은 놔두고 킹부터 움직인다."],q:"이기세요."}
  ]
};
const SPARE_TEMPO={
  id:"spare-tempo",
  ko:"여분의 템포",
  pic:{fen:"8/8/8/8/2k5/8/P1K5/8 w - - 0 1",at:"a5",ar:[["a2","a3"],["a2","a4"]]},
  steps:[],
  qz:[
    {fen:"8/8/1p1k4/1P6/3K4/4P3/8/8 w - - 0 1",ar:[["e3","e4"]],text:["**킹을 그대로 두고 차례만 넘길 수 있는 폰 수다.** 여유 수라고도 한다.","킹이 마주 보고 있을 때는 먼저 비키는 쪽이 손해다. 이때 폰을 밀 수 있으면 상대가 비켜야 한다."]},
    {fen:"8/8/1p1k4/1P6/3K4/4P3/8/8 w - - 0 1",goal:"line",line:["e4"],end:"",text:["이기는 수는 하나뿐이다."],q:"차례를 넘기세요."},
    {fen:"8/8/4k3/p1p5/2P1K3/8/P7/8 w - - 0 1",ar:[["a2","a3"],["a2","a4"]],text:["처음 자리에 있는 폰은 특별하다. 한 칸도 갈 수 있고 두 칸도 갈 수 있다.","**마지막 폰 수를 내가 두도록 골라서 민다.**"]},
    {fen:"8/8/4k3/p1p5/2P1K3/8/P7/8 w - - 0 1",pre:["a3","a4"],text:["여기서 한 칸만 가면 흑이 a4로 막는다. 이제 폰 수가 없고, 백 킹이 비켜야 한다. 비긴다."]},
    {fen:"8/8/4k3/p1p5/2P1K3/8/P7/8 w - - 0 1",goal:"line",line:["a4","Kd6","Kf5"],text:["두 칸을 가면 내가 막는다. 비켜야 하는 쪽은 흑이다."],q:"폰을 밀고 들어가세요."},
    {fen:"8/8/p3k3/2p5/2P1K3/8/P7/8 w - - 0 1",goal:"line",line:["a3","a5","a4","Kd6","Kf5"],text:["흑 폰이 a6에 있으면 이번에는 한 칸만 간다. 그래야 마지막 수가 내 것이 된다."],q:"폰을 밀고 들어가세요."},
    {fen:"8/8/p1k5/8/1PK5/8/P7/8 w - - 0 1",goal:"line",line:["a4"],end:"",text:["그래서 폰 엔드게임에서는 처음 자리에 있는 폰을 아낀다. 할 일이 없다고 미리 밀어두면 고를 수가 없다."],q:"이기는 수를 두세요."},
    {fen:"8/8/4k3/p1p5/2P1K3/P7/8/8 b - - 0 1",goal:"line",line:["a4"],end:"",text:["막는 쪽도 똑같이 센다."],q:"비기는 수를 두세요."},
    {fen:"8/p7/4k3/2p5/2P1K3/P7/8/8 b - - 0 1",goal:"line",line:["a6","a4","a5"],end:"½–½",text:["a5로 두 칸을 가면 백이 a4로 막아서 진다."],q:"비기세요."},
    {fens:[
      "8/8/4k3/p1p5/2P1K3/8/P7/8 w - - 0 1",
      "8/8/1p1k4/1P6/3K4/4P3/8/8 w - - 0 1",
      "8/8/p1k5/8/1PK5/8/P7/8 w - - 0 1",
      "8/1k6/3p4/1K6/2P5/4P3/8/8 w - - 0 1",
      "8/3k4/5p2/3K4/4P3/7P/8/8 w - - 0 1",
      "8/6k1/6p1/6K1/6P1/8/6P1/8 w - - 0 1"
    ],goal:"win",text:["이건 실전이다. 남은 폰 수부터 센다."],q:"이기세요."}
  ]
};
const PAWN_QUIZ={
  id:"pawn-quiz",
  ko:"폰 엔드게임 종합 문제",
  pic:{fen:"8/8/3k4/p7/P2K4/1P6/8/8 w - - 0 1",at:"a6"},
  steps:[],
  qz:[
    {fen:"8/5K2/8/3P4/5k2/8/8/8 b - - 0 1",goal:"line",line:["Ke5"],end:"½–½",q:"비기는 수를 두세요.",after:"킹으로 백 킹의 길을 막으면서 폰을 노린다. 폰이 d6로 가면 바로 잡는다."},
    {fen:"8/2k5/8/p1K5/1P6/P7/8/8 w - - 0 1",goal:"line",line:["b5"],q:"이기는 수를 두세요.",after:"여분의 템포. 폰을 잡으면 맨 끝 줄 폰만 남아서 비긴다."},
    {fen:"1k6/8/8/8/8/8/1P6/K7 w - - 0 1",goal:"line",line:["Ka2"],q:"이기는 수를 두세요.",after:"핵심 칸. 흑 킹에서 제일 먼 a4로 간다."},
    {fen:"8/p5pp/1p6/4pP2/PP1p2P1/3P3k/4KP2/8 w - - 0 35",goal:"line",line:["g5","Kg4","f6","gxf6","gxf6","Kg5","f7"],q:"이기세요.",after:"폰 돌파."},
    {fen:"8/6k1/8/1p6/8/8/6K1/8 w - - 0 1",goal:"line",line:["Kf1|Kf2|Kf3"],end:"½–½",q:"비기는 수를 두세요.",after:"스퀘어 규칙. 정사각형은 f1까지다."},
    {fen:"2k5/8/8/1p5p/1P5P/8/8/5K2 w - - 0 1",goal:"line",line:["Ke2"],q:"이기는 수를 두세요.",after:"멀리서 잡는 오포지션. 네 귀퉁이 색이 같다."},
    {fen:"8/8/4k3/1p2Pp2/5P2/4K3/8/8 w - - 0 1",goal:"win",q:"이기세요.",after:"보호받는 통과폰이 흑 킹을 묶어둔다."},
    {fen:"8/8/8/P3k3/8/8/K7/8 b - - 0 1",goal:"line",line:["Kd5|Kd6"],end:"½–½",q:"비기는 수를 두세요.",after:"맨 끝 줄 폰은 킹이 구석에만 가면 비긴다."},
    {fen:"8/1p6/3k4/p7/P2K3P/1P6/8/8 w - - 0 1",goal:"win",q:"이기세요.",after:"다른 쪽의 통과폰. h폰이 미끼다."},
    {fen:"8/8/8/1k1p4/3P4/2PK4/8/8 w - - 0 1",goal:"win",q:"이기세요.",after:"삼각법. 세모로 돌아서 차례를 넘긴다."}
  ]
};
/* 학습 홈의 칸과 레슨 순서. 마지막 화면의 추천도 이 순서를 따른다 */
const HOME=[
  ["기본",[STALEMATE,EN_PASSANT,CASTLING,PROMOTION]],
  ["전술",[FORK,PIN,SKEWER,DISCOVERED,DISCOVERED_CHECK,DOUBLE_CHECK,WINDMILL,DEFENDER,DEFLECTION,ATTRACTION,OVERLOAD,INTERFERENCE,CLEARANCE,XRAY,ZWISCHENZUG,TRAPPING,GREEK_GIFT,ZUGZWANG,UNDERPROMOTION,PERPETUAL]],
  ["메이트",[QUEEN_MATE,TWO_ROOKS,ROOK_MATE,TWO_BISHOPS,BACK_RANK,SMOTHERED,ANASTASIA,ARABIAN,BODEN,DAMIANO,OPERA,LEGAL,EPAULETTE,HOOK,GRECO,PILLSBURY,DOVETAIL,SWALLOWTAIL]],
  ["수비",[MATE_SAFETY,LUFT,SCHOLAR,FORTRESS]],
  ...STRATEGY.map(g=>[g.t,g.list]),
  ["폰 엔드게임",[SQUARE,OPPOSITION,OPPOSITION_2,KEY_SQUARES,KEY_SQUARES_2,BREAKTHROUGH,BREAKTHROUGH_2,TRIANGULATION,OUTSIDE_PASSER,PROTECTED_PASSER,SPARE_TEMPO,PAWN_QUIZ]],
  ["룩 엔드게임",[LUCENA,LUCENA_2,LUCENA_3,LUCENA_4,PHILIDOR,PHILIDOR_2,PHILIDOR_3,LONGSIDE,CHECKS_BEHIND,FRONTAL,VANCURA]],
  ["룩 엔드게임 심화",ROOK_LESSONS],
  ["다른 엔드게임",OTHER_LESSONS]
];
const COURSES=HOME.flatMap(([,list])=>list);
/* 배운 레슨: 그림을 흐리게 하고 체크 표시 */
const READ='<i class="rchk" role="img" aria-label="배움"></i>';
const lessonCard=(c,done)=>`<a class="lcard${done[c.id]?" read":""}" href="learn.html?c=${c.id}">${lessonPic(c.pic)}<b>${esc(c.ko)}</b>${done[c.id]?READ:""}</a>`;
/* 목록 (endgame.js가 부름) */
window.EGL={con:CON,list(){const P=lp(),nx=CON.find(c=>!P[c.id]),n=CON.filter(c=>P[c.id]).length;
  return `<p class="lnext">${nx?`다음 배울 것 <a href="learn.html?c=${nx.id}">${esc(nx.ko)}</a>`:"다 배웠어요"}<span>${n} / ${CON.length}</span></p>`+
    Object.entries(GRP).filter(([g])=>CON.some(c=>c.grp===g)).map(([g,t])=>`<h2 class="gsec">${t}</h2><div class="gcards">${CON.filter(c=>c.grp===g).map(c=>{const s=c.steps[0];
      return `<a class="gcard${P[c.id]?" read":""}" href="learn.html?c=${c.id}">${miniBoard(s.fen,c.o||s.fen.split(" ")[1],null)}<span><b>${esc(c.ko)}</b></span>${P[c.id]?READ:""}</a>`}).join("")}</div>`).join("")}};

const CID=new URL(location.href).searchParams.get("c"),course=COURSES.find(c=>c.id===CID),C=course||CON.find(c=>c.id===CID);
if(!C){
  document.body.classList.add("m-list");
  const el=$("#cList");if(el)el.innerHTML=window.EGL.list();
  const progress=lp();
  $("#courseList").innerHTML=HOME.map(([t,list])=>`<h2>${t}</h2><div class="course-grid">${list.map(c=>lessonCard(c,progress)).join("")}</div>`).join("");
  return;
}
document.body.classList.add("m-learn");
if(course)document.body.classList.add("m-course");
const queenCourse=course===QUEEN_MATE;
const bookCourse=!!course,bookSolved=new Set();
if(bookCourse)document.body.classList.add("m-book");
/* 마지막 장이 매번 새 배치인 레슨 */
const playCourse=bookCourse&&!C.qz.at(-1).fen;
const F="abcdefgh",fi=s=>F.indexOf(s[0]),TB="https://tablebase.lichess.ovh/standard?fen=";
const bEl=$("#lb8"),mk=$("#lmarks");
let soundOn=true;try{soundOn=localStorage.getItem("hansu-sound")!=="off"}catch(e){}
const audio={},play=k=>{if(!soundOn)return;try{const a=audio[k]||(audio[k]=new Audio("sounds/"+k+".mp3"));a.currentTime=0;a.play().catch(()=>{})}catch(e){}};
const snd=(g,m)=>g.in_check()?"move-check":m.flags.includes("p")?"promote":/[kq]/.test(m.flags)?"castle":m.captured?"capture":m.color!==S.me?"move-opponent":"move-self";
/* 오른쪽 버튼 화살표·칸 표시 색 (다른 보드와 같음) */
const COLS={n:["#5C54D6","#6A80B4"],s:["#505A82","#505A82"],c:["#242942","#5C54D6"],a:["#6A80B4","#6A80B4"]};
const modK=e=>e.shiftKey?"s":(e.ctrlKey||e.metaKey)?"c":e.altKey?"a":"n";
const pinned=(g,from,to)=>{try{return g.moves({square:from,verbose:true,legal:false}).some(m=>m.to===to)}catch(e){return false}};
const tbc=new Map();
const tbKey=fen=>fen.split(" ").slice(0,4).join(" ");
async function tb(fen){const k=tbKey(fen);if(tbc.has(k))return tbc.get(k);
  for(let t=0;t<3;t++){const r=await fetch(TB+encodeURIComponent(k+" 0 1")).catch(()=>null);
    if(r&&r.status===429){await new Promise(x=>setTimeout(x,1200*(t+1)));continue}
    if(!r||!r.ok)throw new Error("tb");const j=await r.json();tbc.set(k,j);return j}
  throw new Error("tb")}
const goodOf=j=>j.moves.filter(m=>j.category==="win"?m.category==="loss":j.category==="draw"?m.category==="draw"||m.category==="loss":true);

/* 각 독립 예시는 첫 수를 두는 쪽으로 끝까지 연습한다. */
const ST=[];
let fen=null,lessonColor;
for(const s of C.steps){
  if(s.fen){fen=s.fen;lessonColor=fen.split(" ")[1]}
  const moves=s.m?s.m.split(" "):[];
  const g=new Chess(fen);
  let last=null;
  for(const san of moves)last=g.move(san);
  fen=g.fen();
  ST.push({fen,last,s,moves,color:lessonColor});
}
const S={ph:"see",i:0,qi:0,g:null,orient:"w",sel:null,last:null,ar:[],hl:[],busy:false,done:false,me:"w",lp:0,pm:null,bad:null,turn:0,timer:0};
const marks=new Map(),circles=new Map();
const courseMistakes=new Set();
let courseReview=false;
let drag=null,rdrag=null,floatEl=null,hov=null;
const queen={table:null,loading:null,pool:[],previous:null,played:new Map()};
const positionKey=g=>g.fen().split(" ").slice(0,2).join(" ");
const kingDistance=(a,b)=>Math.max(Math.abs(fi(a)-fi(b)),Math.abs(Number(a[1])-Number(b[1])));
function loadQueenTable(){
  if(queen.table)return Promise.resolve(true);
  if(!queen.loading)queen.loading=new Promise(resolve=>{
    let worker;
    try{worker=new Worker("js/queen-mate-worker.js?v=1")}catch(e){resolve(false);return}
    const end=table=>{clearTimeout(timeout);worker.terminate();queen.table=table;resolve(!!table)};
    const timeout=setTimeout(()=>end(null),5000);
    worker.onmessage=e=>end(e.data);
    worker.onerror=e=>{e.preventDefault();end(null)};
  }).finally(()=>{queen.loading=null});
  return queen.loading;
}
function queenDistance(g){
  let w,q,b;
  g.board().forEach((row,r)=>row.forEach((p,f)=>{
    if(p){const at=(7-r)*8+f;if(p.type==="q")q=at;else if(p.color==="w")w=at;else b=at}
  }));
  return q===undefined?0:queen.table[((w*64+q)*64+b)*2+(g.turn()==="b"?1:0)];
}
function noteQueenPosition(){const k=positionKey(S.g);queen.played.set(k,(queen.played.get(k)||0)+1)}
const queenRepeated=g=>(queen.played.get(positionKey(g))||0)>=2;
function blackQueenReply(g,moves=g.moves({verbose:true})){
  let reply=null,highest=-1;
  for(const m of moves){
    g.move(m);
    const d=queenDistance(g),score=!d||queenRepeated(g)?Infinity:d;
    g.undo();
    if(score>highest){highest=score;reply=m}
  }
  return {reply,highest};
}
function queenScore(g){
  if(g.in_checkmate())return 1;
  const d=queenDistance(g);
  if(!d||queenRepeated(g)||Number(g.fen().split(" ")[4])+d-1>100)return 0;
  return blackQueenReply(g).highest===Infinity?0:d;
}
function randomQueenFen(){
  /* 킹을 구석까지 몰아야 하는 자리: 메이트까지 6~10수 */
  const pool=queen.pool;
  if(!pool.length)for(let i=0;i<64**3;i++)if(queen.table[i*2]>=12&&i!==queen.previous)pool.push(i);
  const n=Math.floor(Math.random()*pool.length),i=pool[n];
  pool[n]=pool[pool.length-1];pool.pop();queen.previous=i;
  const pieces={ [i>>12]:"K",[(i>>6)&63]:"Q",[i&63]:"k" };
  const rows=[];
  for(let r=7;r>=0;r--){
    let row="",empty=0;
    for(let f=0;f<8;f++){
      const p=pieces[r*8+f];
      if(!p){empty++;continue}
      row+=(empty||"")+p;empty=0;
    }
    rows.push(row+(empty||""));
  }
  return rows.join("/")+" w - - 0 1";
}
/* 퀸 메이트 단계 연습 */
const isKnight=(a,b)=>Math.abs(fi(a)-fi(b))*Math.abs(a[1]-b[1])===2;
const pieceSq=(g,type,color)=>order().find(s=>{const p=g.get(s);return p?.type===type&&p.color===color});
/* 흑 킹이 돌아다닐 수 있는 칸 전부 (백이 가만히 있을 때) */
function kingRoom(g){
  const k=pieceSq(g,"k","b"),K=pieceSq(g,"k","w");
  const men=order().filter(s=>g.get(s)?.color==="w"&&s!==K);
  const hits=(p,t)=>{
    const df=fi(t)-fi(p),dr=t[1]-p[1],straight=!df||!dr;
    if(!straight&&Math.abs(df)!==Math.abs(dr)||g.get(p).type===(straight?"b":"r"))return false;
    for(let f=fi(p)+Math.sign(df),r=+p[1]+Math.sign(dr);F[f]+r!==t;f+=Math.sign(df),r+=Math.sign(dr))if(F[f]+r===K||men.includes(F[f]+r))return false;
    return true;
  };
  const open=order().filter(s=>!men.includes(s)&&kingDistance(s,K)>1&&!men.some(p=>hits(p,s))),room=[k];
  for(const s of room)for(const t of open)if(!room.includes(t)&&kingDistance(s,t)===1)room.push(t);
  return room;
}
/* 킹을 몰 수 있는 퀸 수: 나이트 위치이면서 킹의 공간이 늘지 않거나, 두 칸만 남기는 수 */
function driveMoves(g){
  const now=kingRoom(g).length,k=pieceSq(g,"k","b"),all=[];
  for(const m of g.moves({verbose:true}))if(m.piece==="q"){
    g.move(m);
    const replies=g.moves({verbose:true});
    if(replies.length&&!replies.some(x=>x.captured))all.push({m,room:kingRoom(g).length});
    g.undo();
  }
  all.sort((a,b)=>a.room-b.room);
  const good=all.filter(x=>x.room===2||isKnight(x.m.to,k)&&x.room<=now);
  return good.length?good:all.filter(x=>x.room===all[0].room);
}
/* 흑 킹은 공간이 가장 넓게 남는 쪽으로 피한다 */
function driveReply(g){
  let best=null,most=-1;
  for(const m of g.moves({verbose:true})){
    g.move(m);const room=driveMoves(g)[0].room;g.undo();
    if(room>most){most=room;best=m}
  }
  return best;
}
/* 퀸은 두고 킹만 가져온다. 두 칸이 유지되는 킹 수나 메이트만 받는다 */
const bringOk=(g,m)=>g.in_checkmate()||m.piece==="k"&&!g.in_stalemate()&&kingRoom(g).length===2;
/* 지금 문제에서 둘 수. 힌트가 쓴다 */
function bookMove(){
  const q=C.qz[S.qi],g=S.g,moves=g.moves({verbose:true});
  const after=test=>moves.find(m=>{g.move(m);const ok=test(m);g.undo();return ok});
  switch(q.goal){
    case "stale":return after(()=>g.in_stalemate());
    case "mate":return after(()=>g.in_checkmate());
    case "sac":return after(sacForced);
    case "castle":return moves.find(m=>/[kq]/.test(m.flags)&&(!q.side||m.flags.includes(q.side)));
    case "ep":return moves.find(m=>m.flags.includes("e"));
    case "line":return q.line[S.lp].split("|").map(san=>moves.find(m=>m.san===san)).find(Boolean);
    case "knight":return moves.find(m=>m.piece==="q"&&isKnight(m.to,pieceSq(g,"k","b")));
    case "two":case "drive":{
      /* 킹이 움직인 만큼 퀸도 따라간다 */
      const good=driveMoves(g),l=S.last,same=l?.color==="b"&&good.find(({m})=>fi(m.to)-fi(m.from)===fi(l.to)-fi(l.from)&&m.to[1]-m.from[1]===l.to[1]-l.from[1]);
      return (good[0].room===2||!same?good[0]:same).m;
    }
    case "bring":{
      const mate=after(()=>g.in_checkmate());
      if(mate)return mate;
      return moves.filter(m=>{g.move(m);const ok=bringOk(g,m);g.undo();return ok}).sort((a,b)=>kingDistance(a.to,"f6")-kingDistance(b.to,"f6"))[0];
    }
    case "win":case "hold":{
      const j=tbc.get(tbKey(g.fen())),best=j&&goodOf(j)[0];
      return best&&moves.find(m=>m.from+m.to===best.uci.slice(0,4)&&(!m.promotion||m.promotion===best.uci[4]));
    }
    case "real":{
      let best=null,score=Infinity;
      for(const m of moves){g.move(m);const d=queenScore(g);g.undo();if(d&&d<score){score=d;best=m}}
      return best;
    }
  }
}
/* 문제 전에 저절로 두는 수. 여러 수면 배열 */
const preOf=q=>[].concat(q.pre||[]);
/* 보드에 칠할 칸: from/to 청록, cage 파랑 */
function paintSquares(){
  const none={from:[],to:[],cage:[]};
  if(!bookCourse||bookEnded()||S.busy==="pre"||S.busy==="load")return none;
  const q=C.qz[S.qi],g=S.g,fresh=g.history().length===preOf(q).length;
  const cage=q.cage||(q.room&&!g.in_checkmate()&&(q.goal!=="knight"||!fresh)?kingRoom(g):[]);
  let from=[],to=[];
  if(q.sq&&fresh)({from,to}=q.sq);
  if(live()&&q.goal==="knight"){const k=pieceSq(g,"k","b");to=order().filter(s=>isKnight(s,k))}
  if(live()&&q.goal==="drive"){const k=pieceSq(g,"k","b");to=driveMoves(g).map(x=>x.m.to).filter(s=>isKnight(s,k))}
  const m=hint.level&&hint.fen===g.fen()&&live()?bookMove():null;
  if(m){from=[m.from];to=hint.level>1?[m.to]:[]}
  return {from,to,cage};
}
/* 힌트: 한 번 누르면 움직일 기물, 한 번 더 누르면 갈 칸 */
const hint={level:0,fen:""};
function renderHint(){
  const b=$("#bookHint"),on=bookCourse&&!bookEnded()&&!!C.qz[S.qi].goal&&!bookSolved.has(S.qi);
  b.hidden=!on;$("#lNext").hidden=on;
  b.disabled=!live()||hint.level>1&&hint.fen===S.g.fen();
}
const order=()=>{const a=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)a.push(F[S.orient==="w"?c:7-c]+(S.orient==="w"?8-r:r+1));return a};
const sqEl=s=>bEl.querySelector(`[data-sq="${s}"]`);
function sqAt(x,y){const b=bEl.getBoundingClientRect(),c=Math.floor((x-b.left)/b.width*8),r=Math.floor((y-b.top)/b.height*8);if(c<0||c>7||r<0||r>7)return null;return F[S.orient==="w"?c:7-c]+(S.orient==="w"?8-r:r+1)}
const live=()=>!S.busy&&!S.done&&S.g.turn()===S.me;
const waiting=()=>S.busy==="reply";
const targets=s=>waiting()?order().filter(to=>premoveShape(S.g.get(s),s,to)):S.g.moves({square:s,verbose:true}).map(m=>m.to);
const boardXY=s=>S.orient==="w"?[fi(s)+.5,8.5-s[1]]:[7.5-fi(s),s[1]-.5];
const arrowSvg=(from,to,color,o)=>boardArrow(boardXY(from),boardXY(to),color,o);
function render(an,back=false){const g=S.g,paint=paintSquares(),dots=S.sel&&(live()||waiting())?targets(S.sel):[];let chk=null;
  if(g.in_check())for(const s of order()){const p=g.get(s);if(p&&p.type==="k"&&p.color===g.turn())chk=s}
  bEl.innerHTML=order().map((s,n)=>{const p=premovePieceAt(g,S.pm,s),r=Math.floor(n/8),c=n%8,dark=(fi(s)+ +s[1])%2===1;
    const from=paint.from.includes(s),to=paint.to.includes(s),cage=paint.cage.includes(s);
    /* 갇힌 구역은 바깥 테두리만 긋는다 */
    const fence=cage?[[0,-1,"0 3px"],[0,1,"0 -3px"],[-1,0,"3px 0"],[1,0,"-3px 0"]].filter(([x,y])=>!paint.cage.includes(order()[n+x+8*y])||c+x<0||c+x>7).map(([,,o])=>`inset ${o} #326b9a`).join():"";
    const cls=["s8",dark?"d":"l",S.last&&(S.last.from===s||S.last.to===s)?"lm":"",S.hl.includes(s)?"hl":"",S.pm&&(S.pm.from===s||S.pm.to===s)?"pre":"",S.bad===s?"lbad":"",S.sel===s?"sel":"",chk===s?"chk":"",p&&(live()||waiting())&&p.color===S.me?"own":""].join(" ");
    const co=(c===0?`<span class="co r">${s[1]}</span>`:"")+(r===7?`<span class="co f">${s[0]}</span>`:"");
    const dot=dots.includes(s)?(p?'<b class="cp8"></b>':'<b class="dt8"></b>'):"";
    const mark=circles.has(s)?'<span class="mk" style="background:'+circles.get(s)+'"></span>':"";
    const guide=(cage?`<span class="qcage"${fence?` style="box-shadow:${fence}"`:""}></span>`:"")+(from||to?`<span class="qhint ${from?"from":"to"}"></span>`:"");
    return `<div class="${cls}" data-sq="${s}">${mark}${guide}${co}${p?`<i class="pc ${p.color}${p.type}${drag&&drag.from===s?" ghost":""}"></i>`:""}${dot}</div>`}).join("");
  mk.innerHTML=S.ar.map(([a,b])=>arrowSvg(a,b,"#5C54D6")).join("")+(bookCourse&&S.busy!=="pre"?(C.qz[S.qi].no||[]).map(s=>boardCross(boardXY(s))).join("")+(S.g.in_stalemate()?bookDraw():""):"")+Array.from(marks.values(),([a,b,color])=>`<g class="user-arrow">${arrowSvg(a,b,color)}</g>`).join("");
  renderHint();
  if(an)slideMove(bEl,an,back)}
const msg=(t,c)=>{const e=$("#lMsg");e.hidden=!t;e.className="emsg"+(c?" "+c:"");e.innerHTML=t};
const side=c=>c==="w"?"백":"흑";

function resetBoard(keepDrag=false){
  clearTimeout(S.timer);
  S.turn++;
  S.busy=S.done=false;
  S.lp=0;
  S.sel=S.pm=S.bad=null;
  S.sel=S.pm=S.bad=null;
  rdrag=null;
  $("#lpromo")?.classList.remove("on");
  if(!keepDrag){drag=null;endFloat()}
  marks.clear();circles.clear();
}
function later(fn,delay){clearTimeout(S.timer);S.timer=setTimeout(fn,delay)}
const nextLesson=()=>{if(S.i+1<ST.length)see(S.i+1,true);else quiz(0)};
const lessonLine=()=>ST[S.i+1]?.moves||[];
function see(i,forward=false,keepGame=false,pm=null){
  const keepDrag=keepGame&&drag&&ST[i+1]?.moves.length&&S.g.get(drag.from)?.color===ST[i].color;
  resetBoard(keepDrag);S.ph="see";S.i=i;
  const {s,fen,last,color}=ST[i];
  if(!keepGame){S.g=new Chess(fen);S.last=last}
  S.me=lessonLine().length?color:S.g.turn();
  S.orient=C.o||ST[0].color;S.hl=s.hl||[];S.ar=s.ar||[];
  $("#lStep").textContent=`보기 ${i+1} / ${ST.length}`;$("#lText").textContent=s.t;$("#lText").hidden=false;$("#lQ").hidden=true;
  $("#lPrev").disabled=i===0;$("#lNext").textContent=i===ST.length-1?"문제 풀기 →":"다음 →";$("#lNext").disabled=false;
  msg(lessonLine().length?`${side(S.me)}으로 예시 수를 따라 두세요.`:"");
  if(drag)S.sel=drag.from;
  if(lessonLine().length&&S.g.turn()!==S.me){S.pm=pm;reply(lessonLine(),lessonProgress);return}
  if(keepGame&&i===ST.length-1)S.busy="advance";
  render(forward&&!keepGame&&ST[i].moves.length?last:null);
  if(forward&&!keepGame&&last)play(snd(S.g,last));
  if(pm&&lessonLine().length)tryMove(pm.from,pm.to,true,false);
  if(keepGame&&i===ST.length-1)later(()=>quiz(0),1000);
}
function quiz(qi){
  if(bookCourse){bookPage(qi);return}
  resetBoard();S.ph="quiz";S.qi=qi;
  const q=C.qz[qi];S.g=new Chess(q.fen);S.orient=S.me=S.g.turn();S.last=null;S.hl=q.hl||[];S.ar=q.ar||[];
  $("#lStep").textContent=course?`${qi+1} / ${C.qz.length}`:`문제 ${qi+1} / ${C.qz.length}`;
  $("#lText").hidden=!course;
  if(course){
    $("#lName").textContent=q.title;
    $("#lText").textContent=q.prompt;
    $("#courseProgress").max=C.qz.length;
    $("#courseProgress").value=qi+1;
    $("#courseProgress").hidden=false;
  }
  $("#lQ").hidden=false;$("#lQ").innerHTML=`<i class="${S.me}"></i>${side(S.me)} 차례 · ${esc(q.q)}`;
  $("#lPrev").disabled=course&&(qi===0||courseReview);$("#lNext").textContent=course&&(courseReview||qi===C.qz.length-1)?"결과 보기 →":"다음 →";$("#lNext").disabled=true;msg(course?"":"수를 두세요.");render();
}
function finish(){S.done=true;const P=lp();P[C.id]=1;lsave(P);const nx=nextOf(C.id);$("#lNext").disabled=true;
  if(course){
    courseReview=false;
    $("#lName").textContent="학습 완료";
    $("#lText").textContent=course.recap;
    $("#lQ").hidden=true;
    const review=courseMistakes.size?`<div class="eacts course-review"><span>다시 볼 자리</span>${[...courseMistakes].sort((a,b)=>a-b).map(i=>`<button data-review="${i}">${i+1}번</button>`).join("")}</div>`:"";
    msg(`첫 시도 성공 ${C.qz.length-courseMistakes.size} / ${C.qz.length}${review}<div class="eacts"><button id="lRe">처음부터</button><a class="btn" href="learn.html">학습 홈</a></div>`,"good");
    $("#lRe").onclick=()=>{courseMistakes.clear();quiz(0)};
    $("#lMsg").querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>{courseReview=true;quiz(Number(b.dataset.review))});
    return;
  }
  msg(`다 풀었어요. <div class="eacts" style="margin-top:10px">${C.prac?`<a class="btn main" href="${C.prac.includes(".html")?C.prac:"endgame.html?l="+C.prac}">${C.prac.includes("puzzle")?"퍼즐로 더 풀기":"실전에서 해보기"}</a>`:""}${nx?`<a class="btn" href="learn.html?c=${nx.id}">다음: ${esc(nx.ko)}</a>`:""}<button id="lRe">처음부터</button></div>`,"good");
  $("#lRe").onclick=()=>see(0)}
function solved(q,feedback=q.why){
  S.busy="advance";S.pm=null;
  msg(`맞아요. ${esc(feedback)}`,"good");render();
  if(course)$("#lNext").disabled=false;
  later(advanceQuiz,course?2700:850);
}
function advanceQuiz(){if(!courseReview&&S.qi+1<C.qz.length)quiz(S.qi+1);else finish()}
function restore(m,previous,text,hint,sound=true){
  S.busy="wrong";S.pm=null;S.bad=m.to;
  if(sound)play("incorrect");
  msg(esc(text),"bad");render();
  later(()=>{
    S.g.undo();S.last=previous;S.bad=null;S.busy=false;
    if(bookCourse){S.ar=C.qz[S.qi].ar||[];if(text)msg(esc(text),"bad");else if(!C.qz[S.qi].pre&&S.g.history().length)msg(bookMoves())}
    if(hint)S.ar=[[hint.from,hint.to]];
    render(m,true);
  },330);
}
/* 스테일메이트 자리: 퇴로 표시와 두 킹의 ½ */
function bookDraw(){
  const half=order().filter(s=>S.g.get(s)?.type==="k").map(s=>{
    const [x,y]=boardXY(s),w=.46;
    return `<image class="half" href="icons/draw_${S.g.get(s).color==="w"?"white":"black"}.png" x="${x>7?x-.6:x+.2}" y="${Math.max(y-.62,0)}" width="${w}" height="${w}"/>`;
  }).join("");
  return (C.qz[S.qi].plain?"":staleMarks(S.g,boardXY))+half;
}
addEventListener("pointerdown",e=>{
  const t=$("#bookTipText");
  if(t&&!t.hidden&&!e.target.closest("#bookTip,#bookTipText"))$("#bookTip").onclose();
},true);
/* 각주: 마우스를 올리면 보이고, 누르면 고정된다. 바깥을 누르거나 Esc로 닫는다 */
function footnote(text){
  const box=$("#lText"),b=$("#bookTip");
  box.insertAdjacentHTML("beforeend",`<span class="fnbox" id="bookTipText" role="tooltip" hidden>${esc(text)}</span>`);
  const t=$("#bookTipText");let pinned=false;
  const show=on=>{
    t.hidden=!on;b.setAttribute("aria-expanded",String(on));
    if(!on){pinned=false;return}
    const at=b.offsetLeft+b.offsetWidth/2,left=Math.max(0,Math.min(at-t.offsetWidth/2,box.clientWidth-t.offsetWidth));
    t.style.left=left+"px";t.style.top=b.offsetTop+b.offsetHeight+16+"px";t.style.setProperty("--at",at-left+"px");
  };
  const mouse=on=>e=>{if(e.pointerType==="mouse"&&!pinned)show(on)};
  b.onpointerenter=mouse(true);b.onpointerleave=mouse(false);
  b.onclick=()=>{pinned=!pinned;show(pinned)};
  b.onclose=()=>show(false);
  b.onkeydown=e=>{if(e.key==="Escape")show(false)};
}
let bookFen="";
function bookPage(qi,again){
  resetBoard();counting=false;S.ph="quiz";S.qi=qi;
  const q=C.qz[qi];
  document.body.classList.remove("book-end");
  bookFen=again||q.fen||q.fens?.[Math.floor(Math.random()*q.fens.length)];
  if(!bookFen&&!queen.table){loadRealGame(qi);return}
  bookFen=bookFen||randomQueenFen();
  S.g=new Chess(bookFen);hint.level=0;
  if(queenCourse){queen.played.clear();noteQueenPosition();loadQueenTable()}
  const turn=S.g.turn();
  S.me=preOf(q).length%2?(turn==="w"?"b":"w"):turn;S.orient=q.goal?S.me:C.view||"w";S.last=null;S.hl=[];S.ar=[];
  S.done=!q.goal;
  $("#lStep").textContent=`${qi+1} / ${C.qz.length}`;$("#lStep").hidden=false;
  $("#courseProgress").max=C.qz.length;$("#courseProgress").value=qi+1;$("#courseProgress").hidden=false;
  $("#lName").hidden=true;
  $("#lText").hidden=!q.text;
  $("#lText").innerHTML=(q.text||[]).map(esc).join("<br>").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace("[1]",'<button class="fn" id="bookTip" aria-describedby="bookTipText" aria-expanded="false">[1]</button>');
  if(q.tip)footnote(q.tip);
  $("#lQ").hidden=!q.q;$("#lQ").innerHTML=q.q?`<i class="${S.me}"></i>${side(S.me)} 차례 · ${esc(q.q)}`:"";
  $("#lPrev").textContent="← 이전";$("#lPrev").disabled=qi===0;
  $("#lNext").textContent="다음 →";$("#lNext").disabled=!!q.goal&&!bookSolved.has(qi);
  msg("");
  if(!q.pre){S.ar=q.ar||[];render();return}
  S.busy="pre";render();
  const list=preOf(q);let i=0;
  const step=()=>{
    const m=S.g.move(list[i++]),end=i===list.length;
    S.last=m;play(snd(S.g,m));
    if(list.length>1)msg(bookMoves());
    if(end){S.busy=false;S.ar=q.ar||[]}else later(step,900);
    render(m);
  };
  later(step,600);
}
const bookEnded=()=>document.body.classList.contains("book-end");
/* 실전 배치는 메이트 표를 다 만든 뒤에 고른다 */
async function loadRealGame(qi){
  const turn=S.turn;
  S.busy="load";msg("준비 중…");render();
  const ok=await loadQueenTable();
  if(turn!==S.turn)return;
  if(ok){bookPage(qi);return}
  msg('연습을 불러오지 못했습니다. <button class="btn" id="queenRetry">다시 시도</button>',"bad");
  $("#queenRetry").onclick=()=>bookPage(qi);
}
function bookNext(){
  if(bookEnded()){
    if(playCourse){bookSolved.delete(C.qz.length-1);bookPage(C.qz.length-1);return}
    bookSolved.clear();bookPage(0);return}
  if(S.qi+1<C.qz.length)bookPage(S.qi+1);else bookEnd();
}
/* 마지막 장이 끝나면 보드에 물결이 한 번 지나간다 */
function bookEnd(){
  const P=lp();P[C.id]=1;lsave(P);
  counting=false;
  $("#lNext").textContent=playCourse?"새 배치 →":"다시 보기";$("#lNext").disabled=false;$("#lPrev").disabled=false;
  if(playCourse)$("#lPrev").textContent="다시 보기";
  endScreen("개념을 모두 알아봤어요.");
}
/* 마지막 화면: 보드 물결, 한 줄, 추천 레슨 6개 */
function endScreen(text){
  const P=lp();
  document.body.classList.add("book-end");
  const from=S.last?.to||"d4";
  order().forEach(s=>sqEl(s).style.setProperty("--d",Math.hypot(fi(s)-fi(from),s[1]-from[1]).toFixed(2)));
  $("#lStep").hidden=$("#courseProgress").hidden=$("#lQ").hidden=true;
  $("#lText").hidden=false;$("#lText").textContent=text;
  /* 다음 순서부터, 아직 안 배운 레슨을 먼저 추천한다 */
  const at=COURSES.indexOf(C),rest=COURSES.slice(at+1).concat(COURSES.slice(0,at));
  const picks=rest.filter(c=>!P[c.id]).concat(rest.filter(c=>P[c.id])).slice(0,6);
  msg(`<div class="lpick">${picks.map(c=>lessonCard(c,P)).join("")}</div><div class="eacts"><a class="btn" href="learn.html">모두 보기</a></div>`);
}
/* 지금까지 둔 수를 책의 수순처럼 적는다 */
function bookMoves(result=""){
  const [,turn,,,,no]=bookFen.split(" ");
  const all=(turn==="b"?["…"]:[]).concat(S.g.history()),out=[];
  for(let i=0;i<all.length;i+=2)out.push(`${i/2+Number(no)}. ${all.slice(i,i+2).join(" ")}`);
  return `<b class="bmoves">${esc(out.join(" ")+(result?"  "+result:""))}</b>`;
}
function bookDone(result){
  S.done=true;S.busy=false;S.pm=null;bookSolved.add(S.qi);
  const after=C.qz[S.qi].after;
  msg(bookMoves(result)+(after?`<p class="bafter">${esc(after)}</p>`:""),"good");$("#lNext").disabled=false;render();
  bookCount(after?5:2);
}
/* 풀고 나면 다음 버튼이 2, 1을 세고 넘어간다. 세는 동안 누르면 멈추고, 다시 누르면 넘어간다 */
let counting=false;
function bookCount(n){
  const b=$("#lNext");
  counting=n>0;
  if(!n){bookNext();return}
  b.innerHTML=`다음 <span class="bcount">${n}</span>`;
  later(()=>bookCount(n-1),1000);
}
function bookHold(){counting=false;clearTimeout(S.timer);$("#lNext").textContent="다음 →"}
function bookProgress(){
  const q=C.qz[S.qi];
  /* 상대가 피한 뒤에는 아직 잡을 수 있는 쪽 화살표만 남긴다 */
  if(q.hit)S.ar=S.ar.filter(([,to])=>{const p=S.g.get(to);return p&&p.color!==S.me});
  if(S.g.in_stalemate()){bookDone("½–½");return true}
  if(S.lp>=q.line.length){bookDone(q.end??"+−");return true}
  msg(bookMoves());
  return false;
}
/* 상대가 어떻게 두어도 스테일메이트 */
function sacForced(){
  const g=S.g,replies=g.moves();
  return replies.length>0&&replies.every(x=>{g.move(x);const ok=g.in_stalemate();g.undo();return ok});
}
function judgeBook(m,previous){
  const q=C.qz[S.qi],g=S.g;
  if(queenCourse&&!g.in_stalemate()){judgeQueen(m,previous);return}
  if(q.goal==="win"||q.goal==="hold"){judgePlay(m,previous);return}
  if(q.goal==="stale"?g.in_stalemate():q.goal==="mate"&&g.in_checkmate()){S.ar=q.hit||[];bookDone(q.goal!=="mate"?"½–½":S.me==="w"?"1–0":"0–1");return}
  if(q.goal==="castle"&&/[kq]/.test(m.flags)&&(!q.side||m.flags.includes(q.side))){bookDone("");return}
  if(q.goal==="ep"&&m.flags.includes("e")){bookDone(g.in_checkmate()?"1–0":"");return}
  if(q.goal==="line"&&q.line[S.lp].split("|").includes(m.san)){
    if(S.lp===0&&q.hit)S.ar=q.hit;
    S.lp++;
    if(!bookProgress())reply(q.line,bookProgress);
    return;
  }
  if(q.goal==="sac"){
    if(sacForced()){msg(bookMoves());reply([g.moves()[0]],bookProgress);return}
  }
  if(g.in_stalemate()){
    /* 실수로 비긴 자리는 보드에 그대로 두고 보여 준다 */
    S.done=true;play("incorrect");
    msg(`${bookMoves("½–½")}<div class="eacts"><button id="bookRetry">다시 두기</button></div>`,"bad");render();
    $("#bookRetry").onclick=()=>bookPage(S.qi,bookFen);
    return;
  }
  /* 막기 문제: 메이트당하는 수면 그 메이트를 보여 준다 */
  const mate=q.guard&&g.moves({verbose:true}).find(x=>x.san.endsWith("#"));
  restore(m,previous,mate?`메이트당하는 수다. ${mate.san}`:q.guard?"지는 수다.":"",mate);
}
/* 상대 수: 스톡피시 */
let engine=null;
function engineMove(fen){
  if(!engine)engine=new Worker("engine/stockfish-19-lite-single.js");
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(new Error("engine")),15000);
    engine.onerror=e=>{e.preventDefault();clearTimeout(timer);reject(new Error("engine"))};
    engine.onmessage=e=>{const m=/^bestmove (\S+)/.exec(String(e.data));if(m){clearTimeout(timer);resolve(m[1])}};
    engine.postMessage("position fen "+fen);engine.postMessage("go movetime 400");
  });
}
/* 끝까지 두기: 이기는 자리(비기는 자리)를 지키는 수면 무엇이든 받는다 */
async function judgePlay(m,previous){
  const q=C.qz[S.qi],g=S.g,win=q.goal==="win",turn=S.turn,fen=g.fen();
  if(g.in_checkmate()){bookDone(S.me==="w"?"1–0":"0–1");return}
  if(g.in_draw()||g.in_threefold_repetition()||g.in_stalemate()){
    if(win)restore(m,previous,"비기는 수다.");else bookDone("½–½");
    return;
  }
  S.busy="reply";msg(bookMoves());render();
  let j,uci;
  try{
    j=await tb(fen);
    if(turn!==S.turn)return;
    if(j.category!==(win?"loss":"draw")){restore(m,previous,j.category==="draw"?"비기는 수다.":"지는 수다.");return}
    if(win?m.promotion||q.take&&m.captured:g.history({verbose:true}).filter(x=>x.color===S.me).length>=q.hold){bookDone(win?"1–0":"½–½");return}
    uci=await engineMove(fen).catch(()=>j.moves[0].uci);
  }catch(e){
    if(turn===S.turn)restore(m,previous,"테이블베이스에 연결하지 못했습니다. 다시 두세요.",null,false);
    return;
  }
  if(turn!==S.turn)return;
  const reply=g.moves({verbose:true}).find(x=>x.from+x.to===uci.slice(0,4)&&(!x.promotion||x.promotion===uci[4]));
  S.g.move(reply);S.last=reply;play(snd(g,reply));
  const pm=S.pm;S.pm=null;S.busy=false;
  msg(bookMoves());render(reply);
  if(pm)tryMove(pm.from,pm.to,true,false);
}
function judgeQueen(m,previous){
  const q=C.qz[S.qi],g=S.g;
  if(q.goal==="bring"||q.goal==="real"){
    if(g.in_checkmate()){bookDone("1–0");return}
    if(q.goal==="bring"?!bringOk(g,m):!queenScore(g)){restore(m,previous,"");return}
    noteQueenPosition();msg(bookMoves());
    queenReply(q.goal==="bring"?g.moves({verbose:true})[0]:blackQueenReply(g).reply);
    return;
  }
  g.undo();
  const good=q.goal==="knight"?isKnight(m.to,pieceSq(g,"k","b")):driveMoves(g).some(x=>x.m.san===m.san);
  g.move(m);
  if(!good){restore(m,previous,"");return}
  if(q.goal==="knight"||kingRoom(g).length===2){bookDone("");return}
  msg(bookMoves());queenReply(driveReply(g));
}
function queenReply(m){
  S.busy="reply";render();
  later(()=>{
    S.g.move(m);noteQueenPosition();S.last=m;play(snd(S.g,m));
    const pm=S.pm;S.pm=null;S.busy=false;
    msg(bookMoves());render(m);
    if(pm)tryMove(pm.from,pm.to,true,false);
  },380);
}
function reply(line,progress){
  S.busy="reply";render();
  later(()=>{
    const m=S.g.move(line[S.lp]);
    S.busy=false;
    if(!m){S.pm=null;msg("예시 수순을 불러오지 못했어요.","bad");render();return}
    S.lp++;S.last=m;play(snd(S.g,m));
    const pm=S.pm;S.pm=null;
    if(progress(pm))return;
    render(m);
    if(pm&&!tryMove(pm.from,pm.to,true,false))msg("프리무브가 취소됐어요. 수를 두세요.");
  },450);
}
function lessonProgress(pm){
  const line=lessonLine();
  if(S.lp>=line.length){see(S.i+1,false,true,pm);return true}
  if(S.g.turn()!==S.me){reply(line,lessonProgress);return true}
  msg(`${side(S.me)}으로 계속 두세요.`);
  return false;
}
function quizProgress(){
  const q=C.qz[S.qi];
  if(S.g.in_checkmate()||S.lp>=q.line.length){solved(q);return true}
  if(S.g.turn()!==S.me){msg("좋아요. 상대 차례예요.","good");reply(q.line,quizProgress);return true}
  msg("계속 두세요.");
  return false;
}
function showQuizHint(q,hint){
  if(!hint)return;
  $("#lMsg").insertAdjacentHTML("beforeend",'<div class="eacts" style="margin-top:10px"><button id="lShow">정답 보기</button></div>');
  $("#lShow").onclick=()=>{S.ar=[[hint.from,hint.to]];msg(esc(q.why));render()};
}
async function judge(m,previous,before){
  const q=C.qz[S.qi];
  if(bookCourse){judgeBook(m,previous);return}
  if(course){
    if(S.g.in_checkmate()){solved(q,"먼저 체크메이트했어요. 상대에게 다음 차례가 없어요.");return}
    const mates=S.g.moves({verbose:true}).filter(move=>move.san.endsWith("#"));
    if(!mates.length){solved(q,q.feedback?.[m.san]||q.why);return}
    if(!courseReview)courseMistakes.add(S.qi);
    const threat=mates[0];
    const replies=mates.map(move=>move.san).join(", ");
    restore(m,previous,`이 수 뒤에는 ${replies} 메이트예요. 화살표를 보고 다시 두세요.`,threat);
    return;
  }
  if(q.line){
    if(m.san===q.line[S.lp]||S.g.in_checkmate()){S.lp++;quizProgress();return}
    restore(m,previous,"아니에요. 다른 수를 찾아봐요.");
    showQuizHint(q,new Chess(before).move(q.line[S.lp]));return;
  }
  if(q.mate){
    if(S.g.in_checkmate()){solved(q);return}
    const position=new Chess(before),hint=position.moves({verbose:true}).find(move=>move.san.endsWith("#"));
    restore(m,previous,S.g.in_stalemate()?"스테일메이트예요. 비겨요.":"메이트가 아니에요.");
    showQuizHint(q,hint);return;
  }
  S.busy="judge";msg("확인 중…");render();
  const turn=S.turn;
  try{
    const j=await tb(q.fen);
    if(turn!==S.turn)return;
    const good=goodOf(j);
    if(good.some(x=>x.san===m.san)){solved(q);return}
    const result=j.moves.find(x=>x.san===m.san)?.category;
    const why=S.g.in_stalemate()?"스테일메이트예요. 비겨요.":j.category==="win"&&result!=="win"?"이 수로 이기는 자리를 놓쳤어요.":"이 수를 두면 져요.";
    restore(m,previous,why);
    showQuizHint(q,good[0]&&{from:good[0].uci.slice(0,2),to:good[0].uci.slice(2,4)});
  }catch(e){if(turn===S.turn)restore(m,previous,"테이블베이스에 연결하지 못했어요. 다시 두세요.",null,false)}
}
/* 레슨에서 폰이 끝에 닿으면 무엇이 될지 직접 고른다 */
function pickPromotion(from,to,an){
  const box=$("#lpromo");
  box.firstElementChild.innerHTML=[["q","퀸"],["r","룩"],["b","비숍"],["n","나이트"]].map(([t,ko])=>`<button data-t="${t}" aria-label="${ko}"><i class="pc ${S.me}${t}"></i></button>`).join("");
  box.classList.add("on");
  box.onclick=e=>{
    const b=e.target.closest("button");
    box.classList.remove("on");
    if(b)tryMove(from,to,an,true,b.dataset.t);else render();
  };
}
function tryMove(from,to,an,beep=true,piece){
  if(!live())return false;
  /* 킹을 룩 위에 놓아도 캐슬링 */
  const king=S.g.get(from);
  if(king?.type==="k"&&from[0]==="e"&&from[1]===to[1]&&Math.abs(fi(to)-4)>=2){
    const c=(to[0]>"e"?"g":"c")+from[1];
    if(S.g.moves({square:from,verbose:true}).some(m=>m.to===c))to=c;
  }
  const before=S.g.fen(),previous=S.last,expected=S.ph==="see"?lessonLine()[S.lp]:C.qz[S.qi].line?.[S.lp];
  const legal=S.g.moves({square:from,verbose:true}).filter(m=>m.to===to);
  if(bookCourse&&!piece&&legal.some(m=>m.promotion)){S.sel=null;render();pickPromotion(from,to,an);return true}
  const choice=legal.find(m=>piece?m.promotion===piece:m.san===expected)||legal.find(m=>!m.promotion||m.promotion==="q");
  S.sel=null;
  if(!choice){if(beep){if(pinned(S.g,from,to))play("illegal");if(course&&!bookCourse&&!courseReview)courseMistakes.add(S.qi)}render();return false}
  const m=S.g.move(choice);S.last=m;S.ar=[];
  if(S.ph==="see"&&expected&&m.san!==expected){restore(m,previous,"아니에요. 예시 수를 다시 두세요.",new Chess(before).move(expected));return true}
  play(snd(S.g,m));
  render(an?m:null);
  if(S.ph==="quiz"){judge(m,previous,before);return true}
  if(expected){S.lp++;lessonProgress()}
  else{S.busy="advance";later(nextLesson,200)}
  return true;
}

/* 조작 */
function endFloat(){if(floatEl){floatEl.remove();floatEl=null}if(hov){const o=sqEl(hov);if(o)o.classList.remove("hov");hov=null}document.body.classList.remove("grabbing")}
function submit(from,to,animate){
  if(waiting()){
    const p=S.g.get(from);
    if(p?.color===S.me&&premoveShape(p,from,to)){
      S.pm={from,to};S.sel=null;play("premove");
    }
    render();return;
  }
  tryMove(from,to,animate);
}
bEl.addEventListener("contextmenu",e=>e.preventDefault());
bEl.addEventListener("pointerdown",e=>{
  const s=sqAt(e.clientX,e.clientY);
  if(!s||drag||rdrag||![0,2].includes(e.button))return;
  e.preventDefault();
  try{bEl.setPointerCapture(e.pointerId)}catch(_){}
  if(e.button===2||(e.ctrlKey&&/Mac/i.test(navigator.platform))){
    S.pm=S.sel=null;rdrag={from:s,id:e.pointerId,k:modK(e)};render();return;
  }
  marks.clear();circles.clear();
  if(!live()&&!waiting()){render();return}
  const p=S.g.get(s);
  if(S.sel&&S.sel!==s&&(p?.color!==S.me||live()&&p.type==="r"&&S.g.get(S.sel)?.type==="k"&&S.g.moves({square:S.sel,verbose:true}).some(m=>m.flags.includes(s[0]==="h"?"k":"q")&&s[1]===m.to[1]&&"ah".includes(s[0])))){submit(S.sel,s,true);return}
  if(waiting())S.pm=null;
  if(p?.color!==S.me){S.sel=null;render();return}
  const was=S.sel===s,w=bEl.getBoundingClientRect().width/8;
  S.sel=s;
  drag={from:s,id:e.pointerId,was,x0:e.clientX,y0:e.clientY,moved:false,w};
  floatEl=document.createElement("i");floatEl.className=`pc ${p.color}${p.type} float`;floatEl.style.width=floatEl.style.height=w+"px";document.body.appendChild(floatEl);
  floatEl.style.transform=`translate(${e.clientX-w/2}px,${e.clientY-w/2}px)`;document.body.classList.add("grabbing");render();
});
addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;floatEl.style.transform=`translate(${e.clientX-drag.w/2}px,${e.clientY-drag.w/2}px)`;if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>3)drag.moved=true;
  const t=sqAt(e.clientX,e.clientY);if(t!==hov){if(hov){const o=sqEl(hov);if(o)o.classList.remove("hov")}hov=t;if(t&&t!==drag.from){const n=sqEl(t);if(n)n.classList.add("hov")}}});
addEventListener("pointerup",e=>{
  const to=sqAt(e.clientX,e.clientY);
  if(rdrag?.id===e.pointerId){
    const {from,k}=rdrag,[arrow,circle]=COLS[k];rdrag=null;
    if(to===from){if(circles.get(to)===circle)circles.delete(to);else circles.set(to,circle)}
    else if(to){const key=from+to;if(marks.get(key)?.[2]===arrow)marks.delete(key);else marks.set(key,[from,to,arrow])}
    render();return;
  }
  if(drag?.id!==e.pointerId)return;
  const d=drag;drag=null;endFloat();
  if(to&&to!==d.from){submit(d.from,to,false);return}
  if(to===d.from&&d.was&&!d.moved)S.sel=null;render();
});
bEl.addEventListener("pointercancel",e=>{
  if(rdrag?.id===e.pointerId)rdrag=null;
  if(drag?.id===e.pointerId){drag=null;S.sel=null;endFloat();render()}
});
$("#lPrev").onclick=()=>{if(bookCourse&&bookEnded())bookPage(playCourse?0:S.qi);else if(S.ph==="quiz"){if(S.qi>0)quiz(S.qi-1);else if(!course)see(ST.length-1)}else see(S.i-1)};
$("#lNext").onclick=()=>{if(S.ph==="see")nextLesson();else if(bookCourse){if(counting)bookHold();else bookNext()}else if(course&&S.busy==="advance"&&!S.done)advanceQuiz()};
$("#bookHint").onclick=async()=>{
  if(!live())return;
  const fen=S.g.fen();
  if(["win","hold"].includes(C.qz[S.qi].goal)&&!tbc.has(tbKey(fen))){
    try{await tb(fen)}catch(e){msg("테이블베이스에 연결하지 못했습니다.","bad");return}
    if(fen!==S.g.fen()||!live())return;
  }
  hint.level=hint.fen===fen?Math.min(hint.level+1,2):1;hint.fen=fen;
  render();
};
addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("input,textarea"))return;
  if(bookCourse&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();if(e.key==="ArrowRight"&&bookEnded())return;if(e.key==="ArrowRight"&&counting)bookHold();$(e.key==="ArrowRight"?"#lNext":"#lPrev").click();return}
  if(e.key==="ArrowRight"&&S.ph==="see"){e.preventDefault();$("#lNext").click()}
  else if(e.key==="ArrowLeft"&&S.ph==="see"){e.preventDefault();if(S.i>0)see(S.i-1)}
  else if(e.key==="Escape"&&S.pm){S.pm=S.sel=null;render()}});
$("#lH1").textContent=C.ko;document.title=C.ko+" - 한 수";$("#lName").textContent=C.ko;$("#lGrp").textContent=course?"학습 예제":GRP[C.grp];
if(course)quiz(0);else see(0);
})();
