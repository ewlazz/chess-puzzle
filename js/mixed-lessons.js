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
}
];
