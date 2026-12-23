"use strict";
/* 오프닝 변화 나무(tree.html). 가지 하나에 m: 앞 갈림길부터 이어지는 수순, ko: 변화 이름(없으면 수만 보인다),
   l: "자세히 보기"가 여는 레슨("책 이름/레슨 이름", learn.html 레슨은 "learn/레슨 이름"), n: 다음 갈림길.
   형제 가지는 Lichess 마스터 대국에서 많이 두는 순서다. 수는 모두 Stockfish로도 확인했다.
   다른 순서로 같은 자리에 오면 한쪽에만 n을 적는다. 다른 쪽은 js/tree.js가 이어 준다.
   새 나무를 더하면 js/opening-index.js의 그 오프닝에 tree:true도 적는다. */
window.TREES={
italian:{m:"e4 e5 Nf3 Nc6 Bc4",ko:"이탈리안",n:[
  {m:"Bc5",ko:"지우코 피아노",l:["giuoco/what"],n:[
    {m:"c3",n:[
      {m:"Nf6",l:["giuoco/order"],n:[
        {m:"d3",ko:"지우코 피아니시모",l:["giuoco/why-d3"],n:[
          {m:"d6 O-O O-O",ko:"천천히 두기",l:["giuoco/setup","giuoco/when-d4","giuoco/trade-e6","giuoco/queenside","giuoco/d5-ready"],n:[
            {m:"Re1",n:[
              {m:"a5"},
              {m:"a6",n:[
                {m:"a4"},
                {m:"h3"},
                {m:"Bb3"}
              ]},
              {m:"h6",n:[
                {m:"h3"},
                {m:"Nbd2"}
              ]}
            ]},
            {m:"h3",n:[
              {m:"a5"},
              {m:"h6"},
              {m:"a6",n:[
                {m:"a4"},
                {m:"Bb3"},
                {m:"Re1"}
              ]}
            ]},
            {m:"Nbd2",n:[
              {m:"a5",n:[
                {m:"h3"},
                {m:"Re1"}
              ]},
              {m:"a6",n:[
                {m:"Bb3"},
                {m:"a4"}
              ]}
            ]},
            {m:"Bb3",n:[
              {m:"a6",n:[
                {m:"Nbd2"},
                {m:"h3"},
                {m:"Re1"}
              ]},
              {m:"h6",n:[
                {m:"Nbd2"},
                {m:"h3"},
                {m:"Re1"}
              ]}
            ]}
          ]},
          {m:"a6",n:[
            {m:"O-O",n:[
              {m:"Ba7"},
              {m:"d6"}
            ]},
            {m:"Bb3",n:[
              {m:"Ba7"},
              {m:"d6"}
            ]}
          ]},
          {m:"O-O O-O d5",ko:"캐슬링하고 d5",l:["giuoco/d5-castled","giuoco/giri-hari"],n:[
            {m:"exd5 Nxd5",n:[
              {m:"Re1 Bg4"},
              {m:"a4"}
            ]}
          ]},
          {m:"a5 O-O"},
          {m:"d5",ko:"캐슬링 전에 d5",l:["giuoco/d5-early"],n:[
            {m:"exd5 Nxd5 Qb3",n:[
              {m:"Be6 Qxb7"},
              {m:"Nf6 Bxf7+"}
            ]}
          ]}
        ]},
        {m:"d4 exd4",ko:"빠른 d4",l:["giuoco/why-d3"],n:[
          {m:"e5 d5",l:["giuoco/e5-d5","giuoco/e5-wrong","giuoco/so-carlsen"],n:[
            {m:"Bb5 Ne4 cxd4"},
            {m:"Be2 Ne4 cxd4",n:[
              {m:"Bb6",n:[
                {m:"Nc3 O-O"},
                {m:"O-O"}
              ]},
              {m:"Bb4+",n:[
                {m:"Bd2 Nxd2 Nbxd2 O-O O-O f6"},
                {m:"Nbd2"}
              ]}
            ]}
          ]},
          {m:"cxd4 Bb4+",l:["italian/giuoco"],n:[
            {m:"Bd2",l:["giuoco/d4-bd2"],n:[
              {m:"Bxd2+ Nbxd2 d5 exd5 Nxd5",n:[
                {m:"Qb3"},
                {m:"O-O O-O"}
              ]},
              {m:"Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+",n:[
                {m:"Kf8 Qxb4+ Qe7"},
                {m:"d5"}
              ]}
            ]},
            {m:"Nbd2",n:[
              {m:"Nxe4 d5",n:[
                {m:"Ne7 O-O"},
                {m:"Nxd2 Bxd2 Bxd2+"}
              ]},
              {m:"d5 exd5 Nxd5 O-O O-O a3",n:[
                {m:"Be7"},
                {m:"Bxd2"}
              ]}
            ]},
            {m:"Nc3",ko:"그레코 어택",l:["giuoco/d4-nc3"],n:[
              {m:"Nxe4 O-O Bxc3 d5",ko:"묄러 어택",n:[
                {m:"Bf6 Re1 Ne7 Rxe4 d6"},
                {m:"Ne5"}
              ]}
            ]},
            {m:"Kf1",ko:"크라쿠프 변화"}
          ]},
          {m:"b4",ko:"두보프 이탈리안",n:[
            {m:"Bb6 e5",n:[
              {m:"d5 exf6 dxc4"},
              {m:"Ne4 Bd5 Nxc3 Nxc3 dxc3"}
            ]},
            {m:"Be7",n:[
              {m:"e5"},
              {m:"b5 Na5"}
            ]}
          ]},
          {m:"O-O",ko:"발브로트-베어드 갬빗"}
        ]},
        {m:"b4",ko:"버드 어택",n:[
          {m:"Bb6 d3 d6",n:[
            {m:"a4"},
            {m:"O-O"}
          ]},
          {m:"Be7 d3",n:[
            {m:"O-O"},
            {m:"d5"}
          ]}
        ]}
      ]},
      {m:"Qe7",l:["giuoco/qe7"],n:[
        {m:"O-O",n:[
          {m:"d6"},
          {m:"Nf6"}
        ]},
        {m:"d4 Bb6",ko:"센터 홀딩 변화",n:[
          {m:"O-O"},
          {m:"Bg5 Nf6 d5"}
        ]}
      ]},
      {m:"d6",l:["giuoco/d6"],n:[
        {m:"d4 exd4 cxd4"},
        {m:"d3"},
        {m:"O-O",n:[
          {m:"Nf6"},
          {m:"Bb6"}
        ]}
      ]},
      {m:"Bb6",l:["giuoco/bb6"],n:[
        {m:"d4"},
        {m:"O-O",n:[
          {m:"d6"},
          {m:"Nf6"}
        ]},
        {m:"d3"}
      ]},
      {m:"Qf6",l:["giuoco/bb6"],n:[
        {m:"O-O"},
        {m:"d3"},
        {m:"d4"}
      ]}
    ]},
    {m:"O-O Nf6",n:[
      {m:"d3",l:["giuoco/ding"],n:[
        {m:"d6 c3",n:[
          {m:"O-O"},
          {m:"a6",n:[
            {m:"a4"},
            {m:"Bb3"}
          ]},
          {m:"a5"}
        ]},
        {m:"O-O",n:[
          {m:"c3",n:[
            {m:"d6"},
            {m:"d5"}
          ]},
          {m:"h3",n:[
            {m:"d6 c3"},
            {m:"h6"},
            {m:"a6"}
          ]},
          {m:"Nbd2",n:[
            {m:"d6 c3"},
            {m:"a6"}
          ]}
        ]}
      ]},
      {m:"d4",ko:"이탈리안 갬빗",n:[
        {m:"Bxd4 Nxd4 Nxd4",n:[
          {m:"f4 d6 fxe5 dxe5 Bg5"},
          {m:"Bg5"}
        ]},
        {m:"exd4"}
      ]}
    ]},
    {m:"d3",n:[
      {m:"Nf6",n:[
        {m:"c3"},
        {m:"O-O"}
      ]}
    ]},
    {m:"b4",ko:"에반스 갬빗",l:["italian/kasparov-anand"],n:[
      {m:"Bxb4 c3",ko:"에반스 갬빗 수락",n:[
        {m:"Ba5",n:[
          {m:"d4",n:[
            {m:"d6 Qb3 Qd7"},
            {m:"exd4",ko:"피어스 디펜스"}
          ]}
        ]},
        {m:"Be7",l:["italian/kasparov-anand"],n:[
          {m:"d4 Na5",ko:"코르델 변화",n:[
            {m:"Be2"},
            {m:"Nxe5 Nxc4 Nxc4 d5 exd5 Qxd5"},
            {m:"Bd3 d6 dxe5 dxe5 Nxe5 Nf6"}
          ]}
        ]},
        {m:"Bd6",ko:"스톤웨어 디펜스",n:[
          {m:"d4",n:[
            {m:"Nf6 O-O O-O"},
            {m:"Qe7"}
          ]},
          {m:"O-O"}
        ]},
        {m:"Bc5",n:[
          {m:"d4 exd4",n:[
            {m:"O-O"},
            {m:"cxd4"}
          ]}
        ]}
      ]},
      {m:"Bb6",ko:"에반스 갬빗 거절",n:[
        {m:"a4"},
        {m:"b5",n:[
          {m:"Na5"},
          {m:"Nd4"}
        ]}
      ]}
    ]},
    {m:"Nc3 Nf6",ko:"이탈리안 포 나이츠",n:[
      {m:"d3",n:[
        {m:"d6"},
        {m:"h6"},
        {m:"a6"}
      ]},
      {m:"O-O"}
    ]},
    {m:"d4",n:[
      {m:"Bxd4 Nxd4 Nxd4"},
      {m:"exd4"}
    ]},
    {m:"Bxf7+",ko:"제롬 갬빗",n:[
      {m:"Kxf7 Nxe5+ Nxe5 Qh5+",n:[
        {m:"Ke6 Qf5+ Kd6"},
        {m:"g6 Qxe5"}
      ]},
      {m:"Kxf7 Nxe5+ Nxe5 d4"}
    ]}
  ]},
  {m:"Nf6",ko:"투 나이츠 디펜스",l:["italian/two-knights"],n:[
    {m:"d3",n:[
      {m:"Bc5",l:["giuoco/order"]},
      {m:"Be7",n:[
        {m:"O-O O-O",n:[
          {m:"Re1 d6",n:[
            {m:"a4"},
            {m:"c3"}
          ]},
          {m:"Bb3",n:[
            {m:"d6 c3"},
            {m:"d5"}
          ]}
        ]}
      ]},
      {m:"h6",n:[
        {m:"O-O d6",n:[
          {m:"c3",n:[
            {m:"g6"},
            {m:"g5"}
          ]},
          {m:"a4",n:[
            {m:"g6"},
            {m:"g5"}
          ]}
        ]},
        {m:"c3 d6",n:[
          {m:"O-O"},
          {m:"Nbd2",n:[
            {m:"g6"},
            {m:"g5"}
          ]},
          {m:"a4",n:[
            {m:"g6"},
            {m:"g5"}
          ]}
        ]}
      ]},
      {m:"d5 exd5 Nxd5 O-O",n:[
        {m:"Be7 Re1"},
        {m:"Nb6",n:[
          {m:"Bb5 Bd6"},
          {m:"Bb3 Bg4"}
        ]},
        {m:"Bc5"}
      ]}
    ]},
    {m:"Ng5",ko:"나이트 어택",l:["italian/two-knights","learn/opening-traps"],n:[
      {m:"d5 exd5",n:[
        {m:"Na5 Bb5+ c6 dxc6 bxc6",ko:"폴레리오 디펜스",l:["italian/two-knights"],n:[
          {m:"Bd3",l:["italian/two-knights"],n:[
            {m:"Nd5",n:[
              {m:"Nf3 Bd6"},
              {m:"h4"}
            ]}
          ]},
          {m:"Be2",n:[
            {m:"h6",n:[
              {m:"Nf3 e4 Ne5"},
              {m:"Nh3",ko:"스타이니츠 변화"}
            ]}
          ]},
          {m:"Qf3",n:[
            {m:"Be7",n:[
              {m:"Bd3"},
              {m:"Bxc6+ Nxc6 Qxc6+ Bd7"}
            ]},
            {m:"Rb8",ko:"콜먼 변화",n:[
              {m:"Bd3"},
              {m:"Be2 Be7 Ne4"}
            ]},
            {m:"cxb5 Qxa8",n:[
              {m:"Qc7 Qf3 Nc6 c3 Bg4"},
              {m:"Be7"}
            ]}
          ]}
        ]},
        {m:"b5",ko:"울베스타드 변화",n:[
          {m:"Bf1",n:[
            {m:"Nd4 c3 Nxd5"},
            {m:"h6"},
            {m:"Nxd5 Bxb5 Bb7"}
          ]},
          {m:"Bxb5 Qxd5",n:[
            {m:"Nc3 Qxg2 Qf3 Qxf3 Nxf3 Bd7"},
            {m:"Bxc6+"}
          ]}
        ]},
        {m:"Nd4",ko:"프리츠 변화",n:[
          {m:"c3 b5 Bf1 Nxd5",n:[
            {m:"cxd4 Qxg5 Bxb5+ Kd8"},
            {m:"Ne4",ko:"그루버 변화"}
          ]}
        ]},
        {m:"Nxd5",ko:"d5 되잡기",l:["learn/opening-traps"],n:[
          {m:"Nxf7 Kxf7 Qf3+",ko:"프라이드 리버",l:["learn/opening-traps"],n:[
            {m:"Ke6 Nc3",n:[
              {m:"Nb4",n:[
                {m:"O-O"},
                {m:"Bb3"}
              ]},
              {m:"Ne7"}
            ]}
          ]},
          {m:"d4",ko:"롤리 어택",n:[
            {m:"Nxd4"},
            {m:"Be7"},
            {m:"Bb4+"},
            {m:"Be6"}
          ]}
        ]}
      ]},
      {m:"Bc5",ko:"트랙슬러 카운터어택",n:[
        {m:"Bxf7+",n:[
          {m:"Ke7",n:[
            {m:"Bd5"},
            {m:"Bb3"}
          ]}
        ]},
        {m:"Nxf7 Bxf2+",n:[
          {m:"Kf1 Qe7 Nxh8 d5 exd5"},
          {m:"Kxf2"}
        ]}
      ]}
    ]},
    {m:"d4 exd4",n:[
      {m:"e5 d5",ko:"모던 어택",n:[
        {m:"Bb5",n:[
          {m:"Ne4 Nxd4",n:[
            {m:"Bd7 Bxc6 bxc6 O-O"},
            {m:"Bc5"}
          ]},
          {m:"Nd7 O-O Be7",n:[
            {m:"Bxc6 bxc6 Nxd4 Nb8"},
            {m:"Re1 O-O Bxc6 bxc6 Nxd4 Nb8"}
          ]}
        ]}
      ]},
      {m:"O-O Nxe4 Re1",n:[
        {m:"d5 Bxd5 Qxd5 Nc3",ko:"안데르센 어택",n:[
          {m:"Qa5 Nxe4 Be6"},
          {m:"Qh5 Nxe4 Be6 Bg5"}
        ]}
      ]},
      {m:"O-O Bc5 e5",ko:"막스 랑게 어택",n:[
        {m:"d5",n:[
          {m:"exf6 dxc4"},
          {m:"Bb5 Ne4 Nxd4"}
        ]}
      ]},
      {m:"Ng5",ko:"페뢰 변화",n:[
        {m:"Ne5",n:[
          {m:"Bb3"},
          {m:"Qxd4"}
        ]},
        {m:"d5 exd5",n:[
          {m:"Qe7+"},
          {m:"Na5"}
        ]}
      ]}
    ]},
    {m:"Nc3 Nxe4",ko:"포크 트릭",n:[
      {m:"Nxe4 d5 Bd3 dxe4 Bxe4 Bd6",n:[
        {m:"O-O O-O"},
        {m:"d4"}
      ]},
      {m:"O-O",n:[
        {m:"Nxc3 dxc3"},
        {m:"Nf6"}
      ]},
      {m:"Bxf7+ Kxf7 Nxe4 d5"}
    ]}
  ]},
  {m:"Be7",ko:"헝가리안 디펜스",n:[
    {m:"d4",n:[
      {m:"d6"},
      {m:"exd4"}
    ]},
    {m:"O-O",n:[
      {m:"Nf6"},
      {m:"d6"}
    ]}
  ]},
  {m:"d6",ko:"파리 디펜스",n:[
    {m:"d4",n:[
      {m:"exd4 Nxd4"},
      {m:"Nf6"},
      {m:"Bg4"}
    ]},
    {m:"c3",n:[
      {m:"g6"},
      {m:"f5 d3"},
      {m:"Be7"}
    ]},
    {m:"O-O",n:[
      {m:"Be7"},
      {m:"Bg4"},
      {m:"g6"}
    ]}
  ]},
  {m:"g6",n:[
    {m:"d4 exd4"},
    {m:"c3 Bg7 d4"},
    {m:"O-O Bg7"},
    {m:"d3 Bg7"}
  ]},
  {m:"h6",ko:"안티 프라이드 리버",n:[
    {m:"d4 exd4",n:[
      {m:"O-O"},
      {m:"Nxd4"}
    ]},
    {m:"O-O"}
  ]},
  {m:"f5",ko:"루소 갬빗",n:[
    {m:"d3",n:[
      {m:"Nf6"},
      {m:"fxe4 dxe4"}
    ]},
    {m:"d4",n:[
      {m:"exd4"},
      {m:"fxe4 Nxe5 d5"}
    ]}
  ]},
  {m:"Nd4",ko:"블랙번 실링 갬빗",l:["learn/opening-traps"],n:[
    {m:"Nxd4 exd4 O-O"},
    {m:"Nxe5 Qg5",n:[
      {m:"Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#"},
      {m:"Bxf7+ Ke7 O-O Qxe5 Bxg8 Rxg8"}
    ]},
    {m:"c3 Nxf3+ Qxf3"}
  ]}
]}
};
