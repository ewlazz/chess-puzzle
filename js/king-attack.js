"use strict";
/* 킹 공격 레슨: 중앙에 남은 킹, 폰 스톰, 룩 끌어올리기, 더블 비숍 희생. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   직접 두는 자리는 Stockfish로 다른 수보다 나은 수를 골랐다. */
{
const CENTER_KING={
  id:"center-king",
  ko:"중앙에 남은 킹 (1) 줄 열기",
  pic:{fen:"r3k2r/5ppp/8/4R3/8/8/8/6K1 b - - 0 1",at:"c8",ar:[["e5","e8"]]},
  steps:[],
  qz:[
    {fen:"r3k2r/ppp2ppp/2n5/8/8/5N2/PPP2PPP/R4RK1 w kq - 0 1",pre:["Rfe1+","Kf8"],ar:[["e1","e8"]],text:["**캐슬링을 미루다가 d줄이나 e줄이 열리면 킹이 바로 공격받는다.**","킹이 한 번 움직이면 캐슬링은 끝이고, h8 룩은 구석에 갇힌다."]},
    {fen:"r1b1kb1r/1pp1q1pp/p1n2p2/3pp3/3P1B2/2PBPN2/PP1Q1PPP/R3R1K1 w kq - 0 11",goal:"line",line:["e4","dxe4","Bxe4"],ar:[["e1","e8"]],end:"",text:["e줄에 룩이 섰는데 폰이 막고 있다. 그러면 폰을 밀어서 연다."],q:"e줄을 여세요."},
    {fen:"r3k2r/ppB1q1bp/2n1b1p1/3p4/3P4/3Q1N2/PPP2PPP/R3R1K1 w kq - 1 14",goal:"line",line:["Rxe6","Qxe6","Re1"],hit:[["e6","e8"]],end:"+−",text:["줄이 열려 있으면 룩을 희생해도 된다. 다른 룩이 바로 따라온다."],q:"퀸을 킹 앞에 묶으세요."},
    {fen:"3rk2r/4n1pp/pp3p2/2pQ4/3p3q/8/PPP2PPP/1K1RR3 w k - 2 25",goal:"line",line:["Rxe7+","Kxe7","Re1+","Kf8","Qxd8+"],end:"+−",q:"킹을 끌어내세요."},
    {fen:"r1b1k2r/1pp1np2/p7/P6q/1PB1P1p1/1QP3P1/5P2/3RR1K1 w kq - 3 26",goal:"line",line:["Bxf7+","Qxf7","Rd8+","Kxd8","Qxf7"],hit:[["f7","e8"],["f7","h5"]],end:"+−",text:["퀸을 지키는 건 킹뿐이다. 킹을 d8로 끌어내면 퀸이 남는다."],q:"퀸을 잡으세요."},
    {fen:"r1b1k2r/ppQ1bppp/2q1p3/2p5/8/4P3/PP4PP/3R1RK1 w kq - 2 20",goal:"line",line:["Rd8+","Bxd8","Qxf7#"],hit:[["d8","e8"]],end:"1–0",text:["비숍이 e7을 비우면 7단이 열린다. f7은 킹 혼자 지키는 칸이다."],q:"2수 메이트하세요."}
  ]
};
const CENTER_KING_2={
  id:"center-king-2",
  ko:"중앙에 남은 킹 (2) 붙잡아 두기",
  pic:{fen:"4k2r/5p1p/7B/8/8/8/8/8 b - - 0 1",at:"e8",ar:[["h6","f8"]]},
  steps:[],
  qz:[
    {fen:"r1bqk1nr/pppp1ppp/1bn5/8/2B1P3/2P2N2/P4PPP/RNBQ1RK1 w kq - 0 8",pre:"Ba3",ar:[["a3","f8"]],text:["**킹은 공격받는 칸을 지나갈 수 없다. 그래서 f8을 노리면 캐슬링을 못 한다.**","에반스 갬빗에서 자주 나온다."]},
    {fen:"r1bqk1nr/pppp1pp1/1bn4p/8/2B1P3/B1P2N2/P4PPP/RN1Q1RK1 w kq - 0 9",ar:[["a3","f8"]],goal:"line",line:["Bxf7+","Kxf7","Qd5+","Ke8","Qh5+","g6","Qxg6#"],hit:[["f7","e8"]],end:"1–0",text:["a3 비숍이 e7과 f8을 막고 있어서 킹이 돌아가도 갈 곳이 없다."],q:"4수 메이트하세요."},
    {fen:"rn1qkb1r/5ppp/p2p4/1p4P1/3N1pQ1/1B6/PPP2P1P/2KR3b w kq - 0 14",goal:"line",line:["Bxf7+","Kxf7","Qe6#"],hit:[["f7","e8"]],end:"1–0",text:["룩과 비숍이 모자라도 킹이 중앙에 있으면 이길 수 있다."],q:"2수 메이트하세요."},
    {fen:"r1b1kbr1/pppq1p1p/3p1Qp1/6B1/3pP1n1/1B6/PPP2PPP/R3K1NR w KQq - 3 12",goal:"line",line:["Bxf7+","Qxf7","Qd8#"],hit:[["f7","e8"]],end:"1–0",q:"2수 메이트하세요."},
    {fen:"r1bqk2r/1p1p1ppp/p1nQ4/4p1B1/2B1n3/8/PPP2PPP/RN2K2R w KQkq - 0 10",goal:"line",line:["Bxf7+","Kxf7","Qd5+","Ke8","Bxd8"],hit:[["f7","e8"]],end:"+−",text:["d6 퀸이 공격받고 있다. 퀸을 피하기 전에 체크부터 한다."],q:"퀸을 잡으세요."},
    {fen:"r7/p2nkp2/7Q/2bqp3/Ppp1n1b1/4B3/NP3PPP/R3KBNR b KQ - 2 16",goal:"line",line:["Qd2+","Bxd2","Bxf2#"],hit:[["d2","e1"]],end:"0–1",text:["백 킹도 똑같이 당한다. e1에 있으면 f2가 약하다."],q:"2수 메이트하세요."},
    {fen:"2r1k2r/5p1p/p2pNP2/3bP2Q/1p6/2qB4/P1Pb3P/1K1R2R1 w k - 1 25",goal:"line",line:["Qxf7+","Kxf7","Rg7+","Kxe6","Re7#"],hit:[["f7","e8"]],end:"1–0",q:"3수 메이트하세요."},
    {fen:"r1b1kb1r/3pnppp/p3B3/1p2N3/8/4B3/PPq2PPP/3RR1K1 w kq - 0 20",goal:"line",line:["Bxf7+","Kd8","Bb6+","Qc7","Nc6+","Nxc6","Re8#"],hit:[["f7","e8"]],end:"1–0",text:["퀸이 없어도 된다. 룩 두 개가 d줄과 e줄에 있으면 충분하다."],q:"4수 메이트하세요."}
  ]
};
const CENTER_KING_3={
  id:"center-king-3",
  ko:"중앙에 남은 킹 (3) 슈타이니츠의 판",
  pic:{fen:"r3k3/pp1qn1p1/5p2/4R1N1/8/8/8/8 b - - 0 1",at:"d8",ar:[["e5","e7"]]},
  steps:[],
  qz:[
    {fen:"r3k2r/pppqn1pp/5p2/8/3P4/5N2/PP2QPPP/2R1R1K1 b kq - 3 16",pre:"c6",ar:[["e2","e7"]],text:["1895년 헤이스팅스에서 슈타이니츠가 폰 바르델레벤에게 이긴 판이다.","흑은 캐슬링을 못 한다. 킹이 떠나면 e7 나이트가 잡힌다. 그래서 Kf7로 걸어 나가려고 한다."]},
    {fen:"r3k2r/pp1qn1pp/2p2p2/8/3P4/5N2/PP2QPPP/2R1R1K1 w kq - 0 17",goal:"line",line:["d5"],end:"",text:["킹이 나가기 전에 열어야 한다.","폰을 희생하면 나이트가 갈 d4가 비고, c줄도 열린다."],q:"폰을 희생하세요."},
    {fen:"r3k2r/pp1qn1pp/2p2p2/3P4/8/5N2/PP2QPPP/2R1R1K1 b kq - 0 17",pre:"cxd5",goal:"line",line:["Nd4","Kf7","Ne6"],hit:[["d4","e6"]],end:"",text:["나이트가 갈 곳은 e6이다. 쫓아낼 폰이 없다."],q:"나이트를 e6으로 보내세요."},
    {fen:"r6r/pp1qnkpp/4Np2/3p4/8/8/PP2QPPP/2R1R1K1 b - - 3 19",pre:"Rhc8",goal:"line",line:["Qg4"],hit:[["g4","g7"]],end:"",text:["이제 g7과 d7을 한꺼번에 노린다."],q:"퀸을 옮기세요."},
    {fen:"r1r5/pp1qnkpp/4Np2/3p4/6Q1/8/PP3PPP/2R1R1K1 b - - 5 20",pre:"g6",goal:"line",line:["Ng5+","Ke8","Rxe7+"],hit:[["g5","f7"],["g4","d7"]],end:"",text:["나이트가 비키면서 체크하면 퀸끼리 마주 본다. 흑은 d7 퀸을 지키러 킹을 e8로 돌려보낼 수밖에 없다."],q:"공격을 이어 가세요."},
    {fen:"r1r1k3/pp1qR2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R3K1 b - - 0 22",pre:["Kxe7","Re1+","Kd6","Qb4+"],text:["킹으로 룩을 잡으면 e줄에서 쫓긴다."]},
    {fen:"r1r1k3/pp1qR2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R3K1 b - - 0 22",pre:["Qxe7","Rxc8+","Rxc8","Qxc8+"],text:["퀸으로 잡으면 c8이 무너진다. 흑은 나이트 하나가 모자란다."]},
    {fen:"r1r1k3/pp1qR2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R3K1 b - - 0 22",pre:"Kf8",ar:[["c8","c1"]],goal:"line",line:["Rf7+","Kg8","Rg7+","Kh8","Rxh7+"],end:"1–0",text:["둘 다 안 되니까 킹이 피했다. 이제 흑이 c1을 노린다. 백은 체크를 멈추면 안 된다.","룩을 킹으로 잡으면 d7 퀸이 체크와 함께 잡힌다.[1]"],tip:"폰 바르델레벤은 기권한다는 말도 없이 대국장을 나가 버렸다.",q:"룩으로 계속 체크하세요."}
  ]
};
const PAWN_STORM={
  id:"pawn-storm",
  ko:"폰 스톰 (1) 반대쪽 캐슬링",
  pic:{fen:"5rk1/5p1p/6p1/6PP/8/8/8/8 b - - 0 1",at:"e8",ar:[["h5","g6"]]},
  steps:[],
  qz:[
    {fen:"r4rk1/pp1bppbp/2np1np1/q7/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 1",pre:["h4","Rfc8","h5"],ar:[["h5","g6"]],text:["**캐슬링한 쪽이 서로 다르면 상대 킹 앞으로 폰을 민다. 폰 스톰이라고 한다.**","내 킹은 반대쪽에 있어서 폰이 떠나도 괜찮다. 같은 쪽에 캐슬링했으면 내 킹 앞이 먼저 빈다."]},
    {fen:"6k1/pp3p1p/6p1/7P/8/8/PPP5/1K5R w - - 0 1",pre:["hxg6","hxg6"],ar:[["h1","h8"]],text:["폰을 미는 이유는 줄을 열기 위해서다.","폰을 바꾸면 h1 룩이 가만히 있어도 h8까지 본다."]},
    {fen:"6k1/pp3p1p/6p1/7P/8/8/PPP5/1K5R w - - 0 1",pre:"h6",text:["바꾸지 않고 지나치면 줄이 닫힌다. h1 룩은 할 일이 없어진다."]},
    {fen:"r3r1k1/1pqb1p1p/p1pb2pB/3p4/3P1P1P/3B2Q1/PPP3P1/2KR3R w - - 1 18",goal:"line",line:["h5"],hit:[["h5","g6"]],end:"",text:["어느 폰을 밀지는 상대 폰이 정해 준다. 폰이 g6에 있으면 h폰이 부딪힌다."],q:"폰을 미세요."},
    {fen:"r2q1rk1/1ppnbpp1/p1bp3p/5P2/4P1P1/2NB2QP/PPPB4/2KR3R w - - 2 16",goal:"line",line:["h4"],hit:[["g4","g5"],["h4","g5"]],end:"",text:["폰이 h6에 있으면 g폰이 부딪힌다.","g5를 바로 두면 그냥 잡히니까 먼저 받친다."],q:"g5를 준비하세요."},
    {fen:"r4rk1/1bq1bppp/p1np1n2/1p2p3/4P1P1/PNN1BP2/1PPQ3P/2KR1B1R w - - 1 13",goal:"line",line:["g5"],hit:[["g5","f6"]],end:"",text:["밀면서 기물을 공격하면 한 수를 번다. f6 나이트는 킹을 지키는 기물이다."],q:"나이트를 쫓으세요."},
    {fen:"5rk1/5ppp/p2Q4/q2P4/2p1RPPP/1P6/PP3r2/1K1R4 b - - 0 28",goal:"line",line:["c3","Rde1","c2+","Ka1","Qxe1+"],hit:[["c3","b2"]],end:"−+",text:["상대도 똑같이 민다. **막기만 하면 늦는다. 먼저 도착하는 쪽이 이긴다.**","백 폰은 아직 4단이다. 흑이 빠르다."],q:"먼저 도착하세요."},
    {fen:"r1r2n1k/1p3ppp/5N2/4Q3/p2pP3/3q1B1P/1P1B1PP1/K2R3R b - - 2 26",goal:"line",line:["a3"],hit:[["a3","b2"]],end:"",text:["기물을 잡는 것보다 폰 한 칸이 셀 때도 있다."],q:"킹 앞을 여세요."}
  ]
};
const PAWN_STORM_2={
  id:"pawn-storm-2",
  ko:"폰 스톰 (2) 줄이 열린 다음",
  pic:{fen:"5rk1/5p2/5Pp1/7Q/8/8/8/8 b - - 0 1",at:"e8",ar:[["h5","h8"]]},
  steps:[],
  qz:[
    {fen:"2rqr1k1/pp3p1p/1b3p2/5PP1/2p2B1P/P5Q1/1Pp5/2K2R1R w - - 0 23",goal:"line",line:["gxf6+","Kh8","Qg7#"],hit:[["f6","g7"]],end:"1–0",text:["폰이 6단에 가면 퀸이 들어갈 칸을 지켜준다."],q:"2수 메이트하세요."},
    {fen:"3r1rk1/pp3pp1/1qp5/6Pp/4N2P/b2P2R1/PP6/1K1QN3 w - - 3 25",goal:"line",line:["Nf6+","gxf6","gxf6+","Kh8","Qxh5#"],hit:[["f6","g8"]],end:"1–0",text:["폰이 막혀 있으면 기물을 희생해서 연다. 폰이 잡으면 g줄이 열린다."],q:"3수 메이트하세요."},
    {fen:"1k2r2r/p1p3p1/Qp6/1Rq1p2n/2N1P2p/2P2P2/P5PP/5R1K b - - 5 23",goal:"line",line:["Ng3+","hxg3","hxg3#"],hit:[["g3","h1"]],end:"0–1",text:["h폰 뒤에 룩이 있다. 폰이 비키면 바로 체크다."],q:"2수 메이트하세요."},
    {fen:"2k3rr/1p3p2/p3p3/3P2q1/4Qn2/2N2P1p/PP5P/4R1RK b - - 2 28",goal:"line",line:["Qg2+","Rxg2","hxg2+","Kg1","Nh3#"],hit:[["g2","h1"]],end:"0–1",text:["h3까지 간 폰은 g2를 지킨다. 퀸을 희생할 수 있다."],q:"3수 메이트하세요."},
    {fen:"4rrk1/5p2/6p1/p1p1P1Pp/qp1p3P/3P2Q1/1P1B4/1KR1NR2 b - - 2 35",goal:"line",line:["b3","Rc4","Qa2+","Kc1","Qa1#"],hit:[["b3","a2"]],end:"0–1",text:["퀸사이드도 똑같다. 폰이 b3에 가면 a2에 퀸이 들어간다."],q:"퀸이 들어갈 칸을 만드세요."},
    {fen:"rq3rk1/2p2ppp/2p1b3/2N1P1PP/3P4/p1p2P2/P1P1Q3/KR3B1R b - - 2 23",goal:"line",line:["Qb2+","Rxb2","axb2+","Kb1","Bxa2#"],hit:[["b2","a1"]],end:"0–1",text:["백은 g5와 h5까지 왔는데 한 수 늦었다."],q:"3수 메이트하세요."},
    {fen:"r5k1/2q2pp1/4p3/4PP2/2NP2Pp/pr1R3P/1PQ5/1K5R b - - 0 31",goal:"line",line:["Rxb2+","Nxb2","a2+","Ka1","Qxc2"],hit:[["b2","b1"]],end:"−+",text:["a폰이 킹을 구석으로 몰면 c2 퀸을 지킬 기물이 없다."],q:"퀸을 잡으세요."}
  ]
};
const PAWN_STORM_3={
  id:"pawn-storm-3",
  ko:"폰 스톰 (3) 카르포프의 판",
  pic:{fen:"4r1k1/3bpp1p/3p1npQ/8/8/8/8/8 b - - 0 1",at:"e8",ar:[["h6","h7"]]},
  steps:[],
  qz:[
    {fen:"3q1rk1/pp1bppbp/3p1np1/8/2rNP2P/2N1BP2/PPPQ2P1/2KR3R w - - 0 14",pre:["h5","Nxh5","g4","Nf6"],ar:[["h1","h7"]],text:["1974년 후보자 결승 2국, 카르포프가 코르치노이에게 이긴 판이다.","h폰을 그냥 희생했다. 폰 하나보다 h줄이 더 비싸다."]},
    {fen:"3q1rk1/pp1bppbp/3p1np1/8/2rNP1P1/2N1BP2/PPPQ4/2KR3R w - - 1 16",pre:["Nde2","Qa5"],ar:[["c4","c3"],["e2","c3"]],text:["흑은 c3에 룩을 희생해서 백 킹 앞을 깨려고 한다.","그래서 공격하기 전에 나이트로 c3을 한 번 더 지켰다."]},
    {fen:"5rk1/pp1bppbp/3p1np1/q7/2r1P1P1/2N1BP2/PPPQN3/2KR3R w - - 3 17",goal:"line",line:["Bh6","Bxh6","Qxh6"],hit:[["h6","g7"]],end:"",text:["g7 비숍은 흑 킹을 지키는 제일 중요한 기물이다."],q:"비숍을 바꾸세요."},
    {fen:"5rk1/pp1bpp1p/3p1npQ/q7/2r1P1P1/2N2P2/PPP1N3/2KR3R b - - 0 18",pre:["Rfc8","Rd3","R4c5"],ar:[["d3","c3"]],text:["이제 킹 말고 h7을 지키는 건 f6 나이트뿐이다.","d3 룩이 c3을 지키면 e2 나이트가 공격하러 갈 수 있다."]},
    {fen:"2r3k1/pp1bpp1p/3p1npQ/q1r5/4P1P1/2NR1P2/PPP1N3/2K4R w - - 4 20",goal:"line",line:["g5"],hit:[["g5","f6"]],end:"",text:["h7을 지키는 나이트를 쫓는다. 폰을 또 희생해도 된다."],q:"나이트를 공격하세요."},
    {fen:"2r3k1/pp1bpp1p/3p1npQ/q1r3P1/4P3/2NR1P2/PPP1N3/2K4R b - - 0 20",pre:"Rxg5",goal:"line",line:["Rd5","Rxd5","Nxd5"],hit:[["d5","g5"],["d5","a5"]],end:"",text:["흑 룩과 퀸은 5단에서 킹을 지킨다. 그 길을 룩으로 끊는다.","바꾸면 나이트가 d5에 서서 f6을 노린다."],q:"5단을 막으세요."},
    {fen:"2r3k1/pp1bpp1p/3p1npQ/q2N4/4P3/5P2/PPP1N3/2K4R b - - 0 22",pre:"Re8",goal:"line",line:["Nef4"],hit:[["f4","d5"]],end:"",text:["여기서 Nxf6+를 서두르면 e7 폰이 나이트를 잡는다. e7이 비어서 킹이 도망간다.","먼저 다른 나이트를 데려온다."],q:"나이트를 데려오세요."},
    {fen:"4r1k1/pp1bpp1p/3p1npQ/q2N4/4PN2/5P2/PPP5/2K4R b - - 2 23",pre:"Bc6",goal:"line",line:["e5"],hit:[["e5","f6"]],end:"",text:["Nxf6+ 다음 Nh5를 두면 흑이 Qg5+로 퀸을 바꾼다.","그 길을 폰으로 막는다. 또 5단이다."],q:"5단을 막으세요."},
    {fen:"4r1k1/pp2pp1p/2bp1npQ/q2NP3/5N2/5P2/PPP5/2K4R b - - 0 24",pre:"Bxd5",goal:"line",line:["exf6","exf6","Qxh7+","Kf8","Qh8+","Ke7","Nxd5+","Qxd5","Re1+","Kd7","Qxe8+"],end:"1–0",text:["나이트를 잡으면 h7이 빈다. h줄을 연 폰 하나가 여기까지 왔다."],q:"끝까지 공격하세요."}
  ]
};
const ROOK_LIFT={
  id:"rook-lift",
  ko:"룩 끌어올리기 (1) 3단과 4단",
  pic:{fen:"8/8/8/8/8/4R3/5PPP/6K1 w - - 0 1",at:"e4",ar:[["e3","h3"]]},
  steps:[],
  qz:[
    {fen:"r2q1rk1/pp1b1ppp/4p3/3p4/3P4/3B4/PP3PPP/R2QR1K1 w - - 0 1",pre:["Re3","Rc8","Rh3"],ar:[["e1","e3"],["e3","h3"]],text:["**룩을 3단으로 올린 다음 옆으로 옮겨서 킹을 공격하는 수다.**","폰을 안 밀어도 룩이 두 수 만에 h줄에 선다."]},
    {fen:"r5k1/1p3ppp/1n2rP2/p1ppP1q1/P2p4/1B1P1R2/1PP1Q1PP/4R1K1 w - - 1 21",goal:"line",line:["Rg3"],hit:[["g3","g5"],["g3","g7"]],end:"+−",text:["3단에 올라온 룩은 한 수면 옆으로 간다."],q:"퀸을 공격하세요."},
    {fen:"1r1q1r1k/6bp/2npb3/p2Npp1Q/R1B2P2/1PP1NR2/6PP/6K1 w - - 1 23",goal:"line",line:["Rh3"],hit:[["h3","h7"]],end:"",text:["퀸 뒤에 룩이 서면 h7을 두 번 노린다."],q:"룩을 옮기세요."},
    {fen:"rq3r2/p4p1k/2n2Bp1/5bQp/4R3/3p4/PPP2PPP/R5K1 w - - 4 22",goal:"line",line:["Rh4"],hit:[["h4","h5"]],end:"",text:["4단으로도 간다. 폰 앞에 서니까 길이 더 넓다. 대신 폰이나 비숍에 쫓기기 쉽다."],q:"룩을 옮기세요."},
    {fen:"r4rk1/pq1n1ppp/2p1pb1B/3pN3/3P2Q1/1PP4P/P4PP1/R3R1K1 w - - 13 20",goal:"line",line:["Re3"],hit:[["e3","g3"]],end:"",text:["퀸과 비숍이 벌써 g7을 노린다. 모자란 건 룩이다."],q:"룩을 데려오세요."},
    {fen:"5r1k/p5p1/1p3r2/3p2qp/P2Pp3/1Q2P2P/1P2RPP1/5RK1 b - - 0 25",goal:"line",line:["Rg6"],hit:[["g6","g2"]],end:"",text:["흑은 6단이다."],q:"룩을 옮기세요."},
    {fen:"1r4k1/p1b2p1p/4r3/3p1Qp1/3P4/4P1q1/PP4B1/R1BR2K1 b - - 1 25",goal:"line",line:["Rh6"],hit:[["h6","h1"]],end:"",text:["f7을 노리는 퀸을 막는 것보다 룩이 먼저 h줄에 가는 게 빠르다."],q:"룩을 옮기세요."},
    {fen:"5rk1/1b3p1p/p3pp2/1p1qP3/3B1Q2/1P1P1R2/P1r3PP/6K1 w - - 0 24",goal:"line",line:["Rg3+","Kh8","Qxf6#"],hit:[["g3","g8"]],end:"1–0",q:"2수 메이트하세요."}
  ]
};
const ROOK_LIFT_2={
  id:"rook-lift-2",
  ko:"룩 끌어올리기 (2) 희생하고 끝내기",
  pic:{fen:"6rk/6pp/8/8/7R/8/8/8 b - - 0 1",at:"e7",ar:[["h4","h7"]]},
  steps:[],
  qz:[
    {fen:"3r1r1k/2q1b1pp/1p1n1p2/p1p5/2Q1PR1N/2P1B2P/PP4P1/5RK1 w - - 2 23",goal:"line",line:["Ng6+","hxg6","Rh4#"],hit:[["g6","h8"]],end:"1–0",text:["룩이 올라와 있으면 h7 폰 하나만 치우면 된다. 나이트를 희생해서 치운다."],q:"2수 메이트하세요."},
    {fen:"r4r1k/1b4pp/1q2Bp2/p2PpP1Q/3bP1P1/5R2/3p3P/R6K w - - 0 27",goal:"line",line:["Qxh7+","Kxh7","Rh3#"],hit:[["h7","h8"]],end:"1–0",text:["퀸을 희생해도 룩 하나로 메이트가 된다."],q:"2수 메이트하세요."},
    {fen:"7k/6pp/p1p3rq/1p3r2/4b3/P1P1PP2/1P2BQPP/4R1RK b - - 3 26",goal:"line",line:["Qxh2+","Kxh2","Rh5+","Qh4","Rxh4#"],hit:[["h2","h1"]],end:"0–1",q:"3수 메이트하세요."},
    {fen:"6k1/pp3ppp/4r1r1/3q4/PP1P2P1/2P1B3/4QPP1/R5RK b - - 0 26",goal:"line",line:["Rh6+","Bxh6","Rxh6#"],hit:[["h6","h1"]],end:"0–1",text:["룩 두 개가 올라왔으면 하나는 희생해도 된다."],q:"2수 메이트하세요."},
    {fen:"5k2/1q3r2/2r1pQ1p/1pPp4/1P6/2P4R/5PPP/5K2 w - - 1 30",goal:"line",line:["Qd8+","Kg7","Rg3+","Kh7","Qg8#"],hit:[["d8","f8"]],end:"1–0",text:["3단에 있는 룩은 h줄도 g줄도 갈 수 있다."],q:"3수 메이트하세요."},
    {fen:"4rbk1/rp3p1p/p3p1p1/4B1P1/3PbP1Q/2P2R2/q6P/4R1K1 w - - 0 26",goal:"line",line:["Qxh7+","Kxh7","Rh3+","Bh6","Rxh6+","Kg8","Rh8#"],hit:[["h7","g8"]],end:"1–0",text:["e5 비숍이 h8을 지켜준다."],q:"4수 메이트하세요."}
  ]
};
const DOUBLE_BISHOP={
  id:"double-bishop",
  ko:"더블 비숍 희생 (1) 순서",
  pic:{fen:"5rk1/5ppp/8/4BB2/8/8/8/8 b - - 0 1",at:"e8",ar:[["f5","h7"],["e5","g7"]]},
  steps:[],
  qz:[
    {fen:"r1q2rk1/pb2bppp/1p2p3/2pp4/5P2/1P1BP3/PBP1Q1PP/R4RK1 w - - 0 1",pre:["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7"],ar:[["g7","g8"]],text:["**비숍 두 개를 h7과 g7에 차례로 희생해서 킹 앞을 비우는 공격이다.**","그릭 기프트는 나이트가 따라오고, 이건 비숍이 하나 더 들어간다."]},
    {fen:"r1q2rk1/pb2bppp/1p2p3/2pp4/5P2/1P1BP3/PBP1Q1PP/R4RK1 w - - 0 1",pre:["Bxh7+","Kxh7","Qh5+","Kg8"],goal:"line",line:["Bxg7"],hit:[["g7","g8"]],end:"",text:["여기서 룩부터 올리면 늦다. 흑이 f폰을 밀고 버틴다."],q:"두 번째 비숍을 희생하세요."},
    {fen:"r1q2rk1/pb2bpB1/1p2p3/2pp3Q/5P2/1P2P3/P1P3PP/R4RK1 b - - 0 3",pre:"Kxg7",goal:"line",line:["Qg4+","Kh7","Rf3"],hit:[["g4","g7"]],end:"",text:["Qg4+로 킹을 h줄에 묶는다. g줄로는 못 돌아온다.","그다음은 룩 끌어올리기다. 퀸과 룩이면 충분하다."],q:"체크하고 룩을 올리세요."},
    {fen:"r1q2r2/pb2bp1k/1p2p3/2pp4/5PQ1/1P2PR2/P1P3PP/R5K1 b - - 0 5",pre:["Bh4","Qxh4+","Kg6","Qg4+","Kh6"],goal:"mate",text:["비숍으로 h줄을 막아도 룩이 갈 자리는 그대로다."],q:"메이트하세요."},
    {fen:"r1q2r2/pb2bp1k/1p2p3/2pp4/5PQ1/1P2PR2/P1P3PP/R5K1 b - - 0 5",pre:"Qd8",goal:"line",line:["Rh3+","Bh4","Rxh4+","Qxh4","Qxh4+"],end:"+−",text:["제일 오래 버티는 수는 퀸을 내주는 것이다. 그래도 백이 많이 앞선다."],q:"퀸을 잡으세요."},
    {fen:"r1q2rk1/pb2bpB1/1p2p3/2pp3Q/5P2/1P2P3/P1P3PP/R4RK1 b - - 0 3",pre:"f5",goal:"line",line:["Be5"],end:"",text:["흑이 두 번째 비숍을 안 잡고 f5로 킹의 길을 연다.","비숍이 그냥 물러나면 된다. 흑 킹 앞에는 폰이 없다."],q:"비숍을 피하세요."},
    {fen:"r1q2rk1/pb2bpB1/1p2p3/2pp3Q/5P2/1P2P3/P1P3PP/R4RK1 b - - 0 3",pre:"f6",goal:"line",line:["Rf3"],hit:[["f3","g3"]],end:"",text:["f6으로 비숍을 가두면 비숍을 내버려 두고 룩이 온다."],q:"룩을 올리세요."}
  ]
};
const DOUBLE_BISHOP_2={
  id:"double-bishop-2",
  ko:"더블 비숍 희생 (2) 라스커의 판",
  pic:{fen:"5rk1/4bppB/4p3/4B2Q/8/8/8/8 b - - 0 1",at:"e8",ar:[["h7","g8"]]},
  steps:[],
  qz:[
    {fen:"r4rk1/1b2bppp/ppq1pn2/2ppB3/5P2/1P1BP1N1/P1PPQ1PP/R4RK1 w - - 0 14",pre:["Nh5","Nxh5"],ar:[["d3","h7"],["e5","g7"]],text:["1889년 암스테르담에서 라스커가 바우어에게 이긴 판이다. 더블 비숍 희생은 이 판으로 유명해졌다.","f6 나이트가 h7을 지키고 있었다. 나이트를 바꾸자고 해서 먼저 치웠다."]},
    {fen:"r4rk1/1b2bppp/ppq1p3/2ppB2n/5P2/1P1BP3/P1PPQ1PP/R4RK1 w - - 0 15",goal:"line",line:["Bxh7+","Kxh7","Qxh5+"],hit:[["h7","g8"]],end:"",text:["여기서 Qxh5로 나이트를 되잡으면 흑이 f5로 막는다. 그래서 희생부터 한다."],q:"체크부터 하세요."},
    {fen:"r4r2/1b2bppk/ppq1p3/2ppB2Q/5P2/1P2P3/P1PP2PP/R4RK1 b - - 0 16",pre:"Kg8",goal:"line",line:["Bxg7","Kxg7","Qg4+"],hit:[["g7","g8"]],end:"",q:"두 번째 비숍을 희생하세요."},
    {fen:"r4r2/1b2bpk1/ppq1p3/2pp4/5PQ1/1P2P3/P1PP2PP/R4RK1 b - - 1 18",pre:"Kh7",goal:"line",line:["Rf3","e5","Rh3+"],hit:[["f3","h3"]],end:"",text:["1단에 있던 룩이 두 수 만에 h줄에 왔다."],q:"룩을 올리세요."},
    {fen:"r4r2/1b2bp1k/ppq5/2ppp3/5PQ1/1P2P2R/P1PP2PP/R5K1 b - - 1 20",pre:["Qh6","Rxh6+","Kxh6"],text:["흑은 퀸을 내주고 룩과 비숍 두 개를 받았다. 기물만 세면 비슷하다. 그런데 백 차례다."]},
    {fen:"r4r2/1b2bp2/pp5k/2ppp3/5PQ1/1P2P3/P1PP2PP/R5K1 w - - 0 22",goal:"line",line:["Qd7"],hit:[["d7","e7"],["d7","b7"]],end:"+−",text:["비숍 두 개를 한꺼번에 노린다. 하나는 잡힌다."],q:"포크하세요."}
  ]
};
const DOUBLE_BISHOP_3={
  id:"double-bishop-3",
  ko:"더블 비숍 희생 (3) 안 되는 자리",
  pic:{fen:"3q1r2/4bpk1/8/8/6Q1/8/8/8 b - - 0 1",at:"d8",ar:[["e7","g5"]]},
  steps:[],
  qz:[
    {fen:"r2q1rk1/pb2bppp/1p2p3/2pp4/5P2/1P1BP3/PBP1Q1PP/R4RK1 w - - 0 1",pre:["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7","Kxg7","Qg4+","Bg5"],ar:[["d8","g5"]],text:["(1)과 똑같은 자리인데 흑 퀸이 c8이 아니라 d8에 있다.","퀸이 지켜주니까 비숍이 g5를 막는다. 폰으로 비숍을 잡아도 공격은 끝났고, 백은 기물이 모자란다."]},
    {fen:"r2q1r2/pb2bpk1/1p2p3/2pp4/5PQ1/1P2P3/P1P3PP/R4RK1 b - - 1 4",goal:"line",line:["Bg5"],end:"",text:["당하는 쪽이면 이 수를 찾아야 한다. 킹이 피하면 룩이 올라와서 진다."],q:"체크를 막으세요."},
    {fen:"r1q2rk1/pb2bppp/1p2p3/2pp4/5P2/1P1BP3/PBP1Q1PP/3R2K1 w - - 0 1",pre:["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7","Kxg7","Qg4+","Kh7"],ar:[["d1","d3"]],text:["흑 퀸이 c8에 있어도 룩이 f1에 없으면 안 된다. d3으로 올라와도 e3 폰에 막힌다. 백은 체크만 반복하다 비긴다.","**희생하기 전에 두 가지를 센다. 흑이 g5를 막을 수 있는지, 내 룩이 h줄까지 몇 수인지.**"]},
    {fen:"5rk1/pbprq1pp/1p1bp3/5p2/2PP4/3BP3/PBQ2PPP/2R2RK1 b - - 0 16",pre:["Bxh2+","Kxh2","Qh4+","Kg1","Bxg2","f3"],ar:[["c2","g2"]],text:["1884년 리버풀, 에이머스 번과 존 오언의 판이다. 라스커보다 5년 빨랐지만 희생한 오언이 졌다.","f3으로 2단이 열리면서 c2 퀸이 킹을 지키러 온다."]},
    {fen:"5rk1/pbpr2pp/1p2p3/5p2/2PP3q/3BP3/PBQ2PP1/2R2RK1 b - - 2 18",goal:"line",line:["Bf3"],hit:[["f3","d1"]],end:"−+",text:["비숍을 g2에 희생하지 않으면 이기는 자리였다.","f3에 서면 f폰이 못 움직여서 2단이 안 열린다."],q:"비숍이 갈 칸을 찾으세요."}
  ]
};
const DOUBLE_BISHOP_4={
  id:"double-bishop-4",
  ko:"더블 비숍 희생 (4) 타라시의 판",
  pic:{fen:"8/8/8/8/7q/8/5PbP/5RK1 w - - 0 1",at:"e4",ar:[["h4","h1"]]},
  view:"b",
  steps:[],
  qz:[
    {fen:"3r1rk1/p3qp1p/2bb2p1/2p5/3p4/1P2P3/PBQN1PPP/2R2RK1 w - - 0 19",pre:["exd4","Bxh2+","Kxh2","Qh4+"],text:["1914년 상트페테르부르크, 님조비치와 타라시의 판이다. 흑도 h2와 g2에 똑같이 희생할 수 있다."]},
    {fen:"3r1rk1/p4p1p/2b3p1/2p5/3P3q/1P6/PBQN1PPK/2R2R2 w - - 1 21",pre:"Kg1",goal:"line",line:["Bxg2"],hit:[["g2","g1"]],end:"",q:"두 번째 비숍을 희생하세요."},
    {fen:"3r1rk1/p4p1p/6p1/2p5/3P3q/1P6/PBQN1Pb1/2R2RK1 w - - 0 22",pre:"Kxg2",goal:"line",line:["Qg4+","Kh1","Rd5"],hit:[["g4","g2"]],end:"−+",text:["킹이 비숍을 잡으면 (1)과 같다. 이번에는 룩이 d5로 올라와서 h5로 간다."],q:"체크하고 룩을 올리세요."},
    {fen:"3r1rk1/p4p1p/6p1/2p5/3P3q/1P6/PBQN1Pb1/2R2RK1 w - - 0 22",pre:"f3",goal:"line",line:["Rfe8"],hit:[["e8","e2"]],end:"",text:["님조비치는 안 잡고 f3을 뒀다. (3)에서 에이머스 번이 버틴 수와 같다.","이번에는 e줄이 열려 있다. 룩이 들어오면 킹이 도망갈 길이 없다."],q:"룩을 e줄로 옮기세요."},
    {fen:"3rr1k1/p4p1p/6p1/2p5/3P3q/1P3P2/PBQN2b1/2R2RK1 w - - 1 23",pre:"Ne4",goal:"line",line:["Qh1+","Kf2","Bxf1"],hit:[["h1","g1"]],end:"",text:["비숍은 아직 살아 있다. 퀸 체크 다음에 룩을 잡는다."],q:"룩을 잡으세요."},
    {fen:"3rr1k1/p4p1p/6p1/2p5/3PN3/1P3P2/PBQ2K2/2R2b1q w - - 0 25",pre:["d5","f5","Qc3"],ar:[["c3","g7"]],text:["백도 메이트를 노린다. Qg7이나 Qh8이 오면 흑이 진다. 이제 흑은 체크로만 가야 한다."]},
    {fen:"3rr1k1/p6p/6p1/2pP1p2/4N3/1PQ2P2/PB3K2/2R2b1q b - - 1 26",goal:"line",line:["Qg2+"],hit:[["g2","f2"]],end:"",text:["체크를 잘못 고르면 비긴다."],q:"이기는 체크를 고르세요."},
    {fen:"3rr1k1/p6p/6p1/2pP1p2/4N3/1PQ2P2/PB3Kq1/2R2b2 w - - 2 27",pre:["Ke3","Rxe4+","fxe4","f4+","Kxf4","Rf8+","Ke5"],text:["룩을 희생해서 킹을 판 가운데로 끌어낸다.[1]"],tip:"엔진으로 보면 f4+ 대신 Qg3+가 메이트까지 더 빠르다."},
    {fen:"5rk1/p6p/6p1/2pPK3/4P3/1PQ5/PB4q1/2R2b2 b - - 2 30",pre:["Qh2+","Ke6"],goal:"line",line:["Re8+","Kd7","Bb5#"],hit:[["e8","e6"]],end:"0–1",text:["마지막은 g2에서 안 잡힌 비숍이 끝낸다."],q:"2수 메이트하세요."}
  ]
};
window.STRATEGY.push({t:"킹 공격",list:[CENTER_KING,CENTER_KING_2,CENTER_KING_3,PAWN_STORM,PAWN_STORM_2,PAWN_STORM_3,ROOK_LIFT,ROOK_LIFT_2,DOUBLE_BISHOP,DOUBLE_BISHOP_2,DOUBLE_BISHOP_3,DOUBLE_BISHOP_4]});
}
