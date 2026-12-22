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
    {fen:"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - - 2 6",pre:["d5","exd5","Nxd5","Re1"],ar:[["e1","e5"],["f3","e5"]],text:["흑이 d5를 일찍 밀면 기물은 편해진다. 대신 d폰이 없어서 e5를 받쳐줄 수 없다.","백은 바로 e5를 공격한다."]},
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
    {fen:"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",pre:["d4","cxd4","Nxd4","Nf6","Nc3","a6"],text:["**흑은 c폰을 백 d폰과 바꿨다.** 중앙 폰은 흑이 두 개, 백이 하나다. c줄도 흑 룩이 쓴다.","백은 기물이 먼저 나왔고 자리도 넓다. 그래서 백은 빨리 공격하고 흑은 버티면서 반격한다."]},
    {fen:"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq - 2 8",pre:["f3","Be7","Qd2","O-O","O-O-O","Nbd7","g4","b5","g5"],text:["백은 f3, Qd2를 두고 퀸사이드로 캐슬링한다. f3 폰은 e4를 지키면서 g4도 받친다.[1]","g5로 f6 나이트를 쫓는다. d5를 지켜주던 기물이다."],tip:"2021년 카루아나 대 바시에라그라브. 나이도르프 바리에이션, 잉글리시 어택."},
    {fen:"r2qk2r/3nbppp/p2pbn2/4p3/1p2P1P1/1NN1BP2/PPPQ3P/2KR1B1R w kq - 0 12",goal:"line",line:["Nd5"],hit:[["d5","e7"],["d5","f6"]],end:"",text:["**흑이 e5를 밀면 d5가 약해진다.** c폰도 e폰도 d5를 지킬 수 없다.[1]"],tip:"2015년 칼슨 대 웨슬리 소.",q:"공격당한 나이트를 옮기세요."},
    {fen:"rn1r2k1/1bq1bppp/pp1ppn2/8/P2NPP2/2N3Q1/1PP1B1PP/R1B2R1K w - - 2 13",goal:"line",line:["f5"],hit:[["f5","e6"]],end:"",text:["흑이 e6에 두고 버티면 백은 f5로 e6을 공격한다.","e5로 피하면 d5와 e6이 약해진다.[1]"],tip:"1988년 판 데르 빌 대 카스파로프.",q:"e6을 공격하세요."},
    {fen:"r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQB1PP/R3K2R b KQ - 4 9",goal:"line",line:["d5"],hit:[["d5","e4"]],end:"",text:["**흑은 d5를 밀 수 있으면 민다.** d6 약점이 없어지고 기물 길이 한 번에 열린다.[1]"],tip:"2022년 섕클런드 대 에리가이시. 드래곤 바리에이션.",q:"중앙을 치세요."},
    {fen:"2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12",pre:["h4","h5"],text:["서로 반대쪽으로 캐슬링하면 줄을 먼저 여는 쪽이 유리하다.","백이 h5를 밀려고 하자 흑이 h5로 먼저 막았다.[1]"],tip:"1986년 휘브너 대 마일스. 드래곤 바리에이션."},
    {fen:"r2r2k1/1bqnbppp/p2pp3/4n3/Np2PPPP/1N2B3/PPP2Q2/1K1R1BR1 b - - 1 18",goal:"line",line:["Nc4"],hit:[["c4","e3"],["c4","b2"]],end:"",text:["c줄에서 가장 좋은 칸은 c4다. 나이트가 가면 b2와 e3을 함께 공격한다.[1]"],tip:"1990년 쇼트 대 팀만.",q:"나이트를 옮기세요."},
    {fen:"r3k2r/1bqnbppp/p2ppn2/1p4B1/4PP2/1NNB3Q/PPP3PP/2KRR3 b kq - 3 13",goal:"line",line:["b4"],hit:[["b4","c3"]],end:"",text:["c3 나이트가 e4와 d5를 지킨다. 그래서 흑은 b5, b4로 쫓아낸다.[1]"],tip:"2006년 캄스키 대 토팔로프.",q:"나이트를 쫓으세요."}
  ]
};
{
const at=window.STRATEGY.findIndex(g=>g.t==="오프닝 원칙");
window.STRATEGY.splice(at+1,0,{t:"오프닝 다음 계획",list:[ITALIAN,QUEENS,CARO,SICILIAN]});
}
}
