/* 배운 것을 섞어서 푸는 레슨. js/eg-learn.js의 COURSES에 이어 붙는다. tag는 풀고 난 뒤에만 나온다 */
const MIXED_LESSONS=[
{
  id:"tactics-mix-1",
  ko:"전술 종합 (1)",
  pic:{fen:"8/8/5k2/5pqp/5R2/6B1/6PK/8 w - - 28 62",at:"e5"},
  steps:[],
  qz:[
    {fen:"1k5r/1pp3p1/p1Q4p/2b1P3/8/4B3/PPP3PP/2KR4 b - - 0 25",goal:"line",line:["Bxe3+","Kb1","bxc6"],end:"−+",tag:"사잇수",q:"이기는 수를 두세요."},
    {fen:"1n6/p1p3pk/8/5q1p/4Q1n1/2N3PK/PP5P/R1B5 b - - 3 26",goal:"line",line:["Nf2+","Kg2","Nxe4"],end:"−+",tag:"포크",q:"이기는 수를 두세요."},
    {fen:"r3k2r/pp2nppp/1q2p3/3pPb2/Pb1P4/1P6/3B1PPP/RN1QKB1R w KQkq - 3 12",goal:"line",line:["Bb5+","Kf8","Bxb4"],tag:"간섭",q:"이기는 수를 두세요."},
    {fen:"8/8/5k2/5pqp/5R2/6B1/6PK/8 w - - 28 62",goal:"line",line:["Bh4","Kg6","Bxg5"],tag:"핀",q:"이기는 수를 두세요."},
    {fen:"8/3R3p/6p1/5kP1/7P/7K/5r2/8 w - - 5 64",goal:"line",line:["Rf7+","Ke6","Rxf2"],tag:"스큐어",q:"이기는 수를 두세요."},
    {fen:"8/3q1pk1/p3p1rp/1pR5/1P1P1Q1P/2P3PK/8/8 b - - 1 42",goal:"line",line:["e5+","g4","exf4"],end:"−+",tag:"디스커버드 어택",q:"이기는 수를 두세요."},
    {fen:"8/3k1p2/p1bP3p/1pK3p1/8/P5P1/7P/5B2 w - - 0 44",goal:"line",line:["Bh3+","Kd8","Kxc6"],tag:"디플렉션",q:"이기는 수를 두세요."},
    {fen:"5k2/1p3ppp/8/8/1b3P2/1Q4P1/Pq1r1RP1/6K1 w - - 0 31",goal:"line",line:["Qxb2","Rxb2","Rxb2"],tag:"엑스레이",q:"이기는 수를 두세요."},
    {fen:"r3k2r/pp3ppp/2n1p3/3pP3/1q1n2B1/4B3/PP1Q1PPP/R4RK1 w kq - 2 17",goal:"line",line:["Qxb4","Nxb4","Bxd4"],tag:"수비수 잡기",q:"이기는 수를 두세요."},
    {fen:"rq2k2r/1b1nbpQ1/p2pp3/1p5p/3PP2N/6P1/PP1N2PP/2R1RBK1 b kq - 1 19",goal:"line",line:["Bf6","Qxh8+","Bxh8"],end:"−+",tag:"기물 트래핑",q:"이기는 수를 두세요."}
  ]
},
{
  id:"tactics-mix-2",
  ko:"전술 종합 (2)",
  pic:{fen:"r2q1rk1/pp1np1bp/6p1/2p5/6bP/2N2N2/PPP1Q1P1/R1B1R1K1 w - - 1 16",at:"e4"},
  steps:[],
  qz:[
    {fen:"rn3rk1/ppp2pbp/5np1/3q2B1/6b1/3BPN1P/PPP2PP1/RN1Q1RK1 b - - 0 10",goal:"line",line:["Bxf3","Qxf3","Qxg5"],end:"−+",tag:"수비수 잡기",q:"이기는 수를 두세요."},
    {fen:"1r2kb1r/1q3ppp/1B2pn2/8/8/5Q2/PP3PPP/3R1RK1 w k - 7 22",goal:"line",line:["Rd8+","Rxd8","Qxb7"],tag:"디플렉션",q:"이기는 수를 두세요."},
    {fen:"r2qk2r/1ppbbppp/p7/3pP3/B2nn3/5N2/PPP1Q1PP/RNB2RK1 w kq - 0 10",goal:"line",line:["Bxd7+","Qxd7","Nxd4"],tag:"사잇수",q:"이기는 수를 두세요."},
    {fen:"r2q1rk1/pp1np1bp/6p1/2p5/6bP/2N2N2/PPP1Q1P1/R1B1R1K1 w - - 1 16",goal:"line",line:["Qc4+","Kh8","Qxg4"],tag:"포크",q:"이기는 수를 두세요."},
    {fen:"3r1r1k/pp2qp1p/3pb3/2p1n1Qn/2P1P3/1PN1BP2/P2R2PP/1B1R2K1 b - - 0 25",goal:"line",line:["Nxf3+","gxf3","Rg8","Rg2","Rxg5"],end:"−+",tag:"핀",q:"이기는 수를 두세요."},
    {fen:"r4rk1/p4ppp/1pp5/4RP2/P1q3nP/2N3Q1/2P2PP1/R5K1 w - - 1 25",goal:"line",line:["Re4","Qc5","Rxg4"],tag:"간섭",q:"이기는 수를 두세요."},
    {fen:"1k1r1b2/pbpp1pp1/1p4q1/3P1N2/1P2PBn1/P1N2R2/6Br/R2Q2K1 b - - 3 21",goal:"line",line:["Rxg2+","Kxg2","Ne3+","Kf2","Nxd1+"],end:"−+",tag:"어트랙션",q:"이기는 수를 두세요."},
    {fen:"2R5/5PK1/5r2/P2kb2p/2p5/3p4/8/3R4 b - - 2 53",goal:"line",line:["Rc6+","Kg8","Rxc8+"],end:"−+",tag:"디스커버드 어택",q:"이기는 수를 두세요."},
    {fen:"4r1k1/1bp2p2/p5pQ/1p1r4/3PqB2/P1P5/5RPP/2R3K1 b - - 8 27",goal:"line",line:["Rh5","Qxh5","gxh5"],end:"−+",tag:"기물 트래핑",q:"이기는 수를 두세요."},
    {fen:"6k1/5p2/R6P/6P1/8/8/p4K2/r7 b - - 4 43",goal:"line",line:["Rh1","Rxa2","Rh2+","Kf3","Rxa2"],end:"−+",tag:"스큐어",q:"이기는 수를 두세요."}
  ]
},
{
  id:"tactics-mix-3",
  ko:"전술 종합 (3)",
  pic:{fen:"2r2rk1/pp3pbp/4b1pB/2p1n3/3pP2q/1P1B3P/P1PQN1P1/R4RK1 w - - 5 17",at:"d4"},
  steps:[],
  qz:[
    {fen:"4rk2/p1p3b1/3p2Qp/5q2/P2PNpb1/2P5/3B2PP/4R1K1 w - - 1 27",goal:"line",line:["Qxe8+","Kxe8","Nxd6+","Kd7","Nxf5"],tag:"어트랙션",q:"이기는 수를 두세요."},
    {fen:"r1r3k1/5ppp/4p3/8/3PP3/q3BPQ1/P1R3PP/2R3K1 b - - 0 29",goal:"line",line:["Qxe3+","Qf2","Qxc1+","Rxc1","Rxc1+"],end:"−+",tag:"엑스레이",q:"이기는 수를 두세요."},
    {fen:"r2q1knr/pp3ppp/4p1b1/1BbpP3/3N4/8/PPP2PPP/R1BQ1RK1 b - - 3 11",goal:"line",line:["Qb6","Be3","Bxd4","Qxd4","Qxb5"],end:"−+",tag:"수비수 잡기",q:"이기는 수를 두세요."},
    {fen:"2r2rk1/pp3pbp/4b1pB/2p1n3/3pP2q/1P1B3P/P1PQN1P1/R4RK1 w - - 5 17",goal:"line",line:["Bg5","Qh5","Ng3","Qxg5","Qxg5"],tag:"기물 트래핑",q:"이기는 수를 두세요."},
    {fen:"4n3/1b3pkp/1p4p1/3q4/2pN1P2/7P/PQ4P1/7K w - - 0 34",goal:"line",line:["Nf5+","Kg8","Ne7+","Kf8","Nxd5"],tag:"포크",q:"이기는 수를 두세요."},
    {fen:"6k1/5ppp/6r1/p7/P2pPBQ1/2q5/1r5P/2R3RK b - - 4 33",goal:"line",line:["Rxg4","Rxc3","Rxg1+","Kxg1","dxc3"],end:"−+",tag:"사잇수",q:"이기는 수를 두세요."},
    {fen:"1r6/2k2ppp/B4b2/P3p3/1P1n4/4B3/5K1P/3R4 w - - 1 27",goal:"line",line:["Rxd4","exd4","Bf4+","Kd7","Bxb8"],tag:"스큐어",q:"이기는 수를 두세요."},
    {fen:"8/pQ4b1/6pk/5r2/8/8/P5PP/5RK1 b - - 2 33",goal:"line",line:["Bd4+","Rf2","Rxf2","Qb4","Rf4+","Qxd4","Rxd4"],end:"−+",tag:"디스커버드 어택",q:"이기는 수를 두세요."},
    {fen:"k1r5/p1QP4/1p2q2p/1P1P4/4PB2/1K6/5P1P/8 b - - 0 39",goal:"line",line:["Qh3+","Bg3","Rxc7","d8=Q+","Rc8"],end:"−+",tag:"핀",q:"이기는 수를 두세요."},
    {fen:"6k1/1p6/p6R/5qp1/2p5/N1P3QP/P4PK1/4r3 b - - 2 37",goal:"line",line:["Qd5+","Qf3","Rg1+","Kxg1","Qxf3"],end:"−+",tag:"디플렉션",q:"이기는 수를 두세요."}
  ]
},
{
  id:"tactics-mix-4",
  ko:"전술 종합 (4)",
  pic:{fen:"2kr3r/ppp2ppp/2n5/3P4/2Bq4/1Pb5/PBP3QP/2K2R2 w - - 0 20",at:"a4"},
  steps:[],
  qz:[
    {fen:"8/p1R5/4pk2/5pq1/P2P4/5K2/4RPP1/8 b - - 3 40",goal:"line",line:["Qg4+","Ke3","Qe4+","Kd2","Qf4+","Kd3","Qxc7"],end:"−+",tag:"포크",q:"이기는 수를 두세요."},
    {fen:"r6r/pp2qk1p/2p2np1/4p3/2b1P2Q/2N1P3/PPP3PP/3R1RK1 w - - 6 16",goal:"line",line:["Rxf6+","Qxf6","Rd7+","Ke8","Qxf6"],tag:"디플렉션",q:"이기는 수를 두세요."},
    {fen:"6k1/p7/3Q2p1/2p1n3/4P3/3P4/3qBKP1/8 b - - 0 37",goal:"line",line:["Qf4+","Ke1","Nf3+","Bxf3","Qxd6"],end:"−+",tag:"디스커버드 어택",q:"이기는 수를 두세요."},
    {fen:"6k1/p4pp1/1p2p2p/4P2P/Pb1RP2N/2r2Q2/2q2PP1/6K1 w - - 1 31",goal:"line",line:["Rd8+","Bf8","Ng6","Rc8","Ne7+"],tag:"핀",q:"이기는 수를 두세요."},
    {fen:"2kr3r/ppp2ppp/2n5/3P4/2Bq4/1Pb5/PBP3QP/2K2R2 w - - 0 20",goal:"line",line:["Qh3+","Kb8","Bxc3","Qc5","dxc6"],tag:"사잇수",q:"이기는 수를 두세요."},
    {fen:"r4rk1/1qpbbppp/p2p1n2/1p4B1/4P3/PPN2N2/1P3PPP/R2QR1K1 w - - 5 15",goal:"line",line:["e5","dxe5","Bxf6","Bxf6","Qxd7"],tag:"수비수 잡기",q:"이기는 수를 두세요."},
    {fen:"6k1/4n1b1/8/1Q1Pp3/4NqPp/5p1P/rB3K2/4RB2 b - - 2 37",goal:"line",line:["Rxb2+","Qxb2","Qh2+","Kxf3","Qxb2"],end:"−+",tag:"스큐어",q:"이기는 수를 두세요."},
    {fen:"3r1rk1/Qbq2ppp/2p1n3/R2NP3/3P4/5N2/1P3PPP/2R3K1 b - - 0 22",goal:"line",line:["Rxd5","Rxd5","Ra8","Qxa8+","Bxa8"],end:"−+",tag:"기물 트래핑",q:"이기는 수를 두세요."},
    {fen:"4r1k1/p4pp1/8/2Qp4/3N1qb1/2P5/PP4PP/5RK1 b - - 1 30",goal:"line",line:["Qe3+","Kh1","Qf2","Rg1","Re1"],end:"−+",tag:"클리어런스",q:"이기는 수를 두세요."},
    {fen:"r5k1/p4p2/1p2rqPQ/8/1P1p4/P5R1/6PK/8 w - - 3 36",goal:"line",line:["gxf7+","Kxf7","Qh7+","Ke8","Rg8+"],tag:"어트랙션",q:"이기는 수를 두세요."}
  ]
},
{
  id:"tactics-mix-5",
  ko:"전술 종합 (5)",
  pic:{fen:"1r3rk1/p3p1b1/2p3qp/4N3/B7/8/PPPQ2P1/2KR3R b - - 0 21",at:"e8"},
  steps:[],
  qz:[
    {fen:"8/1p2k1pp/p1p2n2/2PpN3/5QB1/4P3/PP3KPP/3q4 b - - 8 26",goal:"line",line:["Ne4+","Qxe4","Qd2+","Be2","dxe4"],end:"−+",tag:"사잇수",q:"이기는 수를 두세요."},
    {fen:"3r3k/3bbpp1/2p5/r4B2/Pp1N4/n7/1B3PPP/R2R2K1 w - - 2 33",goal:"line",line:["Bxd7","Rxd7","Nxc6","Rxd1+","Rxd1","Ra6","Nxe7"],tag:"수비수 잡기",q:"이기는 수를 두세요."},
    {fen:"4r3/1p4kp/2p3p1/p2pPq2/P5b1/2N1Q3/1PP2P2/R3R1K1 b - - 0 24",goal:"line",line:["Bf3","Ne2","Qh3","Qxf3","Qxf3"],end:"−+",tag:"클리어런스",q:"이기는 수를 두세요."},
    {fen:"2r1r2k/1b3Qp1/pp1bp3/3pNq2/3P1P2/P1P4P/1P5K/2R1R3 w - - 1 32",goal:"line",line:["Qxf5","exf5","Nf7+","Kg8","Nxd6","Rxe1","Rxe1"],tag:"포크",q:"이기는 수를 두세요."},
    {fen:"1r3rk1/p3p1b1/2p3qp/4N3/B7/8/PPPQ2P1/2KR3R b - - 0 21",goal:"line",line:["Bxe5","Bb3+","Rxb3","axb3","Bf4","Kb1","Bxd2"],end:"−+",tag:"핀",q:"이기는 수를 두세요."},
    {fen:"R2rr3/1k4pp/1p1b1p2/1Q1p4/1P3P2/2q5/6PP/5R1K w - - 2 29",goal:"line",line:["Qxd5+","Qc6","Ra7+","Kxa7","Qxc6"],tag:"디플렉션",q:"이기는 수를 두세요."},
    {fen:"r3q1k1/1Qb3p1/4pp1p/3n4/3P1N2/6P1/PP5P/K2R3R b - - 1 28",goal:"line",line:["Qa4","a3","Rb8","Qxb8+","Bxb8"],end:"−+",tag:"기물 트래핑",q:"이기는 수를 두세요."},
    {fen:"r4q1k/pQ1R4/5rp1/4p3/3nP1P1/6P1/PP4K1/4R3 w - - 4 28",goal:"line",line:["Rh7+","Kg8","Rh8+","Kxh8","Rh1+"],tag:"어트랙션",q:"이기는 수를 두세요."},
    {fen:"6r1/5rP1/2B5/3p4/p3k3/PpP3Rp/1P2K2P/8 w - - 0 43",goal:"line",line:["Re3+","Kf4","Rf3+","Ke5","Rxf7"],tag:"스큐어",q:"이기는 수를 두세요."},
    {fen:"3rk2r/bq4pp/p3pp2/P2nP3/1PRp4/6Q1/3B1PPP/2R3K1 w k - 0 26",goal:"line",line:["Rc7","Nxc7","Qxg7","Rf8","Rxc7","Qxc7","Qxc7"],tag:"간섭",q:"이기는 수를 두세요."}
  ]
},
{
  id:"mates-mix-1",
  ko:"메이트 종합 (1)",
  pic:{fen:"8/1ppR3p/p4kp1/5r2/8/Pq6/4QPPP/6K1 w - - 2 29",at:"e4"},
  steps:[],
  qz:[
    {fen:"8/1ppR3p/p4kp1/5r2/8/Pq6/4QPPP/6K1 w - - 2 29",goal:"mate",tag:"도브테일 메이트",q:"메이트하세요."},
    {fen:"3r1k2/ppp1r3/4B1Rn/8/4N3/5P2/PPP1P2q/1K4R1 w - - 2 25",goal:"line",line:["Rg8+","Nxg8","Rxg8#"],end:"1–0",tag:"오페라 메이트",q:"2수 메이트하세요."},
    {fen:"8/1p6/p3k2p/1nPrp1p1/2K5/1P3PB1/6PP/4R3 b - - 3 40",goal:"mate",tag:"후크 메이트",q:"메이트하세요."},
    {fen:"4r1k1/p3R2p/1p3Q2/2p2p2/2P5/8/PP1q2PP/K3R3 b - - 0 35",goal:"line",line:["Qxe1+","Rxe1","Rxe1#"],end:"0–1",tag:"백랭크 메이트",q:"2수 메이트하세요."},
    {fen:"r6r/p2pkppp/bqpNp3/3nP3/2P2P2/BPb5/P3K1PP/R2Q1B1R b - - 4 14",goal:"mate",tag:"스왈로우 테일 메이트",q:"메이트하세요."},
    {fen:"r1b1k3/1p1p1pp1/p3p3/2b5/P1PnP1pr/2NB2P1/1P6/R1BQ1RK1 b q - 0 15",goal:"line",line:["Nf3+","Kg2","Rh2#"],end:"0–1",tag:"후크 메이트",q:"2수 메이트하세요."},
    {fen:"5r1k/q4rpp/2pQ4/3p4/1P2p3/1BP4b/P7/R4R1K w - - 0 35",goal:"line",line:["Qxf8+","Rxf8","Rxf8#"],end:"1–0",tag:"백랭크 메이트",q:"2수 메이트하세요."},
    {fen:"r1b1k2r/ppppqppp/2n5/4n3/1bP5/1PN3P1/P2BPP1P/R2QKBNR b KQkq - 4 8",goal:"mate",tag:"스머더드 메이트",q:"메이트하세요."},
    {fen:"rqb2r1k/pp2Nppp/2p5/2R4Q/4PP2/bP4P1/P5BP/5R1K w - - 3 21",goal:"line",line:["Qxh7+","Kxh7","Rh5#"],end:"1–0",tag:"아나스타시아 메이트",q:"2수 메이트하세요."},
    {fen:"r2qkb1r/ppp2ppp/3p4/8/2PnN3/7P/PP2QPP1/R1B1K2R w KQkq - 0 11",goal:"mate",tag:"에폴렛 메이트",q:"메이트하세요."}
  ]
},
{
  id:"mates-mix-2",
  ko:"메이트 종합 (2)",
  pic:{fen:"r3r1k1/1b1n1p2/1p4p1/3p4/p2R4/P1B5/1P2qPP1/2K4Q w - - 1 30",at:"c4"},
  steps:[],
  qz:[
    {fen:"2r3k1/5ppp/2R5/p7/Q2N1q2/8/PP3PPP/6K1 b - - 0 23",goal:"line",line:["Qc1+","Rxc1","Rxc1+","Qd1","Rxd1#"],end:"0–1",tag:"백랭크 메이트",q:"3수 메이트하세요."},
    {fen:"1r4k1/p4ppp/8/2qQ1b2/P4P2/2P5/1P3nPP/3R1RK1 b - - 0 21",goal:"line",line:["Nh3+","Kh1","Qg1+","Rxg1","Nf2#"],end:"0–1",tag:"스머더드 메이트",q:"3수 메이트하세요."},
    {fen:"r3r3/pp3NkP/4Ppp1/b2p4/q2P2P1/4B3/P4K2/2R4R w - - 1 30",goal:"line",line:["Bh6+","Kxh7","Bf8+","Kg8","Rh8#"],end:"1–0",tag:"후크 메이트",q:"3수 메이트하세요."},
    {fen:"r3r1k1/1b1n1p2/1p4p1/3p4/p2R4/P1B5/1P2qPP1/2K4Q w - - 1 30",goal:"line",line:["Qh8+","Kxh8","Rh4+","Kg8","Rh8#"],end:"1–0",tag:"오페라 메이트",q:"3수 메이트하세요."},
    {fen:"r1bq1b2/pppk2p1/2np3r/4p2Q/2B1P3/8/PPP2PPP/RN2K2R w KQ - 0 10",goal:"line",line:["Qf5+","Ke7","Qf7#"],end:"1–0",tag:"스왈로우 테일 메이트",q:"2수 메이트하세요."},
    {fen:"8/3R2bp/5p2/2p4k/2p2P1N/P4nPK/1r5P/8 w - - 3 45",goal:"line",line:["g4+","Kh6","Nf5+","Kg6","Rxg7#"],end:"1–0",tag:"후크 메이트",q:"3수 메이트하세요."},
    {fen:"4kb2/1p3p2/4p3/2PpPp2/bP1N1P2/2P1QKP1/5B2/1q6 b - - 16 31",goal:"line",line:["Qh1+","Ke2","Qd1#"],end:"0–1",tag:"도브테일 메이트",q:"2수 메이트하세요."},
    {fen:"r3r1k1/6pp/2q1p3/ppBnP3/2pP1Q2/2P3P1/5R1P/4R1K1 w - - 3 30",goal:"line",line:["Qf7+","Kh8","Bf8","Rxf8","Qxf8+","Rxf8","Rxf8#"],end:"1–0",tag:"백랭크 메이트",q:"4수 메이트하세요."},
    {fen:"6k1/6P1/2p5/8/4nP2/3KP3/3P2q1/6RR b - - 2 34",goal:"line",line:["Qxd2+","Kxe4","Qd5#"],end:"0–1",tag:"도브테일 메이트",q:"2수 메이트하세요."},
    {fen:"r3rk2/1p1n1pp1/p2bpnb1/q2p2N1/3P1PP1/P1P1BB2/1P1NQ3/2KR3R b - - 0 17",goal:"line",line:["Qxc3+","bxc3","Bxa3#"],end:"0–1",tag:"보덴 메이트",q:"2수 메이트하세요."}
  ]
},
{
  id:"defense-mix-1",
  ko:"수비 종합 (1)",
  pic:{fen:"1r3k2/p5p1/2Q3p1/P3p2p/6n1/2P3P1/5r2/3K4 w - - 0 36",at:"e8"},
  steps:[],
  qz:[
    {fen:"8/6pk/7p/4b3/8/1q4PP/6QK/8 w - - 0 40",goal:"line",line:["Qe4+","Kg8","Qxe5"],end:"=",tag:"포크",q:"버티는 수를 두세요."},
    {fen:"3r3r/p1p4b/k4p1p/4p3/6pN/1P2B1P1/n2N1P1P/4R1K1 w - - 0 25",goal:"line",line:["Ra1","Kb5","Rxa2"],end:"=",tag:"핀",q:"버티는 수를 두세요."},
    {fen:"r5k1/1p5p/p2pq1p1/5p2/2P5/1P4P1/P3NQKP/1R6 b - - 0 30",goal:"line",line:["Qe4+","Qf3","Qxb1"],end:"=",tag:"포크",q:"버티는 수를 두세요."},
    {fen:"8/8/2p2kpp/1pNbbP2/pP4K1/B6P/8/8 w - - 0 48",goal:"line",line:["Nd7+","Ke7","Nxe5"],end:"=",tag:"디플렉션",q:"버티는 수를 두세요."},
    {fen:"1r3k2/p5p1/2Q3p1/P3p2p/6n1/2P3P1/5r2/3K4 w - - 0 36",goal:"line",line:["Qd6+","Kg8","Qxb8+"],end:"=",tag:"포크",q:"버티는 수를 두세요."},
    {fen:"2kr3r/pp4p1/4ppp1/3n2B1/1b6/3P1Q2/P1q2PPP/3R1K1R w - - 0 20",goal:"line",line:["Rc1","Qxc1+","Bxc1"],end:"=",tag:"핀",q:"버티는 수를 두세요."},
    {fen:"5bnr/B1k1qpp1/Bpp3bp/2n1p3/1Q2P1P1/2N2N1P/PPP2P2/2KR4 b - - 3 17",goal:"line",line:["Nd3+","Rxd3","Qxb4"],end:"=",tag:"디스커버드 어택",q:"버티는 수를 두세요."},
    {fen:"8/5k1p/4p2B/1B4P1/4b2P/4r1P1/4n2K/8 w - - 17 44",goal:"line",line:["g6+","Kxg6","Bxe3"],end:"=",tag:"디스커버드 어택",q:"버티는 수를 두세요."},
    {fen:"8/8/4k3/4P1PR/5P2/5K2/2b5/6b1 b - - 0 40",goal:"line",line:["Bd1+","Kg2","Bxh5"],end:"=",tag:"스큐어",q:"버티는 수를 두세요."},
    {fen:"2k5/1p3R1p/2r5/N7/8/5N2/PPP2r1P/2KR4 b - - 0 31",goal:"line",line:["Rcxc2+","Kb1","Rxb2+","Ka1","Rxa2+"],end:"½–½",tag:"퍼페추얼 체크",q:"버티는 수를 두세요."}
  ]
},
{
  id:"defense-mix-2",
  ko:"수비 종합 (2)",
  pic:{fen:"r2r2k1/p4p2/1p2pNp1/3q4/P2p1P2/2Q1P3/1P1K1P2/R6R b - - 1 26",at:"c5"},
  steps:[],
  qz:[
    {fen:"6B1/8/2p5/1p2pkpp/1N2b2P/6P1/Pb3K2/8 w - - 0 36",goal:"line",line:["Bh7+","Kg4","Bxe4"],end:"",tag:"스큐어",q:"버티는 수를 두세요."},
    {fen:"8/8/8/7R/5N1p/1k2p2P/3r1P2/5K2 b - - 1 50",goal:"line",line:["Rxf2+","Ke1","Rxf4"],end:"=",tag:"포크",q:"버티는 수를 두세요."},
    {fen:"r4rk1/1q2ppbp/1pn1b1p1/pB1N4/8/1Q2B2P/PP3PP1/4K1NR w K - 2 19",goal:"line",line:["Bxc6","Qxc6","Nxe7+","Kh8","Nxc6","Bxb3","axb3"],end:"=",tag:"어트랙션",q:"버티는 수를 두세요."},
    {fen:"8/5p1k/Q5pp/8/1P3P2/P5P1/q2r2BP/6RK b - - 0 38",goal:"line",line:["Rxg2","Rxg2","Qb1+","Rg1","Qe4+"],end:"½–½",tag:"퍼페추얼 체크",q:"버티는 수를 두세요."},
    {fen:"r2r2k1/p4p2/1p2pNp1/3q4/P2p1P2/2Q1P3/1P1K1P2/R6R b - - 1 26",goal:"line",line:["Kg7","Nxd5","dxc3+"],end:"=",tag:"핀",q:"버티는 수를 두세요."},
    {fen:"8/2p5/k1P5/3K4/2P5/8/8/8 b - - 0 46",goal:"line",line:["Kb6","Ke6","Kxc6"],end:"=",tag:"추크추방",q:"버티는 수를 두세요."},
    {fen:"8/ppR5/2nN2pk/4p3/1P4P1/2Pn4/P1r5/K7 w - - 3 33",goal:"line",line:["Nf7+","Kg7","Nxe5+","Kf6","Nxd3"],end:"=",tag:"디스커버드 어택",q:"버티는 수를 두세요."},
    {fen:"1r4rk/2QR2R1/2p2q1p/p1P2p2/4p3/1B5P/P4P2/1K6 b - - 0 32",goal:"line",line:["Rxb3+","axb3","Rxg7"],end:"=",tag:"사잇수",q:"버티는 수를 두세요."},
    {fen:"7R/8/1k6/8/4p2p/6bP/1PBK4/1b6 b - - 1 50",goal:"line",line:["e3+","Kxe3","Bxc2"],end:"=",tag:"디플렉션",q:"버티는 수를 두세요."},
    {fen:"6k1/pb3rp1/1pn1p3/b2rq1PQ/8/2P5/PP4P1/5R1K w - - 0 25",goal:"line",line:["Qxf7+","Kh7","Qh5+"],end:"½–½",tag:"퍼페추얼 체크",q:"버티는 수를 두세요."}
  ]
},
{
  id:"pawn-mix-1",
  ko:"엔드게임 종합: 폰 (1)",
  pic:{fen:"8/5pp1/pp2p2p/8/P1P5/1k1K3P/5PP1/8 w - - 0 34",at:"a6"},
  steps:[],
  qz:[
    {fen:"8/3k4/6p1/3Kp3/6P1/8/8/8 w - - 1 46",goal:"line",line:["Kxe5","Ke7","g5"],q:"이기는 수를 두세요.",after:"여분의 템포. 폰으로 차례를 넘기면 오포지션을 잡는다."},
    {fen:"8/8/8/4k1p1/pPppP3/3P2P1/1PP1K3/8 b - - 0 39",goal:"line",line:["c3","bxc3","a3"],end:"−+",q:"이기는 수를 두세요.",after:"폰 돌파. 하나를 희생하면 a폰을 못 막는다."},
    {fen:"8/8/p4p2/kp1p1P1p/2pP3P/P1P5/K1P5/8 b - - 9 33",goal:"line",line:["Ka4","Kb2","a5","Ka2","b4","axb4","axb4","cxb4","Kxb4"],end:"−+",q:"이기는 수를 두세요.",after:"여분의 템포. a5로 차례를 넘기고 b4로 길을 연다."},
    {fen:"8/8/2p3p1/8/1k4P1/7P/1K6/8 w - - 0 46",goal:"line",line:["h4","Kc4","h5","Kd5","h6"],q:"이기는 수를 두세요.",after:"스퀘어 규칙. 흑 킹은 정사각형에 못 들어온다."},
    {fen:"8/5pp1/pp2p2p/8/P1P5/1k1K3P/5PP1/8 w - - 0 34",goal:"line",line:["a5","bxa5","c5","Kb4","c6","Kc5","c7"],q:"이기는 수를 두세요.",after:"폰 돌파. a폰을 희생하면 c폰이 뛰어간다."},
    {fen:"8/8/5p1k/5K2/8/8/6P1/8 w - - 3 58",goal:"line",line:["Kxf6","Kh5","Kf5"],q:"이기는 수를 두세요.",after:"어깨치기. 흑 킹이 g폰으로 못 온다."},
    {fen:"8/8/5p2/2K1k2p/7P/5PP1/8/8 b - - 2 58",goal:"line",line:["f5","f4+","Ke4","Kd6","Kf3","Ke6","Kxg3","Kxf5","Kxh4"],end:"½–½",q:"비기는 수를 두세요.",after:"서로 폰을 잡고 둘 다 승진한다. 그래서 비긴다."},
    {fen:"8/8/4k3/3P3p/p3K2P/8/8/8 b - - 0 44",goal:"line",line:["Kd6","Kd4","a3","Kc3","Kxd5"],end:"−+",q:"이기는 수를 두세요.",after:"다른 쪽의 통과폰. a폰이 백 킹을 끌고 간다."},
    {fen:"8/6p1/8/8/5k2/7P/7K/8 b - - 2 53",goal:"line",line:["Kf3","Kg1","Kg3"],end:"−+",q:"이기는 수를 두세요.",after:"오포지션."},
    {fen:"8/5p2/5p2/5P2/6Pk/5K2/8/8 w - - 1 55",goal:"line",line:["Kf4","Kh3","g5","fxg5+","Kxg5","Kg3","f6"],q:"이기는 수를 두세요.",after:"폰을 희생해서 킹이 들어갈 길을 연다."}
  ]
},
{
  id:"pawn-mix-2",
  ko:"엔드게임 종합: 폰 (2)",
  pic:{fen:"8/5pk1/6p1/6P1/pppK1P1P/8/PP6/8 b - - 1 42",at:"d7"},
  steps:[],
  qz:[
    {fen:"8/2p5/8/8/kp6/8/2K3P1/8 w - - 1 52",goal:"line",line:["g4","Ka3","Kb1","Kb3","g5","c5","g6","c4","g7"],q:"이기는 수를 두세요.",after:"스퀘어 규칙. 흑 킹은 정사각형 밖이고, 백 킹은 b1에서 폰을 막는다."},
    {fen:"8/8/8/3K1p2/5P1k/8/8/8 b - - 4 87",goal:"line",line:["Kg3","Ke5","Kg4"],end:"−+",q:"이기는 수를 두세요.",after:"추크추방. 먼저 붙는 쪽이 진다. 그래서 g3으로 돌아간다."},
    {fen:"8/8/5p2/8/4k1P1/8/5K2/8 b - - 0 49",goal:"line",line:["Kf4","g5","fxg5","Kg2","Kg4"],end:"−+",q:"이기는 수를 두세요.",after:"오포지션. 폰보다 킹이 먼저 앞으로 간다."},
    {fen:"8/5pk1/6p1/6P1/pppK1P1P/8/PP6/8 b - - 1 42",goal:"line",line:["c3","bxc3","b3","axb3","a3"],end:"−+",q:"이기는 수를 두세요.",after:"폰 돌파. 둘을 희생하면 a폰을 못 막는다."},
    {fen:"8/8/k7/Pp6/8/3K4/8/8 b - - 3 47",goal:"line",line:["Kxa5","Kc2","Ka4","Kb2","Kb4"],end:"−+",q:"이기는 수를 두세요.",after:"오포지션. 폰은 그대로 두고 킹이 먼저 올라간다."},
    {fen:"8/8/7p/8/3K1pP1/5P1k/8/8 w - - 6 72",goal:"line",line:["Ke5","Kg3","Ke4","Kg2","Kxf4","Kf2","Ke4"],q:"이기는 수를 두세요.",after:"추크추방. 흑 차례일 때 e4에 서야 한다."},
    {fen:"8/8/8/p2k2pp/Pp4P1/1P1K3P/8/8 b - - 0 43",goal:"line",line:["h4","Ke3","Ke5","Ke2","Ke4"],end:"−+",q:"이기는 수를 두세요.",after:"추크추방. 백 폰이 다 막혀서 킹이 비켜야 한다."},
    {fen:"8/8/5p2/4k1P1/8/4K3/8/8 w - - 0 67",goal:"line",line:["g6","Ke6","Kf4","f5","Kg5","f4","Kh6","f3","g7","Kf7","Kh7"],q:"이기는 수를 두세요.",after:"폰을 먼저 밀고, 킹이 옆에서 승진시킨다."},
    {fen:"8/8/8/6p1/7p/5Pk1/6P1/7K b - - 7 78",goal:"line",line:["h3","Kg1","hxg2","f4","Kxf4","Kxg2","Kg4"],end:"−+",q:"이기는 수를 두세요.",after:"오포지션. g폰을 주고 킹이 먼저 앞에 선다."},
    {fen:"8/8/3K1kp1/5p1p/7P/6P1/5P2/8 w - - 4 46",goal:"line",line:["f4","Kf7","Kd7"],q:"이기는 수를 두세요.",after:"여분의 템포. f4로 폰을 묶고 옆에서 오포지션을 잡는다."}
  ]
},
{
  id:"rook-mix-1",
  ko:"엔드게임 종합: 룩 (1)",
  pic:{fen:"6k1/5p2/1R4p1/1pK1P2p/1r5P/1P3p2/P7/8 w - - 0 38",at:"a6"},
  steps:[],
  qz:[
    {fen:"8/4k3/8/2r2R2/P2p2P1/7K/6P1/8 b - - 5 52",goal:"line",line:["Rxf5","gxf5","d3","Kg4","d2"],end:"−+",q:"이기는 수를 두세요.",after:"스퀘어 규칙. 룩을 바꾸면 백 킹이 d폰을 못 따라간다."},
    {fen:"1R6/8/4p3/3pPk1p/5P2/5K2/8/6r1 w - - 0 52",goal:"line",line:["Rf8+","Kg6","Rg8+","Kf7","Rxg1"],q:"이기는 수를 두세요.",after:"스큐어. 킹이 비키면 뒤의 룩이 잡힌다."},
    {fen:"5R2/8/8/1p6/8/1r2k3/6K1/8 w - - 4 55",goal:"line",line:["Rf3+","Kd4","Rxb3","Kc4","Rb1"],q:"이기는 수를 두세요.",after:"스큐어. 룩을 잡고 나서 룩으로 폰을 막는다."},
    {fen:"8/8/8/5p2/2r2Pk1/5R2/6K1/8 b - - 4 77",goal:"line",line:["Rc2+","Rf2","Rxf2+","Kxf2","Kxf4"],end:"−+",q:"이기는 수를 두세요.",after:"룩을 바꾸면 오포지션을 잡는다."},
    {fen:"8/p3r2k/1p2P3/3R4/5ppp/2P5/PP6/5K2 w - - 1 40",goal:"line",line:["Rd7","Rg7","e7","Rxe7","Rxe7+"],q:"이기는 수를 두세요.",after:"핀. 룩을 7단에 묶어두고 폰을 민다."},
    {fen:"8/P7/1K6/2R3p1/5k1p/r7/5P2/8 w - - 0 60",goal:"line",line:["Ra5","Rxa5","Kxa5"],q:"이기는 수를 두세요.",after:"룩을 바꾸면 a폰을 막을 기물이 없다."},
    {fen:"6k1/5p2/1R4p1/1pK1P2p/1r5P/1P3p2/P7/8 w - - 0 38",goal:"line",line:["Kxb4","f2","Rf6"],q:"이기는 수를 두세요.",after:"상대 통과폰도 룩이 뒤에서 막는다."},
    {fen:"8/8/4k3/8/2R1pK2/6P1/8/4r3 w - - 2 49",goal:"line",line:["Rxe4+","Rxe4+","Kxe4","Kf7","Kf5","Kg7","Kg5"],q:"이기는 수를 두세요.",after:"룩을 바꾸고 오포지션을 잡는다."},
    {fen:"R7/6pk/7p/8/4P1PP/8/p4K2/r7 b - - 0 43",goal:"line",line:["Rh1","Rxa2","Rh2+","Ke3","Rxa2"],end:"−+",q:"이기는 수를 두세요.",after:"스큐어. 승진을 막으려면 a2를 잡아야 하고, 그러면 룩이 잡힌다."},
    {fen:"8/5k2/6p1/5p1p/1R5P/1P2KPr1/8/8 w - - 2 40",goal:"line",line:["Kf2","Rh3","Kg2","Rxh4","Rxh4"],q:"이기는 수를 두세요.",after:"기물 트래핑. 룩이 나갈 칸이 없다."}
  ]
},
{
  id:"rook-mix-2",
  ko:"엔드게임 종합: 룩 (2)",
  pic:{fen:"8/8/8/3k2P1/1rp5/R4K2/8/8 b - - 0 46",at:"a6"},
  steps:[],
  qz:[
    {fen:"8/8/8/3k2P1/1rp5/R4K2/8/8 b - - 0 46",goal:"line",line:["Rb3+","Rxb3","cxb3","g6","Ke6","Ke2","b2","g7","Kf7"],end:"−+",q:"이기는 수를 두세요.",after:"스퀘어 규칙. 룩을 바꾸면 흑 킹은 정사각형 안이고 백 킹은 밖이다."},
    {fen:"8/p1p5/1p3pk1/1P2rRp1/P1K1P2p/7P/6P1/8 w - - 0 35",goal:"line",line:["Rxe5","fxe5","Kd5","Kf6","Kc6","g4","Kxc7"],q:"이기는 수를 두세요.",after:"룩을 바꾸고 킹이 폰을 잡으러 간다."},
    {fen:"8/pp3p1p/2p2kp1/PPP5/2r5/6P1/5P1P/1R4K1 w - - 1 38",goal:"line",line:["a6","bxa6","b6","axb6","cxb6","Rd4","b7"],q:"이기는 수를 두세요.",after:"폰 돌파. 룩이 뒤에서 밀어준다."},
    {fen:"6k1/2R5/2P5/8/6pp/2r5/6P1/6K1 b - - 1 47",goal:"line",line:["g3","Kf1","Rc1+","Ke2","h3"],end:"−+",q:"이기는 수를 두세요.",after:"나란히 가는 폰. 룩 혼자 못 막는다."},
    {fen:"8/8/r7/1K3kp1/8/R7/8/8 w - - 0 53",goal:"line",line:["Rxa6","g4","Kc4","g3","Kd3","g2","Ra1","Kf4","Ke2"],q:"이기는 수를 두세요.",after:"룩 대 폰. 킹이 폰 앞으로 간다."},
    {fen:"8/pp6/4k3/6Rp/PP5P/2r2rRK/8/8 b - - 0 38",goal:"line",line:["Rxg3+","Rxg3","Rxg3+","Kxg3","Ke5","Kf3","Kf5"],end:"−+",q:"이기는 수를 두세요.",after:"룩을 다 바꾸고 오포지션을 잡는다."},
    {fen:"8/5K2/R5P1/3kp3/8/8/8/5r2 w - - 4 72",goal:"line",line:["Rf6","Rg1","g7","Ke4","Rg6"],q:"이기는 수를 두세요.",after:"룩으로 체크를 막고, 폰이 7단에 가면 뒤에서 지킨다."},
    {fen:"8/3r1p2/2k3pp/7P/6P1/5PK1/8/3R4 w - - 1 48",goal:"line",line:["Rxd7","Kxd7","g5","hxg5","h6","Ke7","h7"],q:"이기는 수를 두세요.",after:"룩을 바꾸고 폰 돌파."},
    {fen:"7R/8/1P6/5r2/P7/6kp/5p2/5K2 b - - 0 58",goal:"line",line:["h2","b7","Rf8"],end:"−+",q:"이기는 수를 두세요.",after:"디플렉션. 룩을 잡으면 h폰이 승진한다."},
    {fen:"8/8/3k3p/rp6/1R3KP1/7P/8/8 b - - 0 52",goal:"line",line:["Ra4","Re4","Kd5","Rxa4","bxa4"],end:"−+",q:"이기는 수를 두세요.",after:"핀. 룩을 바꾸면 폰 엔드게임에서 이긴다."}
  ]
}
];
