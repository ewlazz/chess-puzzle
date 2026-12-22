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
window.FAMOUS_GAMES=[GAME_OPERA,GAME_IMMORTAL,GAME_EVERGREEN,GAME_CAPABLANCA];
}
