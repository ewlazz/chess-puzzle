"use strict";
/* 오프닝 함정 레슨. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   함정마다 벌하는 수와 피하는 수를 둘 다 둔다. 수는 모두 Stockfish로 확인했다. */
{
const PETROV={
  id:"trap-petrov",
  ko:"페트로프 함정",
  pic:{fen:"4k3/8/5n2/4N3/8/8/4Q3/8 w - - 0 1",at:"c8",ar:[["e5","c6"]]},
  steps:[],
  qz:[
    {fen:"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",pre:["Nxe5","Nxe4","Qe2"],ar:[["e2","e4"]],text:["흑이 백을 따라서 e4를 바로 잡았다. 백 퀸이 나이트를 공격하면서 e줄에 섰다."]},
    {fen:"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 1 4",pre:"Nf6",goal:"line",line:["Nc6+","Be7","Nxd8"],hit:[["e2","e8"],["c6","d8"]],end:"+−",text:["나이트가 도망가면 e줄이 열린다. 백 퀸과 흑 킹 사이에는 e5 나이트뿐이다."],q:"퀸을 잡으세요."},
    {fen:"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",pre:"Qe2",goal:"line",line:["Qe7","Qxe4","d6"],hit:[["d6","e5"]],end:"",text:["**이미 e4를 잡았다면 나이트를 살리려고 하지 않는다.** e줄을 퀸으로 막고, 핀에 걸린 e5 나이트를 되찾는다.","폰 하나를 잃지만 퀸은 지킨다."],q:"퀸으로 e줄을 막으세요."},
    {fen:"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",pre:"Nxe5",goal:"line",line:["d6","Nf3","Nxe4"],bad:{Nxe4:["Qe2","Nf6","Nc6+"]},end:"",text:["**처음부터 안 걸리려면 순서만 바꾸면 된다.** 나이트를 먼저 쫓고 e4를 잡는다."],q:"안전하게 e4를 잡으세요."},
    {fen:"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 5",pre:["Qe2","Qe7","d3","Nf6"],ar:[["e7","e2"]],text:["이번에는 Qe2를 둬도 괜찮다. e5에 백 나이트가 없어서 디스커버드 체크가 안 나온다."]}
  ]
};
const STAFFORD={
  id:"trap-stafford",
  ko:"스태퍼드 갬빗",
  pic:{fen:"8/8/8/2b5/4n3/8/5P2/4K3 b - - 0 1",at:"c5",ar:[["c5","f2"]]},
  steps:[],
  qz:[
    {fen:"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 3",pre:["Nc6","Nxc6","dxc6"],text:["흑이 폰 하나를 그냥 줬다. 대신 비숍 두 개와 퀸의 길이 다 열렸다.","백이 정확하게 두면 백이 많이 좋다. 그래도 함정이 많아서 빠른 대국에 자주 나온다."]},
    {fen:"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/3P4/PPP2PPP/RNBQKB1R w KQkq - 1 6",pre:"Bg5",goal:"line",line:["Nxe4","Bxd8","Bxf2+","Ke2","Bg4#"],end:"0–1",text:["백이 f6 나이트에 핀을 걸었다. 뒤에 있는 기물은 킹이 아니라 퀸이다."],q:"퀸을 내주고 메이트하세요."},
    {fen:"r1bqk2r/ppp2ppp/2p5/2b3B1/4n3/3P4/PPP2PPP/RN1QKB1R w KQkq - 0 7",pre:"dxe4",goal:"line",line:["Bxf2+","Kxf2","Qxd1"],hit:[["d8","d1"]],end:"−+",text:["백이 퀸 대신 나이트를 잡았다. d줄이 열렸고 백 퀸은 킹이 지키고 있다."],q:"퀸을 잡으세요."},
    {fen:"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/3P4/PPP2PPP/RNBQKB1R b KQkq - 0 5",pre:"Bc5",goal:"line",line:["Be2"],end:"",text:["**핀을 걸지 말고 e2부터 막는다.** 그러면 g4 비숍도, d1 퀸을 노리는 것도 안 통한다."],bad:{Bg5:["Nxe4","Bxd8","Bxf2+","Ke2","Bg4#"]},q:"킹사이드 캐슬링을 준비하세요."},
    {fen:"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/3P4/PPP1BPPP/RNBQK2R b KQkq - 2 6",pre:"h5",goal:"line",line:["c3","Ng4","d4"],hit:[["d4","c5"]],end:"+−",text:["흑은 Ng4로 f2를 공격하려고 한다. 여기서 급하게 캐슬링하면 h줄로 공격당한다.","c5 비숍의 길을 막으면 공격이 끝난다."],q:"d4를 준비하세요."}
  ]
};
const NOAH={
  id:"trap-noah",
  ko:"노아의 방주",
  pic:{fen:"8/8/8/1pp5/2p5/1B6/PPP5/8 w - - 0 1",at:"a5",ar:[["c4","b3"]]},
  steps:[],
  qz:[
    {fen:"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4",pre:["d6","d4","b5","Bb3","Nxd4","Nxd4","exd4"],ar:[["d1","d4"]],text:["루이 로페즈에서 나온다. d4 폰은 공짜처럼 보인다."]},
    {fen:"r1bqkbnr/2p2ppp/p2p4/1p6/3pP3/1B6/PPP2PPP/RNBQK2R w KQkq - 0 8",pre:"Qxd4",goal:"line",line:["c5","Qd5","Be6","Qc6+","Bd7"],hit:[["d7","c6"]],end:"−+",text:["**퀸을 쫓으면서 폰을 민다.** 목표는 퀸이 아니라 b3 비숍이다.","백은 f7 메이트와 a8 룩을 같이 노려볼 수 있다. 퀸을 쫓으면서 다 막는다."],q:"퀸을 계속 쫓으세요."},
    {fen:"r2qkbnr/3b1ppp/p1Qp4/1pp5/4P3/1B6/PPP2PPP/RNB1K2R w KQkq - 4 11",pre:"Qd5",goal:"line",line:["c4"],hit:[["c4","b3"]],end:"−+",text:["백 비숍 앞뒤로 폰이 다 있다. a4도 b5 폰이 막는다."],q:"비숍을 가두세요."},
    {fen:"r1bqkbnr/2p2ppp/p2p4/1p2p3/3NP3/1B6/PPP2PPP/RNBQK2R b KQkq - 0 7",pre:"exd4",goal:"line",line:["c3"],hit:[["b3","c2"]],bad:{Qxd4:["c5","Qd5","Be6","Qc6+","Bd7","Qd5","c4"]},end:"",text:["**퀸으로 잡기 전에 비숍이 나갈 칸부터 만든다.**","흑이 폰을 잡으면 폰 하나를 준 대신 백이 먼저 전개한다."],q:"c2를 비우세요."},
    {fen:"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4",pre:["d6","c3","Bd7","d4"],ar:[["c3","d4"]],text:["더 간단한 방법도 있다. c3을 먼저 두고 d4를 민다. 비숍은 c2로 갈 수 있고 d4는 폰으로 다시 잡는다."]}
  ]
};
const FISHING={
  id:"trap-fishing",
  ko:"피싱 폴",
  pic:{fen:"8/8/7r/7p/6n1/7P/6P1/7K b - - 0 1",at:"e6",ar:[["h5","g4"]]},
  steps:[],
  qz:[
    {fen:"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",pre:["Nf6","O-O","Ng4","h3","h5"],ar:[["h5","g4"]],text:["나이트가 공격당했는데 안 피한다. g4 나이트가 미끼다.","백이 잡으면 h폰이 다시 잡으면서 h8 룩의 길이 열린다."]},
    {fen:"r1bqkb1r/pppp1pp1/2n5/1B2p2p/4P1n1/5N1P/PPPP1PP1/RNBQ1RK1 w kq - 0 6",pre:["hxg4","hxg4","Ne1"],goal:"line",line:["Qh4","f3","g3","Bxc6","Qh1#|Qh2#"],end:"0–1",text:["h줄이 열렸다. 백 킹이 도망가려면 f폰을 밀고 f2로 나가야 한다."],q:"메이트하세요."},
    {fen:"r1bqkb1r/pppp1ppp/2n5/1B2p3/4P1n1/5N1P/PPPP1PP1/RNBQ1RK1 b kq - 0 5",pre:"h5",goal:"line",line:["d4"],hit:[["c1","g5"]],bad:{hxg4:["hxg4","Ne1","Qh4","f3","g3"]},end:"",text:["**안 잡으면 된다.** 나이트를 잡지 않아도 흑은 h폰을 미느라 전개가 늦었다."],q:"중앙을 치세요."},
    {fen:"r1bqkb1r/pppp1pp1/2n5/1B2p2p/3PP1n1/5N1P/PPP2PP1/RNBQ1RK1 b kq - 0 6",pre:"exd4",goal:"line",line:["c3"],hit:[["c3","d4"]],end:"",text:["지금도 h3 폰으로 나이트를 잡으면 h줄이 열린다."],q:"중앙을 여세요."}
  ]
};
const SIBERIAN={
  id:"trap-siberian",
  ko:"시베리안 함정",
  pic:{fen:"8/2q5/8/8/3n2n1/7P/4QPP1/6K1 b - - 0 1",at:"d4",ar:[["d4","e2"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq - 0 4",pre:["Nc6","Nf3","e6","Bc4","Nf6","O-O","Qc7","Qe2","Ng4"],ar:[["c7","h2"],["g4","h2"]],text:["시실리안에서 백이 폰을 하나 준 갬빗이다.[1] 이번에는 흑이 함정을 판다.","c7 퀸과 g4 나이트가 h2를 같이 본다. h2를 지키는 기물은 킹과 f3 나이트다."],tip:"스미스-모라 갬빗."},
    {fen:"r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N2/PP2QPPP/R1B2RK1 w kq - 6 9",pre:"h3",goal:"line",line:["Nd4","Nxd4","Qh2#"],end:"0–1",text:["h3은 나이트를 쫓는 자연스러운 수인데 여기서는 진다. f3 나이트가 없어지면 메이트다."],q:"f3 나이트를 끌어내세요."},
    {fen:"r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9",pre:["Nd4","hxg4"],goal:"line",line:["Nxe2+"],hit:[["e2","g1"]],end:"−+",text:["백이 다른 나이트를 잡으면 퀸이 잡힌다. d4 나이트는 e2 퀸도 공격하고 있었다."],q:"퀸을 잡으세요."},
    {fen:"r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1 b kq - 5 8",pre:"Ng4",goal:"line",line:["Rd1"],hit:[["d1","d4"]],bad:{h3:["Nd4","Nxd4","Qh2#"]},end:"",text:["**나이트를 쫓기 전에 d4부터 막는다.**"],q:"d4를 지키세요."},
    {fen:"r1bqkb1r/pp1p1ppp/2n1pn2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq - 3 7",pre:"Qc7",goal:"line",line:["Nb5"],hit:[["b5","c7"]],end:"",text:["한 수 앞에서 피할 수도 있다. e2에 퀸을 두지 않으면 함정도 없다."],q:"c7 퀸을 쫓으세요."}
  ]
};
const MILNER={
  id:"trap-advance",
  ko:"프렌치 d4 폰 함정",
  pic:{fen:"4k3/8/8/1B6/3q4/8/8/3Q4 w - - 0 1",at:"b8",ar:[["b5","e8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",pre:["c5","c3","Nc6","Nf3","Qb6","Bd3","cxd4","cxd4"],ar:[["b6","d4"],["c6","d4"]],text:["흑은 d4를 두 번 공격한다. 백은 f3 나이트로 한 번만 지킨다. d3 비숍이 퀸을 막고 있다."]},
    {fen:"r1b1kbnr/pp3ppp/1qn1p3/3pP3/3P4/3B1N2/PP3PPP/RNBQK2R b KQkq - 0 7",pre:["Nxd4","Nxd4","Qxd4"],goal:"line",line:["Bb5+","Bd7","Bxd7+|Qxd4"],end:"+−",text:["그래서 흑이 잡았다. 백 비숍이 비키면 d1 퀸이 d4 퀸을 본다."],q:"비숍을 체크로 비키세요."},
    {fen:"r1b1kbnr/pp3ppp/1qn1p3/3pP3/3p4/2PB1N2/PP3PPP/RNBQK2R w KQkq - 0 7",pre:"cxd4",goal:"line",line:["Bd7"],hit:[["d7","b5"]],bad:{Nxd4:["Nxd4","Qxd4","Bb5+"]},end:"",text:["**b5 체크만 막아두면 다음에는 정말 d4를 잡을 수 있다.**"],q:"b5 체크를 막으세요."},
    {fen:"r3kbnr/pp1b1ppp/1qn1p3/3pP3/3P4/3B1N2/PP3PPP/RNBQK2R w KQkq - 1 8",pre:["O-O","Nxd4","Nxd4","Qxd4","Nc3"],goal:"line",line:["a6"],hit:[["a6","b5"]],end:"",text:["백이 폰을 하나 주고 기물을 먼저 꺼냈다.[1] 다음은 Nb5로 퀸과 c7을 공격한다."],tip:"밀너-배리 갬빗.",q:"나이트를 b5에 못 오게 하세요."},
    {fen:"r1b1kbnr/pp3ppp/1qn1p3/3pP3/3P4/3B1N2/PP3PPP/RNBQK2R b KQkq - 0 7",pre:["Bd7","Be2","Nge7"],ar:[["d1","d4"]],text:["백이 폰을 주기 싫으면 비숍을 e2로 물린다. 퀸의 길이 열려서 d4를 두 번 지킨다."]}
  ]
};
const SMOTHER={
  id:"trap-smothered",
  ko:"스머더드 함정",
  pic:{fen:"3qkb2/3npp2/3N1n2/8/8/8/8/4Q3 b - - 0 1",at:"d8",ar:[["d6","e8"]]},
  steps:[],
  qz:[
    {fen:"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",pre:["Qe2","Ngf6"],goal:"mate",hit:[["d6","e8"],["e2","e7"]],text:["카로칸에서 나온다. 흑은 평범하게 전개했는데 킹이 자기 기물에 갇혔다.","e7 폰은 핀에 걸려 있다."],q:"한 수 메이트를 찾으세요."},
    {fen:"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",pre:"Qe2",ar:[["e4","d6"]],goal:"line",guard:1,line:["Ndf6|Qc7|Nb6|e6|Qa5+|e5|Nb8"],end:"",text:["**퀸이 비숍 앞을 막으면서 e2로 가면 이유가 있다.** 백은 이미 Nd6 메이트를 노린다.","d6을 지키거나 킹이 나갈 칸을 만든다."],q:"메이트를 막으세요."},
    {fen:"rnbqkb1r/pppp1ppp/8/4P3/2P3n1/8/PP2PPPP/RNBQKBNR w KQkq - 1 4",pre:["Bf4","Nc6","Nf3","Bb4+","Nbd2","Qe7","a3"],ar:[["a3","b4"]],text:["부다페스트 갬빗이다. 흑은 폰을 하나 주고 e5 폰을 다시 공격한다.","백이 b4 비숍을 쫓았다."]},
    {fen:"r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/P4N2/1P1NPPPP/R2QKB1R b KQkq - 0 7",pre:["Ngxe5","axb4"],goal:"mate",hit:[["d3","e1"],["e7","e2"]],text:["흑이 비숍을 안 피하고 e5를 잡았다. 백이 비숍을 잡으면 이렇게 된다. e2 폰이 핀에 걸려 있다."],q:"한 수 메이트를 찾으세요."},
    {fen:"r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/P4N2/1P1NPPPP/R2QKB1R b KQkq - 0 7",pre:"Ngxe5",goal:"line",guard:1,line:["Nxe5|e3|Qc2|Bxe5|Qb3|e4|Qb1|Be3"],end:"",text:["**비숍을 잡기 전에 d3을 본다.** e5 나이트를 바꾸거나 e폰을 밀면 된다."],q:"메이트를 막으세요."}
  ]
};
const ELEPHANT={
  id:"trap-elephant",
  ko:"엘리펀트 함정",
  pic:{fen:"3q4/8/5n2/3p2B1/8/2N5/8/8 w - - 0 1",at:"d8",ar:[["g5","d8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",pre:["Nbd7","cxd5","exd5"],ar:[["c3","d5"],["g5","d8"]],text:["퀸즈 갬빗에서 나온다. d5를 지키는 f6 나이트가 핀에 걸려 있다. 그러면 d5는 공짜일까?"]},
    {fen:"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6",pre:"Nxd5",goal:"line",line:["Nxd5","Bxd8","Bb4+","Qd2","Kxd8|Bxd2+"],end:"−+",text:["나이트가 핀을 무시하고 잡는다. 퀸을 내줘도 체크로 다시 가져온다.","백이 체크를 막을 기물은 퀸뿐이다."],q:"퀸을 내주고 되찾으세요."},
    {fen:"r1bqkb1r/pppn1ppp/4pn2/3P2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq - 0 5",pre:"exd5",goal:"line",line:["e3"],hit:[["f1","d3"]],bad:{Nxd5:["Nxd5","Bxd8","Bb4+","Qd2","Bxd2+","Kxd2","Kxd8"]},end:"",text:["**뒤에 있는 기물이 퀸이면 핀은 풀릴 수 있다.** 잡지 말고 전개한다."],q:"f1 비숍의 길을 여세요."},
    {fen:"r1bqr1k1/1p1nbppp/p1p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/2R1K2R w K - 0 11",pre:["O-O","Ne4","Bf4","f5"],goal:"line",line:["Nxd5","cxd5","Bc7"],hit:[["c7","d8"]],end:"+−",text:["d5를 정말로 잡을 수 있을 때도 있다. c줄이 열리고 흑 퀸이 갈 칸이 없으면 된다.[1]"],tip:"루빈스타인 함정. 루빈스타인은 1928년 에이베에게, 1930년 알레힌에게 이 모양으로 졌다.",q:"d5를 잡고 퀸을 가두세요."}
  ]
};
const LASKER={
  id:"trap-lasker",
  ko:"라스커 함정",
  pic:{fen:"8/8/8/8/8/8/4Kp2/6N1 b - - 0 1",at:"e4",ar:[["f2","g1"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq - 0 4",pre:["e3","Bb4+","Bd2","dxe3"],ar:[["d2","b4"]],text:["알빈 카운터 갬빗이다. 흑은 폰을 하나 주고 d4에 폰을 박았다.","백이 e3으로 바로 부딪히자 흑이 e3을 잡았다. b4 비숍은 그냥 뒀다."]},
    {fen:"rnbqk1nr/ppp2ppp/8/4P3/1bP5/4p3/PP1B1PPP/RN1QKBNR w KQkq - 0 6",pre:"Bxb4",goal:"line",line:["exf2+","Ke2","fxg1=N+"],hit:[["g1","e2"]],end:"−+",text:["킹이 f2를 잡으면 d1 퀸이 잡힌다. 그래서 e2로 피한다.","퀸으로 승진하면 백이 d8 퀸을 잡는다. **체크가 되는 승진을 고른다.**"],q:"폰을 끝까지 보내세요."},
    {fen:"rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2K1PP/RN1Q1BnR w kq - 0 8",pre:"Rxg1",goal:"line",line:["Bg4+","Kf2","Qxd1|Bxd1"],hit:[["g4","e2"],["g4","d1"]],end:"−+",text:["나이트를 잡으면 킹과 퀸이 한 대각선에 걸린다."],q:"퀸을 잡으세요."},
    {fen:"rnbqk1nr/ppp2ppp/8/4P3/1bPp4/4P3/PP1B1PPP/RN1QKBNR b KQkq - 2 5",pre:"dxe3",goal:"line",line:["fxe3"],bad:{Bxb4:["exf2+","Ke2","fxg1=N+"]},end:"",text:["이미 여기까지 왔으면 비숍을 잡지 않는다. 폰이 겹쳐도 e3 폰을 없애야 한다."],q:"위험한 폰을 없애세요."},
    {fen:"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq - 0 3",pre:"d4",goal:"line",line:["Nf3"],hit:[["f3","d4"]],end:"",text:["**e3으로 부딪히지 않으면 함정이 없다.** d4는 기물로 공격한다."],q:"d4를 공격하면서 전개하세요."}
  ]
};
const ENGLUND={
  id:"trap-englund",
  ko:"잉글룬드 갬빗",
  pic:{fen:"8/8/8/8/1q3B2/8/1P6/4K3 b - - 0 1",at:"b5",ar:[["b4","b2"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",pre:["dxe5","Nc6","Nf3","Qe7","Bf4","Qb4+"],ar:[["b4","f4"],["b4","b2"]],text:["흑이 퀸 하나로 킹, f4 비숍, b2 폰을 한 번에 공격한다."]},
    {fen:"r1b1kbnr/pppp1ppp/2n5/4P3/1q3B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 5 5",pre:["Bd2","Qxb2","Bc3"],goal:"line",line:["Bb4","Qd2","Bxc3","Qxc3","Qc1#"],end:"0–1",text:["백이 룩을 지키면서 퀸을 공격했다. 좋은 수처럼 보이지만 c1이 비었다."],q:"c3 비숍에 핀을 거세요."},
    {fen:"r1b1kbnr/pppp1ppp/2n5/4P3/1q6/5N2/PPPBPPPP/RN1QKB1R b KQkq - 6 5",pre:"Qxb2",goal:"line",line:["Nc3","Bb4","Rb1"],bad:{Bc3:["Bb4","Qd2","Bxc3","Qxc3","Qc1#"]},end:"+−",text:["**c3에는 비숍이 아니라 나이트를 둔다.** 그러면 d2 비숍이 c1을 계속 지킨다."],q:"룩을 지키고 퀸을 쫓으세요."},
    {fen:"r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2N2N2/PqPBPPPP/1R1QKB1R b Kkq - 3 7",pre:"Qa3",goal:"line",line:["Nd5"],hit:[["d5","c7"],["d5","b4"]],end:"+−",text:["흑은 퀸으로만 폰 하나를 되찾았다. 그동안 백은 기물을 계속 꺼냈다."],q:"b4와 c7을 함께 공격하세요."}
  ]
};
{
const at=window.STRATEGY.findIndex(g=>g.t==="오프닝 원칙");
window.STRATEGY.splice(at+1,0,{t:"오프닝 함정",list:[PETROV,STAFFORD,NOAH,FISHING,SIBERIAN,MILNER,SMOTHER,ELEPHANT,LASKER,ENGLUND]});
}
}
