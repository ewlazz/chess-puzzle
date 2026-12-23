"use strict";
/* 폰 구조 레슨. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   직접 두는 자리는 Stockfish로 다른 수보다 분명히 나은 수만 골랐다. */
{
const CHAIN={
  id:"pawn-chain",
  ko:"폰 사슬",
  pic:{fen:"8/8/4p3/3pP3/3P4/8/8/8 w - - 0 1",at:"c7",ar:[["d4","e5"]]},
  steps:[],
  qz:[
    {fen:"6k1/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/6K1 w - - 0 1",ar:[["d4","e5"],["e6","d5"]],text:["**대각선으로 서로 지켜주는 폰이 폰 사슬이다.**","e5는 d4가 지켜준다. d4가 없어지면 e5도 약해진다. 그래서 공격할 곳은 뒤쪽, 사슬의 뿌리다."]},
    {fen:"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",pre:["e5","c5","c3","Nc6","Nf3","Qb6"],ar:[["c5","d4"],["c6","d4"],["b6","d4"]],text:["흑은 e5를 놔두고 폰, 나이트, 퀸이 전부 d4를 본다.[1]","d4가 뿌리다."],tip:"프렌치 디펜스 어드밴스 바리에이션."},
    {fen:"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3P4/3B4/PP1NNPPP/R1BQK2R b KQkq - 0 8",pre:["f6","exf6","Nxf6"],ar:[["f8","d6"]],text:["사슬의 앞쪽을 부수는 방법도 있다. e5 폰이 없어지면서 흑 기물이 갈 자리가 생겼다.","대신 e6 폰이 뒤처진다. 뿌리를 공격할 때는 없는 손해다."]},
    {fen:"2rq2kr/pp1bn1p1/4p3/3pPp1P/3P1Q2/3B4/PPN1R1P1/R5K1 w - - 1 29",goal:"line",line:["g4"],hit:[["g4","f5"]],end:"",text:["**사슬은 공격할 방향을 가리킨다.** d4와 e5가 킹사이드를 보고 있으니 백은 킹사이드에서 줄을 연다.[1]"],tip:"2004년 시로프 대 구레비치.",q:"킹사이드를 여세요."},
    {fen:"r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 8",pre:["d5","Ne7"],ar:[["c4","c5"],["f7","f5"]],text:["사슬이 두 개 맞물렸다.[1] 백 사슬은 퀸사이드를, 흑 사슬은 킹사이드를 본다.","백의 목표는 d6이라 c5를 밀고, 흑의 목표는 e4라 f5를 민다."],tip:"킹스 인디언 디펜스."},
    {fen:"r1bq1rk1/ppp1n1bp/3p1np1/3Ppp2/2P1P3/2NN4/PP1BBPPP/R2Q1RK1 w - - 2 12",goal:"line",line:["f3"],hit:[["f3","e4"]],end:"",text:["흑이 먼저 f5를 밀었다. e4가 무너지면 d5도 약해진다.[1]"],tip:"2018년 웨슬리 소 대 그리슈크.",q:"뿌리를 지키세요."},
    {fen:"r1bqnbk1/ppp2r1p/3p2n1/1PPPp1p1/PBN1Pp2/2N2P2/4B1PP/R2Q1RK1 w - - 1 18",goal:"line",line:["c6"],hit:[["c6","b7"]],end:"",text:["서로 반대쪽을 공격하면 빠른 쪽이 이긴다. 흑은 g4를 준비하고 있다.[1]"],tip:"2013년 코로틸레프 대 그리슈크. 이 수는 좋았지만 게임은 그리슈크가 이겼다.",q:"퀸사이드를 여세요."},
    {fen:"r6k/p3q1b1/3p4/2pPp1pb/Q1P1Pr1n/2NN1p1B/P2B1K1R/1R6 b - - 5 28",goal:"line",line:["g4"],hit:[["g4","h3"]],end:"",text:["흑 폰이 f3까지 갔다. d3 나이트가 f4 룩을 공격하고 있지만 흑은 멈추지 않는다.[1]"],tip:"2002년 이반추크 대 라자보프.",q:"킹사이드 공격을 이어가세요."}
  ]
};
const MINORITY={
  id:"minority-attack",
  ko:"소수 폰 공격",
  pic:{fen:"8/1p6/2p5/1P1p4/3P4/8/8/8 w - - 0 1",at:"a7",ar:[["b5","c6"]]},
  steps:[],
  qz:[
    {fen:"6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 1",cage:["a2","b2","a7","b7","c6"],text:["**폰이 적은 쪽이 많은 쪽으로 미는 것이 소수 폰 공격이다.**","퀸사이드에서 백은 2개, 흑은 3개다. 통과폰은 못 만들지만 약점은 만들 수 있다."]},
    {fen:"6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 1",pre:["b4","Kf8","b5","Ke7","bxc6","bxc6"],cage:["c6","a7"],text:["b폰 하나가 c6에 부딪히고 바뀌었다. c6은 뒤처진 폰, a7은 고립폰이 됐다."]},
    {fen:"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",pre:["cxd5","exd5","Bg5","Be7","e3","c6"],text:["백의 c폰과 흑의 e폰이 바뀌면 이 모양이 나온다.[1] 백은 c줄, 흑은 e줄이 열린다."],tip:"퀸스 갬빗 거절 익스체인지 바리에이션. 카를스바트 구조라고 부른다."},
    {fen:"r2qr1k1/1p1b1ppp/2pb1nn1/p2p2B1/3P4/P1NBP3/1PQ2PPP/1R2RNK1 w - - 7 16",pre:["b4","axb4","axb4","h6","Bxf6","Qxf6","b5"],ar:[["b1","b5"],["b5","c6"]],text:["룩을 b1에 먼저 두고 민다. a줄이 바뀌어도 b폰은 룩이 지켜준다.[1]"],tip:"2002년 지메시 대 핀테르."},
    {fen:"4rnk1/1p1b1pp1/2p4p/1PQp4/3P4/3BP3/q4PPP/4RNK1 w - - 0 25",pre:["bxc6","bxc6","Rb1"],cage:["c6"],ar:[["b1","b8"],["c5","c6"]],text:["흑은 c6을 끝까지 지켜야 하고, b줄도 백이 가졌다. 백은 엔드게임까지 가서 이겼다."]},
    {fen:"8/1q3p1k/2p3p1/p2pQ2p/Pr1P3P/4P1P1/5PK1/2R5 w - - 7 38",goal:"line",line:["Rc5"],hit:[["c5","c6"],["c5","a5"]],end:"+−",text:["소수 폰 공격이 끝난 뒤다. c6과 a5가 둘 다 약하다.[1]"],tip:"2013년 라포르트 대 이파토프.",q:"약점 두 개를 같이 공격하세요."},
    {fen:"rn1qr1k1/1b3pp1/1pp2b1p/p2p4/1P1P4/2N1PN2/P3BPPP/2RQ1RK1 w - - 0 14",goal:"line",line:["b5"],hit:[["b5","c6"]],end:"",text:["흑이 a5로 b폰을 공격했다.[1]"],tip:"2015년 기리 대 애덤스.",q:"소수 폰 공격을 이어가세요."},
    {fen:"rn1qr1k1/1b3pp1/1pp2b1p/pP1p4/3P4/2N1PN2/P3BPPP/2RQ1RK1 b - - 0 14",pre:["c5","dxc5","bxc5"],cage:["c5","d5"],text:["c5로 피하면 c6은 안 약해지지만 c5와 d5가 공격당한다. 이 모양이 다음 레슨의 매달린 폰이다."]},
    {fen:"r4rk1/3nq2p/p1p1b1p1/1p1pPp2/1P1P4/4P2P/PN1QB1P1/1R3RK1 b - - 1 25",goal:"line",line:["Nb6"],hit:[["b6","c4"]],end:"",text:["막는 방법도 있다. b5에 폰을 세우면 백의 b폰은 멈춘다. 그러면 c6이 약하지만 c4 칸이 생긴다.[1]"],tip:"2023년 보이타셰크 대 소츠코.",q:"나이트를 c4로 보내세요."}
  ]
};
const HANGING={
  id:"hanging-pawns",
  ko:"매달린 폰",
  pic:{fen:"8/8/8/2pp4/8/8/8/8 w - - 0 1",at:"b7",ar:[["c5","c4"],["d5","d4"]]},
  steps:[],
  qz:[
    {fen:"6k1/p4ppp/8/2pp4/8/4P3/PP3PPP/6K1 w - - 0 1",cage:["b4","c4","d4","e4"],text:["**옆 줄에 폰이 없이 c줄과 d줄에 나란히 선 폰이 매달린 폰이다.**","중앙 네 칸을 지키지만, 공격당하면 다른 폰이 지켜줄 수 없다."]},
    {fen:"r2q1rk1/pb2bppp/1p2pn2/3p4/1nPP4/1PN2N2/PB2QPPP/RB3RK1 b - - 4 12",pre:["dxc4","bxc4"],ar:[["d4","d5"]],text:["이렇게 생긴다. 백의 b폰이 c4로 와서 c4와 d4가 나란히 섰다.","**가진 쪽은 d폰을 밀 기회를 본다.** 밀면 가운데 줄과 비숍 길이 한꺼번에 열린다."]},
    {fen:"1qr2rk1/pb2bppp/1pn1pn2/1N2N3/2PP4/P7/1B2QPPP/RB3RK1 w - - 1 17",goal:"line",line:["d5"],hit:[["d5","c6"],["b2","e5"]],end:"",text:["백 비숍 두 개가 킹사이드를 보고 있다. b2 비숍은 자기 d4 폰에 막혔다.[1]"],tip:"2019년 바가니안 대 카르포프.",q:"매달린 폰을 쓰세요."},
    {fen:"2rq1rk1/p3bp1p/1pn1p1p1/7n/2PPN3/P4P2/1B2QP1P/RB1R2K1 w - - 1 18",goal:"line",line:["d5"],hit:[["d5","c6"],["d5","e6"]],end:"+−",text:["백은 킹 앞 폰이 겹쳐 있어서 천천히 두면 불리하다.[1]"],tip:"2008년 크라센코프 대 스풀만.",q:"매달린 폰을 쓰세요."},
    {fen:"2rr2k1/pb2bpp1/4qn1p/2pp4/8/1P2P1P1/PBQN1PBP/2R1R1K1 w - - 0 21",pre:"e4",goal:"line",line:["d4"],end:"",text:["백이 e4로 두 폰을 흔들었다. 잡으면 c5가 혼자 남는다.[1]"],tip:"2014년 이반추크 대 레코.",q:"폰을 지키면서 공간을 넓히세요."},
    {fen:"6k1/p4ppp/8/2pp4/8/4P3/PP3PPP/6K1 b - - 0 1",pre:"c4",cage:["b4","d4"],text:["미는 건 공짜가 아니다. c4로 밀면 b4와 d4를 지킬 폰이 없어지고, d5는 뒤처진 폰이 된다.","상대는 바로 d4에 기물을 앉힌다. **그래서 공격하는 쪽은 두 폰 중 하나를 밀게 만든다.**"]},
    {fen:"2r2rk1/p3bppp/4bn2/q1pp4/3B4/1PN3P1/P3PPBP/2RQ1RK1 w - - 2 17",pre:["Bxf6","Bxf6"],goal:"line",line:["Nxd5"],hit:[["d5","f6"],["g2","d5"]],end:"",text:["d5를 지키던 나이트가 없어졌다. a2 폰을 희생하더라도 d5를 잡는다.[1]"],tip:"2016년 아로니안 대 크람니크.",q:"매달린 폰을 잡으세요."},
    {fen:"2r2rk1/pb2bppp/5n2/1qpp4/8/3NB1P1/PP2PPBP/2R1QRK1 w - - 8 17",goal:"line",line:["a4"],hit:[["a4","b5"]],end:"",text:["c5를 백은 세 번 공격하고 흑도 세 번 지킨다. 퀸 하나만 없으면 된다.[1]"],tip:"1977년 안데르손 대 카르포프.",q:"지키는 퀸을 쫓아내세요."}
  ]
};
const BREAK={
  id:"pawn-break",
  ko:"폰 브레이크",
  pic:{fen:"8/8/3p4/4p3/5P2/8/8/8 w - - 0 1",at:"d6",ar:[["f4","e5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",pre:"c4",ar:[["c4","d5"]],text:["**상대 폰에 내 폰을 부딪히는 수가 폰 브레이크다.** 폰이 바뀌면 줄이 열린다.","폰끼리 막혀 있으면 룩과 비숍은 할 일이 없다. 길은 폰으로만 연다."]},
    {fen:"r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 11",ar:[["e3","e4"],["b2","b4"],["c6","c5"]],text:["자리마다 가능한 브레이크는 두세 개뿐이다. 여기서 백은 e4와 b5, 흑은 c5다.","계획이 안 떠오르면 내 브레이크와 상대 브레이크부터 찾는다. 기물은 열릴 줄에 미리 둔다."]},
    {fen:"2rqkb1r/1b1n1pp1/p2ppn1p/1p6/3NP1P1/P1N1BP2/1PPQB2P/R3K2R w KQk - 3 12",pre:"O-O-O",goal:"line",line:["d5"],hit:[["d5","e4"]],end:"",text:["백은 킹사이드 폰으로 밀고 들어온다. **옆에서 공격하면 중앙을 깬다.**[1]"],tip:"2022년 네폼니아치 대 치가예프.",q:"중앙을 깨세요."},
    {fen:"2r1r1k1/p2bqp1p/2p1n1p1/8/Np1PP1n1/3B4/PP2N1PP/2QR1R1K w - - 0 20",pre:"h3",goal:"line",line:["c5"],hit:[["c5","d4"]],end:"",text:["백 폰 두 개가 중앙에 섰고 g4 나이트도 공격당했다. 나이트를 빼면 백이 먼저 d5를 민다.[1]"],tip:"2023년 구케시 대 뎀첸코.",q:"백 중앙을 깨세요."},
    {fen:"6k1/pp2bpp1/2q4p/3p4/3Rn3/1NPQP3/P4PPP/1K6 w - - 3 28",goal:"line",line:["c4"],hit:[["c4","d5"]],end:"+−",text:["e4 나이트는 d5 폰 하나가 지켜준다.[1]"],tip:"2021년 셰브첸코 대 시로프.",q:"나이트를 지켜주는 폰을 흔드세요."},
    {fen:"3q1n2/pp3rkp/3bp3/1P1p2p1/P2P1P2/3QN1PP/1B5K/2R5 w - - 4 36",goal:"line",line:["f5"],hit:[["f5","e6"]],end:"",text:["흑이 f4를 공격했다. 잡게 두면 f줄이 흑 룩에게 열린다.[1]"],tip:"2021년 칼슨 대 피루자.",q:"먼저 부딪히세요."},
    {fen:"r1bq1rk1/1p1n2bp/p2p2p1/2pP1p2/PnB1PP2/2N2N1P/1P4P1/R1BQ1RK1 w - - 0 14",pre:["e5","dxe5","d6+","Kh8","Ng5"],ar:[["c4","g8"],["g5","f7"]],text:["폰을 희생하는 브레이크도 있다.[1] e5로 d6 폰을 끌어내서 d5 칸을 비웠다.","폰 하나를 주고 비숍 길과 통과폰을 얻었다."],tip:"2022년 에리가이시 대 인지치. 모던 베노니에서 자주 나온다."}
  ]
};
window.STRATEGY.splice(1,0,{t:"폰 구조",list:[CHAIN,MINORITY,HANGING,BREAK]});
}
