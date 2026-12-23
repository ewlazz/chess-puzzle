"use strict";
/* 수 읽기 레슨: 강제 수, 후보 수, 상대의 대답, 두기 전에 확인하기. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   직접 두는 자리는 Stockfish로 다른 수보다 분명히 나은 수만 골랐다. 자리는 리체스 퍼즐(CC0)의 실전에서 가져왔다. */
{
const CHECKS={
  id:"calc-checks",
  ko:"강제 수 (1) 체크",
  pic:{fen:"5rk1/5p2/6p1/7R/8/8/8/7R b - - 0 1",at:"e8",ar:[["h5","h8"]]},
  steps:[],
  qz:[
    {fen:"5rk1/1p2pp2/1p4p1/6r1/2p4R/4K3/PP4P1/7R w - - 0 31",pre:["Rh8+","Kg7"],text:["**강제 수는 체크, 잡는 수, 위협이다. 수를 읽을 때는 이 순서로 먼저 본다.**","체크하면 흑이 둘 수 있는 수는 Kg7 하나뿐이다. 대답이 하나면 그다음도 읽을 수 있다."]},
    {fen:"5r1R/1p2ppk1/1p4p1/6r1/2p5/4K3/PP4P1/7R w - - 2 32",goal:"line",line:["R1h7+","Kf6","Rxf8"],end:"+−",q:"룩을 잡으세요."},
    {fen:"3R1rk1/p1q2p2/1pp1p1p1/8/2P1N3/P7/5PPP/b2Q2K1 w - - 0 23",goal:"line",bad:{"Qxa1":["Rxd8"]},line:["Rxf8+","Kxf8","Qxa1"],end:"+−",text:["a1 비숍은 공짜인데 d8 룩도 공격받고 있다."],q:"비숍을 잡으세요."},
    {fen:"r5k1/5ppp/p5r1/2B2nq1/P7/1P1Q1P1P/2P2RP1/3R3K b - - 0 31",goal:"line",line:["Ng3+","Kg1","Qxc5"],hit:[["g5","c5"]],end:"−+",text:["퀸과 비숍 사이를 나이트가 막고 있다. 비키면서 체크하면 상대는 비숍을 살릴 틈이 없다."],q:"비숍을 잡으세요."},
    {fen:"r7/pb4p1/k1p1p1B1/1p1qP3/7P/3Q4/6P1/3R3K w - - 1 33",goal:"line",bad:{"Qxd5":["cxd5"]},line:["Qa3+","Kb6","Rxd5"],end:"+−",text:["퀸으로 잡으면 퀸끼리 바뀐다. 룩으로 잡아야 이득이다."],q:"퀸을 잡으세요."},
    {fen:"7R/1p1k3p/r1pq4/2Qn4/5P2/6P1/5PKP/8 w - - 7 38",goal:"line",line:["Rd8+","Kxd8","Qxd6+"],end:"+−",text:["d6 퀸은 킹이 지킨다."],q:"퀸을 잡으세요."},
    {fen:"3r3r/4k1pp/pq1p1p2/1p1PbQ2/5R2/2N5/PP4PP/4R2K w - - 1 22",goal:"line",bad:{"Rxe5+":["dxe5"]},line:["Qe6+","Kf8","Rxe5"],end:"+−",text:["e5 비숍을 잡는 체크는 폰이 되잡는다. 체크가 하나 더 있다."],q:"이기는 수를 두세요.",after:"이제 폰이 되잡으면 6단이 열려서 b6 퀸이 잡힌다."},
    {fen:"rn2k1r1/pp3p1b/4p3/2p4p/4P1nP/1P3NqR/PBPNQ1B1/R4K2 b q - 3 16",goal:"line",bad:{"Qxh3":["Bxh3"]},line:["Ne3+","Qxe3","Qxg2+","Ke1","Qxh3"],end:"−+",text:["h3 룩은 g2 비숍이 지킨다. 그 비숍은 퀸과 킹이 지킨다."],q:"룩을 잡으세요."},
    {fen:"r3r2k/ppp2Qbp/2n2q2/8/3Pp3/2P5/PP1N1PP1/2KR3R w - - 2 18",goal:"line",bad:{"Qxf6":["Bxf6"]},line:["Rxh7+","Kxh7","Rh1+","Qh6","Rxh6+"],end:"+−",q:"이기는 수를 두세요.",after:"g7 비숍은 핀에 걸려서 h6을 막지 못한다. 그래서 퀸이 막았다."}
  ]
};
const CAPTURES={
  id:"calc-captures",
  ko:"강제 수 (2) 잡는 수",
  pic:{fen:"2k5/2p5/1p6/2bR4/8/8/8/8 w - - 0 1",at:"a8",ar:[["d5","c5"]]},
  steps:[],
  qz:[
    {fen:"2k3r1/2p3pp/pp3p2/2bR1N2/4P3/1P6/2P2PPP/1K6 w - - 1 23",pre:["Rxc5","bxc5"],text:["**지키는 기물이 있어도 잡는 수는 읽어 본다. 되잡힌 다음에 무엇이 달라졌는지 본다.**","룩을 주고 비숍을 받았다. 여기서 멈추면 손해다."]},
    {fen:"2k3r1/2p3pp/p4p2/2p2N2/4P3/1P6/2P2PPP/1K6 w - - 0 24",goal:"line",line:["Ne7+","Kd8","Nxg8"],hit:[["e7","c8"],["e7","g8"]],end:"+−",q:"이기는 수를 두세요.",after:"c5 비숍이 e7을 지키고 있었다. 그래서 룩으로 잡은 것이다."},
    {fen:"7k/1p1rq1p1/p6p/2n1p3/6Q1/5P1P/4N1PK/2R5 w - - 8 35",goal:"line",bad:{"Qxd7":["Qxd7"]},line:["Rxc5","Qxc5","Qxd7"],end:"+−",text:["d7 룩을 나이트와 퀸이 지킨다."],q:"이기는 수를 두세요."},
    {fen:"2r3k1/1p3pp1/p7/6R1/2rN1n2/5P2/PPPR2P1/2K5 b - - 2 25",goal:"line",bad:{"Ne2+":["Nxe2"]},line:["Rxd4","Rxd4","Ne2+","Kd2","Nxd4"],end:"−+",text:["e2에서 체크하고 싶은데 d4 나이트가 지킨다."],q:"이기는 수를 두세요."},
    {fen:"r1b1q1k1/1p2rp2/p4p1p/3Nb3/1PB5/PQ5P/5PP1/4R1K1 w - - 0 24",goal:"line",bad:{"Nxe7+":["Qxe7"],"Nxf6+":["Bxf6"]},line:["Rxe5","fxe5","Nf6+","Kg7","Nxe8+"],end:"+−",text:["e7 룩, e5 비숍, f6 폰. 잡을 수 있는 게 여러 개면 하나씩 다 읽는다."],q:"이기는 수를 두세요."},
    {fen:"r3k1r1/1pqn1p1N/p3pBp1/3pPn1p/1b5P/2N2P2/PPP3P1/2KRQ2R w q - 5 18",goal:"line",bad:{"Rxd5":["Bxc3"]},line:["Nxd5","exd5","Qxb4"],end:"+−",text:["d5 폰은 e6 폰이 지킨다."],q:"이기는 수를 두세요."},
    {fen:"2r3k1/pR1bq3/4p2p/3pQrp1/8/3PR2P/P1P2PP1/6K1 w - - 4 32",goal:"line",bad:{"Rxd7":["Qxd7"]},line:["Qxf5","exf5","Rxe7"],hit:[["e3","e7"]],end:"+−",text:["e3 룩과 e7 퀸 사이에 e6 폰이 있다."],q:"이기는 수를 두세요."},
    {fen:"r3kb1r/pp2pppp/2n5/qN1p4/1P1Pn3/2PQ1N2/P3KPPP/R1B4R b kq - 0 11",goal:"line",bad:{"Nxc3+":["Nxc3"]},line:["Qxb5","Qxb5","Nxc3+","Kf1","Nxb5"],end:"−+",text:["a5 퀸이 폰에 공격받고 있다. 피하기 전에 잡는 수부터 읽는다."],q:"이기는 수를 두세요."}
  ]
};
const THREATS={
  id:"calc-threats",
  ko:"강제 수 (3) 위협",
  pic:{fen:"8/8/8/3q4/2B5/1P6/8/8 w - - 0 1",at:"b6",ar:[["c4","d5"]]},
  steps:[],
  qz:[
    {fen:"2r2k2/p3rp2/P3pBp1/1p1pP3/3P4/2P5/1P3K2/R7 w - - 6 35",pre:"Rh1",ar:[["h1","h8"]],text:["**위협은 다음 수에 메이트하거나 기물을 잡겠다는 수다.**","다음은 Rh8 메이트다. 체크가 아니라서 상대도 한 수 둘 수 있다. 상대가 막는 수까지 읽어야 한다."]},
    {fen:"2r2k2/p3rp2/P3pBp1/1p1pP3/3P4/2P5/1P3K2/7R b - - 7 35",pre:"Ke8",goal:"line",line:["Rh8+","Kd7","Rxc8"],end:"+−",text:["킹이 피하면 메이트는 없다."],q:"이기는 수를 두세요."},
    {fen:"5r2/2p2p1k/3b1Q1p/2p2p2/2B1p3/4Pq1P/5P2/4KR2 w - - 8 37",goal:"line",bad:{"Bxf7":["Qg2"],"Qxf5+":["Qxf5"]},line:["Rg1","Bg3","Rxg3"],hit:[["g1","g7"],["f6","g7"]],end:"+−",text:["체크는 여섯 개 있는데 전부 퀸이 잡힌다. 그러면 위협을 찾는다."],q:"다음 수에 메이트할 자리를 만드세요."},
    {fen:"r1b2rk1/pp3ppp/2nb1n2/2pqp1N1/8/1PP5/P2PBPPP/RNBQ1RK1 w - - 3 9",goal:"line",bad:{"Bf3":["e4"]},line:["Bc4","Qxc4","bxc4"],hit:[["c4","d5"]],end:"+−",text:["공격만 하면 퀸은 도망간다. 갈 칸이 없을 때 공격해야 잡는다."],q:"퀸을 잡으세요."},
    {fen:"2r3k1/pp4bp/4p1p1/3p2B1/5PP1/2P2q1P/PP1Q4/4R1K1 w - - 3 28",goal:"line",bad:{"Rxe6":["Qxh3"]},line:["Re3","Qxe3+","Qxe3"],hit:[["e3","f3"]],end:"+−",q:"퀸을 잡으세요."},
    {fen:"r2q1rk1/ppp1bppp/2n5/8/4N3/2PR1Q1P/PP3PP1/R1B3K1 b - - 0 14",goal:"line",bad:{"Qxd3":["Qxd3"]},line:["Ne5","Qg3","Nxd3|Qxd3"],hit:[["e5","f3"],["e5","d3"]],end:"−+",text:["d8 퀸이 룩에 공격받고 있다. 피하지 않고 더 크게 위협할 수도 있다."],q:"이기는 수를 두세요."},
    {fen:"8/p4p1k/4q1pp/1P6/P7/2Q2PPP/3R3K/3r4 b - - 4 45",goal:"line",line:["Qe1","Rxd1","Qxc3"],hit:[["e1","h1"],["e1","c3"]],end:"−+",q:"이기는 수를 두세요.",after:"퀸이 피하면 Qh1 메이트다."},
    {fen:"5bk1/5p2/4pQp1/p2pP1B1/2p5/2P3P1/qr3PK1/5R2 w - - 2 36",goal:"line",bad:{"Qxg6+":["fxg6"]},line:["Rh1","Rxf2+","Qxf2"],hit:[["h1","h8"]],end:"+−",q:"이기는 수를 두세요.",after:"Rh8 메이트를 위협했다. 흑은 룩을 줘서 막았다."}
  ]
};
const CANDIDATES={
  id:"calc-candidates",
  ko:"후보 수 (1) 하나씩 읽기",
  pic:{fen:"8/8/8/8/3Q4/8/8/8 w - - 0 1",at:"c6",ar:[["d4","d6"],["d4","f6"],["d4","f4"]]},
  steps:[],
  qz:[
    {fen:"rn2kbnr/4qppp/3p4/p1p2Q2/Pp2b3/1B3N2/NPP2PPP/R1B1K2R w KQkq - 0 12",ar:[["f5","c8"],["f5","f7"],["b3","f7"]],text:["**둘 만한 수를 후보 수라고 한다. 하나를 끝까지 읽은 다음에 다른 수를 읽는다.**","체크는 네 개인데 Qd7+는 퀸만 잃는다. 후보는 Qxf7+, Bxf7+, Qc8+다."]},
    {fen:"rn2kbnr/4qppp/3p4/p1p2Q2/Pp2b3/1B3N2/NPP2PPP/R1B1K2R w KQkq - 0 12",pre:["Qxf7+","Qxf7","Bxf7+","Kxf7","Ng5+","Kg6","Nxe4"],text:["Qxf7+부터 읽는다. 끝까지 가면 퀸과 비숍이 서로 바뀌고 기물 수가 같다."]},
    {fen:"rn2kbnr/4qppp/3p4/p1p2Q2/Pp2b3/1B3N2/NPP2PPP/R1B1K2R w KQkq - 0 12",pre:["Bxf7+","Kd8"],ar:[["e4","f5"],["e7","f7"]],text:["Bxf7+는 킹이 피한다. 이제 퀸과 비숍이 둘 다 공격받는다."]},
    {fen:"rn2kbnr/4qppp/3p4/p1p2Q2/Pp2b3/1B3N2/NPP2PPP/R1B1K2R w KQkq - 0 12",goal:"line",line:["Qc8+","Qd8","Bxf7+","Kxf7","Qxd8"],hit:[["c8","e8"]],end:"+−",q:"남은 후보를 끝까지 두세요."},
    {fen:"r1b2rk1/2qnbpp1/p1p1p2p/1pPpN3/3P4/2NBP1P1/PPQ3PP/R4RK1 w - - 4 14",ar:[["d3","h7"],["e5","f7"],["f1","f7"]],goal:"line",bad:{"Nxf7":["Rxf7","Bh7+","Kf8"],"Rxf7":["Nxe5"]},line:["Bh7+","Kh8","Nxf7+","Rxf7","Rxf7"],end:"+−",text:["후보는 Bh7+, Nxf7, Rxf7이다."],q:"이기는 후보를 고르세요."},
    {fen:"8/QP5p/3q2k1/4b3/3P4/6P1/P6P/7K b - - 0 43",ar:[["d6","d5"],["d6","c6"],["e5","d4"]],goal:"line",bad:{"Bxd4":["Qxd4","Qxd4","b8=Q"],"Qxd4":["Qxd4","Bxd4","b8=Q"]},line:["Qd5+","Kg1","Bxd4+","Qxd4","Qxd4+"],end:"−+",text:["b7 폰이 퀸이 되기 직전이다. 후보는 Qd5+, Qc6+, Bxd4다."],q:"이기는 후보를 고르세요."},
    {fen:"8/3R1pk1/5r1p/6PP/7K/8/8/8 b - - 0 56",ar:[["h6","g5"],["f6","f4"]],goal:"line",bad:{"hxg5+":["Kxg5"]},line:["Rf4+","Kg3","hxg5"],hit:[["g5","f4"]],end:"−+",text:["체크가 둘이다."],q:"이기는 후보를 고르세요."},
    {fen:"8/8/4p3/Q2pkp2/p6q/2P2P2/P3KPr1/5R2 w - - 6 46",goal:"line",line:["Qc7+","Kf6","Qd8+","Kf7","Qxh4"],end:"+−",text:["이번에는 후보도 직접 찾는다."],q:"퀸을 잡으세요."},
    {fen:"r1b2r1k/ppq3pp/8/2b1pp2/2Bp3R/1P1P1Q2/PB3PPP/R5K1 w - - 0 18",goal:"line",bad:{"Rxd4":["Bxd4"]},line:["Rxh7+","Kxh7","Qh5#"],end:"1–0",q:"이기는 수를 두세요."}
  ]
};
const ORDER={
  id:"calc-order",
  ko:"후보 수 (2) 수순 바꾸기",
  pic:{fen:"r7/8/q1Q5/3R4/8/8/8/8 w - - 0 1",at:"a8",ar:[["c6","a6"],["d5","d8"]]},
  steps:[],
  qz:[
    {fen:"r5k1/5pp1/q1Q1pn1p/1p6/8/P1P4P/1P3PP1/3R2K1 w - - 1 28",pre:["Qxa6","Rxa6","Rd8+","Kh7"],text:["**수순은 수를 두는 순서다. 같은 두 수라도 순서를 바꾸면 결과가 달라진다.**","퀸을 바꾸고 나서 체크했다. 킹이 피하면 남는 게 없다."]},
    {fen:"r5k1/5pp1/q1Q1pn1p/1p6/8/P1P4P/1P3PP1/3R2K1 w - - 1 28",goal:"line",bad:{"Qxa6":["Rxa6"]},line:["Rd8+","Rxd8","Qxa6"],end:"+−",q:"순서를 바꿔서 두세요."},
    {fen:"4k3/4qpp1/1pR1b1n1/2p1P1Q1/4P3/2N2N2/1PK1BPn1/7r b - - 4 25",goal:"line",bad:{"Qxg5":["Nxg5"]},line:["Ne1+","Nxe1","Qxg5"],end:"−+",text:["g5 퀸은 f3 나이트가 지킨다."],q:"퀸을 잡으세요."},
    {fen:"r4rk1/3qBpbp/pp1Np1p1/3pn3/3P4/5B2/PP3PPP/2RQ1RK1 b - - 0 17",goal:"line",bad:{"Qxe7":["dxe5"]},line:["Nxf3+","Qxf3","Qxe7"],end:"−+",text:["e7 비숍을 잡을 수 있는데 e5 나이트도 공격받고 있다."],q:"기물을 잃지 말고 비숍을 잡으세요."},
    {fen:"4r2k/1b4bp/6p1/8/3P2P1/1pP1pRNP/1P1Q2R1/6K1 b - - 0 41",goal:"line",bad:{"Bxf3":["Qd3"]},line:["exd2","Rxd2","Bxf3"],end:"−+",text:["잡을 수 있는 게 둘이다. 하나를 잡으면 상대가 한 수 둔다."],q:"둘 다 잡으세요."},
    {fen:"rn1qk1nr/pp1bp1bp/3p2p1/1BpP1P2/5P2/2N5/PPP3PP/R1BQK1NR b KQkq - 0 7",goal:"line",bad:{"Bxb5":["Nxb5"]},line:["Bxc3+","bxc3","Bxb5"],end:"−+",q:"비숍을 공짜로 잡으세요."},
    {fen:"r2q1rk1/pp2bpp1/2n2n1p/2p5/3pNNb1/3P2P1/PPPB1PBP/R2Q1RK1 w - - 2 13",goal:"line",bad:{"Qxg4":["Nxg4"]},line:["Nxf6+","Bxf6","Qxg4"],end:"+−",q:"비숍을 공짜로 잡으세요."},
    {fen:"r1b2rk1/pp3p1p/2npp1p1/q7/P3P3/1Pb5/1B1NBPPP/1R1Q1RK1 w - - 0 14",goal:"line",bad:{"Bxc3":["Qxc3"]},line:["Nc4","Qg5","Bxc3"],hit:[["c4","a5"]],end:"+−",text:["c3 비숍은 a5 퀸이 지킨다."],q:"비숍을 공짜로 잡으세요."},
    {fen:"rnbqk2r/pp3pp1/4pn1p/2P1N1B1/4p3/P1P5/2P2PPP/R2QKB1R b KQkq - 0 9",goal:"line",bad:{"hxg5":["Qxd8+"]},line:["Qxd1+","Rxd1","hxg5"],end:"−+",q:"비숍을 안전하게 잡으세요."}
  ]
};
const REPLY={
  id:"calc-reply",
  ko:"상대의 대답 (1) 자리 바꿔 보기",
  pic:{fen:"8/8/8/8/1q6/2Q5/8/8 b - - 0 1",at:"a5",ar:[["b4","c3"]]},
  steps:[],
  qz:[
    {fen:"1k5r/1p3p2/p7/3prQ2/6p1/2qP4/P1P2PP1/2RKR3 w - - 0 27",pre:"Rxe5",goal:"line",line:["Rh1+","Ke2","Rxc1"],end:"−+",text:["**둘 수를 골랐으면 상대 자리에 앉아서 제일 좋은 대답을 찾는다.**","백이 e5 룩을 잡았다. 공짜로 보인다."],q:"흑으로 되받으세요."},
    {fen:"1k5r/1p3p2/p7/3prQ2/6p1/2qP4/P1P2PP1/2RKR3 w - - 0 27",goal:"line",bad:{"Rxe5":["Rh1+","Ke2","Rxc1"]},line:["Qxe5+","Qxe5","Rxe5"],end:"+−",q:"이제 백으로 두세요."},
    {fen:"6k1/1pp1qppp/2b1p3/8/1b1P4/1NQ1P3/5PPP/R5K1 w - - 1 27",pre:"Qxb4",goal:"line",line:["Qxb4","Ra8+","Qf8"],end:"−+",text:["백이 b4 비숍을 잡았다. 흑 퀸이 되잡으면 a8에서 메이트라고 생각했다."],q:"정말 메이트인지 흑으로 확인하세요."},
    {fen:"6k1/1pp1qppp/2b1p3/8/1b1P4/1NQ1P3/5PPP/R5K1 w - - 1 27",goal:"line",bad:{"Qxb4":["Qxb4","Ra8+","Qf8"]},line:["Ra8+","Be8","Qxb4|Rxe8+"],end:"+−",text:["백은 순서를 바꾸면 된다."],q:"이제 백으로 두세요.",after:"비숍이 e8에 묶였다. 이제 흑 퀸이 되잡으면 Rxe8+다. 퀸이 f8로 막아야 하고, 그 퀸이 잡힌다."},
    {fen:"2r1r1k1/1p3ppB/p6q/2bP4/8/3QR1Pb/PP3P1P/4R1K1 b - - 10 22",pre:"Qxh7",goal:"line",line:["Rxe8+","Bf8","Qxh7+","Kxh7","Rxc8"],end:"+−",text:["백이 h7에 체크하자 흑이 퀸으로 비숍을 잡았다."],q:"백으로 되받으세요."},
    {fen:"2r1r1k1/1p3ppB/p6q/2bP4/8/3QR1Pb/PP3P1P/4R1K1 b - - 10 22",goal:"line",bad:{"Qxh7":["Rxe8+","Bf8","Qxh7+"]},line:["Kf8"],end:"−+",text:["체크하는 기물을 꼭 잡아야 하는 건 아니다."],q:"이제 흑으로 두세요."},
    {fen:"rb1q1rk1/1p1N1ppp/p1n1pn2/1Np5/2P2P2/3Q4/PPB3PP/R1B2RK1 b - - 0 13",pre:"axb5",goal:"line",line:["Nxf6+","gxf6","Qxh7#"],end:"1–0",text:["백 나이트 두 개가 잡힐 자리다. 흑이 b5 나이트를 골랐다."],q:"백으로 되받으세요."},
    {fen:"rb1q1rk1/1p1N1ppp/p1n1pn2/1Np5/2P2P2/3Q4/PPB3PP/R1B2RK1 b - - 0 13",goal:"line",bad:{"axb5":["Nxf6+","gxf6","Qxh7#"]},line:["Qxd7"],end:"",q:"이제 흑으로 두세요."}
  ]
};
const BEST={
  id:"calc-best",
  ko:"상대의 대답 (2) 제일 잘 버티는 수",
  pic:{fen:"5rk1/5Bpp/8/7q/8/8/8/8 b - - 0 1",at:"e8",ar:[["f8","f7"],["h5","f7"],["g8","h8"]]},
  steps:[],
  qz:[
    {fen:"rnb2rk1/pppp1ppp/1b6/6Nq/2BPQ3/2P5/PP5P/RNB4K w - - 1 15",pre:"Bxf7+",ar:[["f8","f7"],["h5","f7"],["g8","h8"]],text:["**상대가 둘 수 있는 수를 다 읽는다. 내가 바라는 대답만 읽으면 안 된다.**","여기서 흑은 셋 중 하나를 둬야 한다. Qxf7, Kh8, Rxf7."]},
    {fen:"rnb2rk1/pppp1Bpp/1b6/6Nq/3PQ3/2P5/PP5P/RNB4K b - - 0 15",pre:"Qxf7",goal:"mate",q:"퀸으로 잡으면?"},
    {fen:"rnb2rk1/pppp1Bpp/1b6/6Nq/3PQ3/2P5/PP5P/RNB4K b - - 0 15",pre:"Kh8",goal:"line",line:["Bxh5"],end:"+−",q:"킹이 피하면?"},
    {fen:"rnb2rk1/pppp1Bpp/1b6/6Nq/3PQ3/2P5/PP5P/RNB4K b - - 0 15",pre:"Rxf7",goal:"line",line:["Qe8+","Rf8","Qxh5"],end:"+−",q:"룩으로 잡으면?",after:"이게 제일 잘 버티는 수다. 그래도 퀸이 잡히니까 Bxf7+를 둬도 된다."},
    {fen:"8/4Bp2/4p1p1/1p1pP2p/k4P1P/P2N2r1/4K3/8 w - - 3 38",goal:"line",line:["Nc5+","Ka5","Bd8#"],end:"1–0",q:"체크하세요."},
    {fen:"8/4Bp2/4p1p1/1pNpP2p/k4P1P/P5r1/4K3/8 b - - 4 38",pre:"Kxa3",goal:"line",line:["Ne4+","Ka4","Nxg3"],hit:[["e4","g3"]],end:"+−",text:["메이트는 흑이 a5로 가 줬을 때만 나온다. 이쪽이 더 잘 버틴다."],q:"이기는 수를 두세요."},
    {fen:"3r1rk1/p1p2pp1/2p4p/8/3P3P/P2QBq2/1P3P1b/R4KR1 w - - 2 18",goal:"line",line:["Rxg7+","Kh8","Qh7#"],end:"1–0",q:"이기는 수를 두세요."},
    {fen:"3r1rk1/p1p2pR1/2p4p/8/3P3P/P2QBq2/1P3P1b/R4K2 b - - 0 18",pre:"Kxg7",goal:"line",line:["Bxh6+","Kxh6","Qxf3"],end:"+−",text:["룩을 잡으면 메이트가 없다."],q:"이기는 수를 두세요."},
    {fen:"5rk1/R2R1p2/2P2bp1/7r/1P1p4/P2B2P1/5PPp/7K b - - 2 30",goal:"line",line:["Re8","Be4","Rxe4"],hit:[["e8","e1"]],end:"−+",text:["e줄이 열려 있고, 백 킹은 구석에 갇혀 있다."],q:"이기는 수를 두세요."},
    {fen:"5rk1/R2R1p2/2P2bp1/7r/1P1p4/P2B2P1/5PPp/7K b - - 2 30",pre:"Re8",goal:"line",line:["Ra8|Re7"],end:"",text:["Be4는 메이트를 못 막았다. 이번에는 백이다."],q:"제일 잘 버티는 수를 두세요.",after:"룩을 하나 주면 Re1+를 막는다. 지는 자리지만 메이트는 피한다."}
  ]
};
const FREE={
  id:"calc-free",
  ko:"두기 전에 확인 (1) 공짜 기물",
  pic:{fen:"8/8/8/7Q/6b1/8/8/8 w - - 0 1",at:"e6",ar:[["h5","g4"]]},
  steps:[],
  qz:[
    {fen:"r4r1k/ppp5/5q1p/4R1pQ/6b1/1BN5/PPP2PPP/4R1K1 w - - 3 22",pre:"Qxg4",goal:"line",line:["Qxf2+","Kh1","Qf1+","Rxf1","Rxf1#"],end:"0–1",text:["**공짜 기물이 보이면 잡은 다음 상대의 체크부터 읽는다.**","백이 g4 비숍을 잡았다."],q:"흑으로 되받으세요."},
    {fen:"r4r1k/ppp5/5q1p/4R1pQ/6b1/1BN5/PPP2PPP/4R1K1 w - - 3 22",goal:"line",bad:{"Qxg4":["Qxf2+","Kh1","Qf1+","Rxf1","Rxf1#"]},line:["Ne4"],hit:[["e4","f6"],["e4","f2"]],end:"+−",q:"이제 백으로 두세요.",after:"f2를 지키면서 퀸을 공격한다. 비숍은 다음에 잡아도 된다."},
    {fen:"4rrk1/p1p3pp/1pn1Nq2/3p4/3P4/1Q2R3/PP3PPP/4R1K1 w - - 1 19",goal:"line",bad:{"Qxd5":["Qxf2+","Kh1","Qf1+","Rxf1","Rxf1#"]},line:["Nxf8"],end:"+−",text:["d5 폰과 f8 룩을 잡을 수 있다."],q:"잡아도 되는 쪽을 잡으세요."},
    {fen:"rnb2kn1/ppp3q1/3p2pB/8/4P2Q/5N2/PbP3PP/RN3K1R b - - 1 13",goal:"line",bad:{"Nxh6":["Qd8+","Kf7","Ng5#"]},line:["Qxh6"],end:"",text:["h6 비숍은 잡아도 된다. 무엇으로 잡을지가 문제다."],q:"비숍을 잡으세요."},
    {fen:"r1b2rk1/ppp3b1/3p1qp1/3Ppn1Q/2P5/P1NBB3/1P3PPP/R4RK1 b - - 4 18",goal:"line",bad:{"Nxe3":["Bxg6","Qxg6","Qxg6"]},line:["gxh5"],end:"−+",text:["상대가 퀸을 그냥 뒀다. 체크를 다 읽어도 아무것도 없으면 잡는다."],q:"이기는 수를 두세요."},
    {fen:"6k1/2R2p2/2r1q1p1/3p2Pp/1p1B1Q2/1P2PPK1/P6P/5b2 w - - 7 42",goal:"line",bad:{"Rxc6":["Qh3+","Kf2","Qg2+","Ke1","Qe2#"]},line:["Kf2"],end:"+−",text:["룩을 잡기 전에 상대의 체크부터 읽는다. 킹 앞에 흑 비숍이 와 있다."],q:"킹부터 안전하게 하세요."},
    {fen:"8/6p1/R2q2kp/3p1b2/3P4/3Q1P2/2P4P/1r4BK b - - 1 33",goal:"line",bad:{"Bxd3":["Rxd6+"]},line:["Rb6"],end:"",text:["d3 퀸도 공짜로 보인다."],q:"흑이 버티는 수를 두세요."}
  ]
};
const LEAVE={
  id:"calc-leave",
  ko:"두기 전에 확인 (2) 떠난 칸과 간 칸",
  pic:{fen:"8/8/8/8/4n3/5P2/7K/8 b - - 0 1",at:"e5",ar:[["e4","f2"]]},
  steps:[],
  qz:[
    {fen:"r2r3k/pp1QNppp/8/8/4p3/2P1P3/q3NPPP/2R1K2R w K - 3 18",pre:"Qg4",goal:"line",line:["Qd2+","Kf1","Qd1+","Rxd1","Rxd1#"],end:"0–1",text:["**기물이 떠나면 지키던 줄과 칸이 빈다.**","백 퀸은 d줄을 막고 있었다."],q:"흑으로 되받으세요."},
    {fen:"r2r3k/pp1QNppp/8/8/4p3/2P1P3/q3NPPP/2R1K2R w K - 3 18",goal:"line",bad:{"Qg4":["Qd2+","Kf1","Qd1+","Rxd1","Rxd1#"],"Qxb7":["Qd2+","Kf1","Qd1+","Rxd1","Rxd1#"]},line:["Qd1"],end:"",q:"이제 백으로 두세요."},
    {fen:"6k1/p1p2ppp/1pn5/3p4/3Pn3/1NPQ3P/PP3PPK/4r3 w - - 2 20",pre:"f3",goal:"line",line:["Rh1+","Kxh1","Nf2+","Kg1","Nxd3"],end:"−+",text:["폰도 마찬가지다. f3으로 나이트를 쫓으면 f2가 빈다."],q:"흑으로 되받으세요."},
    {fen:"r1b1kbnr/1pp2ppp/4p3/p3N3/q1P5/P2PBQ2/1P3PPP/R3KB1R b KQkq - 4 14",pre:"f6",goal:"line",line:["Qh5+","g6","Nxg6"],hit:[["h5","e8"]],end:"+−",text:["나이트를 쫓으려고 f폰을 밀었다."],q:"백으로 되받으세요."},
    {fen:"rnb1k2r/pp3ppp/8/3Q4/8/2q5/P2B1PPP/3RKB1R b Kkq - 1 13",pre:"Qc6",goal:"line",line:["Bb5"],hit:[["b5","c6"],["c6","e8"]],end:"+−",text:["**간 칸도 확인한다.** 퀸이 킹과 같은 대각선에 섰다."],q:"백으로 되받으세요."},
    {fen:"rnb1k2r/pp3ppp/8/3Q4/8/2q5/P2B1PPP/3RKB1R b Kkq - 1 13",goal:"line",bad:{"Qc6":["Bb5"]},line:["Qf6"],end:"",q:"이제 흑으로 두세요."},
    {fen:"1rr3k1/p3ppb1/5n1p/2N3p1/3P4/1P2P3/P4PPP/R4RK1 b - - 2 19",pre:"Rc7",goal:"line",line:["Na6"],hit:[["a6","b8"],["a6","c7"]],end:"+−",text:["룩 두 개가 b8과 c7에 섰다."],q:"백으로 되받으세요."},
    {fen:"6k1/6p1/7p/4P3/3R4/8/r4n2/4R2K w - - 1 40",pre:"Kg2",goal:"line",line:["Nd3+","Kf1","Nxe1"],hit:[["a2","g2"],["d3","e1"]],end:"−+",text:["체크를 피하면서 2단으로 갔다."],q:"흑으로 되받으세요."},
    {fen:"6k1/6p1/7p/4P3/3R4/8/r4n2/4R2K w - - 1 40",goal:"line",bad:{"Kg2":["Nd3+","Kf1","Nxe1"],"Kh2":["Nd3+","Kg3","Nxe1"]},line:["Kg1","Nh3+","Kh1","Nf2+","Kg1"],end:"½–½",q:"이제 백으로 비기세요."}
  ]
};
const LASTMOVE={
  id:"calc-last-move",
  ko:"두기 전에 확인 (3) 상대가 방금 둔 수",
  pic:{fen:"8/8/8/6n1/8/5N2/5PPP/6K1 b - - 0 1",at:"e5",ar:[["g5","f3"]]},
  steps:[],
  qz:[
    {fen:"r1b1k2r/pp3pp1/3qp1p1/3p4/3Pn3/1PNQPN2/P4PPP/R4RK1 b kq - 3 13",pre:["Ng5","Nb5"],goal:"line",line:["Nxf3+","gxf3","Qxh2#"],end:"0–1",text:["**상대가 두면 먼저 그 수로 무엇을 하려는지 본다.** 내가 아무것도 안 하면 다음에 무엇을 둘지 찾으면 된다.","흑이 Ng5를 뒀는데 백은 자기 할 일만 했다."],q:"흑이 노리던 수를 두세요."},
    {fen:"r1b1k2r/pp3pp1/3qp1p1/3p4/3Pn3/1PNQPN2/P4PPP/R4RK1 b kq - 3 13",pre:"Ng5",goal:"line",bad:{"Nb5":["Nxf3+","gxf3","Qxh2#"],"Nxg5":["Qxh2#"],"Rfc1":["Nxf3+"]},line:["Ne5"],end:"",q:"이제 백으로 두세요.",after:"나이트를 피하면서 d6에서 h2로 가는 길을 막는다."},
    {fen:"r7/pp2p1k1/n3B1b1/2pPp1p1/2P2q1r/1PR3N1/P4PP1/3Q1RK1 b - - 1 29",pre:["Rah8","Rf3"],goal:"line",line:["Rh1+","Nxh1","Qh2#"],end:"0–1",text:["흑이 h줄에 룩을 두 개 세웠다. 백은 퀸을 쫓았다."],q:"흑이 노리던 수를 두세요."},
    {fen:"r7/pp2p1k1/n3B1b1/2pPp1p1/2P2q1r/1PR3N1/P4PP1/3Q1RK1 b - - 1 29",pre:"Rah8",goal:"line",bad:{"Rf3":["Rh1+","Nxh1","Qh2#"],"Bh3":["g4"]},line:["Re1"],end:"",q:"이제 백으로 두세요.",after:"킹이 나갈 f1이 비었다."},
    {fen:"r2qk2r/pp1b1p2/2p5/4b3/2B1P3/5QN1/P1P3PP/1R3RK1 b kq - 3 19",pre:["Bd4+","Kh1"],goal:"line",line:["Rxh2+","Kxh2","Qh4#"],end:"0–1",text:["백은 체크만 피했다."],q:"흑이 노리던 수를 두세요."},
    {fen:"r2qk2r/pp1b1p2/2p5/4b3/2B1P3/5QN1/P1P3PP/1R3RK1 b kq - 3 19",pre:"Bd4+",goal:"line",bad:{"Kh1":["Rxh2+","Kxh2","Qh4#"]},line:["Rf2"],end:"",q:"이제 백으로 막으세요."},
    {fen:"r4r1k/1b1q1p1p/p2p4/1p2nN2/4P3/1pP1Q3/P1P2RPP/5RK1 w - - 0 23",pre:"Qh6",goal:"line",bad:{"Rg8":["Qf6+","Rg7","Qxg7#"],"Nf3+":["Rxf3"]},line:["f6"],end:"−+",text:["흑도 똑같이 확인한다."],q:"흑으로 막으세요."},
    {fen:"r3k2r/ppq2pp1/2P5/4b3/8/1Q2PBp1/PP3PP1/R4RK1 b kq - 0 19",pre:"Qd6",goal:"line",bad:{"cxb7":["Rh1+","Kxh1","Qh6+","Bh5","Qxh5+"],"Qxb7":["Rh1+","Kxh1","Qh6+","Bh5","Qxh5+"]},line:["fxg3"],end:"+−",text:["b7 폰을 잡으면 룩까지 노린다."],q:"제일 좋은 수를 두세요.",after:"흑은 Rh1+ 다음 Qh6+로 들어가는 메이트를 노렸다. g3 폰이 없으면 메이트도 없다."}
  ]
};
const CALC_MIX={
  id:"calc-mix",
  ko:"수 읽기 종합",
  pic:{fen:"1r6/2k1b3/p3p3/1b1p4/2pP1Prq/2P1P3/1P2Q1PP/R1BB2RK b - - 1 27",at:"e4"},
  steps:[],
  qz:[
    {fen:"1r6/2k1b3/p3p3/1b1p4/2pP1Prq/2P1P3/1P2Q1PP/R1BB2RK b - - 1 27",goal:"line",line:["Qxh2+","Kxh2","Rh8#"],end:"0–1",tag:"체크",q:"이기는 수를 두세요."},
    {fen:"r4rk1/4bppp/1q1p4/8/1R3Bn1/P4N2/Q4PPP/5RK1 b - - 0 24",goal:"line",line:["Qxb4","axb4","Rxa2"],end:"−+",tag:"잡는 수",q:"이기는 수를 두세요."},
    {fen:"r3r2k/1b4p1/p2qp3/np3pN1/5P2/1QPB2P1/P4P1P/3RR1K1 b - - 7 26",goal:"line",bad:{"Nxb3":["Nf7+","Kg8","Nxd6"],"Qxd3":["Qa3"]},line:["Qc6"],end:"",tag:"공짜 기물",q:"제일 좋은 수를 두세요."},
    {fen:"5r1k/1b2b1pp/pp6/2q5/P3pN2/1Q4PP/RB5K/8 w - - 4 29",goal:"line",line:["Bxg7+","Kxg7","Ne6+","Kh8","Nxc5"],end:"+−",tag:"체크",q:"이기는 수를 두세요."},
    {fen:"8/p5pk/7p/1p6/2pp1PR1/3P4/PPP1RK2/3q4 w - - 0 36",goal:"line",bad:{"dxc4":["d3"]},line:["Rg1","Qxg1+","Kxg1"],end:"+−",tag:"위협",q:"이기는 수를 두세요."},
    {fen:"1q3rk1/3b1pbp/6p1/3Pp3/8/1NQ4P/P3B1PK/R4R2 b - - 0 22",goal:"line",line:["e4+","Qg3","Be5"],end:"−+",tag:"체크",q:"이기는 수를 두세요."},
    {fen:"3nr1k1/p1p1rp2/5p1p/8/3P1bb1/2PB1N2/PP1N1PPP/R3R1K1 b - - 1 17",goal:"line",bad:{"Bxd2":["Rxe7","Rxe7","Nxd2"]},line:["Rxe1+"],end:"",tag:"공짜 기물",q:"제일 좋은 수를 두세요."},
    {fen:"r2q1rk1/3b3p/p1p3N1/3p2bQ/3Pp3/4P2P/PP2N1P1/2R2RK1 b - - 0 22",goal:"line",bad:{"hxg6":["Qxg6+","Kh8","Rxf8+"]},line:["Bxe3+","Kh1","hxg6"],end:"−+",tag:"수순",q:"이기는 수를 두세요."},
    {fen:"r5k1/pp1b3p/1n1p2Pb/3P4/P6q/1P1B1r1P/1BP3P1/1R3RK1 w - - 0 24",goal:"line",bad:{"Rxf3":["hxg6"]},line:["gxh7+","Kf7","Rxf3+"],end:"+−",tag:"수순",q:"이기는 수를 두세요."},
    {fen:"3rr1k1/pb3p2/1p4pp/2pNP3/P4Pnq/4P3/1P2Q1B1/3RR1K1 w - - 2 25",goal:"line",bad:{"Nf6+":["Nxf6"]},line:["Qxg4","Qxg4","Nf6+","Kg7","Nxg4"],end:"+−",tag:"잡는 수",q:"이기는 수를 두세요."}
  ]
};
/* 학습 홈에서는 수비 다음, 전략 레슨 앞에 놓는다 */
window.STRATEGY.unshift({t:"수 읽기",list:[CHECKS,CAPTURES,THREATS,CANDIDATES,ORDER,REPLY,BEST,FREE,LEAVE,LASTMOVE,CALC_MIX]});
}
