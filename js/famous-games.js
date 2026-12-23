"use strict";
/* 명국 따라 두기: 유명한 판을 첫 수부터 따라가고, 중요한 자리에서 직접 둔다. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   직접 두는 수는 실제로 둔 수이고, Stockfish로 다른 수보다 분명히 나은 자리만 골랐다. */
{
const GAME_OPERA={
  id:"game-opera",
  ko:"모피의 오페라 게임",
  pic:{fen:"4kb1r/p2n1ppp/4q3/4p1B1/8/8/8/3R4 w k - 0 1",at:"d8",ar:[["g5","d8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["e4","e5","Nf3","d6","d4","Bg4"],text:["1858년 파리의 오페라 극장, 모피 대 브라운슈바이크 공작과 이수아르 백작.","흑은 두 사람이 상의하면서 한 팀으로 뒀다."]},
    {fen:"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq - 1 4",pre:["dxe5","Bxf3"],goal:"line",line:["Qxf3"],end:"",text:["e5 폰을 바로 되잡으면 퀸이 바뀌고 폰을 하나 잃는다. 그래서 비숍부터 내줬다."],q:"비숍을 잡으세요."},
    {fen:"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq - 0 5",pre:["dxe5","Bc4","Nf6"],goal:"line",line:["Qb3"],hit:[["b3","f7"],["b3","b7"]],end:"",text:["방금 막은 f7 말고도 약한 곳이 하나 더 있다."],q:"두 곳을 한꺼번에 노리세요."},
    {fen:"rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/1Q6/PPP2PPP/RNB1K2R b KQkq - 3 7",pre:["Qe7","Nc3","c6","Bg5","b5"],text:["b7을 잡으면 흑이 Qb4+로 퀸을 바꾼다. 모피는 폰을 두고 기물부터 꺼냈다.[1]","흑은 퀸이 f8 비숍을 막고 있다. 그런데 또 폰을 밀었다."],tip:"엔진은 그냥 b7을 잡는 것도 좋다고 본다."},
    {fen:"rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10",goal:"line",line:["Nxb5","cxb5","Bxb5+"],hit:[["b5","e8"]],end:"",text:["비숍이 물러나면 흑도 숨을 돌린다."],q:"나이트를 희생하세요."},
    {fen:"rn2kb1r/p3qppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/R3K2R b KQkq - 0 11",pre:"Nbd7",goal:"line",line:["O-O-O"],end:"",text:["d7 나이트는 묶였다. 한 번 더 공격한다."],q:"한 수로 킹을 숨기고 룩을 꺼내세요."},
    {fen:"r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R b kq - 2 12",pre:"Rd8",goal:"line",line:["Rxd7","Rxd7","Rd1"],hit:[["d1","d7"]],end:"",text:["룩 하나를 희생하면 남은 룩이 그 자리로 온다. 흑은 h8 룩을 데려올 수가 없다."],q:"d7을 계속 공격하세요."},
    {fen:"4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 b k - 1 14",pre:"Qe6",goal:"line",line:["Bxd7+","Nxd7","Qb8+","Nxb8","Rd8#"],end:"1–0",text:["흑 킹은 아직 한 번도 못 움직였다. f8 비숍과 h8 룩도 그대로다."],q:"메이트까지 두세요."}
  ]
};
const GAME_IMMORTAL={
  id:"game-immortal",
  ko:"안데르센의 불멸의 게임",
  pic:{fen:"r1bk3r/p2pBpNp/n4n2/1p1NP2P/8/8/8/8 b - - 0 1",at:"d8",ar:[["e7","d8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["e4","e5","f4","exf4","Bc4","Qh4+","Kf1"],text:["1851년 런던, 안데르센 대 키제리츠키.","큰 대회가 열리던 때에 쉬면서 둔 판인데 대회에서 둔 판보다 더 유명해졌다. f폰을 주고 시작하는 킹스 갬빗이다."]},
    {fen:"rnb1kbnr/pppp1ppp/8/8/2B1Pp1q/8/PPPP2PP/RNBQ1KNR b kq - 3 4",pre:["b5","Bxb5","Nf6","Nf3","Qh6","d3","Nh5"],ar:[["h5","g3"]],text:["흑도 폰을 하나 줬다. 이제 Ng3+로 킹과 룩을 노린다."]},
    {fen:"rnb1kb1r/p1pp1ppp/7q/1B5n/4Pp2/3P1N2/PPP3PP/RNBQ1K1R w kq - 1 8",pre:["Nh4","Qg5"],ar:[["g5","h4"],["g5","b5"]],goal:"line",line:["Nf5"],end:"",text:["흑 퀸이 h4 나이트와 b5 비숍을 한꺼번에 노린다."],q:"한 수로 둘 다 지키세요."},
    {fen:"rnb1kb1r/p1pp1ppp/8/1B3Nqn/4Pp2/3P4/PPP3PP/RNBQ1K1R b kq - 4 9",pre:["c6","g4","Nf6","Rg1","cxb5"],text:["비숍이 공격받아도 안 구했다. 그동안 흑 퀸이 갈 칸이 줄었다."]},
    {fen:"rnb1kb1r/p2p1ppp/5n2/1p3Nq1/4PpP1/3P4/PPP4P/RNBQ1KR1 w kq - 0 12",goal:"line",line:["h4","Qg6","h5","Qg5","Qf3"],hit:[["h4","g5"]],end:"",text:["비숍 값으로 퀸을 노린다."],q:"퀸을 가두세요."},
    {fen:"rnb1kb1r/p2p1ppp/5n2/1p3NqP/4PpP1/3P1Q2/PPP5/RNB2KR1 b kq - 2 14",pre:["Ng8","Bxf4","Qf6"],goal:"line",line:["Nc3"],hit:[["c3","d5"]],end:"",text:["나이트가 g8로 돌아가서 퀸은 살았다. 대신 흑은 나와 있는 기물이 퀸뿐이다."],q:"나이트를 꺼내세요."},
    {fen:"rnb1kbnr/p2p1ppp/5q2/1p3N1P/4PBP1/2NP1Q2/PPP5/R4KR1 b kq - 2 16",pre:["Bc5","Nd5","Qxb2","Bd6","Bxg1"],ar:[["b2","a1"]],text:["흑 퀸과 비숍이 룩 두 개를 노렸다. 안데르센은 룩을 지키지 않고 비숍을 d6에 뒀다.[1]"],tip:"엔진으로 보면 최선은 아니다. 흑이 비숍 대신 퀸으로 a1을 먼저 잡고 b2로 돌아왔으면 비슷했다."},
    {fen:"rnb1k1nr/p2p1ppp/3B4/1p1N1N1P/4P1P1/3P1Q2/PqP5/R4Kb1 w kq - 0 19",pre:["e5","Qxa1+","Ke2","Na6"],ar:[["a1","g7"]],text:["e5 폰이 a1에서 g7로 가는 대각선을 막았다. 흑 퀸은 구석에서 돌아오지 못한다.","백은 비숍 하나와 룩 두 개를 내줬다."]},
    {fen:"r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q5b1 w kq - 2 21",goal:"line",line:["Nxg7+","Kd8","Qf6+","Nxf6","Be7#"],end:"1–0",text:["흑은 기물이 훨씬 많은데 킹 옆에서 싸우는 기물이 없다.[1]"],tip:"메이트까지 실제로 뒀는지는 확실하지 않다.",q:"3수 메이트하세요."}
  ]
};
const GAME_EVERGREEN={
  id:"game-evergreen",
  ko:"안데르센의 상록수 게임",
  pic:{fen:"1r3kr1/pbpBBp1p/1b3P2/8/8/8/8/8 b - - 0 1",at:"d8",ar:[["e7","f8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["e4","e5","Nf3","Nc6","Bc4","Bc5","b4"],text:["1852년, 안데르센 대 뒤프렌.[1]","b폰을 주고 시작하는 에반스 갬빗이다."],tip:"슈타이니츠가 안데르센의 월계관에 있는 상록수라고 불러서 상록수 게임이 됐다."},
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b KQkq - 0 4",pre:["Bxb4","c3","Ba5","d4","exd4","O-O","d3"],text:["비숍을 쫓으면서 c3과 d4를 뒀다. 폰은 모자라지만 킹은 벌써 숨었다."]},
    {fen:"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2Pp1N2/P4PPP/RNBQ1RK1 w kq - 0 8",pre:["Qb3","Qf6","e5","Qg6","Re1","Nge7","Ba3"],ar:[["a3","f8"],["e1","e8"]],text:["비숍과 룩이 흑 킹 쪽을 본다. 흑이 여기서 캐슬링했으면 괜찮았다."]},
    {fen:"r1b1k2r/ppppnppp/2n3q1/b3P3/2B5/BQPp1N2/P4PPP/RN2R1K1 b kq - 4 11",pre:["b5","Qxb5","Rb8"],ar:[["b8","b5"]],goal:"line",line:["Qa4"],end:"",text:["흑은 캐슬링 대신 폰을 주고 룩을 꺼냈다."],q:"퀸을 피하세요."},
    {fen:"1rb1k2r/p1ppnppp/2n3q1/b3P3/Q1B5/B1Pp1N2/P4PPP/RN2R1K1 b k - 2 13",pre:["Bb6","Nbd2","Bb7","Ne4","Qf5","Bxd3","Qh5"],text:["흑 퀸은 벌써 네 번 움직였다. 킹은 아직 e8에 있다."]},
    {fen:"1r2k2r/pbppnppp/1bn5/4P2q/Q3N3/B1PB1N2/P4PPP/R3R1K1 w k - 1 17",pre:["Nf6+","gxf6"],goal:"line",line:["exf6"],hit:[["e1","e7"]],end:"",text:["나이트를 희생해서 e줄을 연다.[1]"],tip:"엔진은 나이트를 희생하지 않고 Rad1을 두는 편이 더 낫다고 본다.",q:"e줄을 여세요."},
    {fen:"1r2k2r/pbppnp1p/1bn2P2/7q/Q7/B1PB1N2/P4PPP/R3R1K1 b k - 0 18",pre:["Rg8","Rad1","Qxf3"],ar:[["f3","g2"],["g8","g2"]],text:["f3 나이트가 공격받는데 룩을 d1에 뒀다.[1]","흑은 나이트를 잡고 g2 메이트를 노린다."],tip:"엔진으로 보면 최선은 아니다. 흑이 여기서 Bd4나 Qh3을 뒀으면 비길 수 있었다."},
    {fen:"1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20",ar:[["f3","g2"]],goal:"line",line:["Rxe7+"],hit:[["e7","e8"]],end:"",text:["백이 한 수라도 쉬면 진다."],q:"공격을 시작하세요."},
    {fen:"1r2k1r1/pbppRp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3R2K1 b - - 0 20",pre:"Nxe7",goal:"line",line:["Qxd7+","Kxd7","Bf5+","Ke8","Bd7+","Kf8","Bxe7#"],end:"1–0",text:["Kd8로 피했으면 더 버틸 수 있었다. 나이트로 잡으면 메이트다.","더블 체크를 받으면 킹이 움직여야 한다."],q:"4수 메이트하세요."}
  ]
};
const GAME_CAPABLANCA={
  id:"game-capablanca",
  ko:"카파블랑카의 엔드게임",
  pic:{fen:"6r1/R3bk2/4p3/3pPp1p/1PpPbPr1/6B1/1P3KNP/6R1 b - - 1 37",at:"e4",ar:[["e4","g2"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["d4","Nf6","Nf3","d5","c4","c6"],text:["1916년 뉴욕, 야노프스키 대 카파블랑카. 카파블랑카가 흑이다.","퀸이 6수 만에 없어지고 나머지는 다 엔드게임이다."]},
    {fen:"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 4",pre:["Nc3","Bf5","Qb3","Qb6","Qxb6","axb6"],ar:[["a8","a2"]],text:["흑은 b폰이 겹쳤다. 대신 a줄이 열렸다."]},
    {fen:"rn2kb1r/1p2pppp/1pp2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1B1KB1R w KQkq - 0 7",pre:["cxd5","Nxd5","Nxd5","cxd5","e3","Nc6","Bd2","Bd7"],ar:[["b6","b5"],["b5","c4"]],text:["잘 나와 있던 비숍을 d7으로 물렸다.","b폰을 b5로 밀고, 그 폰이 지켜주는 c4에 나이트를 보내려는 것이다. 겹친 폰이 쓸모가 생겼다."]},
    {fen:"r3kb1r/1p1bpppp/1pn5/3p4/3P4/4PN2/PP1B1PPP/R3KB1R w KQkq - 3 11",pre:["Be2","e6","O-O","Bd6","Rfc1","Ke7","Bc3","Rhc8","a3"],text:["백은 캐슬링했고 흑은 안 했다. 퀸이 없으면 킹은 가운데가 좋다."]},
    {fen:"r1r5/1p1bkppp/1pnbp3/3p4/3P4/P1B1PN2/1P2BPPP/R1R3K1 b - - 0 15",pre:["Na5","Nd2","f5","g3","b5","f3","Nc4"],ar:[["b5","c4"],["c4","b2"]],text:["계획대로 나이트가 c4에 왔다. f5는 백이 e4로 풀고 나오는 것을 늦춘다."]},
    {fen:"r1r5/1p1bk1pp/3bp3/1p1p1p2/2nP4/P1B1PPP1/1P1NB2P/R1R3K1 w - - 1 19",pre:["Bxc4","bxc4","e4","Kf7","e5","Be7","f4","b5"],text:["백이 나이트를 잡으면서 겹친 폰이 풀렸다.","가운데가 닫혔다. 이제 양쪽 끝에서 싸운다."]},
    {fen:"r1r5/3bbkpp/4p3/1p1pPp2/2pP1P2/P1B3P1/1P1N3P/R1R3K1 w - - 0 23",pre:["Kf2","Ra4","Ke3","Rca8","Rab1","h6","Nf3","g5"],ar:[["a4","a3"]],text:["룩 두 개로 a줄을 누르면 백 기물은 거기를 지켜야 한다. 그때 반대쪽을 연다."]},
    {fen:"r7/3bbk2/4p2p/1p1pPpp1/r1pP1P2/P1B1KNP1/1P5P/1RR5 w - - 0 27",pre:["Ne1","Rg8","Kf3","gxf4","gxf4","Raa8","Ng2","Rg4"],text:["g줄이 열리자 룩이 옮겨 온다."]},
    {fen:"r7/3bbk2/4p2p/1p1pPp2/2pP1Pr1/P1B2K2/1P4NP/1RR5 w - - 3 31",pre:["Rg1","Rag8","Be1","b4","axb4","Ba4","Ra1"],goal:"line",line:["Bc2"],hit:[["c2","e4"]],end:"",text:["d7에 묻혀 있던 비숍이 폰을 하나 주고 나왔다. 갈 곳은 e4다."],q:"비숍을 보내세요."},
    {fen:"6r1/4bk2/4p2p/3pPp2/1PpP1Pr1/5K2/1Pb3NP/R3B1R1 w - - 3 35",pre:["Bg3","Be4+","Kf2","h5","Ra7"],ar:[["a7","e7"]],goal:"line",line:["Bxg2"],hit:[["g4","g2"]],end:"",text:["e4 비숍은 아주 좋은 자리에 있다. 그래도 필요하면 바꾼다. g줄을 막고 있는 건 g2 나이트다."],q:"g줄에서 막는 기물을 없애세요."},
    {fen:"6r1/R3bk2/4p3/3pPp1p/1PpP1Pr1/6B1/1P3KbP/6R1 w - - 0 38",pre:"Rxg2",goal:"line",line:["h4","Bxh4","Rxg2+"],hit:[["h4","g3"]],end:"",text:["백 룩을 지키는 건 킹뿐이고, g3 비숍이 그 앞을 막고 있다."],q:"비숍을 쫓아내세요."},
    {fen:"6r1/R3bk2/4p3/3pPp2/1PpP1P1B/8/1P3KrP/8 w - - 0 40",pre:"Kf3",goal:"line",line:["Rxh2"],end:"",text:["백은 킹으로 룩을 잡을 수 없다. g8 룩이 지키고 있다."],q:"h2 폰을 잡으세요."},
    {fen:"6r1/R3bk2/4p3/3pPp2/1PpP1P1B/5K2/1P5r/8 w - - 0 41",pre:["Bxe7","Rh3+","Kf2","Rb3","Bg5+","Kg6","Re7","Rxb2+"],text:["백은 비숍과 룩, 흑은 룩 두 개다. 백 폰도 하나씩 떨어진다."]},
    {fen:"6r1/4R3/4p1k1/3pPpB1/1PpP1P2/8/1r3K2/8 w - - 0 45",pre:"Kf3",goal:"line",line:["Ra8"],hit:[["a8","a3"]],end:"0–1",text:["g8 룩이 처음 눌렀던 a줄로 돌아가면 끝난다. 백은 한 수 더 두고 기권했다."],q:"룩을 a줄로 옮기세요."}
  ]
};
const GAME_LABOURDONNAIS={
  id:"game-labourdonnais",
  ko:"라부르도네의 폰 세 개",
  pic:{fen:"3b2rk/3P2pp/8/p7/8/2Q5/PP1pppPP/3R3K w - - 0 38",at:"c4",ar:[["e2","d1"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["e4","c5","Nf3","Nc6","d4","cxd4","Nxd4","e5"],text:["1834년 런던, 맥도널 대 라부르도네. 라부르도네가 흑이다.","두 사람이 그해에 계속 이어서 둔 판 중에서 62번째다."]},
    {fen:"r1bqkbnr/pp1p1ppp/2n5/4p3/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 5",pre:["Nxc6","bxc6","Bc4","Nf6","Bg5","Be7","Qe2","d5"],text:["나이트를 바꿔 주자 흑의 가운데 폰이 두꺼워졌다."]},
    {fen:"r1bqk2r/p3bppp/2p2n2/3pp1B1/2B1P3/8/PPP1QPPP/RN2K2R w KQkq - 0 9",pre:["Bxf6","Bxf6","Bb3","O-O","O-O","a5","exd5","cxd5","Rd1","d4"],text:["흑 폰이 d4와 e5에서 가운데를 차지했다. 뒤에서 룩이 밀어주면 앞으로 간다."]},
    {fen:"r1bq1rk1/5ppp/5b2/p3p3/3p4/1B6/PPP1QPPP/RN1R2K1 w - - 0 14",pre:["c4","Qb6","Bc2","Bb7","Nd2","Rae8"],ar:[["e8","e5"],["f8","f7"]],text:["백이 c4를 두면서 d4가 통과폰이 됐다. 흑은 룩을 e8에 뒀다. f8 룩은 f폰을 밀려고 남겨뒀다."]},
    {fen:"4rrk1/1b3ppp/1q3b2/p3p3/2Pp4/8/PPBNQPPP/R2R2K1 w - - 5 17",pre:["Ne4","Bd8","c5","Qc6","f3","Be7","Rac1","f5"],text:["백도 c폰이 통과폰이다. 누가 먼저 미는지의 싸움이다."]},
    {fen:"4rrk1/1b2b1pp/2q5/p1P1pp2/3pN3/5P2/PPB1Q1PP/2RR2K1 w - - 0 21",pre:["Qc4+","Kh8","Ba4"],goal:"line",line:["Qh6","Bxe8","fxe4"],hit:[["h6","e3"]],end:"",text:["백 비숍이 퀸을 공격하면서 e8 룩까지 노린다. 룩은 내줘도 된다."],q:"퀸을 킹 쪽으로 보내세요."},
    {fen:"4Br1k/1b2b1pp/7q/p1P1p3/2Qpp3/5P2/PP4PP/2RR2K1 w - - 0 24",pre:["c6","exf3","Rc2","Qe3+","Kh1","Bc8","Bd7","f2"],text:["흑은 룩을 나이트와 바꿨고 대신 폰 세 개가 다 앞으로 나왔다.[1]"],tip:"체크했을 때 백이 Kh1 말고 Rf2를 뒀으면 비슷했다."},
    {fen:"2b2r1k/3Bb1pp/2P5/p3p3/2Qp4/4q3/PPR2pPP/3R3K w - - 0 28",pre:"Rf1",goal:"line",line:["d3"],hit:[["d3","c2"]],end:"",text:["지금 d7 비숍을 잡으면 백 c폰이 d7로 온다."],q:"폰을 미세요."},
    {fen:"2b2r1k/3Bb1pp/2P5/p3p3/2Q5/3pq3/PPR2pPP/5R1K w - - 0 29",pre:["Rc3","Bxd7","cxd7"],goal:"line",line:["e4"],end:"",text:["d3 폰이 공격받고 있다."],q:"폰을 폰으로 지키세요."},
    {fen:"5r1k/3Pb1pp/8/p7/2Q1p3/2Rpq3/PP3pPP/5R1K w - - 0 31",pre:["Qc8","Bd8","Qc4"],goal:"line",line:["Qe1","Rc1","d2"],hit:[["d2","c1"]],end:"",text:["백도 d7까지 갔는데 비숍 하나에 막혔다. 흑 폰은 아무도 못 막는다."],q:"퀸으로 폰이 갈 길을 여세요."},
    {fen:"3b1r1k/3P2pp/8/p7/2Q1p3/8/PP1p1pPP/2R1qR1K w - - 0 34",pre:["Qc5","Rg8","Rd1"],goal:"line",line:["e3"],end:"",text:["Rg8은 Qxf8+를 피한 수다."],q:"폰 세 개를 모으세요."},
    {fen:"3b2rk/3P2pp/8/p1Q5/8/4p3/PP1p1pPP/3RqR1K w - - 0 36",pre:["Qc3","Qxd1","Rxd1"],goal:"line",line:["e2"],hit:[["e2","d1"]],end:"0–1",text:["퀸을 희생했다. 백은 퀸과 룩이 다 있는데도 폰을 못 막는다."],q:"이기는 수를 두세요."}
  ]
};
const GAME_RUBINSTEIN={
  id:"game-rubinstein",
  ko:"루빈스타인의 폰 엔드게임",
  pic:{fen:"8/p7/8/1p2p3/1P2P3/P5pk/5P1P/6K1 w - - 0 38",at:"e4",ar:[["g3","h2"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["d4","d5","Nf3","c5","c4","dxc4","dxc5","Qxd1+","Kxd1"],text:["1909년 상트페테르부르크, 콘 대 루빈스타인. 루빈스타인이 흑이다."]},
    {fen:"rnb1kbnr/pp2pppp/8/2P5/2p5/5N2/PP2PPPP/RNBK1B1R b kq - 0 5",pre:["Nc6","e3","Bg4","Bxc4","e6","a3","Bxc5","b4","Bd6","Bb2","Nf6","Nd2","Ke7"],text:["퀸이 없으니까 킹은 캐슬링하지 않고 e7에 둔다. 룩 두 개도 바로 이어진다."]},
    {fen:"r6r/pp2kppp/2nbpn2/8/1PB3b1/P3PN2/1B1N1PPP/R2K3R w - - 5 12",pre:["Ke2","Be5","Bxe5","Nxe5","Rhc1","Rac8","Bb3","Rhd8","Nc4","Nxc4","Rxc4","Rxc4","Bxc4"],text:["기물이 하나씩 바뀐다. 아직은 똑같다."]},
    {fen:"3r4/pp2kppp/4pn2/8/1PB3b1/P3PN2/4KPPP/R7 b - - 0 18",pre:["Ne4","Ke1","Bxf3","gxf3"],text:["비숍을 나이트와 바꿔서 백 폰을 f줄에 겹쳤다. 이제 h2 폰을 지켜줄 폰이 없다.","기물이 줄어들수록 이런 약점이 커진다."]},
    {fen:"3r4/pp2kppp/4p3/8/1PB1n3/P3PP2/5P1P/R3K3 b - - 0 20",pre:["Nd6","Be2","Rc8","Kd2","Nc4+","Bxc4","Rxc4","Rc1"],goal:"line",line:["Rxc1"],end:"",text:["백이 룩을 바꾸자고 했다.[1]"],tip:"이 수가 진 원인이다. 룩을 남겨뒀으면 백도 버틸 수 있었다.",q:"이기는 엔드게임으로 가세요."},
    {fen:"8/pp2kppp/4p3/8/1P6/P3PP2/3K1P1P/2r5 w - - 0 25",pre:"Kxc1",goal:"line",line:["Kf6","Kd2","Kg5","Ke2","Kh4","Kf1","Kh3"],hit:[["h3","h2"]],end:"",text:["백은 h2 폰을 킹으로만 지킬 수 있다."],q:"킹으로 h2 폰을 공격하세요."},
    {fen:"8/pp3ppp/4p3/8/1P6/P3PP1k/5P1P/5K2 w - - 7 29",pre:["Kg1","e5","Kh1"],goal:"line",line:["b5"],end:"",text:["백 킹은 이제 g1과 h1만 왔다 갔다 한다. 백한테 남은 건 a4로 퀸사이드를 푸는 것이다."],q:"퀸사이드를 먼저 잠그세요."},
    {fen:"8/p4ppp/8/1p2p3/1P6/P3PP1k/5P1P/7K w - - 0 31",pre:["Kg1","f5","Kh1","g5","Kg1","h5","Kh1","g4"],text:["급할 게 없으니까 폰을 다 데려온다. h2 폰은 공격하는 폰이 하나 더 오면 떨어진다."]},
    {fen:"8/p7/8/1p2pp1p/1P4p1/P3PP1k/5P1P/7K w - - 0 35",pre:["e4","fxe4","fxe4"],goal:"line",line:["h4","Kg1","g3","hxg3","hxg3"],end:"0–1",text:["h2 폰은 혼자서 킹사이드를 막고 있다."],q:"폰 두 개를 밀어서 h2 폰을 없애세요."},
    {fen:"8/p7/8/1p2p3/1P2P3/P5pk/5P2/6K1 w - - 0 39",pre:["fxg3","Kxg3","Kf1","Kf3","Ke1","Kxe4"],ar:[["e4","d3"]],text:["백은 여기까지 안 두고 기권했다. g3에서 바꾸고 나면 e4 폰이 떨어지고 흑 e폰은 통과폰이다."]}
  ]
};
const GAME_NIMZOWITSCH={
  id:"game-nimzowitsch",
  ko:"님조비치의 추크추방 게임",
  pic:{fen:"6k1/3q2p1/p2bp2p/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK w - - 0 26",at:"e5",ar:[["f5","f3"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["d4","Nf6","c4","e6","Nf3","b6","g3","Bb7","Bg2","Be7","Nc3","O-O"],text:["1923년 코펜하겐, 제미슈 대 님조비치. 님조비치가 흑이다."]},
    {fen:"rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R w KQ - 5 7",pre:["O-O","d5","Ne5","c6","cxd5","cxd5","Bf4","a6","Rc1","b5"],ar:[["b5","c4"]],text:["흑은 폰을 b5까지 밀었다. c4가 기물을 둘 수 있는 자리가 됐고, 폰은 b4로 더 갈 수 있다."]},
    {fen:"rn1q1rk1/1b2bppp/p3pn2/1p1pN3/3P1B2/2N3P1/PP2PPBP/2RQ1RK1 w - - 0 12",pre:["Qb3","Nc6","Nxc6","Bxc6","h3","Qd7","Kh2","Nh5"],ar:[["f7","f5"]],text:["백은 제일 좋은 기물이던 e5 나이트를 바꿨다. 그리고 h3과 Kh2로 두 수를 썼다.","흑은 나이트를 비켜서 f폰을 민다."]},
    {fen:"r4rk1/3qbppp/p1b1p3/1p1p3n/3P1B2/1QN3PP/PP2PPBK/2R2R2 w - - 3 16",pre:["Bd2","f5","Qd1"],goal:"line",line:["b4"],hit:[["b4","c3"]],end:"",text:["c3 나이트는 살 수 있는 칸이 b1밖에 없다."],q:"나이트를 쫓아내세요."},
    {fen:"r4rk1/3qb1pp/p1b1p3/3p1p1n/1p1P4/2N3PP/PP1BPPBK/2RQ1R2 w - - 0 18",pre:["Nb1","Bb5","Rg1","Bd6","e4"],ar:[["d1","h5"]],goal:"line",line:["fxe4","Qxh5","Rxf2"],hit:[["f2","g2"],["f2","d2"]],end:"",text:["백은 e폰을 밀어서 h5 나이트를 노린다. 흑은 나이트를 지키지 않아도 된다."],q:"나이트를 희생하고 f줄을 여세요."},
    {fen:"r5k1/3q2pp/p2bp3/1b1p3Q/1p1Pp3/6PP/PP1B1rBK/1NR3R1 w - - 0 22",pre:["Qg5","Raf8","Kh1","R8f5","Qe3","Bd3"],text:["흑은 나이트 값으로 폰 두 개를 받았다. 룩 두 개와 비숍 두 개는 백 진영을 다 누르고 있다."]},
    {fen:"6k1/3q2pp/p2bp3/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1NR3RK w - - 6 25",pre:["Rce1","h6"],text:["여기서 백이 기권했다.","백은 기물이 거의 다 남았는데 둘 수가 없다. 움직이면 뭔가를 잃는다. 추크추방이다.[1]"],tip:"백이 한 수 쉴 수 있어도 흑은 R5f3으로 퀸을 잡는다. 그래서 진짜 추크추방은 아니라는 사람도 있다."},
    {fen:"6k1/3q2p1/p2bp2p/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK w - - 0 26",pre:"Kh2",goal:"line",line:["R5f3"],hit:[["f3","e3"]],end:"0–1",text:["백이 기권하지 않고 킹을 움직였다고 하자."],q:"퀸을 잡으러 가세요."}
  ]
};
const GAME_FISCHER={
  id:"game-fischer",
  ko:"피셔의 비숍 엔드게임",
  pic:{fen:"3kB3/4n3/Kp4p1/p1p2p1p/P4P1P/2P3P1/1P6/8 w - - 34 62",at:"d8",ar:[["e8","g6"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["e4","c5","Nf3","Nc6","d4","cxd4","Nxd4","Qc7","Nc3","e6","g3","a6"],text:["1971년 밴쿠버, 피셔 대 타이마노프. 세계선수권 후보자 대회 8강 4국이다.","피셔는 이 매치를 6대 0으로 이겼다."]},
    {fen:"r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R w KQkq - 0 7",pre:["Bg2","Nf6","O-O","Nxd4","Qxd4","Bc5","Bf4","d6","Qd2","h6","Rad1","e5"],text:["흑은 e5로 비숍을 쫓았지만 킹이 아직 가운데에 있다."]},
    {fen:"r1b1k2r/1pq2pp1/p2p1n1p/2b1p3/4PB2/2N3P1/PPPQ1PBP/3R1RK1 w kq - 0 13",pre:["Be3","Bg4","Bxc5","dxc5","f3","Be6","f4","Rd8","Nd5","Bxd5","exd5","e4"],ar:[["d5","d7"]],text:["비숍과 나이트를 바꿨다. 백은 비숍, 흑은 나이트가 남았다."]},
    {fen:"3rk2r/1pq2pp1/p4n1p/2pP4/4pP2/6P1/PPPQ2BP/3R1RK1 w k - 0 19",pre:["Rfe1","Rxd5"],goal:"line",line:["Rxe4+"],hit:[["e4","e8"]],end:"",text:["흑이 d5 폰을 잡았다. e4 폰은 f6 나이트 하나가 지키고 있다."],q:"폰을 되찾으세요."},
    {fen:"4k2r/1pq2pp1/p4n1p/2pr4/4RP2/6P1/PPPQ2BP/3R2K1 b k - 0 20",pre:["Kd8","Qe2","Rxd1+","Qxd1+","Qd7","Qxd7+","Kxd7","Re5","b6","Bf1","a5","Bc4"],ar:[["c4","f7"]],text:["폰은 여섯 개씩 똑같다. 그런데 폰이 양쪽에 다 있어서 멀리 가는 비숍이 나이트보다 좋다.","흑은 a폰과 b폰을 밀어서 b5를 폰으로 지킬 수 없게 됐다."]},
    {fen:"7r/3k1pp1/1p3n1p/p1p1R3/2B2P2/6P1/PPP4P/6K1 b - - 1 26",pre:["Rf8","Kg2","Kd6","Kf3","Nd7","Re3","Nb8","Rd3+","Kc7","c3","Nc6","Re3","Kd6","a4"],ar:[["a4","b5"]],text:["a4로 b5를 굳혔다. 나중에 백 킹이 이 칸으로 들어간다."]},
    {fen:"5r2/5pp1/1pnk3p/p1p5/P1B2P2/2P1RKP1/1P5P/8 b - - 0 33",pre:["Ne7","h3","Nc6","h4","h5","Rd3+","Kc7","Rd5","f5","Rd2","Rf6","Re2","Kd7","Re3","g6"],ar:[["c4","g8"]],text:["룩으로 여기저기 건드리자 흑은 f5, g6, h5에 폰을 뒀다. 전부 비숍이 공격할 수 있는 색이다."]},
    {fen:"8/3k4/1pn2rp1/p1p2p1p/P1B2P1P/2P1RKP1/1P6/8 w - - 0 41",pre:["Bb5","Rd6","Ke2","Kd8"],goal:"line",line:["Rd3","Kc7","Rxd6"],end:"",text:["b5로 들어가려면 흑 룩이 없어야 한다."],q:"룩을 바꾸세요."},
    {fen:"8/2k5/1pnR2p1/pBp2p1p/P4P1P/2P3P1/1P2K3/8 b - - 0 44",pre:["Kxd6","Kd3","Ne7","Be8","Kd5","Bf7+","Kd6","Kc4","Kc6","Be8+","Kb7"],goal:"line",line:["Kb5"],hit:[["b5","b6"]],end:"",text:["g6 폰이 공격받아서 나이트는 e7을 떠나기 어렵다."],q:"킹을 약한 칸으로 보내세요."},
    {fen:"4B3/1k2n3/1p4p1/pKp2p1p/P4P1P/2P3P1/1P6/8 b - - 11 50",pre:"Nc8",goal:"line",bad:{"Bxg6":["Nd6#"]},line:["Bc6+","Kc7","Bd5"],hit:[["d5","f7"]],end:"",text:["흑은 나이트로 b6을 지켰다."],q:"체크한 다음 다시 g6으로 가는 길에 비숍을 두세요."},
    {fen:"2n5/2k5/1p4p1/pKpB1p1p/P4P1P/2P3P1/1P6/8 b - - 15 52",pre:["Ne7","Bf7","Kb7","Bb3","Ka7","Bd1","Kb7"],goal:"line",line:["Bf3+","Kc7","Ka6"],hit:[["a6","b6"]],end:"",text:["비숍은 한 수를 그냥 보낼 수 있는데 나이트는 그게 안 된다. 그래서 흑 킹이 계속 밀린다."],q:"체크하고 킹을 한 칸 더 넣으세요."},
    {fen:"8/2k1n3/Kp4p1/p1p2p1p/P4P1P/2P2BP1/1P6/8 b - - 25 57",pre:["Nc8","Bd5","Ne7","Bc4","Nc6","Bf7","Ne7","Be8"],text:["추크추방이다. 나이트가 움직이면 g6 폰이 잡히고, 킹이 움직이면 b6에서 멀어진다."]},
    {fen:"4B3/2k1n3/Kp4p1/p1p2p1p/P4P1P/2P3P1/1P6/8 b - - 33 61",pre:"Kd8",goal:"line",line:["Bxg6","Nxg6","Kxb6","Kd7","Kxc5"],end:"",text:["흑 킹이 b6에서 멀어졌다."],q:"비숍을 희생하세요."},
    {fen:"8/3k4/6n1/p1K2p1p/P4P1P/2P3P1/1P6/8 b - - 0 64",pre:"Ne7",goal:"line",line:["b4","axb4","cxb4"],end:"",text:["나이트는 줄 끝에 있는 폰을 제일 못 막는다."],q:"통과폰을 만드세요."},
    {fen:"8/3kn3/8/2K2p1p/PP3P1P/6P1/8/8 b - - 0 66",pre:["Nc8","a5","Nd6"],goal:"line",line:["b5","Ne4+","Kb6"],end:"1–0",text:["백은 71수에 b6까지 밀고 이겼다."],q:"폰을 나란히 세우고 킹을 앞에 두세요."}
  ]
};
window.FAMOUS_GAMES=[GAME_OPERA,GAME_IMMORTAL,GAME_EVERGREEN,GAME_LABOURDONNAIS,GAME_RUBINSTEIN,GAME_CAPABLANCA,GAME_NIMZOWITSCH,GAME_FISCHER];
}
