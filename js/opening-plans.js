"use strict";
/* 오프닝 다음 계획 레슨. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   수순이 아니라 중요한 칸, 폰, 기물을 다룬다.
   직접 두는 자리는 Stockfish로 다른 수보다 분명히 나은 수만 골랐다. */
{
const ITALIAN={
  id:"plan-italian",
  ko:"이탈리안 게임",
  pic:{fen:"8/8/8/2b1p3/2B1P3/2PP4/8/8 w - - 0 1",at:"b5",ar:[["d3","d4"]]},
  steps:[],
  qz:[
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:["c3","Nf6","d3","d6","O-O","O-O"],ar:[["d3","d4"],["d6","d5"]],text:["**이탈리안 게임은 d4와 d5를 두고 싸운다.**","백은 c3으로 받쳐두고 d4를 민다. 흑도 준비가 되면 d5를 민다."]},
    {fen:"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7",pre:["Nbd2","a6","Bb3","Ba7","Re1","h6","Nf1","Re8","Ng3"],ar:[["g3","f5"]],cage:["f5"],text:["b1 나이트는 d2, f1을 지나 g3까지 간다. 목표는 f5다.","룩이 먼저 e1로 가야 f1이 빈다."]},
    {fen:"r3qrk1/bppn1ppp/p5b1/3R2B1/8/1BP2QNP/PP3PP1/R5K1 w - - 6 19",goal:"line",line:["Nf5"],hit:[["f5","e7"],["f5","g7"]],end:"+−",text:["d5 룩과 g5 비숍은 자리를 잡았다. g3 나이트만 남았다.[1]"],tip:"1989년 브라토니치 대 크레판.",q:"나이트를 옮기세요."},
    {fen:"r1bq1r1k/bpp1n1pp/p2p3n/4ppB1/P1B1P3/2PP1N1P/1P2RPP1/R2Q1NK1 w - - 2 14",goal:"line",line:["d4"],hit:[["d4","e5"]],end:"+−",text:["흑이 f5로 e4를 공격했다. 백도 중앙에서 받아친다. d4는 c3 폰이 받쳐준다.","d4를 밀면 a7 비숍의 길도 막힌다.[1]"],tip:"2010년 코리 대 나타프.",q:"중앙을 차지하세요."},
    {fen:"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - - 3 7",pre:["a6","a4","Ba7"],ar:[["a7","f2"]],text:["**흑 비숍은 a7에 둔다.** b4나 d4로 쫓을 수 없고 f2는 계속 공격한다.","a6을 먼저 둬야 비숍이 갈 자리가 생긴다."]},
    {fen:"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - - 2 6",pre:["d5","exd5","Nxd5","Re1"],ar:[["e1","e5"],["f3","e5"]],text:["흑이 d5를 일찍 밀면 기물이 나올 길이 열린다. 대신 d폰이 없어서 e5를 받쳐줄 수 없다.","백은 바로 e5를 공격한다."]},
    {fen:"r4rk1/q1p2pp1/1bppbn1p/p7/P2PP3/5N1P/1P3PP1/R1BQRNK1 b - - 2 15",goal:"line",line:["d5"],hit:[["d5","e4"]],end:"",text:["이번에는 백이 먼저 d4를 밀었다. 그대로 두면 백 중앙이 넓다.[1]"],tip:"2024년 왕하오 대 딩리런.",q:"중앙에서 부딪히세요."},
    {fen:"r1bq1r1k/bpp2ppp/p1np3n/4p3/4P3/1BPP1N1P/PP2RPP1/R1BQ1NK1 b - - 2 12",goal:"line",line:["f5"],hit:[["f5","e4"]],end:"",text:["흑에게는 f5도 있다. f줄이 열리면 f8 룩과 a7 비숍이 함께 f2를 공격한다.[1]","f6 나이트가 비켜야 밀 수 있다."],tip:"1986년 슈네이데르 대 베드베리.",q:"킹사이드를 여세요."},
    {fen:"r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - - 0 9",pre:["Be6","Bxe6","fxe6"],cage:["d5","f5"],text:["c4 비숍이 부담스러우면 e6에서 교환을 제안한다.","백이 잡으면 겹폰이 생긴다. 그 폰이 d5와 f5를 막고 f줄도 열린다. 그래서 흑도 나쁘지 않다."]},
    {fen:"rb1q1r1k/1p5p/p5n1/3pp1Np/P7/3PN1RP/1P3PP1/R2Q2K1 b - - 1 23",goal:"line",line:["Nf4"],hit:[["f4","g2"],["f4","d3"]],end:"",text:["백에게 f5가 있으면 흑에게는 f4가 있다.[1]"],tip:"2005년 므르자 대 브루넬로.",q:"나이트를 옮기세요."}
  ]
};
const QUEENS={
  id:"plan-queens",
  ko:"퀸즈 갬빗",
  pic:{fen:"8/8/4p3/3p4/2PP4/8/8/8 w - - 0 1",at:"b7",ar:[["c4","d5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",pre:["c4","e6","Nc3","Nf6","Bg5","Be7","e3","O-O","Nf3"],cage:["e4","c8"],text:["**백은 e4를 밀고 싶고, 흑은 c8 비숍을 꺼내고 싶다.**","c4는 d5를 공격한다. d5 폰이 없어지면 e4가 쉬워진다. 흑은 e6으로 d5를 지켰지만 그 폰이 c8 비숍을 막는다."]},
    {fen:"rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQ - 2 6",pre:["Nbd7","Rc1","c6","Bd3","dxc4","Bxc4"],text:["흑은 f1 비숍이 움직일 때까지 기다렸다가 c4를 잡는다. 백 비숍은 두 번 움직여서 c4에 왔다.","d5를 내줬으니 이제 b5나 c5를 준비한다."]},
    {fen:"r1bq1rk1/3nbpp1/1pp1pn1p/pPPp4/3P1B2/2NBPN2/P4PPP/2RQK2R b K - 0 12",goal:"line",line:["Bb7"],hit:[["b7","c6"]],end:"",text:["**c8 비숍은 보통 b7로 나간다.** 여기서는 공격당한 c6도 지킨다.[1]"],tip:"2006년 모이세옌코 대 즈뱌긴체프.",q:"비숍을 꺼내세요."},
    {fen:"r1bqkb1r/3n1ppp/p4n2/1ppN4/8/4PN2/PP2BPPP/R1BQ1RK1 b kq - 0 10",goal:"line",line:["Bb7"],hit:[["b7","d5"]],end:"",text:["c4를 일찍 잡고 b5를 민 자리다. 비숍은 이번에도 b7이다.[1]"],tip:"2022년 칼슨 대 아로니안. 퀸즈 갬빗 수락.",q:"d5 나이트를 공격하세요."},
    {fen:"rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 0 7",pre:["Ne4","Bxe7","Qxe7","Rc1","c6","Be2","Nxc3","Rxc3"],text:["**자리가 좁으면 교환이 도움이 된다.**","흑은 Ne4로 비숍과 나이트를 한 쌍씩 바꾼다. 남은 기물이 움직일 자리가 생긴다.[1]"],tip:"2010년 토팔로프 대 아난드. 세계 챔피언을 정한 마지막 판이다."},
    {fen:"rnb2rk1/pp2qpp1/2p1p2p/3p4/2PP4/2R1PN2/PP2BPPP/3QK2R b K - 0 11",pre:["dxc4","Bxc4","Nd7","O-O","b6","Bd3","c5"],ar:[["c5","d4"]],text:["c4를 잡고 b6을 둔 다음 c5를 민다. c8 비숍은 b7로 나간다."]},
    {fen:"3r1rk1/p4ppp/1qp1pn2/8/1PPb1B2/8/P1Q1NPPP/3R1RK1 b - - 1 17",goal:"line",line:["e5"],hit:[["e5","f4"]],end:"",text:["c5 말고 e5로 중앙을 칠 수도 있다. d4 비숍을 지키면서 f4 비숍을 쫓는다.[1]"],tip:"2021년 나카무라 대 칼슨.",q:"중앙을 치세요."},
    {fen:"2rq1rk1/pp3ppp/4p3/2bnN3/n1p5/4PQB1/PP2BPPP/2RR2K1 w - - 0 18",goal:"line",line:["e4"],hit:[["e4","d5"]],end:"+−",text:["**d5에 흑 폰이 없으면 e4를 민다.**","중앙을 얻으면서 나이트까지 쫓는다.[1]"],tip:"2020년 칼슨 대 나카무라.",q:"중앙 폰을 미세요."},
    {fen:"r3r1k1/4bp1p/p1q1p1pB/1p5n/1P1P4/P1N5/4QPPP/2RR2K1 w - - 0 22",goal:"line",line:["d5"],hit:[["d5","c6"]],end:"+−",text:["e4 말고 d5를 밀 때도 있다. 흑 d폰이 없으면 백 d폰은 전진할 수 있다.[1]"],tip:"1985년 레르네르 대 도호얀.",q:"폰을 미세요."},
    {fen:"rnbqkbnr/ppp2ppp/8/4p3/2pPP3/8/PP3PPP/RNBQKBNR w KQkq - 0 4",pre:["Nf3","exd4","Bxc4","Bb4+","Nbd2","Nc6","O-O","Nf6","e5"],text:["흑이 c4를 잡자 백은 바로 e4를 밀었다. d4 폰을 내주고 기물을 먼저 꺼냈다.[1]","e5로 f6 나이트를 쫓는다."],tip:"1989년 카스파로프 대 휘브너. 퀸즈 갬빗 수락."},
    {fen:"r1bqk2r/ppp2ppp/2n2n2/4P3/1bBp4/5N2/PP1N1PPP/R1BQ1RK1 b kq - 0 8",goal:"line",line:["Nd5"],hit:[["d5","e3"],["d5","f4"]],end:"",text:["이번에는 흑으로 둔다. e4 폰이 e5로 가면서 d5가 비었다.[1]"],tip:"2009년 아난드 대 도밍게스.",q:"나이트를 피하세요."}
  ]
};
const CARO={
  id:"plan-caro",
  ko:"카로칸",
  pic:{fen:"8/8/2p1p3/3p1b2/3P4/8/8/8 w - - 0 1",at:"c7"},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",pre:["d4","d5","e5","Bf5","Nf3","e6"],text:["**카로칸은 c8 비숍을 먼저 꺼내고 e6을 둔다.**","e6을 먼저 두면 비숍이 갇힌다. c6으로 d5를 받쳤기 때문에 c8 길이 열려 있다."]},
    {fen:"rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5",pre:["Be2","c5"],ar:[["c5","d4"]],text:["백 폰이 e5로 가면 흑은 c5로 d4를 공격한다.","c폰이 두 번 움직여서 한 수 늦다. 대신 비숍이 이미 밖에 있다."]},
    {fen:"rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",pre:["Nc3","e6","g4","Bg6","Nge2","c5","h4","h5"],goal:"line",line:["Nf4"],hit:[["f4","g6"],["f4","h5"]],end:"",text:["밖에 나온 비숍은 쫓길 수 있다. 백은 g4와 h4로 g6 비숍을 몰아간다.[1]"],tip:"1990년 팀만 대 세이라완. 어드밴스 바리에이션.",q:"비숍을 공격하세요."},
    {fen:"rn1qkb1r/pp3pp1/2n1p1b1/2PpP2p/5PPP/2N5/PPP1N3/R1BQKB1R w KQkq - 0 10",goal:"line",line:["f5"],hit:[["f5","g6"]],end:"",text:["비숍을 못 잡아도 길을 막으면 된다.[1]"],tip:"2008년 시로프 대 바예호.",q:"g6 비숍을 막으세요."},
    {fen:"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq - 3 6",pre:"h4",goal:"line",line:["h6","h5","Bh7"],end:"",text:["백은 h5로 비숍을 잡으려고 한다.[1]"],tip:"클래시컬 바리에이션.",q:"비숍이 갈 자리를 만드세요."},
    {fen:"r3k2r/pp2bpp1/2p1pn1p/5q1P/2PP4/5N2/PP1BQPP1/2KR3R w kq - 1 17",goal:"line",line:["Ne5"],hit:[["e5","f7"],["g2","g4"]],end:"",text:["**백은 자리가 넓다. 나이트는 e5로 간다.**","흑 d폰은 없고 f6은 나이트가 막고 있어서 쫓을 폰이 없다.[1]"],tip:"1981년 카르포프 대 라르센.",q:"나이트를 옮기세요."},
    {fen:"r3k2r/ppq1bpp1/4pn1p/2n4P/2R5/5NN1/PPPBQPP1/2KR4 b kq - 1 16",goal:"line",line:["b5"],hit:[["b5","c4"]],end:"",text:["백 킹은 c1에 있다. 흑은 퀸사이드 폰으로 공격한다.[1]"],tip:"1978년 스파스키 대 포르티시.",q:"템포를 벌면서 폰을 미세요."},
    {fen:"2rqr1k1/pp1bbppp/4pn2/4P1B1/8/2N5/PP3PPP/1BRQR1K1 b - - 0 16",goal:"line",line:["Nd5"],hit:[["d5","c3"],["e7","g5"]],end:"",text:["**흑 나이트의 자리는 d5다.** 백은 c폰도 e4 폰도 없어서 폰으로 쫓을 수 없다.[1]"],tip:"1964년 포르티시 대 페트로시안.",q:"공격당한 나이트를 옮기세요."}
  ]
};
const SICILIAN={
  id:"plan-sicilian",
  ko:"시실리안",
  pic:{fen:"8/8/3p4/2p5/3PP3/8/8/8 w - - 0 1",at:"b6",ar:[["c5","d4"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",pre:["d4","cxd4","Nxd4","Nf6","Nc3","a6"],text:["**흑은 c폰을 백 d폰과 바꿨다.** 중앙 폰은 흑이 두 개, 백이 하나다. c줄도 흑 룩이 쓴다.","백은 기물이 먼저 나왔고 자리도 넓다. 그래서 백은 킹사이드 폰을 밀어 공격하고, 흑은 c줄과 b폰으로 반격한다."]},
    {fen:"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq - 2 8",pre:["f3","Be7","Qd2","O-O","O-O-O","Nbd7","g4","b5","g5"],text:["백은 f3, Qd2를 두고 퀸사이드로 캐슬링한다. f3 폰은 e4를 지키면서 g4도 받친다.[1]","g5로 f6 나이트를 쫓는다. d5를 지켜주던 기물이다."],tip:"2021년 카루아나 대 바시에라그라브. 나이도르프 바리에이션, 잉글리시 어택."},
    {fen:"r2qk2r/3nbppp/p2pbn2/4p3/1p2P1P1/1NN1BP2/PPPQ3P/2KR1B1R w kq - 0 12",goal:"line",line:["Nd5"],hit:[["d5","e7"],["d5","f6"]],end:"",text:["**흑이 e5를 밀면 d5가 약해진다.** c폰도 e폰도 d5를 지킬 수 없다.[1]"],tip:"2015년 칼슨 대 웨슬리 소.",q:"공격당한 나이트를 옮기세요."},
    {fen:"rn1r2k1/1bq1bppp/pp1ppn2/8/P2NPP2/2N3Q1/1PP1B1PP/R1B2R1K w - - 2 13",goal:"line",line:["f5"],hit:[["f5","e6"]],end:"",text:["흑이 e6에 두고 버티면 백은 f5로 e6을 공격한다.","e5로 피하면 d5와 e6이 약해진다.[1]"],tip:"1988년 판 데르 빌 대 카스파로프.",q:"e6을 공격하세요."},
    {fen:"r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQB1PP/R3K2R b KQ - 4 9",goal:"line",line:["d5"],hit:[["d5","e4"]],end:"",text:["**흑은 d5를 밀 수 있으면 민다.** 폰이 바뀌면 d8 퀸과 g7 비숍의 길이 열린다.[1]"],tip:"2022년 섕클런드 대 에리가이시. 드래곤 바리에이션.",q:"중앙을 치세요."},
    {fen:"2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12",pre:["h4","h5"],text:["서로 반대쪽으로 캐슬링하면 줄을 먼저 여는 쪽이 유리하다.","백이 h5를 밀려고 하자 흑이 h5로 먼저 막았다.[1]"],tip:"1986년 휘브너 대 마일스. 드래곤 바리에이션."},
    {fen:"r2r2k1/1bqnbppp/p2pp3/4n3/Np2PPPP/1N2B3/PPP2Q2/1K1R1BR1 b - - 1 18",goal:"line",line:["Nc4"],hit:[["c4","e3"],["c4","b2"]],end:"",text:["c줄에서 가장 좋은 칸은 c4다. 나이트가 가면 b2와 e3을 함께 공격한다.[1]"],tip:"1990년 쇼트 대 팀만.",q:"나이트를 옮기세요."},
    {fen:"r3k2r/1bqnbppp/p2ppn2/1p4B1/4PP2/1NNB3Q/PPP3PP/2KRR3 b kq - 3 13",goal:"line",line:["b4"],hit:[["b4","c3"]],end:"",text:["c3 나이트가 e4와 d5를 지킨다. 그래서 흑은 b5, b4로 쫓아낸다.[1]"],tip:"2006년 캄스키 대 토팔로프.",q:"나이트를 쫓으세요."}
  ]
};
const RUY={
  id:"plan-ruy",
  ko:"루이 로페즈",
  pic:{fen:"8/8/2n5/1B2p3/4P3/8/8/8 w - - 0 1",at:"b6",ar:[["b5","c6"]]},
  steps:[],
  qz:[
    {fen:"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",pre:["a6","Ba4","Nf6","O-O","Be7","Re1","b5","Bb3","d6","c3"],ar:[["c3","d4"]],text:["**b5 비숍은 e5를 지키는 나이트를 공격한다.**","흑이 a6과 b5로 쫓아도 비숍은 b3에서 f7을 본다. 백은 c3을 두고 d4를 준비한다."]},
    {fen:"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9",pre:["Na5"],goal:"line",line:["Bc2"],end:"",text:["**백은 이 비숍을 아낀다.** 흑은 Na5로 비숍을 나이트와 바꾸려고 한다.[1]"],tip:"1987년 탈 대 햐르타르손.",q:"비숍을 남겨두세요."},
    {fen:"r1bq1rk1/4bppp/p2p1n2/npp1p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 w - - 0 11",pre:["d4","Qc7","Nbd2","cxd4","cxd4","Nc6","Nb3"],ar:[["c7","c2"]],text:["흑은 Na5와 c5로 퀸사이드에서 자리를 얻는다. c줄이 열리면 퀸과 룩을 그 줄에 둔다.","백 중앙은 d4와 e4다. 흑이 여기를 계속 공격한다."]},
    {fen:"r2qrbk1/1b3pp1/p2p1n1p/1pp5/Pn1PP3/5N1P/1P1N1PP1/RBBQR1K1 w - - 0 16",goal:"line",line:["d5"],hit:[["b7","d5"]],end:"",text:["**중앙을 언제 닫을지는 백이 고른다.** 흑 비숍은 b7에서 e4를 공격하고 있다.[1]"],tip:"1986년 세계선수권, 카스파로프 대 카르포프.",q:"비숍의 길을 막으세요."},
    {fen:"r1b2rk1/2q1bppp/p2p1n2/PppPp3/2n1P3/2P2N1P/1PB2PP1/RNBQR1K1 w - - 1 15",goal:"line",line:["b4"],hit:[["b4","c5"]],end:"",text:["중앙이 닫혔으니 이제 퀸사이드에서 줄을 연다.[1]"],tip:"2024년 바시에라그라브 대 사라나.",q:"c5를 공격하세요."},
    {fen:"r1bq1rk1/3nbppp/p1pp1n2/4p3/NpPPP3/1B3N1P/PP3PP1/R1BQR1K1 b - - 1 13",goal:"line",line:["c5"],hit:[["c5","d4"]],end:"",text:["이제 흑이 중앙을 흔들 차례다. a4 나이트가 b6과 c5를 보고 있다.[1]"],tip:"2011년 나카무라 대 칼슨. 브레이어 바리에이션.",q:"d4를 공격하세요."},
    {fen:"r2qr1k1/1b1nbppp/p2p1n2/1p3N2/4P3/7P/PPB2PP1/R1BQRNK1 b - - 2 16",goal:"line",line:["Bf8"],hit:[["e8","e4"]],end:"",text:["**흑 비숍은 f8로 돌아가도 나쁘지 않다.** g7을 지키고 e8 룩의 길도 열어준다.[1]"],tip:"2010년 스메이츠 대 칼슨.",q:"e4를 공격하세요."},
    {fen:"r2qrbk1/3n1bp1/p2p3p/1Pp2P2/1n2N3/R4N1P/1P3PP1/1BBQR1K1 b - - 0 20",goal:"line",line:["d5"],hit:[["d5","e4"]],end:"",text:["백이 폰 하나를 더 가졌고 a6도 공격한다. 대신 흑 기물이 e4와 중앙을 본다.[1]"],tip:"1990년 세계선수권, 카스파로프 대 카르포프.",q:"중앙에서 반격하세요."},
    {fen:"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",pre:["Bxc6","dxc6","O-O","f6","d4","exd4","Nxd4"],text:["백이 비숍으로 c6을 잡을 수도 있다.[1] 흑 c폰이 겹쳐서 폰만 남으면 백이 유리하다.","흑은 비숍 두 개를 얻었다. 그래서 백은 기물을 바꾸고 싶고, 흑은 비숍을 남기고 싶다."],tip:"익스체인지 바리에이션."}
  ]
};
const FRENCH={
  id:"plan-french",
  ko:"프렌치 디펜스",
  pic:{fen:"8/8/4p3/3pP3/3P4/8/8/8 w - - 0 1",at:"c7",ar:[["e6","d5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",pre:["d4","d5","e5","c5","c3","Nc6"],cage:["c8"],text:["**프렌치 디펜스의 고민은 c8 비숍이다.** 폰이 e6과 d5에 있어서 나갈 길이 없다.","백은 e5 폰 덕분에 킹사이드가 넓다. 흑은 d4와 퀸사이드를 공격한다."]},
    {fen:"r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b KQkq - 0 6",pre:["Nh6","b4","cxd4","cxd4"],goal:"line",line:["Nf5"],hit:[["f5","d4"],["c6","d4"],["b6","d4"]],end:"",text:["f6은 e5 폰이 막고 있다. 그래서 g8 나이트는 h6이나 e7을 거쳐 간다.[1]"],tip:"1989년 캄포라 대 도호얀.",q:"d4를 한 번 더 공격하세요."},
    {fen:"1rb2rk1/p2n1ppp/4p3/q2pP3/1p1Q1P2/4B3/PPP3PP/1K1R1B1R b - - 0 16",goal:"line",line:["Ba6"],hit:[["a6","f1"]],end:"",text:["**나쁜 비숍은 바꾼다.** e6이 막혀 있으면 a6으로 나가서 f1 비숍과 바꾼다.[1]"],tip:"2010년 스비들러 대 즈뱌긴체프.",q:"비숍을 꺼내세요."},
    {fen:"r1bq1b2/pp3kp1/4pnp1/3p4/3n3Q/3B4/PP1N1PPP/R1B1K2R b KQ - 2 14",goal:"line",line:["e5"],hit:[["e5","e4"],["c8","h3"]],end:"",text:["백 e5 폰이 없어졌다. 이제 흑이 e5를 밀 수 있다.[1]"],tip:"2009년 루블렙스키 대 볼코프.",q:"c8 비숍의 길을 여세요."},
    {fen:"rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR w KQkq - 4 5",pre:["e5","Nfd7","h4","h6","Be3","c5"],goal:"line",line:["Qg4"],hit:[["g4","g7"]],end:"",text:["**백은 킹사이드를 공격한다.** f6 나이트가 쫓겨났고 g7을 지키는 기물이 없다.[1]"],tip:"2017년 시로프 대 포르센.",q:"g7을 공격하세요."},
    {fen:"2r3k1/p1rb1ppp/1p2p1n1/3pP1B1/q1nP4/PR1Q1N2/2P1BPPP/2R3K1 w - - 16 20",goal:"line",line:["h4"],hit:[["h4","h5"]],end:"",text:["흑 기물은 거의 다 퀸사이드에 있다. 킹 앞에는 g6 나이트만 있다.[1]"],tip:"1986년 소콜로프 대 유수포프.",q:"나이트를 쫓을 준비를 하세요."},
    {fen:"2r3k1/p2b1ppp/4p3/q2pP3/1pr2P2/5R2/PPPQN1PP/1K1R4 w - - 2 21",goal:"line",line:["Nd4"],end:"",text:["흑이 cxd4로 백 d폰을 없애면 d4가 빈다. 그 칸은 백 나이트 자리다.[1]","여기서 e6을 공격하고 d5 폰도 막는다."],tip:"1988년 베드베리 대 코르치노이.",q:"나이트를 옮기세요."},
    {fen:"2rr2k1/1p1bqppp/p3p3/4P3/n1pN1PP1/2P1QN2/PP5P/1K1R3R b - - 0 19",goal:"line",line:["b5"],hit:[["b5","b4"]],end:"",text:["백 킹은 b1에 있다. 흑은 퀸사이드 폰을 민다.[1]"],tip:"1990년 아세예프 대 바레예프.",q:"공격을 시작하세요."},
    {fen:"2rr2k1/3bqppp/p3p3/1p2P3/n1pN1PP1/2P1QN2/PP5P/1K1R3R w - - 0 20",goal:"line",line:["f5"],hit:[["f5","e6"],["f5","f6"]],end:"",text:["다음 수를 백으로 둔다. 흑은 b4를 밀려고 한다. 백은 킹사이드에서 맞선다."],q:"공격을 시작하세요."}
  ]
};
const KID={
  id:"plan-kid",
  ko:"킹스 인디언",
  pic:{fen:"8/8/8/3Pp3/2P1Pp2/8/8/8 w - - 0 1",at:"c6",ar:[["c4","c5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",pre:["Nc3","Bg7","e4","d6","Nf3","O-O","Be2","e5"],ar:[["e5","d4"]],text:["**흑은 중앙을 먼저 내주고 나중에 공격한다.** 백 폰이 c4, d4, e4에 다 온 다음 e5를 민다.","백이 d5로 닫으면 백은 퀸사이드를, 흑은 킹사이드를 공격한다."]},
    {fen:"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/P1P1P3/2N2N2/1P2BPPP/R1BQ1RK1 b - - 0 9",goal:"line",line:["a5"],hit:[["a5","b4"]],end:"",text:["백은 b4와 c5를 밀고 싶다. 흑은 먼저 늦춰놓는다.[1]"],tip:"1989년 코르치노이 대 카스파로프.",q:"b4를 막으세요."},
    {fen:"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",pre:["Ne1","Nd7","Nd3","f5","Bd2","Nf6","f3","f4"],ar:[["g6","g5"]],text:["f6 나이트가 비켜야 f5를 밀 수 있다. f4까지 가면 다음은 g5와 g4다.","f3 폰이 막고 있으니 g4로 그 폰을 공격한다."]},
    {fen:"r1bq1rnk/2pn2bp/1p1p2p1/pP1PpP2/P1P5/R1N2N2/1BB2PPP/3QR1K1 b - - 0 17",goal:"line",line:["gxf5"],hit:[["f5","f4"],["f5","e4"]],end:"",text:["**f5에서는 g폰으로 잡는다.** e5와 f5에 폰이 나란히 서고 g줄도 열린다.[1]"],tip:"2021년 칼슨 대 아디반.",q:"다시 잡으세요."},
    {fen:"rnbq1rk1/1p3pbp/p2p2p1/3Pp2n/4P1P1/2NBBP2/PP1Q3P/R3K1NR b KQ - 0 11",goal:"line",line:["Nf4"],hit:[["f4","d3"],["f4","g2"]],end:"",text:["백이 g4를 밀어서 h5 나이트를 쫓았다. 그러면 f4로 들어간다.[1]"],tip:"1992년 캄스키 대 카스파로프.",q:"나이트를 옮기세요."},
    {fen:"r1bq2k1/pp3rb1/3p1nn1/PN1Pp2p/1P2Ppp1/5P2/4BBPP/2RQNRK1 b - - 1 19",goal:"line",line:["g3"],hit:[["g3","h2"],["g3","f2"]],end:"",text:["g4까지 왔으면 g3으로 킹 앞을 연다. 폰 하나를 희생해도 된다.[1]"],tip:"2010년 슈타르케 대 빙켈만.",q:"킹 앞을 여세요."},
    {fen:"r1bq1rk1/1ppnn1bp/3p2p1/p2Ppp2/2P1P3/P1N5/1P1NBPPP/1RBQ1RK1 w - - 0 12",pre:["b4","b6","f3","f4","Na4","axb4","axb4","g5","c5"],ar:[["c5","d6"]],text:["**백의 목표는 c5다.** b4로 받치고 나이트를 a4에 둔 다음 민다.[1]","그다음 d6을 공격하고 c줄도 연다."],tip:"1988년 카스파로프 대 스미린."},
    {fen:"r1bq1rk1/pp2n1bp/3p1n2/3Pp3/PPN1Ppp1/B1N5/4BPPP/R2Q1RK1 w - - 0 16",goal:"line",line:["b5"],hit:[["a3","d6"],["c4","d6"]],end:"",text:["a3 비숍의 길을 백 b4 폰이 막고 있다.[1]"],tip:"2010년 크람니크 대 나카무라.",q:"d6을 공격하세요."},
    {fen:"r1bq1rk1/pp2n1b1/2pp1npp/3PppN1/1PP1P3/2N3P1/P4PBP/R1BQ1RK1 w - - 0 14",goal:"line",line:["Ne6"],hit:[["e6","d8"],["e6","f8"]],end:"",text:["f폰이 전진하면 e6을 지키는 폰이 없다.[1]"],tip:"2012년 크람니크 대 그리슈크.",q:"공격당한 나이트를 옮기세요."}
  ]
};
const LONDON={
  id:"plan-london",
  ko:"런던 시스템",
  pic:{fen:"8/8/8/8/3P1B2/2P1P3/8/8 w - - 0 1",at:"c6",ar:[]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",pre:["Bf4","Nf6","e3","c5","c3","Nc6","Nd2","e6","Ngf3"],cage:["e5"],text:["**비숍을 f4로 먼저 꺼내고 e3을 둔다.** 순서가 바뀌면 비숍이 갇힌다.","c3과 e3 폰이 d4를 받쳐준다. 나이트는 e5로 간다."]},
    {fen:"r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R b KQkq - 1 6",pre:["Bd6","Bg3","O-O","Bd3"],ar:[["d3","h7"]],text:["흑이 d6에서 비숍을 바꾸자고 하면 g3으로 물러난다. 흑이 g3에서 잡으면 hxg3으로 h줄이 열린다.","d3 비숍은 h7을 본다."]},
    {fen:"3rbr1k/ppq3p1/3bpp1p/3pN2n/P2P3P/2P2P1Q/1PB3PB/1R3RK1 w - - 0 21",goal:"line",line:["f4"],hit:[["f4","e5"]],end:"",text:["**e5 나이트는 f4로 받친다.** 흑이 f6으로 나이트를 공격했다.[1]"],tip:"2024년 압두사토로프 대 마그수들루.",q:"나이트를 받쳐주세요."},
    {fen:"r2q1rk1/pb3pp1/1pn1pn1p/2pp4/3P4/2PBPNP1/PP1NQPP1/3RK2R w K - 0 12",pre:["Ne5","Nxe5","dxe5","Nd7"],goal:"line",line:["f4"],hit:[["f4","e5"]],end:"+−",text:["흑이 e5 나이트를 잡으면 d폰으로 다시 잡는다. f6 나이트가 쫓겨나서 킹 앞이 빈다.[1]"],tip:"2019년 가예프스키 대 코로보프.",q:"e5 폰을 지키세요."},
    {fen:"r2q1rk1/pbp1bppp/1p2p3/2npP3/5B1P/3BPQ2/PPPN1PP1/2KR3R w - - 3 12",goal:"line",line:["Bxh7+","Kxh7","Qh5+"],end:"",text:["d3 비숍, f3 퀸, h4 폰이 모두 킹을 향한다. f6에는 나이트가 없다.[1]"],tip:"1990년 코바체비치 대 오도넬.",q:"공격하세요."},
    {fen:"r3bn1r/pp2kppp/4p3/2qpN3/8/2P1PNP1/PPQ2PP1/2KR3R w - - 0 16",goal:"line",line:["e4"],hit:[["e4","d5"]],end:"+−",text:["흑 킹이 중앙에 남았다. 이럴 때는 기다리지 않고 e4를 민다.[1]"],tip:"1981년 크네제비치 대 랑에베흐.",q:"중앙을 여세요."},
    {fen:"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4",pre:["c3","Nc6","Nf3","Qb6","Qb3","c4","Qc2"],ar:[["b6","b2"]],text:["**흑은 c5와 Qb6으로 b2를 공격한다.** f4로 나간 비숍은 b2를 지킬 수 없다.","퀸을 바꾸거나 c4로 쫓으면서 퀸사이드에서 자리를 얻는다."]},
    {fen:"r3kb1r/pp2pppp/2n2n2/2Pp1b2/5B2/1PP1P3/1P1N1PPP/R3KBNR b KQkq - 0 8",goal:"line",line:["e5"],hit:[["e5","f4"],["f8","c5"]],end:"",text:["백이 c5를 잡으면서 d4 폰이 없어졌다.[1]"],tip:"1984년 콘디 대 크라우치.",q:"템포를 벌면서 중앙을 차지하세요."},
    {fen:"r1q1k2r/pp2bppp/4p1b1/3pB3/3P3P/1QP2P2/PP2B1P1/R3K2R b KQkq - 0 14",goal:"line",line:["f6"],hit:[["f6","e5"]],end:"",text:["백 기물이 e5에 자리 잡으면 f6으로 쫓는다.[1]"],tip:"2009년 함두시 대 란다.",q:"e5 비숍을 쫓으세요."}
  ]
};
const GRUNFELD={
  id:"plan-grunfeld",
  ko:"그룬펠드",
  pic:{fen:"8/6b1/8/2p5/3PP3/2P5/8/8 b - - 0 1",at:"b7",ar:[["c5","d4"],["g7","d4"]]},
  steps:[],
  qz:[
    {fen:"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",pre:["Nc3","d5","cxd5","Nxd5","e4","Nxc3","bxc3","Bg7","Nf3","c5"],ar:[["c5","d4"],["g7","d4"]],text:["**흑은 중앙을 내주고 d4를 공격한다.** c5, g7 비숍, c6 나이트가 모두 같은 칸을 본다.","d4가 무너지면 백 폰은 하나씩 약점이 된다."]},
    {fen:"r2q1rk1/ppp1ppbp/1nn3p1/1B6/3PP3/2N1BP2/PP3P1P/R2Q1RK1 b - - 0 11",goal:"line",line:["Nxd4"],hit:[["g7","d4"],["d8","d4"]],end:"",text:["비숍으로 되잡으면 g7 비숍이 다시 잡는다. d8 퀸도 뒤에서 본다.[1]"],tip:"2018년 랴잔체프 대 아르테미예프.",q:"중앙을 무너뜨리세요."},
    {fen:"r2q1rk1/p1p1ppbp/2p3p1/2N5/3PP3/4PP2/PPQ4P/R3K2R b KQ - 0 14",goal:"line",line:["e5"],hit:[["e5","d4"]],end:"",text:["**c5를 밀 수 없으면 e5로 친다.** 백 킹도 아직 가운데에 있다.[1]"],tip:"2019년 슝 대 살렘.",q:"d4를 폰으로 치세요."},
    {fen:"rnbq1rk1/2pnppbp/p5p1/1p2P3/3P3P/1QN2N2/PP3PP1/R1B1KB1R b KQ - 0 10",goal:"line",line:["c5"],hit:[["c5","d4"]],end:"",text:["백이 h폰을 밀었다. **옆에서 공격하면 가운데를 친다.**[1]"],tip:"2002년 카심자노프 대 할리프만.",q:"백 공격보다 먼저 움직이세요."},
    {fen:"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K - 1 9",pre:["Nc6","d5","Ne5","Nxe5","Bxe5","Qd2","e6"],ar:[["e6","d5"]],text:["백이 d5로 지나가면 나이트는 e5로 간다. 그다음 **e6으로 d5를 친다.**","d폰이 통과폰이 돼도 앞을 막으면 된다."]},
    {fen:"r2rb1k1/ppq1ppbp/2n3p1/2pP4/4P3/2PBBP2/P2QN1PP/1R3RK1 b - - 0 15",goal:"line",line:["Ne5"],hit:[["e5","d3"],["e5","c4"]],end:"",text:["e5에서 d3 비숍을 공격하고 c4도 본다.[1]"],tip:"2020년 겔판드 대 네폼냐시.",q:"나이트를 옮기세요."},
    {fen:"r4rk1/pQ3pbp/2n1p1pq/3p4/3P4/4PPB1/PP2N1PP/2R1K2R b K - 0 18",goal:"line",line:["Na5","Qb4","Nc4"],hit:[["c4","e3"],["c4","b2"]],end:"",text:["**퀸을 쫓으면서 c4로 간다.** 그룬펠드에서 a5 나이트가 가는 자리다.[1]"],tip:"2002년 카르포프 대 카스파로프.",q:"나이트를 좋은 칸으로 보내세요."},
    {fen:"r1bq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ - 0 7",pre:["a6","Be2","b5","Qb3","c5","dxc5","Be6"],ar:[["e6","b3"]],text:["퀸이 일찍 c4로 나오면 **b5와 Be6으로 두 번 쫓는다.** 쫓을 때마다 흑 기물이 하나씩 나온다."]},
    {fen:"2rq1rk1/Q2bppbp/5np1/np1PB3/2p3P1/2N2N1P/PP2BP2/R4RK1 b - - 0 15",goal:"line",line:["b4"],hit:[["b4","c3"]],end:"",text:["c3 나이트가 밀려나면 d5와 e4가 약해진다.[1]"],tip:"2015년 왕천 대 위양이.",q:"d5를 지키는 기물을 쫓으세요."},
    {fen:"3r2k1/1p3pbp/pRb3p1/n7/4P3/2PB1R2/P3N1PP/6K1 b - - 2 25",goal:"line",line:["f5"],hit:[["f5","e4"]],end:"",text:["퀸이 바뀌면 킹 앞 폰도 밀 수 있다. **f5는 엔드게임에서 e4를 치는 수다.**[1]"],tip:"2011년 나카무라 대 스비들러.",q:"e4를 치세요."}
  ]
};
/* 학습 홈에서는 js/opening-index.js에 적은 오프닝 안에 들어간다 */
window.OPENING_LESSONS.push(ITALIAN,RUY,SICILIAN,FRENCH,CARO,QUEENS,KID,LONDON,GRUNFELD);
}
