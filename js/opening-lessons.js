"use strict";
/* 오프닝 원칙 레슨. 장(qz) 형식은 eg-learn.js의 책 레슨과 같다.
   직접 두는 자리는 Stockfish로 다른 수보다 분명히 나은 수만 골랐다. */
{
const CENTER={
  id:"opening-center",
  ko:"중앙 차지하기",
  pic:{fen:"8/8/8/8/3PP3/8/8/8 w - - 0 1",at:"c6",ar:[["d4","d5"],["e4","e5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",cage:["d4","e4","d5","e5"],text:["**d4, e4, d5, e5. 이 네 칸이 중앙이다.**"]},
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:"e4",ar:[["f1","a6"],["d1","h5"]],text:["e4 한 수로 비숍과 퀸의 길이 같이 열린다. 폰은 d5와 f5를 공격해서 상대 기물이 못 오게 한다."]},
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",pre:["h4","d5","Rh3","Bxh3"],text:["h4도 룩의 길을 연다. 그런데 그 룩은 나오자마자 잡힌다.","흑은 d5로 중앙을 차지했을 뿐인데 비숍이 h3까지 보고 있었다."]},
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:["c3","d6","d4","exd4"],goal:"line",line:["cxd4"],hit:[["d4","c5"]],end:"",text:["c3은 d4를 밀려고 두는 수다. 흑이 d4를 잡으면 c폰으로 되잡는다."],q:"중앙에 폰 두 개를 세우세요."},
    {fen:"r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6",pre:["Bb6","d5","Ne7"],goal:"line",line:["e5"],hit:[["e5","f6"]],end:"+−",text:["나란히 선 폰은 밀 때마다 상대 기물을 쫓아낸다. d5에 c6 나이트가 쫓겨났다."],q:"다른 나이트도 쫓아내세요."},
    {fen:"r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6",pre:["Bb4+","Bd2","Bxd2+","Nbxd2","d5","exd5","Nxd5"],ar:[["d5","f4"],["d5","b4"]],text:["같은 자리에서 흑이 제대로 두면 이렇게 된다. 체크로 시간을 벌고 **d5로 부순다.**","e4 폰은 없어졌고 d4 폰은 고립폰이 됐다. d5에는 흑 나이트가 앉았다."]},
    {fen:"r1bqkb1r/pp1npppp/2p2n2/8/2PPp3/2N2P2/PP4PP/R1BQKBNR w KQkq - 0 6",pre:"fxe4",goal:"line",line:["e5"],hit:[["e5","d4"]],end:"",text:["백 폰 세 개가 중앙에 섰다. 하지만 지켜줄 기물은 c3 나이트 하나만 나왔다."],q:"중앙을 부수세요."},
    {fen:"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4",pre:["Nxe4","Nxe4"],goal:"line",line:["d5"],hit:[["d5","c4"],["d5","e4"]],end:"",text:["나이트를 희생한 것 같지만 바로 되찾는다."],q:"중앙 폰으로 되찾으세요."},
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4",pre:["Nxe5","Nxe5"],goal:"line",line:["d4"],hit:[["d4","c5"],["d4","e5"]],end:"",text:["백도 똑같이 할 수 있다."],q:"중앙 폰으로 되찾으세요."},
    {fen:"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 3",pre:["g6","cxd5","Nxd5","e4","Nxc3","bxc3","Bg7"],ar:[["g7","d4"]],text:["폰 대신 기물로 중앙을 공격하는 방법도 있다.[1]","백에게 중앙을 다 내주고 d4만 공격한다. 다음은 c5와 Nc6이다. **중앙을 안 차지할 수는 있어도 내버려두면 안 된다.**"],tip:"그륀펠트 디펜스."}
  ]
};
const DEVELOP={
  id:"opening-development",
  ko:"기물 전개와 템포",
  pic:{fen:"8/8/8/8/2B1P3/5N2/5PPP/6K1 w - - 0 1",at:"c4",ar:[["f1","c4"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",pre:["Nf3","Nc6","Bc4","Bc5"],text:["**전개는 기물을 처음 자리에서 꺼내는 것이고, 템포는 한 수를 말한다.**","둘 다 나이트와 비숍을 하나씩 꺼냈다. 템포가 같다."]},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",pre:"Nf3",ar:[["f3","e5"]],text:["꺼내면서 공격하면 상대는 지키는 수를 둬야 한다. Nc3도 전개지만 아무것도 공격하지 않는다."]},
    {fen:"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",ar:[["f1","b5"],["f1","c4"],["f1","e2"]],text:["보통 나이트가 비숍보다 먼저 나온다. g1 나이트의 자리는 거의 항상 f3이지만 비숍은 갈 곳이 여러 개라서, 상대가 두는 걸 보고 정한다."]},
    {fen:"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",pre:["Nd4","Nxd4","exd4","O-O"],text:["**같은 기물을 두 번 움직이면 한 템포를 잃는다.**","흑은 나이트를 두 번 움직여서 바꿨다. 이제 흑 기물은 전부 처음 자리에 있고, 백은 비숍이 나왔고 캐슬링까지 했다."]},
    {fen:"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",pre:["exd5","exd5"],goal:"line",line:["Bb5+"],hit:[["b5","e8"]],end:"",text:["체크하면서 꺼내면 상대는 무조건 막아야 한다. 백은 다음 수에 바로 캐슬링할 수 있다."],q:"체크하면서 전개하세요."},
    {fen:"r1b1k1nr/ppp2ppp/2n5/8/Q2qP3/2N5/PP3PPP/R3KBNR b KQkq - 0 9",pre:"Qe5",goal:"line",line:["Nf3"],hit:[["f3","e5"]],end:"+−",text:["흑 퀸은 벌써 세 번 움직였다."],q:"공격하면서 전개하세요."},
    {fen:"r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQR1K1 b kq - 1 6",pre:["d5","Bxd5","Qxd5"],goal:"line",line:["Nc3"],hit:[["c3","d5"],["c3","e4"]],end:"",text:["비숍을 희생했지만 e4 나이트는 핀에 걸려 있다. d4 폰이 나이트를 잡으면 d5 퀸이 잡힌다."],q:"나이트를 전개하세요."},
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:["b4","Bxb4","c3","Ba5","d4","exd4","O-O"],text:["백은 폰을 희생해서 템포를 산다.[1] 흑 비숍은 세 번 움직였고 백은 그동안 d4를 밀고 캐슬링까지 했다.","전개가 앞서면 줄을 열어야 한다. 천천히 두면 상대도 다 꺼내고, 앞선 템포는 사라진다."],tip:"에반스 갬빗."},
    {fen:"r2q1rk1/ppp1bppp/2npbn2/4p3/4P3/2NPBN2/PPPQBPPP/R4RK1 w - - 0 9",cage:["b1","c1","d1","e1"],text:["룩 사이에 아무것도 없으면 전개가 끝난 것이다. 흑은 d8 퀸이 아직 남았다."]}
  ]
};
const EARLY_QUEEN={
  id:"early-queen",
  ko:"퀸을 일찍 꺼내면",
  pic:{fen:"8/8/8/3q4/8/2N5/8/8 w - - 0 1",at:"b6",ar:[["c3","d5"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",pre:["d5","exd5","Qxd5","Nc3"],ar:[["c3","d5"]],text:["**퀸은 퀸이 아닌 기물에게 공격당하면 피해야 한다.** 지켜주는 기물이 있어도 소용없다.","백은 나이트를 꺼냈고 흑은 또 퀸을 움직여야 한다. 백이 한 템포를 벌었다."]},
    {fen:"rnbqkbnr/pp3ppp/4p3/3P4/3p4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 5",pre:"Qxd4",goal:"line",line:["Nc6"],hit:[["c6","d4"]],end:"",text:["d5 폰이 나이트를 잡으면 d8 퀸이 d4 퀸을 잡는다."],q:"퀸을 공격하면서 전개하세요."},
    {fen:"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",pre:["Nc3","Qc6"],goal:"line",line:["Bb5"],hit:[["b5","c6"],["c6","e8"]],end:"+−",text:["퀸이 갈 칸은 많아 보이지만 킹과 같은 대각선에 섰다."],q:"퀸을 잡으세요."},
    {fen:"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq - 0 3",pre:["Qb6","Nc3","Qxb2"],goal:"line",line:["Nxd5"],hit:[["d5","c7"]],end:"+−",text:["퀸 혼자 b2 폰을 먹으러 갔다. 그러면 d8에서 지키던 d5와 c7이 빈다."],q:"퀸이 떠난 자리를 공격하세요."},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",pre:["Qf6","Bc4","Qg6","O-O","Qxe4"],text:["흑은 퀸만 세 번 움직여서 폰 하나를 먹었다.[1] 백은 나이트와 비숍을 꺼내고 캐슬링까지 했다."],tip:"17세기 이탈리아 선수 그레코의 기보에 나오는 수순."},
    {fen:"rnb1kbnr/pppp1ppp/8/4p3/2B1q3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 5",pre:["Bxf7+","Kxf7"],goal:"line",line:["Ng5+","Kg6","Nxe4"],hit:[["g5","f7"],["g5","e4"]],end:"+−",text:["비숍을 희생해서 킹을 끌어냈다."],q:"퀸을 잡으세요."},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",pre:["exd4","Qxd4","Nc6"],ar:[["c6","d4"]],text:["중앙에 있는 퀸은 갈 칸이 제일 많지만 나이트 한 수에 쫓겨난다."]},
    {fen:"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",pre:["d4","exd4","Nxd4","Nxd4","Qxd4"],text:["이번에는 퀸이 d4에 있어도 된다. **쫓아낼 c6 나이트가 바뀌어서 없다.**","c5로 쫓을 수는 있지만 그러면 d5와 d6이 약해진다. 퀸을 꺼내기 전에는 상대가 무엇으로 쫓아낼 수 있는지 본다."]}
  ]
};
const CASTLE_WHEN={
  id:"castle-timing",
  ko:"캐슬링 타이밍",
  pic:{fen:"4k2r/5ppp/8/8/8/8/8/4R1K1 b k - 0 1",at:"e8",ar:[["e8","g8"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",pre:["exd5","exd5"],cage:["e2","e3","e4","e5","e6","e7"],text:["**e줄이 열리면 캐슬링이 급해진다.** 킹이 있는 줄이라 룩이 오면 바로 체크나 핀이 된다."]},
    {fen:"r1bqk2r/ppp2ppp/2nb4/8/2B1n3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 8",pre:"Re1",ar:[["e1","e4"]],goal:"castle",side:"k",text:["e4 나이트가 핀에 걸렸다. 나이트를 지키는 것보다 킹이 피하는 게 먼저다."],q:"캐슬링하세요."},
    {fen:"r1bq1rk1/ppp2ppp/2nb4/8/2B1n3/5N2/PPP2PPP/RNBQR1K1 w - - 2 9",pre:["Rxe4","Bxh2+","Kxh2","Qxd1"],text:["나이트를 잡으면 퀸이 잡힌다. 킹이 e줄에서 나갔으니 핀도 없고, 흑은 마음대로 움직일 수 있다."]},
    {fen:"r1bqk1nr/pppp1ppp/2n5/2b1P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq - 4 5",pre:"Qe7",ar:[["e7","e5"],["c6","e5"]],goal:"castle",side:"k",text:["흑이 e5 폰을 두 번 공격한다. 지키는 기물은 나이트 하나다."],q:"캐슬링하세요."},
    {fen:"r1b1k1nr/ppppqppp/2n5/2b1P3/2Bp4/5N2/PPP2PPP/RNBQ1RK1 b kq - 6 6",pre:["Nxe5","Nxe5","Qxe5","Re1"],ar:[["e1","e8"]],text:["폰을 먹으면 e줄이 열리고 퀸이 잡힌다. 캐슬링한 룩은 한 수면 e1에 온다."]},
    {fen:"rn2k2r/pppq1ppp/5n2/3Pp3/8/2B2Q2/PPP3PP/R3K1NR b KQkq - 0 10",pre:"Nxd5",goal:"castle",side:"q",text:["캐슬링은 룩을 꺼내는 수이기도 하다. 퀸사이드로 하면 룩이 바로 d줄에 선다."],q:"캐슬링하세요."},
    {fen:"rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N1BP2/PP4PP/R2QKBNR w KQ - 0 7",pre:["d5","Nh5","Qd2","f5","O-O-O"],text:["**중앙이 폰으로 막혀 있으면 급하지 않다.** 줄이 안 열리니까 킹이 e1에 있어도 공격당하지 않는다.","백은 다른 수를 먼저 두고, 흑이 킹사이드로 오는 걸 본 다음에 퀸사이드로 캐슬링했다."]},
    {fen:"r2qkbnr/1pp2ppp/p1p5/4p3/4P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 2 6",pre:["h3","h5","hxg4","hxg4","Nxe5"],goal:"line",line:["Qh4"],hit:[["h4","h1"]],end:"−+",text:["너무 빨리 해서 당하기도 한다. 흑은 캐슬링을 안 했으니까 h8 룩이 그대로 백 킹을 본다."],q:"h줄로 공격하세요."},
    {fen:"r3kbnr/1pp2pp1/p1p5/4N3/4P1pq/8/PPPP1PP1/RNBQ1RK1 w kq - 1 9",pre:["f4","g3"],no:["f2"],ar:[["h4","h1"]],text:["f4로 킹이 나갈 길을 만들어도 g3이 다시 막는다. 메이트를 피할 수 없다."]},
    {fen:"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq - 1 8",pre:["Qxd8+","Kxd8"],text:["퀸이 바뀌면 킹은 중앙에 있어도 된다.[1] 공격할 퀸이 없다.","흑은 캐슬링을 못 하게 됐지만, 엔드게임에서는 중앙에 있는 킹이 더 좋다."],tip:"루이 로페즈 베를린 디펜스."}
  ]
};
const TRAPS={
  id:"opening-traps",
  ko:"오프닝 함정 피하기",
  pic:{fen:"4k3/5p2/8/6N1/2B5/8/8/8 w - - 0 1",at:"d8",ar:[["g5","f7"]]},
  steps:[],
  qz:[
    {fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",cage:["f7","f2"],text:["**f7과 f2는 킹 혼자 지킨다.** 오프닝 함정은 대부분 이 두 칸에서 나온다."]},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",pre:["Bc5","fxe5"],goal:"line",line:["Qh4+"],hit:[["h4","e1"]],end:"−+",text:["백이 공짜처럼 보이는 폰을 먹었다. f폰이 없어지면 h4에서 킹까지 길이 열린다."],q:"공격하세요."},
    {fen:"rnb1k1nr/pppp1ppp/8/2b1P3/4P2q/8/PPPP2PP/RNBQKBNR w KQkq - 1 4",pre:"Ke2",goal:"mate",text:["g3으로 막으면 e4 폰을 체크로 잡고 h1 룩까지 잡는다. 킹이 피하면 더 빨리 끝난다."],q:"한 수 메이트를 찾으세요."},
    {fen:"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",pre:["f6","Nxe5","fxe5"],goal:"line",line:["Qh5+","g6","Qxe5+"],hit:[["h5","e8"]],end:"+−",text:["흑도 똑같다. f6으로 e5를 지키면 지켜지지도 않고 킹만 약해진다."],q:"공격하세요."},
    {fen:"rnbqk1nr/ppp1ppbp/3p2p1/8/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq - 1 4",pre:"Nd7",goal:"line",line:["Bxf7+","Kxf7","Ng5+","Ke8","Ne6"],end:"+−",text:["Nd7은 평범한 전개처럼 보이지만 c8 비숍을 막아서 e6을 지킬 기물이 없어졌다."],q:"f7을 공격하세요."},
    {fen:"r1bqk1nr/pppnppbp/3p2p1/8/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq - 2 5",pre:["Bxf7+","Kxf7","Ng5+","Kf6"],goal:"mate",text:["킹이 앞으로 나와서 e6을 지키면 더 빨리 끝난다."],q:"한 수 메이트를 찾으세요."},
    {fen:"rnbqkbnr/pp2pppp/3p4/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq - 1 5",pre:["Nf6","e5","dxe5"],goal:"line",line:["Bxf7+","Kxf7","Qxd8"],hit:[["f7","e8"],["d1","d8"]],end:"+−",text:["d줄이 열려서 퀸끼리 마주 본다. 흑 퀸은 킹이 지키고 있다."],q:"킹을 끌어내세요."},
    {fen:"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:"Ng5",ar:[["g5","f7"],["c4","f7"]],goal:"line",line:["d5"],hit:[["d5","c4"]],end:"",text:["f7을 두 번 공격한다. f7을 지킬 기물은 없으니까 비숍의 길을 막아야 한다."],q:"비숍을 막으세요."},
    {fen:"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",pre:["Nxd5","Nxf7","Kxf7","Qf3+","Ke6"],ar:[["f3","d5"],["c4","d5"]],text:["여기서 바로 d5를 되잡으면 나이트를 희생하고 들어온다.[1]","d5 나이트를 지키려고 킹이 중앙까지 나왔다."],tip:"프라이드 리버 어택."},
    {fen:"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",pre:"Na5",ar:[["a5","c4"]],text:["그래서 되잡지 않고 비숍부터 쫓는다. **f7을 공격하는 기물 하나만 없애면 함정은 끝난다.**"]},
    {fen:"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",pre:["Nd4","Nxe5","Qg5","Nxf7"],goal:"line",line:["Qxg2","Rf1","Qxe4+","Be2","Nf3#"],end:"0–1",text:["이번에는 f7을 공격한 백이 함정에 걸렸다. 흑은 e5 폰을 일부러 내줬다."],q:"반대로 공격하세요."},
    {fen:"r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",pre:["Nxd4","exd4","O-O"],text:["피하는 방법은 간단하다. 폰을 먹지 않고 나이트를 바꾼 뒤 캐슬링한다.","**공짜 폰이 보이면 먹기 전에 상대의 다음 체크부터 본다.**"]}
  ]
};
/* 학습 홈에서는 전략 레슨 앞에 놓는다 */
window.STRATEGY.unshift({t:"오프닝 원칙",list:[CENTER,DEVELOP,EARLY_QUEEN,CASTLE_WHEN,TRAPS]});
}
