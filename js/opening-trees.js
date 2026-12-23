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
              {m:"Nh3",ko:"슈타이니츠 변화"}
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
]},
ruy:{m:"e4 e5 Nf3 Nc6 Bb5",ko:"루이 로페즈",n:[
  {m:"a6",ko:"모피 디펜스",n:[
    {m:"Ba4",l:["ruy/main"],n:[
      {m:"Nf6",n:[
        {m:"O-O",n:[
          {m:"Be7",ko:"클로즈드",n:[
            {m:"Re1 b5 Bb3",n:[
              {m:"d6 c3 O-O h3",l:["ruy/kasparov-karpov"],n:[
                {m:"Na5",ko:"치고린 디펜스",n:[
                  {m:"Bc2 c5 d4",n:[
                    {m:"Qc7",n:[
                      {m:"Nbd2"},
                      {m:"d5"}
                    ]},
                    {m:"Nd7"}
                  ]}
                ]},
                {m:"Bb7",ko:"플로어 시스템",n:[
                  {m:"d4 Re8",n:[
                    {m:"Nbd2 Bf8",n:[
                      {m:"a4"},
                      {m:"a3"},
                      {m:"d5"}
                    ]},
                    {m:"Ng5"}
                  ]}
                ]},
                {m:"Nb8",ko:"브레이어 디펜스",n:[
                  {m:"d4",n:[
                    {m:"Nbd7",ko:"자이체프 하이브리드",n:[
                      {m:"Nbd2 Bb7 Bc2 Re8"}
                    ]}
                  ]}
                ]}
              ]},
              {m:"O-O",n:[
                {m:"c3",n:[
                  {m:"d5",ko:"마셜 어택",l:["ruy/marshall"],n:[
                    {m:"exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6",n:[
                      {m:"d4"},
                      {m:"d3"},
                      {m:"Re1"}
                    ]}
                  ]},
                  {m:"d6"}
                ]},
                {m:"h3",n:[
                  {m:"Bb7 d3",n:[
                    {m:"d6"},
                    {m:"d5"}
                  ]},
                  {m:"d6"}
                ]},
                {m:"a4",ko:"안티 마셜",n:[
                  {m:"b4",n:[
                    {m:"d3"},
                    {m:"d4"},
                    {m:"a5"}
                  ]},
                  {m:"Bb7 d3 d6"}
                ]}
              ]}
            ]},
            {m:"d3",ko:"마르티네스 변화",n:[
              {m:"b5 Bb3",n:[
                {m:"d6",n:[
                  {m:"a4",n:[
                    {m:"Bd7"},
                    {m:"b4"}
                  ]},
                  {m:"a3",n:[
                    {m:"O-O"},
                    {m:"Na5"}
                  ]},
                  {m:"c3"}
                ]},
                {m:"O-O",n:[
                  {m:"a4"},
                  {m:"Nc3"},
                  {m:"Re1"}
                ]}
              ]},
              {m:"d6",n:[
                {m:"c3 O-O",n:[
                  {m:"Re1"},
                  {m:"Nbd2"}
                ]},
                {m:"c4"}
              ]}
            ]}
          ]},
          {m:"b5 Bb3",n:[
            {m:"Bc5",ko:"신 아르한겔스크 변화",n:[
              {m:"a4",n:[
                {m:"Rb8",n:[
                  {m:"c3 d6"},
                  {m:"axb5"}
                ]},
                {m:"Bb7"}
              ]},
              {m:"c3 d6",n:[
                {m:"d4 Bb6",n:[
                  {m:"a4"},
                  {m:"Be3"},
                  {m:"h3"}
                ]},
                {m:"a4",n:[
                  {m:"Rb8"},
                  {m:"Bg4"},
                  {m:"Bb7"}
                ]}
              ]}
            ]},
            {m:"Bb7",ko:"아르한겔스크 변화",n:[
              {m:"d3",n:[
                {m:"Be7",n:[
                  {m:"Nc3"},
                  {m:"Re1"},
                  {m:"a4"},
                  {m:"c4"}
                ]},
                {m:"Bc5"},
                {m:"Bd6"}
              ]},
              {m:"Re1 Bc5 c3 d6"},
              {m:"c3",n:[
                {m:"Nxe4"},
                {m:"Be7"}
              ]}
            ]},
            {m:"Be7",n:[
              {m:"Re1",ko:"클로즈드"},
              {m:"d4"}
            ]}
          ]},
          {m:"Nxe4",ko:"오픈",n:[
            {m:"d4 b5 Bb3 d5 dxe5 Be6",n:[
              {m:"Nbd2",ko:"번스타인 변화",n:[
                {m:"Nc5 c3",n:[
                  {m:"Be7"},
                  {m:"d4"}
                ]},
                {m:"Be7"}
              ]},
              {m:"c3",n:[
                {m:"Bc5"},
                {m:"Be7"}
              ]},
              {m:"Be3"}
            ]}
          ]}
        ]},
        {m:"d3",ko:"안데르센 변화",n:[
          {m:"d6",n:[
            {m:"c3",n:[
              {m:"g6",n:[
                {m:"O-O Bg7",n:[
                  {m:"Re1"},
                  {m:"Nbd2"},
                  {m:"h3"}
                ]},
                {m:"Nbd2"}
              ]},
              {m:"Be7",n:[
                {m:"O-O"},
                {m:"Nbd2"}
              ]}
            ]},
            {m:"c4",ko:"두라스 변화",n:[
              {m:"g6"},
              {m:"Be7"}
            ]},
            {m:"O-O"}
          ]},
          {m:"b5 Bb3",n:[
            {m:"Be7",n:[
              {m:"O-O"},
              {m:"a4"}
            ]},
            {m:"Bc5",n:[
              {m:"Nc3"},
              {m:"c3"},
              {m:"O-O"},
              {m:"a4"}
            ]}
          ]},
          {m:"Bc5",n:[
            {m:"c3"},
            {m:"O-O"},
            {m:"Bxc6"},
            {m:"Nc3"}
          ]}
        ]}
      ]},
      {m:"d6",ko:"모던 슈타이니츠 디펜스",n:[
        {m:"O-O",n:[
          {m:"Bd7",n:[
            {m:"c3",n:[
              {m:"g6 d4 Bg7",n:[
                {m:"Re1"},
                {m:"d5"},
                {m:"dxe5"},
                {m:"Bg5"}
              ]},
              {m:"Nge7"},
              {m:"Nf6"}
            ]},
            {m:"d4",n:[
              {m:"Nf6"},
              {m:"b5"},
              {m:"exd4"},
              {m:"Nxd4"}
            ]},
            {m:"c4"}
          ]},
          {m:"Bg4",n:[
            {m:"h3"},
            {m:"c3"}
          ]},
          {m:"Nf6"}
        ]},
        {m:"c3",n:[
          {m:"Bd7",n:[
            {m:"d4",n:[
              {m:"g6"},
              {m:"Nge7"},
              {m:"Nf6"}
            ]},
            {m:"O-O"}
          ]},
          {m:"f5",ko:"시에스타 변화",n:[
            {m:"exf5 Bxf5"},
            {m:"d3"}
          ]}
        ]},
        {m:"Bxc6+ bxc6 d4",n:[
          {m:"f6"},
          {m:"exd4"}
        ]},
        {m:"d4",n:[
          {m:"b5 Bb3 Nxd4 Nxd4 exd4",n:[
            {m:"c3"},
            {m:"Qxd4 c5",ko:"노아의 방주",l:["learn/trap-noah"]}
          ]},
          {m:"Bd7"}
        ]}
      ]},
      {m:"f5",ko:"한 수 늦은 실리만",n:[
        {m:"d4"},
        {m:"d3"}
      ]}
    ]},
    {m:"Bxc6",ko:"교환 변화",n:[
      {m:"dxc6",n:[
        {m:"O-O",n:[
          {m:"f6",ko:"글리고리치 변화",n:[
            {m:"d4",n:[
              {m:"exd4 Nxd4 c5",n:[
                {m:"Nb3"},
                {m:"Ne2"}
              ]},
              {m:"Bg4",n:[
                {m:"dxe5"},
                {m:"c3"}
              ]}
            ]}
          ]},
          {m:"Bg4 h3",n:[
            {m:"h5",ko:"알라핀 갬빗",n:[
              {m:"d3 Qf6",n:[
                {m:"Nbd2"},
                {m:"Be3"}
              ]},
              {m:"c3"}
            ]},
            {m:"Bh5"}
          ]},
          {m:"Qd6",ko:"브론스타인 변화",n:[
            {m:"Na3",n:[
              {m:"Be6"},
              {m:"b5"}
            ]},
            {m:"d3"},
            {m:"d4"}
          ]},
          {m:"Qf6",n:[
            {m:"d4 exd4 Bg5"},
            {m:"d3"}
          ]},
          {m:"Bd6",n:[
            {m:"d4 exd4 Qxd4"}
          ]}
        ]},
        {m:"Nc3",ko:"케레스 변화",n:[
          {m:"f6 d4 exd4",n:[
            {m:"Nxd4"},
            {m:"Qxd4"}
          ]},
          {m:"Qd6"},
          {m:"Bd6"}
        ]}
      ]}
    ]}
  ]},
  {m:"Nf6",ko:"베를린 디펜스",l:["ruy/berlin"],n:[
    {m:"O-O",n:[
      {m:"Nxe4",n:[
        {m:"d4 Nd6",n:[
          {m:"Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8",ko:"베를린 장벽",n:[
            {m:"Nc3",n:[
              {m:"Ke8",n:[
                {m:"h3"},
                {m:"Rd1"}
              ]},
              {m:"Bd7"}
            ]},
            {m:"h3",n:[
              {m:"Ke8"},
              {m:"Be7"},
              {m:"Bd7"}
            ]}
          ]},
          {m:"dxe5",n:[
            {m:"Nxb5 a4",n:[
              {m:"Nbd4 Nxd4",n:[
                {m:"Nxd4"},
                {m:"d5"}
              ]},
              {m:"d6"}
            ]}
          ]}
        ]},
        {m:"Re1 Nd6 Nxe5",n:[
          {m:"Be7 Bf1",n:[
            {m:"Nxe5 Rxe5 O-O",n:[
              {m:"d4 Bf6 Re1",n:[
                {m:"Re8"},
                {m:"Nf5"}
              ]},
              {m:"Nc3"}
            ]},
            {m:"Nf5"}
          ]},
          {m:"Nxe5 Rxe5+ Be7"}
        ]}
      ]},
      {m:"Ng4",ko:"피싱 폴",n:[
        {m:"h3 h5",l:["learn/trap-fishing"]}
      ]}
    ]},
    {m:"d3",ko:"안티 베를린",n:[
      {m:"Bc5",n:[
        {m:"c3",n:[
          {m:"O-O O-O",n:[
            {m:"d6",n:[
              {m:"Nbd2",n:[
                {m:"a6"},
                {m:"Ne7"},
                {m:"Bb6"}
              ]},
              {m:"h3",n:[
                {m:"Ne7"},
                {m:"a6"},
                {m:"Bb6"}
              ]}
            ]},
            {m:"d5",n:[
              {m:"Nbd2"},
              {m:"exd5"}
            ]},
            {m:"Re8"}
          ]},
          {m:"d5",n:[
            {m:"exd5"},
            {m:"Nbd2"},
            {m:"d4"}
          ]}
        ]},
        {m:"Bxc6 dxc6",n:[
          {m:"Nbd2",n:[
            {m:"O-O",n:[
              {m:"Nc4"},
              {m:"O-O"},
              {m:"Qe2"}
            ]},
            {m:"Nd7",n:[
              {m:"Nc4"},
              {m:"O-O"}
            ]},
            {m:"Be6",n:[
              {m:"O-O"},
              {m:"Nb3"}
            ]}
          ]},
          {m:"O-O",n:[
            {m:"Nd7",n:[
              {m:"c3"},
              {m:"Nbd2"}
            ]},
            {m:"Qe7"}
          ]},
          {m:"h3"}
        ]},
        {m:"O-O",n:[
          {m:"Nd4 Nxd4 Bxd4",n:[
            {m:"c3"},
            {m:"Nd2"}
          ]},
          {m:"d6",n:[
            {m:"c3"},
            {m:"Be3"},
            {m:"h3"},
            {m:"Nc3"}
          ]}
        ]}
      ]},
      {m:"d6",n:[
        {m:"O-O",n:[
          {m:"Be7",n:[
            {m:"c3"},
            {m:"Re1"}
          ]},
          {m:"Bd7",n:[
            {m:"c3"},
            {m:"Re1"},
            {m:"c4"}
          ]},
          {m:"g6"},
          {m:"a6"}
        ]},
        {m:"c3",n:[
          {m:"g6",n:[
            {m:"O-O"},
            {m:"Nbd2"},
            {m:"d4"}
          ]},
          {m:"Bd7"},
          {m:"Be7"},
          {m:"a6"}
        ]}
      ]}
    ]},
    {m:"Qe2",n:[
      {m:"Bc5",n:[
        {m:"c3"},
        {m:"O-O"},
        {m:"d3"},
        {m:"Bxc6"}
      ]},
      {m:"d6"},
      {m:"a6"},
      {m:"Bd6"},
      {m:"Be7"}
    ]}
  ]},
  {m:"f5",ko:"실리만 디펜스",n:[
    {m:"Nc3",ko:"뒤크호프 변화",n:[
      {m:"fxe4 Nxe4",n:[
        {m:"Nf6",ko:"타르타코버 변화",n:[
          {m:"Nxf6+ Qxf6",n:[
            {m:"Qe2"},
            {m:"O-O"}
          ]},
          {m:"Qe2",n:[
            {m:"d5"},
            {m:"Qe7"}
          ]}
        ]},
        {m:"d5",n:[
          {m:"Nxe5 dxe4 Nxc6"},
          {m:"Ng3"}
        ]}
      ]},
      {m:"Nf6",n:[
        {m:"exf5"},
        {m:"Qe2"},
        {m:"d3"}
      ]},
      {m:"Nd4"}
    ]},
    {m:"d3",n:[
      {m:"fxe4 dxe4 Nf6",n:[
        {m:"O-O",n:[
          {m:"Bc5",n:[
            {m:"Bxc6"},
            {m:"Qd3"},
            {m:"Nc3"}
          ]},
          {m:"d6"}
        ]},
        {m:"Nc3"},
        {m:"Qd3"}
      ]},
      {m:"Nf6"}
    ]},
    {m:"Bxc6",ko:"교환 변화",n:[
      {m:"dxc6"},
      {m:"bxc6"}
    ]},
    {m:"d4",n:[
      {m:"fxe4"}
    ]}
  ]},
  {m:"g6",ko:"피안케토 디펜스",n:[
    {m:"c3",n:[
      {m:"a6",n:[
        {m:"Ba4",n:[
          {m:"d6",n:[
            {m:"d4 Bd7",n:[
              {m:"O-O"},
              {m:"Bg5"}
            ]},
            {m:"O-O"}
          ]},
          {m:"Bg7",n:[
            {m:"d4"},
            {m:"O-O"}
          ]}
        ]},
        {m:"Bxc6"},
        {m:"Bc4"}
      ]},
      {m:"Bg7"},
      {m:"d6"},
      {m:"Nge7"}
    ]},
    {m:"d4 exd4",n:[
      {m:"Bg5",n:[
        {m:"Be7 Bxe7",n:[
          {m:"Qxe7"},
          {m:"Ngxe7"}
        ]},
        {m:"f6"}
      ]},
      {m:"c3"},
      {m:"Nxd4"}
    ]},
    {m:"O-O Bg7 c3",n:[
      {m:"a6 Ba4"},
      {m:"d6"},
      {m:"Nge7"}
    ]}
  ]},
  {m:"Nge7",ko:"코치오 디펜스",n:[
    {m:"O-O",n:[
      {m:"g6",n:[
        {m:"c3",n:[
          {m:"Bg7"},
          {m:"a6"}
        ]},
        {m:"d4"}
      ]},
      {m:"Ng6",n:[
        {m:"d4"},
        {m:"c3"}
      ]},
      {m:"d6"},
      {m:"a6"}
    ]},
    {m:"Nc3",n:[
      {m:"Ng6",n:[
        {m:"d4"},
        {m:"h4"}
      ]},
      {m:"g6",ko:"파울센 변화",n:[
        {m:"d4"},
        {m:"h4"}
      ]},
      {m:"d6"},
      {m:"a6"}
    ]},
    {m:"c3",n:[
      {m:"a6"},
      {m:"d5"},
      {m:"g6"},
      {m:"d6"}
    ]},
    {m:"d4",n:[
      {m:"exd4"},
      {m:"Nxd4"}
    ]}
  ]},
  {m:"Bc5",ko:"클래시컬 디펜스",n:[
    {m:"O-O",n:[
      {m:"Nd4 Nxd4 Bxd4 c3"},
      {m:"Nf6"},
      {m:"Qf6"},
      {m:"d6"},
      {m:"Nge7"}
    ]},
    {m:"c3",n:[
      {m:"Nf6",n:[
        {m:"d4"},
        {m:"O-O"},
        {m:"d3"}
      ]},
      {m:"f5",ko:"코르델 갬빗",n:[
        {m:"d4"},
        {m:"Bxc6"},
        {m:"O-O"}
      ]},
      {m:"Nge7"},
      {m:"Qf6"}
    ]}
  ]},
  {m:"Nd4",ko:"버드 디펜스",n:[
    {m:"Nxd4 exd4",n:[
      {m:"O-O",n:[
        {m:"Bc5",n:[
          {m:"d3"},
          {m:"Bc4"},
          {m:"c3"},
          {m:"b4"}
        ]},
        {m:"c6"}
      ]},
      {m:"Bc4"}
    ]},
    {m:"Bc4"},
    {m:"Ba4"}
  ]},
  {m:"d6",ko:"슈타이니츠 디펜스",n:[
    {m:"d4",n:[
      {m:"Bd7",n:[
        {m:"Nc3"},
        {m:"O-O"},
        {m:"d5"}
      ]},
      {m:"exd4"}
    ]},
    {m:"O-O"},
    {m:"c3"},
    {m:"Nc3"}
  ]},
  {m:"Qf6"}
]},
queens:{m:"d4 d5 c4",ko:"퀸즈 갬빗",n:[
  {m:"c6",ko:"슬라브 디펜스",l:["queens/slav"],n:[
    {m:"Nf3",n:[
      {m:"Nf6",n:[
        {m:"Nc3",n:[
          {m:"e6",ko:"세미 슬라브",n:[
            {m:"Bg5",n:[
              {m:"h6",n:[
                {m:"Bh4",ko:"안티 모스크바 갬빗",n:[
                  {m:"dxc4 e4 g5 Bg3 b5 Be2",n:[
                    {m:"Bb7"}
                  ]}
                ]},
                {m:"Bxf6 Qxf6",ko:"모스크바 변화",n:[
                  {m:"e3",n:[
                    {m:"Nd7",n:[
                      {m:"Bd3"},
                      {m:"Be2"}
                    ]},
                    {m:"g6"}
                  ]}
                ]}
              ]},
              {m:"dxc4",n:[
                {m:"e4",ko:"보트비닉 변화",n:[
                  {m:"b5 e5 h6 Bh4"}
                ]}
              ]},
              {m:"Nbd7",n:[
                {m:"e3",n:[
                  {m:"Qa5",ko:"케임브리지 스프링스",n:[
                    {m:"Nd2"},
                    {m:"cxd5"}
                  ]},
                  {m:"Be7"}
                ]},
                {m:"cxd5"}
              ]}
            ]},
            {m:"e3",n:[
              {m:"Nbd7",n:[
                {m:"Qc2",ko:"스톨츠 변화",n:[
                  {m:"Bd6",n:[
                    {m:"Bd3",n:[
                      {m:"O-O O-O dxc4 Bxc4"},
                      {m:"dxc4"}
                    ]},
                    {m:"b3 O-O"},
                    {m:"Be2 O-O"},
                    {m:"g4"}
                  ]}
                ]},
                {m:"Bd3",n:[
                  {m:"dxc4 Bxc4",n:[
                    {m:"b5",ko:"메란 변화",n:[
                      {m:"Bd3",n:[
                        {m:"Bb7"},
                        {m:"a6"}
                      ]}
                    ]}
                  ]}
                ]}
              ]}
            ]}
          ]},
          {m:"dxc4",n:[
            {m:"a4",n:[
              {m:"Bf5",ko:"체코 변화",n:[
                {m:"Ne5",ko:"크라우제 어택",n:[
                  {m:"Nbd7 Nxc4",n:[
                    {m:"Qc7"},
                    {m:"Nb6"}
                  ]},
                  {m:"e6"}
                ]},
                {m:"e3",n:[
                  {m:"e6 Bxc4 Bb4 O-O",ko:"더치 변화",n:[
                    {m:"O-O"},
                    {m:"Nbd7"}
                  ]}
                ]}
              ]}
            ]}
          ]},
          {m:"a6",ko:"체바넨코 변화",n:[
            {m:"c5",n:[
              {m:"Nbd7 Bf4"},
              {m:"Bf5"},
              {m:"g6"}
            ]},
            {m:"e3",n:[
              {m:"b5",n:[
                {m:"b3 Bg4"},
                {m:"c5"},
                {m:"cxd5"}
              ]},
              {m:"Bf5"},
              {m:"e6"}
            ]},
            {m:"a4 e6",n:[
              {m:"Bg5"},
              {m:"g3"}
            ]},
            {m:"cxd5"}
          ]}
        ]},
        {m:"e3",n:[
          {m:"Bf5",ko:"샬로프 디펜스",n:[
            {m:"Nc3 e6 Nh4",n:[
              {m:"Bg6",n:[
                {m:"Nxg6"},
                {m:"Be2"},
                {m:"Qb3"}
              ]},
              {m:"Be4 f3 Bg6"}
            ]},
            {m:"cxd5"}
          ]},
          {m:"e6",n:[
            {m:"Bd3",n:[
              {m:"Nbd7",n:[
                {m:"O-O"},
                {m:"b3"},
                {m:"Nbd2"}
              ]},
              {m:"dxc4"}
            ]},
            {m:"b3",n:[
              {m:"Nbd7",n:[
                {m:"Bb2"},
                {m:"Bd3"}
              ]},
              {m:"c5"}
            ]},
            {m:"Nc3"},
            {m:"Nbd2",n:[
              {m:"Nbd7",n:[
                {m:"Bd3"},
                {m:"b3"}
              ]},
              {m:"c5"}
            ]}
          ]},
          {m:"Bg4",n:[
            {m:"h3",n:[
              {m:"Bh5"},
              {m:"Bxf3"}
            ]},
            {m:"Nc3"},
            {m:"Qb3"},
            {m:"cxd5"}
          ]},
          {m:"a6",n:[
            {m:"Bd3",n:[
              {m:"Bg4"},
              {m:"b5"}
            ]},
            {m:"Nc3"},
            {m:"Nbd2"},
            {m:"Qc2"}
          ]},
          {m:"g6",n:[
            {m:"Nc3"},
            {m:"Bd3"}
          ]}
        ]}
      ]},
      {m:"e6"}
    ]},
    {m:"Nc3 Nf6",n:[
      {m:"e3",n:[
        {m:"e6 Nf3"},
        {m:"a6",n:[
          {m:"Nf3"},
          {m:"Qc2"},
          {m:"Bd3"}
        ]},
        {m:"g6 Nf3 Bg7",n:[
          {m:"Be2 O-O O-O"},
          {m:"Bd3"}
        ]}
      ]},
      {m:"Nf3"},
      {m:"cxd5 cxd5"}
    ]},
    {m:"cxd5",ko:"교환 변화",n:[
      {m:"cxd5",n:[
        {m:"Nc3",n:[
          {m:"Nf6",n:[
            {m:"Bf4 Nc6 e3",n:[
              {m:"a6",n:[
                {m:"Bd3"},
                {m:"Be2"},
                {m:"Rc1"}
              ]},
              {m:"Bf5"}
            ]},
            {m:"Nf3 Nc6 Bf4",n:[
              {m:"Bf5",n:[
                {m:"e3 e6",n:[
                  {m:"Bd3"},
                  {m:"Qb3"},
                  {m:"Bb5"}
                ]}
              ]},
              {m:"a6",n:[
                {m:"e3"},
                {m:"Rc1"}
              ]},
              {m:"e6"}
            ]}
          ]},
          {m:"Nc6",n:[
            {m:"Nf3"},
            {m:"Bf4"},
            {m:"e4"}
          ]}
        ]},
        {m:"Bf4",n:[
          {m:"Nc6",n:[
            {m:"e3 Nf6",n:[
              {m:"Nc3"},
              {m:"Bd3"}
            ]},
            {m:"Nc3"}
          ]},
          {m:"Nf6"}
        ]},
        {m:"Nf3",n:[
          {m:"Nf6 Nc3"},
          {m:"Nc6"}
        ]}
      ]}
    ]},
    {m:"e3",n:[
      {m:"Nf6",n:[
        {m:"Nc3"},
        {m:"Nf3"},
        {m:"Bd3"}
      ]},
      {m:"Bf5"}
    ]}
  ]},
  {m:"e6",ko:"퀸즈 갬빗 거절",l:["queens/main"],n:[
    {m:"Nc3",n:[
      {m:"Nf6",n:[
        {m:"cxd5",ko:"교환 변화",n:[
          {m:"exd5 Bg5",n:[
            {m:"c6",n:[
              {m:"e3",n:[
                {m:"Be7"},
                {m:"h6"},
                {m:"Bf5"}
              ]},
              {m:"Qc2"}
            ]},
            {m:"Be7 e3",n:[
              {m:"O-O Bd3"},
              {m:"c6",n:[
                {m:"Bd3",n:[
                  {m:"Nbd7"},
                  {m:"O-O"}
                ]},
                {m:"Qc2"}
              ]},
              {m:"h6"}
            ]}
          ]},
          {m:"Nxd5",n:[
            {m:"e4 Nxc3"},
            {m:"Nf3"}
          ]}
        ]},
        {m:"Bg5",n:[
          {m:"Be7",n:[
            {m:"e3",n:[
              {m:"O-O",n:[
                {m:"Nf3"},
                {m:"Rc1"}
              ]},
              {m:"h6"},
              {m:"Nbd7"}
            ]},
            {m:"Nf3"},
            {m:"cxd5"}
          ]},
          {m:"Nbd7",n:[
            {m:"e3"},
            {m:"cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+",l:["learn/trap-elephant"]},
            {m:"Nf3"}
          ]},
          {m:"c6"}
        ]},
        {m:"Nf3"}
      ]},
      {m:"c6",n:[
        {m:"e3",n:[
          {m:"Nf6"},
          {m:"f5"},
          {m:"Bd6"}
        ]},
        {m:"Nf3",n:[
          {m:"Nf6",ko:"세미 슬라브"},
          {m:"dxc4",ko:"노테붐 변화",n:[
            {m:"a4 Bb4",n:[
              {m:"e3"},
              {m:"e4"}
            ]},
            {m:"e3"},
            {m:"Bg5"},
            {m:"g3"}
          ]},
          {m:"f5"}
        ]},
        {m:"e4",ko:"마셜 갬빗",n:[
          {m:"dxe4 Nxe4 Bb4+",n:[
            {m:"Bd2"},
            {m:"Nc3"}
          ]},
          {m:"Bb4"}
        ]},
        {m:"cxd5 exd5",n:[
          {m:"Bf4"},
          {m:"Nf3"},
          {m:"Qc2"}
        ]}
      ]},
      {m:"Be7",ko:"하루세크 변화",n:[
        {m:"Nf3 Nf6"},
        {m:"cxd5 exd5 Bf4",n:[
          {m:"c6",n:[
            {m:"e3"},
            {m:"Qc2"}
          ]},
          {m:"Nf6"}
        ]}
      ]},
      {m:"c5",ko:"타라시 디펜스",n:[
        {m:"cxd5",n:[
          {m:"exd5",n:[
            {m:"Nf3",n:[
              {m:"Nc6",n:[
                {m:"g3",n:[
                  {m:"Nf6",ko:"프라하 변화",n:[
                    {m:"Bg2 Be7",n:[
                      {m:"O-O"}
                    ]}
                  ]}
                ]},
                {m:"dxc5"}
              ]}
            ]}
          ]},
          {m:"cxd4"}
        ]},
        {m:"e3"}
      ]},
      {m:"f5"}
    ]},
    {m:"Nf3",n:[
      {m:"Nf6",n:[
        {m:"Nc3",n:[
          {m:"Be7",n:[
            {m:"Bg5",n:[
              {m:"h6",n:[
                {m:"Bh4 O-O e3",n:[
                  {m:"b6",ko:"타르타코버 디펜스",l:["queens/fischer-spassky"],n:[
                    {m:"Be2"},
                    {m:"Bd3"},
                    {m:"Rc1"}
                  ]},
                  {m:"Ne4"}
                ]},
                {m:"Bxf6 Bxf6"}
              ]},
              {m:"O-O e3",n:[
                {m:"h6",ko:"네오 오소독스",n:[
                  {m:"Bh4"},
                  {m:"Bxf6"}
                ]},
                {m:"Nbd7",ko:"오소독스 디펜스",n:[
                  {m:"Rc1"},
                  {m:"Qc2"},
                  {m:"cxd5"}
                ]}
              ]}
            ]},
            {m:"Bf4",ko:"하르비츠 어택",n:[
              {m:"O-O e3",n:[
                {m:"Nbd7",n:[
                  {m:"c5"},
                  {m:"a3"},
                  {m:"Be2"},
                  {m:"Qc2"}
                ]},
                {m:"c5 dxc5 Bxc5"},
                {m:"b6"}
              ]}
            ]}
          ]},
          {m:"c6",ko:"세미 슬라브"},
          {m:"Bb4",ko:"라고진 디펜스",n:[
            {m:"Bg5",n:[
              {m:"h6 Bxf6 Qxf6",n:[
                {m:"e3 O-O"},
                {m:"Qa4+"}
              ]},
              {m:"Nbd7"},
              {m:"dxc4"}
            ]},
            {m:"cxd5 exd5 Bg5",n:[
              {m:"h6",n:[
                {m:"Bh4"},
                {m:"Bxf6"}
              ]},
              {m:"Nbd7"}
            ]},
            {m:"Qa4+",n:[
              {m:"Nc6",n:[
                {m:"e3 O-O",n:[
                  {m:"Qc2"},
                  {m:"Bd2"}
                ]},
                {m:"a3"}
              ]}
            ]},
            {m:"e3 O-O",n:[
              {m:"Bd3"},
              {m:"Bd2"}
            ]}
          ]},
          {m:"dxc4",ko:"비엔나 변화",n:[
            {m:"e4",n:[
              {m:"Bb4",n:[
                {m:"Bg5",n:[
                  {m:"c5",n:[
                    {m:"Bxc4"},
                    {m:"e5"}
                  ]},
                  {m:"h6"}
                ]},
                {m:"Bxc4"}
              ]},
              {m:"b5"}
            ]},
            {m:"e3",n:[
              {m:"a6",n:[
                {m:"a4"},
                {m:"Bxc4"}
              ]},
              {m:"c5"}
            ]},
            {m:"Qa4+"}
          ]},
          {m:"Nbd7",n:[
            {m:"cxd5 exd5",n:[
              {m:"Bg5"},
              {m:"Bf4"}
            ]},
            {m:"Bg5",n:[
              {m:"c6"},
              {m:"Be7"},
              {m:"h6"},
              {m:"Bb4"}
            ]},
            {m:"Bf4"},
            {m:"e3"}
          ]}
        ]},
        {m:"g3",n:[
          {m:"Bb4+",n:[
            {m:"Bd2 Be7 Bg2",n:[
              {m:"O-O O-O",n:[
                {m:"c6 Qc2",n:[
                  {m:"b6"},
                  {m:"Nbd7"}
                ]},
                {m:"Nbd7"}
              ]},
              {m:"c6",n:[
                {m:"Qc2"},
                {m:"O-O"}
              ]}
            ]},
            {m:"Nbd2"}
          ]},
          {m:"dxc4",n:[
            {m:"Bg2",ko:"오픈 카탈란",n:[
              {m:"a6",n:[
                {m:"O-O Nc6",n:[
                  {m:"e3"},
                  {m:"Nc3"}
                ]},
                {m:"Ne5"}
              ]},
              {m:"Nc6",n:[
                {m:"Qa4 Bb4+"},
                {m:"O-O"}
              ]},
              {m:"c5 O-O Nc6"},
              {m:"Bb4+ Bd2"}
            ]},
            {m:"Qa4+",n:[
              {m:"Nbd7"},
              {m:"c6"},
              {m:"Bd7"}
            ]}
          ]},
          {m:"Be7 Bg2",ko:"클로즈드 카탈란",n:[
            {m:"O-O O-O",n:[
              {m:"dxc4",n:[
                {m:"Qc2 a6",n:[
                  {m:"a4 Bd7 Qxc4"},
                  {m:"Qxc4"}
                ]},
                {m:"Ne5"}
              ]},
              {m:"c6",n:[
                {m:"Qc2"},
                {m:"Nc3"}
              ]}
            ]}
          ]}
        ]}
      ]},
      {m:"c6",n:[
        {m:"e3",n:[
          {m:"Nf6"},
          {m:"f5"},
          {m:"Bd6"}
        ]},
        {m:"Qc2",n:[
          {m:"Nf6",n:[
            {m:"g3",n:[
              {m:"dxc4"},
              {m:"Nbd7"},
              {m:"Be7"},
              {m:"Bd6"}
            ]},
            {m:"Bg5"},
            {m:"Nbd2"},
            {m:"e3"}
          ]},
          {m:"dxc4"},
          {m:"f5"},
          {m:"Bd6"}
        ]},
        {m:"Nc3"},
        {m:"Nbd2",n:[
          {m:"Nf6"},
          {m:"f5"}
        ]},
        {m:"g3",n:[
          {m:"dxc4"},
          {m:"Nf6"},
          {m:"f5"}
        ]}
      ]},
      {m:"c5",ko:"세미 타라시",n:[
        {m:"cxd5 exd5",n:[
          {m:"g3",n:[
            {m:"Nc6 Bg2 Nf6"},
            {m:"Nf6"}
          ]},
          {m:"Nc3"},
          {m:"Bg5"}
        ]},
        {m:"e3"}
      ]}
    ]}
  ]},
  {m:"dxc4",ko:"퀸즈 갬빗 수락",n:[
    {m:"Nf3",l:["queens/accepted"],n:[
      {m:"Nf6",n:[
        {m:"e3",n:[
          {m:"e6",n:[
            {m:"Bxc4",n:[
              {m:"c5",n:[
                {m:"O-O",n:[
                  {m:"a6",n:[
                    {m:"dxc5"},
                    {m:"Bb3"},
                    {m:"a4"},
                    {m:"Qe2"}
                  ]},
                  {m:"Nc6"}
                ]}
              ]},
              {m:"a6",n:[
                {m:"O-O",n:[
                  {m:"c5"},
                  {m:"b5"}
                ]},
                {m:"a4"}
              ]}
            ]}
          ]},
          {m:"Bg4",ko:"야노프스키-라르센 변화",n:[
            {m:"Bxc4 e6",n:[
              {m:"h3"},
              {m:"Nc3"},
              {m:"O-O"}
            ]}
          ]},
          {m:"a6"}
        ]},
        {m:"Nc3",ko:"쇼월터 변화",n:[
          {m:"a6",n:[
            {m:"e4"},
            {m:"a4"},
            {m:"e3"}
          ]},
          {m:"c6"},
          {m:"e6",ko:"비엔나 변화"},
          {m:"c5"}
        ]}
      ]},
      {m:"a6",ko:"알레힌 디펜스",n:[
        {m:"e3",n:[
          {m:"Nf6"},
          {m:"b5"},
          {m:"Bg4"},
          {m:"e6"}
        ]},
        {m:"a4"}
      ]},
      {m:"c5",n:[
        {m:"e3"},
        {m:"d5"},
        {m:"e4"},
        {m:"Nc3"}
      ]}
    ]},
    {m:"e4",ko:"센트럴 변화",n:[
      {m:"e5",ko:"맥도널 디펜스",n:[
        {m:"Nf3",n:[
          {m:"exd4 Bxc4",n:[
            {m:"Nc6"},
            {m:"Bb4+"}
          ]},
          {m:"Bb4+"}
        ]}
      ]},
      {m:"Nf6",n:[
        {m:"e5 Nd5 Bxc4",n:[
          {m:"Nb6"},
          {m:"Nc6"}
        ]}
      ]},
      {m:"Nc6",n:[
        {m:"Nf3"},
        {m:"Be3"},
        {m:"d5"}
      ]},
      {m:"c5"},
      {m:"b5"}
    ]},
    {m:"e3",n:[
      {m:"Nf6 Bxc4 e6 Nf3"},
      {m:"e5 Bxc4",n:[
        {m:"exd4 exd4"},
        {m:"Nc6"}
      ]},
      {m:"e6"},
      {m:"b5"}
    ]}
  ]},
  {m:"Nc6",ko:"치고린 디펜스",n:[
    {m:"Nc3",n:[
      {m:"dxc4",n:[
        {m:"Nf3"},
        {m:"d5"}
      ]},
      {m:"Nf6"},
      {m:"e5"}
    ]},
    {m:"Nf3",n:[
      {m:"Bg4",n:[
        {m:"Nc3",n:[
          {m:"e6"},
          {m:"Bxf3"}
        ]},
        {m:"cxd5 Bxf3"},
        {m:"e3"}
      ]},
      {m:"e5"}
    ]},
    {m:"cxd5 Qxd5",ko:"교환 변화",n:[
      {m:"e3 e5"},
      {m:"Nf3"}
    ]},
    {m:"e3"}
  ]},
  {m:"e5",ko:"알빈 카운터갬빗",n:[
    {m:"dxe5 d4",n:[
      {m:"Nf3",n:[
        {m:"Nc6",n:[
          {m:"g3"},
          {m:"a3"},
          {m:"Nbd2"}
        ]}
      ]},
      {m:"e3 Bb4+ Bd2 dxe3",ko:"라스커 함정",l:["learn/trap-lasker"]}
    ]},
    {m:"e3"}
  ]},
  {m:"Bf5",ko:"발틱 디펜스",n:[
    {m:"cxd5 Bxb1"},
    {m:"Nc3"},
    {m:"Nf3"},
    {m:"Qb3"}
  ]},
  {m:"c5",ko:"오스트리아 디펜스",n:[
    {m:"cxd5"},
    {m:"Nf3"},
    {m:"e3"},
    {m:"dxc5"}
  ]},
  {m:"Nf6",ko:"마셜 디펜스",n:[
    {m:"cxd5 Nxd5 Nf3"}
  ]}
]},
london:{m:"d4",ko:"런던 시스템",n:[
  {m:"Nf6",n:[
    {m:"Nf3",n:[
      {m:"g6",n:[
        {m:"Bf4",n:[
          {m:"Bg7",n:[
            {m:"e3"},
            {m:"c3",n:[
              {m:"O-O",n:[
                {m:"e3"},
                {m:"Nbd2"},
                {m:"h3"}
              ]},
              {m:"d6",n:[
                {m:"h3"},
                {m:"Nbd2"},
                {m:"e3"}
              ]},
              {m:"b6"}
            ]}
          ]}
        ]}
      ]},
      {m:"e6 Bf4",n:[
        {m:"c5",n:[
          {m:"e3",n:[
            {m:"Nc6",n:[
              {m:"Nbd2"},
              {m:"c3"}
            ]},
            {m:"d5"},
            {m:"b6",n:[
              {m:"Nbd2"},
              {m:"Nc3"},
              {m:"Bd3"},
              {m:"c3"}
            ]},
            {m:"Qb6",n:[
              {m:"Qc1"},
              {m:"Nc3"},
              {m:"Na3"}
            ]}
          ]},
          {m:"c3",n:[
            {m:"b6 e3"},
            {m:"Nc6 e3"},
            {m:"cxd4"}
          ]}
        ]},
        {m:"b6",n:[
          {m:"e3 Bb7",n:[
            {m:"Nbd2",n:[
              {m:"Be7",n:[
                {m:"h3"},
                {m:"Bd3"}
              ]},
              {m:"c5"}
            ]},
            {m:"Bd3",n:[
              {m:"Be7"},
              {m:"c5"}
            ]},
            {m:"h3 Be7 Bd3 O-O O-O c5",n:[
              {m:"c3 Nc6 Nbd2 d5",l:["london/carlsen-tomashevsky"]}
            ]}
          ]},
          {m:"Nbd2"}
        ]},
        {m:"d5"}
      ]},
      {m:"d5"},
      {m:"c5"}
    ]},
    {m:"Bf4",n:[
      {m:"d5"},
      {m:"g6",n:[
        {m:"Nc3",n:[
          {m:"d5",ko:"요바바 런던",n:[
            {m:"e3 Bg7",n:[
              {m:"h4",n:[
                {m:"h5"},
                {m:"c6"},
                {m:"c5"}
              ]},
              {m:"Nb5"}
            ]},
            {m:"Qd2",n:[
              {m:"Bg7"},
              {m:"c6"}
            ]}
          ]},
          {m:"Bg7",n:[
            {m:"e4 d6"},
            {m:"Qd2"}
          ]}
        ]},
        {m:"e3 Bg7",n:[
          {m:"Nf3",n:[
            {m:"O-O",n:[
              {m:"Be2",n:[
                {m:"d6",l:["london/g6"],n:[
                  {m:"h3"},
                  {m:"O-O"}
                ]},
                {m:"c5"}
              ]},
              {m:"h3",n:[
                {m:"d6"},
                {m:"c5"}
              ]}
            ]},
            {m:"d6",n:[
              {m:"h3 O-O Be2",n:[
                {m:"c5",n:[
                  {m:"c3"},
                  {m:"O-O"}
                ]},
                {m:"Nbd7"},
                {m:"b6"}
              ]},
              {m:"Be2",n:[
                {m:"O-O"},
                {m:"Nh5"}
              ]}
            ]}
          ]},
          {m:"h3"}
        ]},
        {m:"Nf3"}
      ]},
      {m:"e6",n:[
        {m:"e3",n:[
          {m:"c5",n:[
            {m:"c3",n:[
              {m:"Nc6"},
              {m:"b6"},
              {m:"d5"},
              {m:"Be7"}
            ]},
            {m:"Nf3"},
            {m:"Nd2"}
          ]},
          {m:"d5"},
          {m:"b6",n:[
            {m:"Nf3"},
            {m:"Qf3"},
            {m:"Nd2"}
          ]}
        ]},
        {m:"Nf3"}
      ]},
      {m:"c5",n:[
        {m:"e3",n:[
          {m:"Qb6",n:[
            {m:"Nc3"},
            {m:"Na3"}
          ]},
          {m:"d5"},
          {m:"g6"},
          {m:"Nd5"},
          {m:"cxd4"}
        ]},
        {m:"d5",n:[
          {m:"d6"},
          {m:"b5"},
          {m:"Qb6"}
        ]},
        {m:"dxc5"}
      ]},
      {m:"d6",n:[
        {m:"Nc3",n:[
          {m:"Nbd7"},
          {m:"g6"},
          {m:"c6"}
        ]},
        {m:"e3",n:[
          {m:"g6"},
          {m:"Nbd7"}
        ]},
        {m:"Nf3"}
      ]}
    ]}
  ]},
  {m:"d5",n:[
    {m:"Nf3",n:[
      {m:"Nf6",n:[
        {m:"Bf4",n:[
          {m:"c5",n:[
            {m:"e3 Nc6"},
            {m:"c3",n:[
              {m:"Nc6",n:[
                {m:"e3"},
                {m:"dxc5"}
              ]},
              {m:"Qb6 Qb3"},
              {m:"cxd4"},
              {m:"e6"}
            ]}
          ]},
          {m:"e6",n:[
            {m:"e3",n:[
              {m:"Bd6",n:[
                {m:"Bg3",n:[
                  {m:"O-O",n:[
                    {m:"Nbd2"},
                    {m:"c4"},
                    {m:"Bd3"}
                  ]},
                  {m:"c5"}
                ]},
                {m:"Nbd2",n:[
                  {m:"O-O",n:[
                    {m:"Bd3"},
                    {m:"c3"}
                  ]},
                  {m:"Bxf4"},
                  {m:"c5"}
                ]},
                {m:"Ne5 O-O"}
              ]},
              {m:"c5",n:[
                {m:"c3",n:[
                  {m:"Nc6 Nbd2",n:[
                    {m:"Bd6 Bg3 O-O",n:[
                      {m:"Bd3",n:[
                        {m:"b6"},
                        {m:"Qe7"}
                      ]},
                      {m:"Bb5"}
                    ]},
                    {m:"cxd4 exd4 Nh5"}
                  ]},
                  {m:"Bd6",n:[
                    {m:"Bg3"},
                    {m:"Bb5+"},
                    {m:"Nbd2"}
                  ]}
                ]},
                {m:"Nbd2",n:[
                  {m:"Nc6 c3"},
                  {m:"Qb6"},
                  {m:"Bd6"}
                ]}
              ]}
            ]},
            {m:"Nbd2",n:[
              {m:"Bd6"},
              {m:"c5"}
            ]}
          ]},
          {m:"Bf5",n:[
            {m:"e3 e6",n:[
              {m:"Bd3"},
              {m:"c4"},
              {m:"Nbd2"}
            ]},
            {m:"c4"}
          ]},
          {m:"c6",n:[
            {m:"e3",n:[
              {m:"Bg4"},
              {m:"Bf5"},
              {m:"Qb6"}
            ]},
            {m:"c3"},
            {m:"Nbd2"}
          ]}
        ]}
      ]},
      {m:"c6 Bf4",n:[
        {m:"Nf6"},
        {m:"Qb6",n:[
          {m:"Qc1",n:[
            {m:"Bf5"},
            {m:"Nf6"},
            {m:"Bg4"}
          ]},
          {m:"b3"}
        ]},
        {m:"Bf5",n:[
          {m:"e3",n:[
            {m:"e6"},
            {m:"Qb6"}
          ]},
          {m:"c4"},
          {m:"Nbd2"}
        ]}
      ]},
      {m:"e6 Bf4",n:[
        {m:"Bd6",n:[
          {m:"Bg3"},
          {m:"e3"},
          {m:"Bxd6"}
        ]},
        {m:"Nf6"},
        {m:"c5",n:[
          {m:"e3"},
          {m:"c3"}
        ]}
      ]}
    ]},
    {m:"Bf4",n:[
      {m:"Nf6",n:[
        {m:"e3",n:[
          {m:"c5",n:[
            {m:"c3",l:["london/main"],n:[
              {m:"Nc6 Nd2",n:[
                {m:"Bf5",n:[
                  {m:"Ngf3",n:[
                    {m:"Qb6"},
                    {m:"e6"}
                  ]},
                  {m:"Qb3",n:[
                    {m:"Qd7"},
                    {m:"Qc8"}
                  ]}
                ]},
                {m:"e6",n:[
                  {m:"Ngf3"},
                  {m:"Bd3"}
                ]},
                {m:"cxd4"}
              ]}
            ]},
            {m:"Nf3"},
            {m:"dxc5",n:[
              {m:"Nc6"},
              {m:"e6"},
              {m:"Qa5+"}
            ]},
            {m:"Nd2",n:[
              {m:"Nc6"},
              {m:"e6"}
            ]},
            {m:"Nc3"}
          ]},
          {m:"e6",n:[
            {m:"Nf3"},
            {m:"Nd2",n:[
              {m:"Bd6",n:[
                {m:"Bg3",n:[
                  {m:"O-O"},
                  {m:"c5"}
                ]},
                {m:"Ngf3"}
              ]},
              {m:"c5",n:[
                {m:"c3",n:[
                  {m:"Nc6"},
                  {m:"Bd6"}
                ]},
                {m:"Ngf3"}
              ]}
            ]}
          ]},
          {m:"Bf5",n:[
            {m:"c4"},
            {m:"Nf3"},
            {m:"Bd3"}
          ]}
        ]},
        {m:"Nf3"},
        {m:"Nc3",ko:"요바바 런던",n:[
          {m:"e6",n:[
            {m:"Nb5",n:[
              {m:"Na6 e3",n:[
                {m:"Be7 Nf3"},
                {m:"c6"}
              ]},
              {m:"Bb4+"}
            ]},
            {m:"e3",n:[
              {m:"Bb4"},
              {m:"Bd6"},
              {m:"a6"}
            ]}
          ]},
          {m:"c5",n:[
            {m:"e3",n:[
              {m:"cxd4 exd4",n:[
                {m:"a6",n:[
                  {m:"Nf3"},
                  {m:"Bd3"}
                ]},
                {m:"Bg4"}
              ]},
              {m:"a6"}
            ]},
            {m:"e4",n:[
              {m:"Nxe4"},
              {m:"cxd4"}
            ]}
          ]},
          {m:"a6 e3",n:[
            {m:"e6",n:[
              {m:"g4"},
              {m:"Nf3"},
              {m:"Bd3"}
            ]},
            {m:"b5"},
            {m:"Bf5"}
          ]},
          {m:"g6"},
          {m:"Bf5",n:[
            {m:"e3"},
            {m:"f3"}
          ]}
        ]}
      ]},
      {m:"c5",ko:"슈타이니츠 카운터갬빗",n:[
        {m:"e3",n:[
          {m:"Nc6",n:[
            {m:"c3",n:[
              {m:"Nf6"},
              {m:"Qb6"},
              {m:"Bf5"}
            ]},
            {m:"Nf3",n:[
              {m:"Nf6",n:[
                {m:"Nbd2",n:[
                  {m:"Qb6 dxc5 Qxb2 Rb1 Qc3"},
                  {m:"e6"},
                  {m:"cxd4 exd4",n:[
                    {m:"Bf5"},
                    {m:"Qb6"},
                    {m:"Bg4"}
                  ]},
                  {m:"Bg4"}
                ]},
                {m:"c3",n:[
                  {m:"Qb6",l:["london/qb6"],n:[
                    {m:"Qb3 c4",n:[
                      {m:"Qc2"},
                      {m:"Qxb6"}
                    ]},
                    {m:"Qc2"},
                    {m:"Qc1"}
                  ]},
                  {m:"e6"}
                ]}
              ]},
              {m:"cxd4"},
              {m:"Bg4"}
            ]}
          ]},
          {m:"cxd4 exd4",n:[
            {m:"Nc6",n:[
              {m:"c3",n:[
                {m:"Bf5"},
                {m:"Nf6"},
                {m:"f6"}
              ]},
              {m:"Nf3"}
            ]}
          ]},
          {m:"Nf6"},
          {m:"Qb6",l:["london/trap-b2"]}
        ]},
        {m:"e4",ko:"모리스 카운터갬빗"}
      ]}
    ]}
  ]},
  {m:"e6",ko:"호르비츠 디펜스",n:[
    {m:"Nf3",n:[
      {m:"Nf6"},
      {m:"f5 Bf4 Nf6",n:[
        {m:"e3",n:[
          {m:"b6"},
          {m:"Be7"}
        ]},
        {m:"h3"}
      ]},
      {m:"c5"},
      {m:"d5"}
    ]},
    {m:"Bf4",n:[
      {m:"Nf6"},
      {m:"c5",n:[
        {m:"e3"},
        {m:"c3"}
      ]},
      {m:"d5"},
      {m:"f5"},
      {m:"b6"}
    ]}
  ]},
  {m:"f5",ko:"더치 디펜스",n:[
    {m:"Nf3 Nf6"},
    {m:"Bf4 Nf6 e3",n:[
      {m:"e6",n:[
        {m:"Nf3"},
        {m:"Be2"},
        {m:"h3"}
      ]},
      {m:"d6"},
      {m:"g6"}
    ]}
  ]},
  {m:"d6",n:[
    {m:"Nf3",n:[
      {m:"g6"},
      {m:"Bg4"},
      {m:"Nf6"}
    ]},
    {m:"Bf4",n:[
      {m:"g6"},
      {m:"Nf6"},
      {m:"Nd7"}
    ]}
  ]},
  {m:"g6",n:[
    {m:"Nf3",n:[
      {m:"Bg7"},
      {m:"Nf6"}
    ]},
    {m:"Bf4 Bg7",n:[
      {m:"e3"},
      {m:"Nc3"},
      {m:"Nf3"}
    ]}
  ]},
  {m:"e5",ko:"잉글룬드 갬빗",n:[
    {m:"dxe5",n:[
      {m:"Nc6 Nf3 Qe7",n:[
        {m:"Bf4 Qb4+ Bd2 Qxb2",n:[
          {m:"Nc3"},
          {m:"Bc3",l:["learn/trap-englund"]}
        ]}
      ]},
      {m:"d6"}
    ]}
  ]}
]},
sicilian:{m:"e4 c5",ko:"시실리안",n:[
  {m:"Nf3",n:[
    {m:"d6",n:[
      {m:"d4",n:[
        {m:"cxd4 Nxd4",l:["sicilian/main"],n:[
          {m:"Nf6",n:[
            {m:"Nc3",n:[
              {m:"a6",ko:"나이도프",l:["najdorf/order","najdorf/why-a6"],n:[
                {m:"Be3",ko:"잉글리시 어택",l:["najdorf/be3"],n:[
                  {m:"e5 Nb3",n:[
                    {m:"Be6 f3",n:[
                      {m:"h5",l:["najdorf/h5"],n:[
                        {m:"Nd5"},
                        {m:"Qd2"}
                      ]},
                      {m:"Be7 Qd2",n:[
                        {m:"O-O O-O-O Nbd7",l:["najdorf/race","najdorf/krivo","najdorf/m-b4"]},
                        {m:"h5"}
                      ]}
                    ]},
                    {m:"Be7 f3 Be6 Qd2 O-O O-O-O",n:[
                      {m:"Nbd7"}
                    ]}
                  ]},
                  {m:"e6",n:[
                    {m:"f3"},
                    {m:"Be2"},
                    {m:"g4"}
                  ]},
                  {m:"Ng4",ko:"안티 잉글리시",l:["najdorf/ng4"],n:[
                    {m:"Bg5"},
                    {m:"Bc1"}
                  ]}
                ]},
                {m:"Bg5",l:["najdorf/bg5","najdorf/m-f5"],n:[
                  {m:"e6 f4",n:[
                    {m:"Qb6",ko:"독이 든 폰",l:["najdorf/poison"],n:[
                      {m:"Qd2 Qxb2"},
                      {m:"Nb3"}
                    ]},
                    {m:"Be7 Qf3 Qc7",n:[
                      {m:"O-O-O Nbd7",n:[
                        {m:"g4 b5",l:["najdorf/relange"]},
                        {m:"Bd3 b5",l:["najdorf/bg5-sac"]}
                      ]}
                    ]},
                    {m:"h6 Bh4 Qb6 Qd2 Qxb2 Rb1",n:[
                      {m:"Qa3",l:["najdorf/nisipeanu"]}
                    ]}
                  ]},
                  {m:"Nbd7",n:[
                    {m:"Bc4"},
                    {m:"Qe2"},
                    {m:"f4"}
                  ]}
                ]},
                {m:"Be2",ko:"오포첸스키 변화",n:[
                  {m:"e5 Nb3",l:["najdorf/m-break"],n:[
                    {m:"Be7",l:["najdorf/hole"],n:[
                      {m:"O-O",n:[
                        {m:"O-O",l:["najdorf/setup","najdorf/be2"],n:[
                          {m:"Be3",l:["najdorf/m-d5"],n:[
                            {m:"Be6",l:["najdorf/polgar"],n:[
                              {m:"Nd5",l:["najdorf/d5-pawn"]}
                            ]}
                          ]},
                          {m:"Kh1 b5",l:["najdorf/short-kasparov"]},
                          {m:"a4 Be6 f4",l:["najdorf/be2-a4"],n:[
                            {m:"exf4",l:["najdorf/tal"]}
                          ]},
                          {m:"f4",l:["najdorf/sadler"],n:[
                            {m:"b5",l:["najdorf/be2-f4"]}
                          ]}
                        ]},
                        {m:"Be6",n:[
                          {m:"f4 Qc7",l:["najdorf/anand-linares"]}
                        ]}
                      ]},
                      {m:"Be3"}
                    ]}
                  ]},
                  {m:"e6",n:[
                    {m:"O-O",l:["najdorf/m-b5"],n:[
                      {m:"Be7 f4 O-O",l:["najdorf/e6"],n:[
                        {m:"Be3 Qc7 g4",l:["najdorf/center"]}
                      ]},
                      {m:"Qc7"}
                    ]},
                    {m:"f4"}
                  ]}
                ]},
                {m:"h3",ko:"애덤스 어택",l:["najdorf/h3"],n:[
                  {m:"e5",n:[
                    {m:"Nde2 h5 g3 Be6 Bg2 Nbd7",n:[
                      {m:"a4 Be7",l:["najdorf/caruana"]}
                    ]},
                    {m:"Nb3"}
                  ]},
                  {m:"e6 g4"}
                ]},
                {m:"f3",n:[
                  {m:"e5 Nb3 Be6 Be3",ko:"잉글리시 어택"},
                  {m:"e6 Be3",n:[
                    {m:"b5",n:[
                      {m:"Qd2 Nbd7 g4 Nb6",l:["najdorf/anand-kopavogur"]},
                      {m:"g4"}
                    ]}
                  ]}
                ]},
                {m:"Bc4",ko:"립니츠키 어택",l:["najdorf/b5","najdorf/bc4"],n:[
                  {m:"e6",n:[
                    {m:"Bb3",n:[
                      {m:"b5",n:[
                        {m:"O-O",l:["najdorf/m-bd5"],n:[
                          {m:"Be7 Qf3",l:["najdorf/bxe6"],n:[
                            {m:"Qc7 Qg3 O-O",l:["najdorf/gelfand"]}
                          ]}
                        ]}
                      ]},
                      {m:"Nbd7",l:["najdorf/nc5"]}
                    ]},
                    {m:"O-O"}
                  ]},
                  {m:"b5 Bb3 e6",n:[
                    {m:"Be3 Be7 Qe2 O-O f3 Qc7",l:["najdorf/kramnik-carlsen"]}
                  ]}
                ]},
                {m:"f4",ko:"암스테르담 변화",n:[
                  {m:"e5 Nf3 Nbd7",l:["najdorf/f4"]},
                  {m:"Qc7"},
                  {m:"e6"}
                ]},
                {m:"g3",ko:"자그레브 변화",n:[
                  {m:"e5 Nde2 Be7 Bg2 O-O O-O",l:["najdorf/g3"]},
                  {m:"e6"}
                ]},
                {m:"a4 e5 Nf3 Be7",l:["najdorf/others"]}
              ]},
              {m:"Nc6",ko:"클래시컬",n:[
                {m:"Bg5",ko:"리히터-라우저",n:[
                  {m:"e6 Qd2",n:[
                    {m:"a6",n:[
                      {m:"O-O-O",n:[
                        {m:"Bd7",n:[
                          {m:"f4"},
                          {m:"f3"}
                        ]},
                        {m:"h6"}
                      ]}
                    ]},
                    {m:"Be7"}
                  ]},
                  {m:"Bd7",n:[
                    {m:"Qd2"}
                  ]}
                ]},
                {m:"Bc4",ko:"소진 어택",n:[
                  {m:"e6",ko:"레온하르트 변화",n:[
                    {m:"Be3"},
                    {m:"Bb3"}
                  ]},
                  {m:"Qb6",ko:"안티 소진",n:[
                    {m:"Nb3"},
                    {m:"Nxc6"}
                  ]}
                ]},
                {m:"Be2",n:[
                  {m:"e5"},
                  {m:"g6"},
                  {m:"e6"}
                ]}
              ]},
              {m:"g6",ko:"드래곤",n:[
                {m:"Be3 Bg7",l:["sicilian/dragon"],n:[
                  {m:"f3",n:[
                    {m:"O-O",ko:"유고슬라브 어택",n:[
                      {m:"Qd2 Nc6",n:[
                        {m:"O-O-O"},
                        {m:"Bc4"}
                      ]}
                    ]},
                    {m:"Nc6",n:[
                      {m:"Qd2"}
                    ]}
                  ]}
                ]},
                {m:"Be2",n:[
                  {m:"Bg7"}
                ]}
              ]},
              {m:"e6",ko:"셰베닝겐",n:[
                {m:"g4",ko:"케레스 어택",n:[
                  {m:"h6"},
                  {m:"Nc6"},
                  {m:"a6"}
                ]},
                {m:"Be2",n:[
                  {m:"Be7"},
                  {m:"a6"}
                ]},
                {m:"Be3",n:[
                  {m:"a6"},
                  {m:"Be7"},
                  {m:"Nc6"}
                ]}
              ]}
            ]}
          ]}
        ]}
      ]},
      {m:"Bb5+",ko:"모스크바 변화",n:[
        {m:"Bd7",n:[
          {m:"Bxd7+",n:[
            {m:"Qxd7",n:[
              {m:"O-O",n:[
                {m:"Nc6",n:[
                  {m:"c3"},
                  {m:"c4"}
                ]},
                {m:"Nf6"}
              ]},
              {m:"c4",ko:"소콜스키 변화",n:[
                {m:"Nc6",n:[
                  {m:"Nc3"},
                  {m:"d4"},
                  {m:"O-O"}
                ]},
                {m:"Nf6"}
              ]}
            ]},
            {m:"Nxd7 O-O Ngf6",n:[
              {m:"Qe2"},
              {m:"Re1"}
            ]}
          ]},
          {m:"c4",n:[
            {m:"Nf6"},
            {m:"Nc6"}
          ]}
        ]},
        {m:"Nd7",n:[
          {m:"d4",n:[
            {m:"cxd4",n:[
              {m:"Qxd4 a6",n:[
                {m:"Bxd7+"},
                {m:"Be2"}
              ]},
              {m:"Nxd4"}
            ]},
            {m:"Nf6",n:[
              {m:"Nc3"},
              {m:"O-O"}
            ]}
          ]},
          {m:"O-O",n:[
            {m:"a6",n:[
              {m:"Bd3 Ngf6"},
              {m:"Bxd7+"}
            ]},
            {m:"Nf6 Re1"}
          ]},
          {m:"c3",n:[
            {m:"Nf6",n:[
              {m:"Qe2"},
              {m:"Bd3"}
            ]},
            {m:"a6"}
          ]},
          {m:"a4",n:[
            {m:"Nf6"},
            {m:"a6"}
          ]},
          {m:"Ba4"}
        ]},
        {m:"Nc6"}
      ]}
    ]},
    {m:"Nc6",n:[
      {m:"d4",n:[
        {m:"cxd4 Nxd4",n:[
          {m:"Nf6 Nc3",n:[
            {m:"e5",ko:"라스커-펠리칸",n:[
              {m:"Ndb5 d6 Bg5 a6 Na3 b5",ko:"스베시니코프",n:[
                {m:"Nd5",ko:"첼랴빈스크 변화",n:[
                  {m:"Be7 Bxf6 Bxf6"}
                ]},
                {m:"Bxf6 gxf6"}
              ]}
            ]},
            {m:"d6",ko:"클래시컬"}
          ]},
          {m:"g6",ko:"액셀러레이티드 드래곤",n:[
            {m:"c4",ko:"마로치 바인드",n:[
              {m:"Nf6 Nc3",n:[
                {m:"d6 Be2",n:[
                  {m:"Nxd4"},
                  {m:"Bg7"}
                ]},
                {m:"Nxd4"}
              ]},
              {m:"Bg7 Be3 Nf6 Nc3",n:[
                {m:"O-O"},
                {m:"Ng4"},
                {m:"d6"}
              ]}
            ]},
            {m:"Nc3",n:[
              {m:"Bg7 Be3 Nf6 Bc4",n:[
                {m:"O-O Bb3"},
                {m:"Qa5"}
              ]}
            ]}
          ]},
          {m:"e5",ko:"뢰벤탈 변화",n:[
            {m:"Nb5",n:[
              {m:"d6",ko:"칼라시니코프",n:[
                {m:"N1c3 a6 Na3",n:[
                  {m:"b5"},
                  {m:"Be7"},
                  {m:"Be6"}
                ]},
                {m:"c4",n:[
                  {m:"Be7"},
                  {m:"Be6"}
                ]}
              ]},
              {m:"a6"}
            ]}
          ]}
        ]}
      ]},
      {m:"Bb5",ko:"로솔리모 어택",n:[
        {m:"g6",n:[
          {m:"O-O Bg7",n:[
            {m:"Re1",n:[
              {m:"Nf6",n:[
                {m:"e5"},
                {m:"c3"},
                {m:"Nc3"}
              ]},
              {m:"e5",n:[
                {m:"Bxc6"},
                {m:"c3"},
                {m:"b4"}
              ]}
            ]},
            {m:"c3",n:[
              {m:"Nf6 Re1 O-O"},
              {m:"e5"}
            ]}
          ]},
          {m:"Bxc6",n:[
            {m:"dxc6",n:[
              {m:"d3 Bg7 h3",n:[
                {m:"Nf6"},
                {m:"e5"},
                {m:"b6"}
              ]},
              {m:"h3"}
            ]},
            {m:"bxc6 O-O Bg7 Re1",n:[
              {m:"Nh6"},
              {m:"Qc7"},
              {m:"Nf6"}
            ]}
          ]}
        ]},
        {m:"e6",n:[
          {m:"O-O Nge7",n:[
            {m:"Re1",n:[
              {m:"a6"},
              {m:"Nd4"}
            ]},
            {m:"c3",n:[
              {m:"a6"},
              {m:"d5"}
            ]},
            {m:"d4"}
          ]},
          {m:"Bxc6 bxc6",n:[
            {m:"d3",n:[
              {m:"Ne7"},
              {m:"Qc7"}
            ]},
            {m:"b3"},
            {m:"O-O"}
          ]}
        ]},
        {m:"d6",n:[
          {m:"O-O Bd7",n:[
            {m:"Re1",n:[
              {m:"Nf6",n:[
                {m:"c3 a6",n:[
                  {m:"Bf1"},
                  {m:"Ba4"}
                ]},
                {m:"h3"}
              ]},
              {m:"a6"}
            ]},
            {m:"c3"}
          ]},
          {m:"Bxc6+ bxc6"},
          {m:"d4"}
        ]},
        {m:"Nf6",n:[
          {m:"Nc3"},
          {m:"Bxc6"},
          {m:"e5"}
        ]}
      ]},
      {m:"Nc3",n:[
        {m:"e5",ko:"안티 스베시니코프",n:[
          {m:"Bc4",n:[
            {m:"Be7 d3",n:[
              {m:"d6"},
              {m:"Nf6"}
            ]},
            {m:"d6"}
          ]}
        ]},
        {m:"g6",n:[
          {m:"d4 cxd4 Nxd4"},
          {m:"Bb5"}
        ]},
        {m:"d6",n:[
          {m:"d4 cxd4 Nxd4",n:[
            {m:"Nf6",ko:"클래시컬"},
            {m:"e5"}
          ]},
          {m:"Bb5"}
        ]},
        {m:"e6"},
        {m:"Nf6",n:[
          {m:"Bb5",n:[
            {m:"Qc7",n:[
              {m:"O-O"},
              {m:"d3"}
            ]},
            {m:"g6"},
            {m:"Nd4"}
          ]},
          {m:"d4",n:[
            {m:"cxd4"},
            {m:"d5"}
          ]}
        ]}
      ]}
    ]},
    {m:"e6",n:[
      {m:"d4 cxd4",n:[
        {m:"Nxd4",n:[
          {m:"a6",ko:"칸",n:[
            {m:"Bd3",n:[
              {m:"Bc5",ko:"폴루가옙스키 변화",n:[
                {m:"Nb3",n:[
                  {m:"Be7"},
                  {m:"Ba7"}
                ]}
              ]},
              {m:"Nf6 O-O",n:[
                {m:"Qc7"},
                {m:"d6"}
              ]}
            ]},
            {m:"Nc3",n:[
              {m:"Qc7",n:[
                {m:"Bd3",n:[
                  {m:"Nf6"},
                  {m:"Nc6"}
                ]},
                {m:"Be2"},
                {m:"g3"}
              ]},
              {m:"b5",ko:"윙 어택",n:[
                {m:"Bd3",n:[
                  {m:"Qb6"},
                  {m:"Bb7"},
                  {m:"d6"}
                ]}
              ]}
            ]},
            {m:"c4",n:[
              {m:"Nf6 Nc3",n:[
                {m:"Qc7"},
                {m:"Bb4"},
                {m:"d6"}
              ]}
            ]}
          ]},
          {m:"Nc6",ko:"타이마노프",n:[
            {m:"Nc3",n:[
              {m:"Qc7",n:[
                {m:"Be3",ko:"잉글리시 어택",n:[
                  {m:"a6",n:[
                    {m:"Qd2 Nf6"},
                    {m:"Bd3"},
                    {m:"Qf3"}
                  ]}
                ]},
                {m:"Be2",n:[
                  {m:"a6 O-O Nf6",n:[
                    {m:"Be3"},
                    {m:"Kh1"}
                  ]},
                  {m:"Nf6"}
                ]},
                {m:"g3 a6 Bg2",n:[
                  {m:"Nf6"},
                  {m:"d6"}
                ]}
              ]},
              {m:"a6",n:[
                {m:"Be2"},
                {m:"Nxc6"},
                {m:"Be3"},
                {m:"g3"}
              ]}
            ]},
            {m:"Nb5",ko:"센 변화",n:[
              {m:"d6",n:[
                {m:"c4",n:[
                  {m:"Nf6 N1c3 a6 Na3",l:["sicilian/karpov-kasparov"]},
                  {m:"a6"}
                ]},
                {m:"Bf4"}
              ]}
            ]}
          ]},
          {m:"Nf6",n:[
            {m:"Nc3",n:[
              {m:"d6",ko:"셰베닝겐"},
              {m:"Nc6",ko:"포 나이츠",n:[
                {m:"Ndb5",n:[
                  {m:"d6",n:[
                    {m:"Bf4 e5"}
                  ]},
                  {m:"Bb4"},
                  {m:"Bc5"}
                ]},
                {m:"Nxc6",n:[
                  {m:"bxc6 e5"}
                ]}
              ]}
            ]}
          ]}
        ]}
      ]},
      {m:"c3",n:[
        {m:"d5",n:[
          {m:"exd5",n:[
            {m:"Qxd5 d4 Nf6",ko:"늦은 알라핀"},
            {m:"exd5",n:[
              {m:"d4"},
              {m:"Bb5+"}
            ]}
          ]},
          {m:"e5",n:[
            {m:"d4"},
            {m:"Nc6"}
          ]}
        ]},
        {m:"Nf6",n:[
          {m:"e5 Nd5",n:[
            {m:"d4 cxd4 cxd4",n:[
              {m:"d6",n:[
                {m:"Bc4"},
                {m:"a3"},
                {m:"Nc3"}
              ]},
              {m:"b6"}
            ]},
            {m:"Bc4"}
          ]},
          {m:"Bd3"}
        ]}
      ]},
      {m:"Nc3",n:[
        {m:"a6",n:[
          {m:"d4 cxd4 Nxd4"},
          {m:"g3",n:[
            {m:"b5"},
            {m:"Nc6"},
            {m:"d6"}
          ]}
        ]},
        {m:"Nc6",n:[
          {m:"d4 cxd4 Nxd4",ko:"타이마노프"},
          {m:"Bb5",n:[
            {m:"Nge7"},
            {m:"Nd4"}
          ]}
        ]},
        {m:"d6",n:[
          {m:"d4"},
          {m:"g3"}
        ]}
      ]}
    ]},
    {m:"g6",ko:"하이퍼 액셀러레이티드 드래곤",n:[
      {m:"d4",n:[
        {m:"cxd4",n:[
          {m:"Nxd4",n:[
            {m:"Nc6",ko:"액셀러레이티드 드래곤"},
            {m:"Bg7",n:[
              {m:"c4"},
              {m:"Nc3"}
            ]},
            {m:"Nf6"}
          ]},
          {m:"Qxd4 Nf6",n:[
            {m:"e5"},
            {m:"Nc3"},
            {m:"Bb5"}
          ]}
        ]},
        {m:"Bg7",n:[
          {m:"dxc5"},
          {m:"Nc3"},
          {m:"d5"},
          {m:"c3"},
          {m:"c4"}
        ]}
      ]},
      {m:"c3",n:[
        {m:"Bg7",n:[
          {m:"d4 cxd4 cxd4"},
          {m:"Bc4"}
        ]},
        {m:"d5",n:[
          {m:"exd5"},
          {m:"e5"}
        ]}
      ]},
      {m:"c4",n:[
        {m:"Bg7 d4",n:[
          {m:"cxd4"},
          {m:"d6"},
          {m:"Qa5+"},
          {m:"Qb6"},
          {m:"Nc6"}
        ]},
        {m:"Nc6"}
      ]}
    ]},
    {m:"a6",ko:"오켈리 변화",n:[
      {m:"c3",n:[
        {m:"d5 exd5"},
        {m:"e6"},
        {m:"d6"}
      ]},
      {m:"c4",ko:"마로치 바인드",n:[
        {m:"e6"},
        {m:"Nc6"},
        {m:"d6"}
      ]},
      {m:"Nc3",n:[
        {m:"d6"},
        {m:"e6"},
        {m:"b5"}
      ]},
      {m:"d4"}
    ]},
    {m:"Nf6",ko:"님조비치 변화",n:[
      {m:"e5",n:[
        {m:"Nd5",n:[
          {m:"Nc3",n:[
            {m:"e6"},
            {m:"Nxc3"}
          ]},
          {m:"d4"},
          {m:"c3"}
        ]}
      ]},
      {m:"Nc3",n:[
        {m:"d5"},
        {m:"Nc6"},
        {m:"d6"},
        {m:"e6"}
      ]}
    ]}
  ]},
  {m:"Nc3",ko:"클로즈드 시실리안",n:[
    {m:"Nc6",n:[
      {m:"g3",n:[
        {m:"g6",n:[
          {m:"Bg2 Bg7 d3",n:[
            {m:"d6",n:[
              {m:"Be3",n:[
                {m:"Rb8"},
                {m:"e6"},
                {m:"e5"},
                {m:"Nf6"}
              ]},
              {m:"f4",n:[
                {m:"e6"},
                {m:"e5"},
                {m:"Nf6"}
              ]}
            ]},
            {m:"e6"}
          ]}
        ]}
      ]},
      {m:"Bb5",n:[
        {m:"Nd4",n:[
          {m:"Bc4",n:[
            {m:"e6",n:[
              {m:"Nge2"},
              {m:"Nf3"}
            ]},
            {m:"g6"},
            {m:"a6"}
          ]},
          {m:"Nf3",n:[
            {m:"a6"},
            {m:"e6"},
            {m:"Nxb5"},
            {m:"g6"}
          ]}
        ]},
        {m:"g6 Bxc6"}
      ]},
      {m:"Nf3"},
      {m:"f4",ko:"그랑프리 어택",n:[
        {m:"g6 Nf3 Bg7",n:[
          {m:"Bb5 Nd4"},
          {m:"Bc4"}
        ]},
        {m:"e6 Nf3",n:[
          {m:"d5"},
          {m:"a6"},
          {m:"Nge7"},
          {m:"d6"}
        ]}
      ]},
      {m:"Nge2",ko:"카멜레온 변화",n:[
        {m:"Nf6",n:[
          {m:"d4"},
          {m:"g3"}
        ]},
        {m:"g6",n:[
          {m:"d4 cxd4"},
          {m:"g3"}
        ]},
        {m:"d6"},
        {m:"e6"},
        {m:"e5"}
      ]}
    ]},
    {m:"d6",n:[
      {m:"f4",n:[
        {m:"g6",n:[
          {m:"Nf3 Bg7",n:[
            {m:"Bb5+"},
            {m:"Bc4"}
          ]},
          {m:"d4"}
        ]},
        {m:"Nc6",n:[
          {m:"Nf3",n:[
            {m:"g6"},
            {m:"Nf6"},
            {m:"e6"}
          ]},
          {m:"Bb5"}
        ]}
      ]},
      {m:"Nge2",n:[
        {m:"Nf6",n:[
          {m:"g3"},
          {m:"d4"}
        ]},
        {m:"Nc6"},
        {m:"a6"}
      ]},
      {m:"g3",n:[
        {m:"Nc6 Bg2 g6"},
        {m:"g6"}
      ]},
      {m:"Nf3",n:[
        {m:"Nf6",n:[
          {m:"d4 cxd4 Nxd4"},
          {m:"e5"}
        ]},
        {m:"a6",n:[
          {m:"d4 cxd4"},
          {m:"g3"}
        ]},
        {m:"Nc6"}
      ]},
      {m:"d4 cxd4 Qxd4",n:[
        {m:"Nc6"},
        {m:"a6"}
      ]}
    ]},
    {m:"e6",n:[
      {m:"Nf3"},
      {m:"g3",n:[
        {m:"d5",n:[
          {m:"exd5"},
          {m:"Bg2"},
          {m:"d3"}
        ]},
        {m:"Nc6"}
      ]},
      {m:"f4",n:[
        {m:"d5"},
        {m:"Nc6"},
        {m:"a6"}
      ]},
      {m:"Nge2",n:[
        {m:"Nc6"},
        {m:"a6"},
        {m:"d6"}
      ]}
    ]},
    {m:"a6",n:[
      {m:"g3",n:[
        {m:"b5 Bg2 Bb7"},
        {m:"Nc6"}
      ]},
      {m:"Nf3"},
      {m:"f4"},
      {m:"Nge2"},
      {m:"a4"}
    ]},
    {m:"g6",n:[
      {m:"g3"},
      {m:"d4"},
      {m:"f4"},
      {m:"Nf3"}
    ]}
  ]},
  {m:"c3",ko:"알라핀",l:["sicilian/alapin"],n:[
    {m:"Nf6 e5 Nd5",n:[
      {m:"d4 cxd4",n:[
        {m:"Nf3",n:[
          {m:"Nc6",n:[
            {m:"cxd4 d6 Bc4",n:[
              {m:"Nb6"},
              {m:"dxe5"},
              {m:"e6"}
            ]},
            {m:"Bc4",n:[
              {m:"Nb6"},
              {m:"e6"}
            ]}
          ]},
          {m:"e6"}
        ]},
        {m:"cxd4",n:[
          {m:"d6"},
          {m:"e6"}
        ]}
      ]},
      {m:"Nf3",n:[
        {m:"Nc6",n:[
          {m:"Bc4",n:[
            {m:"Nb6 Bb3"},
            {m:"e6"}
          ]},
          {m:"d4 cxd4"}
        ]},
        {m:"e6"},
        {m:"d6"}
      ]}
    ]},
    {m:"d5 exd5 Qxd5",ko:"바르멘 디펜스",n:[
      {m:"d4",n:[
        {m:"Nf6 Nf3",n:[
          {m:"e6",n:[
            {m:"Na3"},
            {m:"Be2"},
            {m:"Be3"},
            {m:"Bd3"}
          ]},
          {m:"Bg4",n:[
            {m:"Be2"},
            {m:"dxc5"},
            {m:"Nbd2"}
          ]},
          {m:"Nc6"}
        ]},
        {m:"Nc6 Nf3",n:[
          {m:"Bg4"},
          {m:"Nf6"},
          {m:"Bf5"},
          {m:"e6"}
        ]},
        {m:"e6 Nf3"},
        {m:"g6"}
      ]}
    ]},
    {m:"e6",n:[
      {m:"d4 d5",n:[
        {m:"exd5",n:[
          {m:"exd5",n:[
            {m:"Nf3"},
            {m:"Be3"}
          ]},
          {m:"Qxd5"}
        ]},
        {m:"e5"}
      ]},
      {m:"Nf3"}
    ]},
    {m:"d6 d4 Nf6",n:[
      {m:"Bd3",n:[
        {m:"g6"},
        {m:"Nc6"},
        {m:"cxd4"},
        {m:"Qc7"},
        {m:"e5"}
      ]},
      {m:"dxc5"},
      {m:"f3"}
    ]},
    {m:"g6",n:[
      {m:"d4 cxd4 cxd4",n:[
        {m:"d5"},
        {m:"Bg7"}
      ]},
      {m:"Nf3"}
    ]}
  ]},
  {m:"d4",ko:"스미스-모라 갬빗",n:[
    {m:"cxd4",n:[
      {m:"c3",n:[
        {m:"dxc3",ko:"스미스-모라 갬빗 수락",n:[
          {m:"Nxc3",n:[
            {m:"Nc6 Nf3 e6 Bc4 Nf6 O-O",n:[
              {m:"Qc7 Qe2 Ng4",ko:"시베리안 함정",l:["learn/trap-siberian"]}
            ]},
            {m:"e6"},
            {m:"d6"}
          ]}
        ]},
        {m:"Nf6"},
        {m:"d3"},
        {m:"d5"}
      ]},
      {m:"Nf3"},
      {m:"Qxd4 Nc6"}
    ]}
  ]},
  {m:"b3",ko:"체르냐크 어택",n:[
    {m:"Nc6 Bb2",n:[
      {m:"d6"},
      {m:"e5"},
      {m:"e6"},
      {m:"Nf6"}
    ]},
    {m:"d6",n:[
      {m:"Bb2"},
      {m:"Bb5+"}
    ]},
    {m:"b6"},
    {m:"Nf6"},
    {m:"g6"},
    {m:"e6"},
    {m:"e5"}
  ]},
  {m:"f4",ko:"맥도널 어택",n:[
    {m:"d5",n:[
      {m:"exd5",n:[
        {m:"Nf6"},
        {m:"Qxd5"}
      ]},
      {m:"Nc3"}
    ]},
    {m:"Nc6 Nf3",n:[
      {m:"g6"},
      {m:"e6"},
      {m:"d6"}
    ]},
    {m:"e6"},
    {m:"g6"},
    {m:"d6"}
  ]},
  {m:"b4",ko:"윙 갬빗",n:[
    {m:"cxb4",n:[
      {m:"a3"},
      {m:"d4"}
    ]},
    {m:"b6"}
  ]},
  {m:"Bc4",ko:"바우들러 어택",n:[
    {m:"e6"}
  ]}
]},
caro:{m:"e4 c6",ko:"카로칸",n:[
  {m:"d4 d5",n:[
    {m:"e5",ko:"어드밴스",n:[
      {m:"Bf5",l:["caro/advance"],n:[
        {m:"Nf3",ko:"쇼트 변화",n:[
          {m:"e6 Be2",l:["caro/giri-carlsen"],n:[
            {m:"Nd7 O-O",n:[
              {m:"Ne7",n:[
                {m:"Nbd2",n:[
                  {m:"h6"},
                  {m:"Nc8"}
                ]},
                {m:"Nh4"},
                {m:"c3"}
              ]},
              {m:"h6",n:[
                {m:"Nbd2"},
                {m:"a4"}
              ]},
              {m:"Bg6",n:[
                {m:"Nbd2"},
                {m:"a4"},
                {m:"c3"}
              ]}
            ]},
            {m:"c5",n:[
              {m:"Be3",n:[
                {m:"cxd4 Nxd4 Ne7",n:[
                  {m:"Nd2"},
                  {m:"O-O"},
                  {m:"c4"}
                ]},
                {m:"Qb6 Nc3"}
              ]},
              {m:"O-O Nc6"}
            ]},
            {m:"Ne7",n:[
              {m:"O-O",n:[
                {m:"c5",n:[
                  {m:"c4"},
                  {m:"dxc5"}
                ]},
                {m:"h6"},
                {m:"Nd7"},
                {m:"Bg6"}
              ]},
              {m:"c3",n:[
                {m:"Nd7"},
                {m:"h6"},
                {m:"Ng6"}
              ]}
            ]}
          ]}
        ]},
        {m:"h4",ko:"탈 변화",n:[
          {m:"h5",n:[
            {m:"Bd3 Bxd3 Qxd3",n:[
              {m:"Qa5+ Nd2"},
              {m:"e6",n:[
                {m:"Bg5"},
                {m:"Nf3"}
              ]}
            ]},
            {m:"c4 e6 Nc3",n:[
              {m:"Ne7"},
              {m:"dxc4"},
              {m:"Nd7"},
              {m:"Be7"}
            ]}
          ]},
          {m:"h6 g4",n:[
            {m:"Bd7"},
            {m:"Be4"}
          ]}
        ]},
        {m:"Nc3",ko:"판 데르 빌 어택",n:[
          {m:"e6 g4 Bg6 Nge2",n:[
            {m:"c5",n:[
              {m:"h4"},
              {m:"Be3"}
            ]},
            {m:"f6"},
            {m:"Ne7"}
          ]},
          {m:"Qb6",ko:"드레예프 디펜스",n:[
            {m:"Nf3"},
            {m:"g4"},
            {m:"Bd3"}
          ]},
          {m:"a6"}
        ]},
        {m:"Nd2 e6 Nb3 Nd7 Nf3",n:[
          {m:"Ne7"},
          {m:"h6"},
          {m:"Qc7"},
          {m:"a6"}
        ]}
      ]},
      {m:"c5",ko:"보트비닉-카를스 디펜스",n:[
        {m:"dxc5",n:[
          {m:"e6",n:[
            {m:"a3",n:[
              {m:"Bxc5",n:[
                {m:"b4"},
                {m:"Nf3"},
                {m:"Qg4"}
              ]},
              {m:"Nc6"}
            ]},
            {m:"Be3",n:[
              {m:"Nd7"},
              {m:"Nh6"}
            ]},
            {m:"Nf3 Bxc5",n:[
              {m:"Bd3"},
              {m:"a3"}
            ]}
          ]},
          {m:"Nc6",n:[
            {m:"Bb5 e6 Be3"},
            {m:"Nf3",n:[
              {m:"Bg4",n:[
                {m:"c3"},
                {m:"Bb5"}
              ]},
              {m:"e6"}
            ]}
          ]}
        ]},
        {m:"Nf3",n:[
          {m:"cxd4",n:[
            {m:"Nxd4",n:[
              {m:"Nc6",n:[
                {m:"Nxc6 bxc6"},
                {m:"c4"}
              ]},
              {m:"e6"}
            ]},
            {m:"Qxd4 Nc6"}
          ]},
          {m:"Nc6",n:[
            {m:"dxc5"},
            {m:"c4"}
          ]},
          {m:"Bg4"}
        ]}
      ]}
    ]},
    {m:"Nc3 dxe4 Nxe4",n:[
      {m:"Bf5",ko:"클래시컬",l:["caro/main"],n:[
        {m:"Ng3 Bg6",n:[
          {m:"h4",n:[
            {m:"h6 Nf3 Nd7",n:[
              {m:"h5",ko:"스파스키 변화",n:[
                {m:"Bh7 Bd3 Bxd3 Qxd3",n:[
                  {m:"e6",n:[
                    {m:"Bd2"},
                    {m:"Bf4"}
                  ]},
                  {m:"Ngf6"}
                ]}
              ]}
            ]}
          ]},
          {m:"Nf3 Nd7",n:[
            {m:"h4 h6"},
            {m:"Bd3"}
          ]}
        ]}
      ]},
      {m:"Nd7",ko:"카르포프 변화",n:[
        {m:"Ng5",n:[
          {m:"Ngf6 Bd3 e6 N1f3 Bd6 Qe2",n:[
            {m:"h6 Ne4"}
          ]}
        ]},
        {m:"Nf3 Ngf6",n:[
          {m:"Nxf6+ Nxf6",n:[
            {m:"Ne5"},
            {m:"Bc4"},
            {m:"c3"}
          ]},
          {m:"Ng3",n:[
            {m:"e6"},
            {m:"c5"}
          ]}
        ]},
        {m:"Bc4 Ngf6",n:[
          {m:"Ng5 e6 Qe2 Nb6",ko:"스미슬로프 변화",n:[
            {m:"Bd3"},
            {m:"Bb3"}
          ]},
          {m:"Nxf6+"}
        ]},
        {m:"Qe2 Ngf6",l:["learn/trap-smothered"],n:[
          {m:"Nd6#"}
        ]}
      ]},
      {m:"Nf6 Nxf6+",n:[
        {m:"exf6",ko:"타르타코버 변화",n:[
          {m:"c3 Bd6 Bd3 O-O",n:[
            {m:"Qc2 Re8+"},
            {m:"Ne2"}
          ]},
          {m:"Bc4",ko:"포르가치 변화",n:[
            {m:"Bd6"},
            {m:"Qe7+"}
          ]}
        ]},
        {m:"gxf6",ko:"브론스타인-라르센 변화",n:[
          {m:"c3 Bf5",n:[
            {m:"Nf3"},
            {m:"Ne2"}
          ]},
          {m:"Nf3"}
        ]}
      ]}
    ]},
    {m:"exd5",ko:"교환 변화",n:[
      {m:"cxd5",n:[
        {m:"c4",ko:"파노프 어택",l:["caro/panov"],n:[
          {m:"Nf6 Nc3",n:[
            {m:"e6 Nf3",n:[
              {m:"Bb4",n:[
                {m:"cxd5 Nxd5",n:[
                  {m:"Bd2",n:[
                    {m:"Nc6"},
                    {m:"O-O"}
                  ]},
                  {m:"Qc2"}
                ]},
                {m:"Bd3",n:[
                  {m:"dxc4"},
                  {m:"O-O"}
                ]}
              ]},
              {m:"Be7",n:[
                {m:"cxd5 Nxd5 Bd3",n:[
                  {m:"Nc6"},
                  {m:"O-O"}
                ]},
                {m:"Bd3"}
              ]}
            ]},
            {m:"Nc6",n:[
              {m:"Nf3",n:[
                {m:"Bg4",ko:"미제스 변화",n:[
                  {m:"cxd5 Nxd5 Qb3 Bxf3"}
                ]},
                {m:"e6"},
                {m:"Be6"}
              ]},
              {m:"Bg5",n:[
                {m:"Be6"},
                {m:"dxc4"},
                {m:"e6"},
                {m:"Qa5"}
              ]}
            ]},
            {m:"g6",ko:"피안케토 디펜스",n:[
              {m:"Qb3 Bg7 cxd5 O-O",n:[
                {m:"Be2"},
                {m:"Nge2"}
              ]},
              {m:"cxd5",n:[
                {m:"Bg7"},
                {m:"Nxd5"}
              ]}
            ]}
          ]}
        ]},
        {m:"Bd3",n:[
          {m:"Nc6 c3",n:[
            {m:"Nf6",n:[
              {m:"Bf4",ko:"루빈스타인 변화",n:[
                {m:"Bg4 Qb3",n:[
                  {m:"Qd7"},
                  {m:"Qc8"}
                ]},
                {m:"g6"}
              ]},
              {m:"h3",n:[
                {m:"g6"},
                {m:"e5"}
              ]}
            ]},
            {m:"Qc7",n:[
              {m:"Ne2 Bg4"},
              {m:"h3",n:[
                {m:"Nf6"},
                {m:"g6"},
                {m:"e6"}
              ]}
            ]},
            {m:"g6",n:[
              {m:"Nf3"},
              {m:"Bf4"}
            ]}
          ]},
          {m:"Nf6",n:[
            {m:"c3",n:[
              {m:"Bg4"},
              {m:"Nc6"}
            ]},
            {m:"h3"}
          ]}
        ]}
      ]}
    ]},
    {m:"Nd2",n:[
      {m:"dxe4 Nxe4"}
    ]},
    {m:"f3",ko:"마로치 변화",n:[
      {m:"e6",n:[
        {m:"Nc3",n:[
          {m:"Bb4",n:[
            {m:"Bf4"},
            {m:"Bd2"},
            {m:"Ne2"},
            {m:"a3"}
          ]},
          {m:"Nf6"},
          {m:"Qb6"}
        ]},
        {m:"Be3"}
      ]},
      {m:"dxe4 fxe4 e5 Nf3",n:[
        {m:"Bg4"},
        {m:"Be6"},
        {m:"exd4"}
      ]},
      {m:"g6",n:[
        {m:"Nc3 Bg7",n:[
          {m:"Be3"},
          {m:"e5"}
        ]},
        {m:"c3"}
      ]},
      {m:"Qb6",n:[
        {m:"Nc3",n:[
          {m:"dxe4"},
          {m:"e6"}
        ]},
        {m:"a4"}
      ]}
    ]}
  ]},
  {m:"Nc3 d5",n:[
    {m:"Nf3",ko:"투 나이츠",n:[
      {m:"Bg4",ko:"민데노 변화",n:[
        {m:"h3",n:[
          {m:"Bxf3",n:[
            {m:"Qxf3",n:[
              {m:"e6",n:[
                {m:"Be2",n:[
                  {m:"Nf6"},
                  {m:"Bc5"},
                  {m:"Nd7"}
                ]},
                {m:"d3",n:[
                  {m:"Nd7"},
                  {m:"Nf6"}
                ]},
                {m:"d4",n:[
                  {m:"Nf6"},
                  {m:"dxe4"}
                ]},
                {m:"g3"}
              ]},
              {m:"Nf6",n:[
                {m:"d3"},
                {m:"Be2"},
                {m:"d4"},
                {m:"g3"}
              ]}
            ]}
          ]},
          {m:"Bh5",n:[
            {m:"exd5 cxd5"},
            {m:"d4"}
          ]}
        ]}
      ]},
      {m:"dxe4 Nxe4 Nf6",n:[
        {m:"Qe2",n:[
          {m:"Nxe4 Qxe4",n:[
            {m:"Nd7"},
            {m:"Qd5"},
            {m:"Qa5"},
            {m:"Be6"}
          ]},
          {m:"Na6"}
        ]},
        {m:"Nxf6+",n:[
          {m:"exf6",n:[
            {m:"d4"},
            {m:"Bc4"}
          ]},
          {m:"gxf6"}
        ]}
      ]},
      {m:"Nf6 e5 Ne4",n:[
        {m:"Ne2 Qb6"},
        {m:"d4"}
      ]}
    ]},
    {m:"d4"}
  ]},
  {m:"Nf3 d5",n:[
    {m:"Nc3",ko:"투 나이츠"},
    {m:"d3",n:[
      {m:"dxe4 dxe4 Qxd1+ Kxd1",n:[
        {m:"Nf6"},
        {m:"Bg4"},
        {m:"Nd7"}
      ]},
      {m:"g6",n:[
        {m:"e5",n:[
          {m:"Bg7"},
          {m:"c5"},
          {m:"Bg4"},
          {m:"f6"}
        ]},
        {m:"Nbd2"},
        {m:"Qe2"}
      ]},
      {m:"Bg4",n:[
        {m:"h3"},
        {m:"Nbd2"},
        {m:"Be2"}
      ]},
      {m:"Qc7",n:[
        {m:"Nc3"},
        {m:"exd5"},
        {m:"g3"},
        {m:"Nbd2"}
      ]}
    ]},
    {m:"exd5 cxd5",n:[
      {m:"Ne5",ko:"아포칼립스 어택",n:[
        {m:"Nc6"},
        {m:"Nf6"},
        {m:"a6"}
      ]},
      {m:"d4"}
    ]}
  ]},
  {m:"c4",ko:"액셀러레이티드 파노프",n:[
    {m:"d5",n:[
      {m:"exd5",n:[
        {m:"cxd5",n:[
          {m:"cxd5 Nf6",n:[
            {m:"Nc3",n:[
              {m:"Nxd5 Nf3",n:[
                {m:"Nc6",n:[
                  {m:"Bb5"},
                  {m:"d4"}
                ]},
                {m:"e6"},
                {m:"Nxc3"}
              ]},
              {m:"g6"}
            ]},
            {m:"Bb5+",n:[
              {m:"Nbd7 Nc3",n:[
                {m:"a6"},
                {m:"g6"}
              ]},
              {m:"Bd7"}
            ]},
            {m:"Qa4+ Nbd7 Nc3 g6"}
          ]},
          {m:"d4",ko:"파노프 어택"}
        ]},
        {m:"Nf6",n:[
          {m:"d4 cxd5"},
          {m:"Nc3 cxd5",n:[
            {m:"cxd5"},
            {m:"d4",ko:"파노프 어택"}
          ]}
        ]}
      ]},
      {m:"cxd5 cxd5 exd5"}
    ]},
    {m:"e5",n:[
      {m:"Nf3",n:[
        {m:"d6",n:[
          {m:"d4",n:[
            {m:"Nd7 Nc3 Ngf6 Be2"},
            {m:"Bg4"},
            {m:"Qc7"}
          ]},
          {m:"Nc3"}
        ]},
        {m:"Nf6"},
        {m:"Qa5"}
      ]},
      {m:"Nc3"},
      {m:"d4"}
    ]}
  ]},
  {m:"d3",n:[
    {m:"d5 Nd2",n:[
      {m:"e5 Ngf3",n:[
        {m:"Bd6",n:[
          {m:"g3",n:[
            {m:"Nf6 Bg2"},
            {m:"Ne7"}
          ]},
          {m:"d4"}
        ]},
        {m:"Nd7"}
      ]},
      {m:"g6",n:[
        {m:"Ngf3 Bg7",n:[
          {m:"g3"},
          {m:"Be2"}
        ]},
        {m:"g3"}
      ]},
      {m:"Qc7"}
    ]},
    {m:"e5",n:[
      {m:"Nf3"},
      {m:"g3"},
      {m:"f4"}
    ]},
    {m:"g6",n:[
      {m:"Nf3"},
      {m:"g3"},
      {m:"f4"}
    ]}
  ]}
]},
french:{m:"e4 e6",ko:"프렌치 디펜스",n:[
  {m:"d4",n:[
    {m:"d5",n:[
      {m:"Nc3",n:[
        {m:"Bb4",ko:"위나워",n:[
          {m:"e5",n:[
            {m:"c5 a3",n:[
              {m:"Bxc3+ bxc3",n:[
                {m:"Ne7",n:[
                  {m:"Qg4",n:[
                    {m:"O-O",ko:"바르샤바 변화",n:[
                      {m:"Bd3",n:[
                        {m:"Nbc6"},
                        {m:"f5"}
                      ]}
                    ]},
                    {m:"Qc7",ko:"독이 든 폰",n:[
                      {m:"Qxg7"},
                      {m:"Bd3"}
                    ]}
                  ]},
                  {m:"Nf3",n:[
                    {m:"Bd7"},
                    {m:"b6"},
                    {m:"Nbc6"}
                  ]}
                ]},
                {m:"Qa5",ko:"포르티시-후크 변화",n:[
                  {m:"Bd2 Qa4",n:[
                    {m:"Qg4"},
                    {m:"Qb1"}
                  ]}
                ]},
                {m:"Qc7",n:[
                  {m:"Qg4"},
                  {m:"Nf3"}
                ]}
              ]},
              {m:"Ba5",n:[
                {m:"b4 cxd4",ko:"아르메니아 변화",n:[
                  {m:"Nb5"},
                  {m:"Qg4"}
                ]}
              ]}
            ]},
            {m:"Ne7",n:[
              {m:"a3 Bxc3+ bxc3",n:[
                {m:"c5"},
                {m:"b6"}
              ]},
              {m:"Bd2"}
            ]},
            {m:"b6",n:[
              {m:"a3",n:[
                {m:"Bf8"},
                {m:"Bxc3+"}
              ]},
              {m:"Qg4 Bf8"}
            ]}
          ]},
          {m:"exd5",n:[
            {m:"exd5 Bd3",n:[
              {m:"Nc6",n:[
                {m:"a3",n:[
                  {m:"Bxc3+"},
                  {m:"Ba5"},
                  {m:"Be7"}
                ]},
                {m:"Ne2"}
              ]},
              {m:"Nf6"},
              {m:"Ne7"},
              {m:"c6"}
            ]}
          ]},
          {m:"Ne2",ko:"알레힌-마로치 갬빗",n:[
            {m:"dxe4 a3",n:[
              {m:"Be7 Nxe4"},
              {m:"Bxc3+"}
            ]},
            {m:"Nc6"},
            {m:"Nf6"}
          ]}
        ]},
        {m:"Nf6",ko:"클래시컬",l:["french/main"],n:[
          {m:"e5",ko:"슈타이니츠 변화",n:[
            {m:"Nfd7 f4 c5 Nf3",n:[
              {m:"Nc6 Be3",ko:"볼레슬랍스키 변화",n:[
                {m:"a6 Qd2 b5",n:[
                  {m:"a3"},
                  {m:"dxc5"}
                ]},
                {m:"cxd4 Nxd4",n:[
                  {m:"Bc5"},
                  {m:"Qb6"}
                ]},
                {m:"Be7 Qd2",n:[
                  {m:"O-O"},
                  {m:"a6"}
                ]}
              ]}
            ]}
          ]},
          {m:"Bg5",n:[
            {m:"dxe4",ko:"번 변화",n:[
              {m:"Nxe4",n:[
                {m:"Be7",n:[
                  {m:"Bxf6",n:[
                    {m:"gxf6",ko:"모로제비치 변화",n:[
                      {m:"Nf3",n:[
                        {m:"f5"},
                        {m:"a6"},
                        {m:"b6"}
                      ]}
                    ]},
                    {m:"Bxf6 Nf3"}
                  ]}
                ]},
                {m:"Nbd7",n:[
                  {m:"Nf3",n:[
                    {m:"h6",n:[
                      {m:"Nxf6+"},
                      {m:"Bxf6"}
                    ]},
                    {m:"Be7"}
                  ]},
                  {m:"Nxf6+"}
                ]}
              ]}
            ]},
            {m:"Bb4",ko:"매커천 변화",n:[
              {m:"e5",n:[
                {m:"h6",n:[
                  {m:"Bd2 Bxc3",ko:"라스커 변화",n:[
                    {m:"bxc3 Ne4 Qg4"}
                  ]},
                  {m:"Be3"},
                  {m:"Bc1"}
                ]}
              ]}
            ]},
            {m:"Be7",n:[
              {m:"e5 Nfd7",n:[
                {m:"Bxe7 Qxe7",n:[
                  {m:"f4",ko:"슈타이니츠 변화",n:[
                    {m:"a6"},
                    {m:"O-O"}
                  ]}
                ]},
                {m:"h4",ko:"알레힌-샤타르 어택",n:[
                  {m:"Bxg5"},
                  {m:"h6"},
                  {m:"c5"},
                  {m:"a6"}
                ]}
              ]}
            ]}
          ]}
        ]},
        {m:"dxe4",ko:"루빈스타인 변화",n:[
          {m:"Nxe4",n:[
            {m:"Nd7",ko:"블랙번 디펜스",n:[
              {m:"Nf3 Ngf6",n:[
                {m:"Nxf6+ Nxf6",n:[
                  {m:"Bd3"},
                  {m:"c3"},
                  {m:"Be3"}
                ]},
                {m:"Bd3"},
                {m:"Bg5"}
              ]}
            ]},
            {m:"Bd7 Nf3 Bc6",ko:"포트 녹스",n:[
              {m:"Bd3 Nd7",n:[
                {m:"O-O Ngf6"},
                {m:"Qe2"}
              ]}
            ]}
          ]}
        ]}
      ]},
      {m:"Nd2",ko:"타라시",l:["french/tarrasch"],n:[
        {m:"c5",n:[
          {m:"exd5",n:[
            {m:"Qxd5",ko:"치스탸코프 디펜스",n:[
              {m:"Ngf3 cxd4 Bc4",n:[
                {m:"Qd6 O-O Nf6 Nb3 Nc6 Nbxd4",n:[
                  {m:"Nxd4"}
                ]},
                {m:"Qd7"}
              ]},
              {m:"dxc5",n:[
                {m:"Bxc5"},
                {m:"Nf6"},
                {m:"Qxc5"}
              ]}
            ]},
            {m:"exd5",n:[
              {m:"Ngf3",n:[
                {m:"Nc6",n:[
                  {m:"Bb5",n:[
                    {m:"Bd6",n:[
                      {m:"dxc5"},
                      {m:"O-O"}
                    ]},
                    {m:"Qe7+"}
                  ]}
                ]},
                {m:"Nf6 Bb5+ Bd7",n:[
                  {m:"Bxd7+"},
                  {m:"Qe2+"}
                ]}
              ]},
              {m:"Bb5+",n:[
                {m:"Nc6"},
                {m:"Bd7"}
              ]}
            ]}
          ]},
          {m:"Ngf3",ko:"에이버-케레스 변화",n:[
            {m:"cxd4",n:[
              {m:"Nxd4",n:[
                {m:"Nc6",n:[
                  {m:"Bb5 Bd7"},
                  {m:"Nxc6"}
                ]},
                {m:"Nf6",n:[
                  {m:"exd5"},
                  {m:"e5"}
                ]}
              ]},
              {m:"exd5 Qxd5"}
            ]},
            {m:"Nc6",n:[
              {m:"exd5 exd5"},
              {m:"Bb5"}
            ]},
            {m:"Nf6",n:[
              {m:"exd5",n:[
                {m:"exd5"},
                {m:"Nxd5"}
              ]},
              {m:"e5"}
            ]}
          ]}
        ]},
        {m:"Nf6",n:[
          {m:"e5 Nfd7",n:[
            {m:"Bd3 c5 c3 Nc6 Ne2 cxd4",n:[
              {m:"cxd4",n:[
                {m:"f6 exf6",n:[
                  {m:"Nxf6"},
                  {m:"Qxf6"}
                ]}
              ]}
            ]},
            {m:"c3 c5",n:[
              {m:"Bd3"},
              {m:"f4"}
            ]},
            {m:"f4",n:[
              {m:"c5",n:[
                {m:"c3 Nc6 Ndf3",n:[
                  {m:"Qb6"},
                  {m:"cxd4"}
                ]},
                {m:"Ngf3"}
              ]}
            ]}
          ]},
          {m:"Bd3 c5",n:[
            {m:"e5"},
            {m:"c3"}
          ]}
        ]},
        {m:"Be7",ko:"모로제비치 변화",n:[
          {m:"Ngf3 Nf6",n:[
            {m:"e5 Nfd7",n:[
              {m:"Bd3"},
              {m:"c3"}
            ]},
            {m:"Bd3 c5"}
          ]},
          {m:"Bd3 c5 dxc5 Nf6",n:[
            {m:"Qe2"},
            {m:"exd5"}
          ]},
          {m:"e5",n:[
            {m:"c5",n:[
              {m:"c3"},
              {m:"Qg4"}
            ]},
            {m:"Nh6"}
          ]},
          {m:"c3",n:[
            {m:"c5"},
            {m:"dxe4"}
          ]}
        ]},
        {m:"dxe4 Nxe4"},
        {m:"Nc6",ko:"기마르 디펜스",n:[
          {m:"Ngf3 Nf6",n:[
            {m:"e5 Nd7",n:[
              {m:"Be2"},
              {m:"Nb3"},
              {m:"c3"},
              {m:"Bd3"}
            ]}
          ]},
          {m:"c3"}
        ]}
      ]},
      {m:"e5",ko:"어드밴스",n:[
        {m:"c5",l:["french/advance"],n:[
          {m:"c3",n:[
            {m:"Nc6 Nf3",n:[
              {m:"Bd7",ko:"에이버 변화",n:[
                {m:"Be2",n:[
                  {m:"Nge7",n:[
                    {m:"Na3"},
                    {m:"O-O"}
                  ]},
                  {m:"f6"}
                ]},
                {m:"a3",n:[
                  {m:"f6"},
                  {m:"c4"},
                  {m:"Nge7"}
                ]}
              ]},
              {m:"Qb6",n:[
                {m:"a3",n:[
                  {m:"c4 Nbd2"},
                  {m:"Nh6",ko:"르푸티안 변화",n:[
                    {m:"b4"},
                    {m:"Bd3"}
                  ]},
                  {m:"Bd7"}
                ]},
                {m:"Be2",n:[
                  {m:"cxd4"},
                  {m:"Nh6"}
                ]},
                {m:"Bd3",ko:"밀너-배리 갬빗",n:[
                  {m:"cxd4 cxd4",n:[
                    {m:"Bd7"},
                    {m:"Nxd4 Nxd4 Qxd4 Bb5+",l:["learn/trap-advance"]}
                  ]}
                ]}
              ]}
            ]},
            {m:"Qb6 Nf3",n:[
              {m:"Nc6"},
              {m:"Bd7",ko:"웨이드 변화",n:[
                {m:"Be2"},
                {m:"a3"},
                {m:"Bd3"}
              ]}
            ]}
          ]}
        ]}
      ]},
      {m:"exd5",ko:"교환 변화",n:[
        {m:"exd5",l:["french/tatai-korchnoi"],n:[
          {m:"Nf3",n:[
            {m:"Nf6",n:[
              {m:"Bd3",n:[
                {m:"Bd6",n:[
                  {m:"O-O"},
                  {m:"Qe2+"}
                ]},
                {m:"Be7"},
                {m:"c5"}
              ]},
              {m:"c4"}
            ]},
            {m:"Bd6",n:[
              {m:"c4",n:[
                {m:"Nf6"},
                {m:"c6"},
                {m:"dxc4"}
              ]},
              {m:"Bd3"}
            ]},
            {m:"Nc6",n:[
              {m:"Bb5"},
              {m:"Bd3"}
            ]},
            {m:"Bg4"}
          ]},
          {m:"Bd3",n:[
            {m:"Bd6",n:[
              {m:"Ne2"},
              {m:"Nf3"},
              {m:"Qf3"}
            ]},
            {m:"Nc6 c3 Bd6"},
            {m:"c5"},
            {m:"Nf6"}
          ]},
          {m:"c4",ko:"몬테카를로 변화",n:[
            {m:"Nf6",n:[
              {m:"Nc3",n:[
                {m:"Be7"},
                {m:"Bb4"}
              ]},
              {m:"Nf3"}
            ]},
            {m:"Bb4+"}
          ]}
        ]}
      ]}
    ]}
  ]},
  {m:"d3",ko:"킹스 인디언 어택",n:[
    {m:"d5",n:[
      {m:"Nd2",n:[
        {m:"Nf6",n:[
          {m:"Ngf3",n:[
            {m:"b6",n:[
              {m:"c3"},
              {m:"g3"},
              {m:"e5"}
            ]},
            {m:"Nc6",n:[
              {m:"c3"},
              {m:"g3"},
              {m:"Be2"}
            ]},
            {m:"c5 g3 Nc6"},
            {m:"Be7"}
          ]},
          {m:"g3"}
        ]},
        {m:"c5",n:[
          {m:"Ngf3",n:[
            {m:"Nc6 g3",n:[
              {m:"Bd6 Bg2 Nge7"},
              {m:"Nf6 Bg2 Be7 O-O",n:[
                {m:"O-O"},
                {m:"b6"}
              ]},
              {m:"g6 Bg2"}
            ]},
            {m:"Nf6"}
          ]},
          {m:"g3",n:[
            {m:"Nc6"},
            {m:"Bd6"}
          ]}
        ]}
      ]},
      {m:"Qe2",n:[
        {m:"Nf6 Nf3",n:[
          {m:"Be7"},
          {m:"c5"},
          {m:"b6"},
          {m:"Nc6"}
        ]},
        {m:"dxe4 dxe4"},
        {m:"Nc6"},
        {m:"Be7"}
      ]}
    ]},
    {m:"c5",n:[
      {m:"Nf3",n:[
        {m:"Nc6 g3",n:[
          {m:"g6",n:[
            {m:"Bg2 Bg7 O-O Nge7",n:[
              {m:"c3"},
              {m:"Re1"}
            ]},
            {m:"Bg5"}
          ]},
          {m:"d5",n:[
            {m:"Nbd2"},
            {m:"Qe2"}
          ]},
          {m:"Nge7 Bg2"},
          {m:"Nf6"},
          {m:"d6"}
        ]},
        {m:"d5",n:[
          {m:"Nbd2"},
          {m:"Qe2"}
        ]}
      ]},
      {m:"g3",n:[
        {m:"Nc6 Bg2",n:[
          {m:"g6"},
          {m:"d5"},
          {m:"Nf6"}
        ]},
        {m:"d5"}
      ]}
    ]}
  ]},
  {m:"Nf3",n:[
    {m:"d5",n:[
      {m:"Nc3",ko:"투 나이츠",n:[
        {m:"Nf6 e5 Nfd7 d4 c5 dxc5",n:[
          {m:"Nc6"},
          {m:"Bxc5"}
        ]},
        {m:"d4"},
        {m:"dxe4"}
      ]},
      {m:"e5",n:[
        {m:"c5",n:[
          {m:"b4",ko:"윙 갬빗",n:[
            {m:"cxb4"},
            {m:"b6"},
            {m:"c4"},
            {m:"d4"}
          ]},
          {m:"c3"}
        ]},
        {m:"Bd7"}
      ]},
      {m:"exd5 exd5"}
    ]},
    {m:"c5"}
  ]},
  {m:"Qe2",ko:"치고린 변화",n:[
    {m:"c5",n:[
      {m:"Nf3 Nc6",n:[
        {m:"g3",n:[
          {m:"g6 Bg2"},
          {m:"d6"},
          {m:"Nf6"},
          {m:"Nge7"},
          {m:"Be7"}
        ]},
        {m:"c3"}
      ]},
      {m:"g3 Nc6",n:[
        {m:"Nf3"},
        {m:"Bg2"},
        {m:"c3"}
      ]},
      {m:"f4"}
    ]},
    {m:"Be7",n:[
      {m:"Nf3"},
      {m:"g3"},
      {m:"b3"},
      {m:"f4"},
      {m:"d3"}
    ]},
    {m:"e5"},
    {m:"Nc6"},
    {m:"d5"},
    {m:"Nf6"},
    {m:"b6"}
  ]},
  {m:"b3",ko:"호르비츠 어택",n:[
    {m:"d5 Bb2",n:[
      {m:"dxe4"},
      {m:"Nf6"},
      {m:"Nc6"}
    ]},
    {m:"c5"},
    {m:"b6"}
  ]},
  {m:"f4",ko:"라 부르도네 변화",n:[
    {m:"d5 e5 c5"},
    {m:"c5"},
    {m:"b6"}
  ]}
]},
petrov:{m:"e4 e5 Nf3 Nf6",ko:"페트로프",n:[
  {m:"Nxe5",n:[
    {m:"d6",l:["petrov/main"],n:[
      {m:"Nf3 Nxe4",n:[
        {m:"d4",ko:"클래시컬 어택",n:[
          {m:"d5 Bd3",n:[
            {m:"Nc6",ko:"메이슨-쇼월터 변화",n:[
              {m:"O-O Be7",n:[
                {m:"c4",ko:"예니시 변화",n:[
                  {m:"Nb4 Be2",n:[
                    {m:"O-O Nc3",n:[
                      {m:"Bf5"},
                      {m:"Be6"}
                    ]}
                  ]}
                ]},
                {m:"Nbd2",n:[
                  {m:"Nxd2"},
                  {m:"Bf5"},
                  {m:"Nd6"}
                ]},
                {m:"Re1",ko:"치고린 변화",n:[
                  {m:"Bg4"},
                  {m:"Bf5"}
                ]}
              ]}
            ]},
            {m:"Bd6",ko:"마셜 변화",n:[
              {m:"O-O O-O c4 c6",ko:"스탠튼 변화",n:[
                {m:"Re1 Bf5"},
                {m:"Nc3"},
                {m:"Qc2"}
              ]}
            ]},
            {m:"Be7 O-O",n:[
              {m:"Nc6"},
              {m:"O-O"}
            ]}
          ]}
        ]},
        {m:"Nc3",ko:"님조비치 어택",l:["petrov/zapata-anand"],n:[
          {m:"Nxc3 dxc3 Be7",n:[
            {m:"Be3",n:[
              {m:"O-O Qd2 Nd7 O-O-O",n:[
                {m:"Nf6"},
                {m:"c6"}
              ]},
              {m:"Nc6 Qd2 Be6"}
            ]},
            {m:"Bf4",n:[
              {m:"O-O"},
              {m:"Nc6"},
              {m:"Nd7"}
            ]}
          ]},
          {m:"Nf6 d4",n:[
            {m:"Be7",n:[
              {m:"Bd3"},
              {m:"h3"}
            ]},
            {m:"d5"}
          ]}
        ]},
        {m:"Qe2",ko:"코치오 어택",n:[
          {m:"Qe7 d3 Nf6",n:[
            {m:"Bg5",n:[
              {m:"Qxe2+ Bxe2 Be7 Nc3"},
              {m:"Nbd7"}
            ]},
            {m:"Nc3"}
          ]}
        ]}
      ]},
      {m:"Nc4",ko:"파울센 어택",n:[
        {m:"Nxe4",n:[
          {m:"Qe2 Qe7"},
          {m:"Nc3"},
          {m:"d4"}
        ]}
      ]},
      {m:"Nxf7",ko:"코크런 갬빗",n:[
        {m:"Kxf7",n:[
          {m:"d4"},
          {m:"Nc3"}
        ]}
      ]}
    ]},
    {m:"Nxe4",ko:"다미아노 변화",n:[
      {m:"Qe2",n:[
        {m:"Qe7",ko:"홀모프 갬빗",n:[
          {m:"Qxe4 d6 d4"}
        ]},
        {m:"Nf6",l:["learn/trap-petrov"],n:[
          {m:"Nc6+"}
        ]}
      ]}
    ]},
    {m:"Nc6",ko:"스태퍼드 갬빗",n:[
      {m:"Nxc6 dxc6",n:[
        {m:"d3 Bc5",n:[
          {m:"Be2"},
          {m:"Bg5",l:["learn/trap-stafford"]}
        ]},
        {m:"Nc3"},
        {m:"e5"}
      ]}
    ]}
  ]},
  {m:"d4",ko:"모던 어택",n:[
    {m:"Nxe4",l:["petrov/d4"],n:[
      {m:"Bd3",n:[
        {m:"d5",n:[
          {m:"Nxe5",n:[
            {m:"Nd7",n:[
              {m:"Nxd7 Bxd7 O-O",n:[
                {m:"Bd6",n:[
                  {m:"c4 c6"},
                  {m:"Nc3"}
                ]},
                {m:"Qh4"}
              ]},
              {m:"Nc3",n:[
                {m:"Nxe5 dxe5"},
                {m:"Nxc3"}
              ]}
            ]},
            {m:"Bd6 O-O O-O"}
          ]},
          {m:"dxe5",n:[
            {m:"Nc5"},
            {m:"Be7"},
            {m:"Nc6"}
          ]}
        ]},
        {m:"Nc6",n:[
          {m:"Nxe5"},
          {m:"dxe5"},
          {m:"Bxe4"},
          {m:"d5"},
          {m:"O-O"}
        ]}
      ]},
      {m:"dxe5",n:[
        {m:"d5 Nbd2",n:[
          {m:"Nxd2"},
          {m:"Nc5"},
          {m:"Qd7"},
          {m:"Be7"}
        ]},
        {m:"Bc5"}
      ]}
    ]},
    {m:"exd4 e5 Ne4 Qxd4",n:[
      {m:"d5 exd6 Nxd6",n:[
        {m:"Nc3"},
        {m:"Bd3"}
      ]}
    ]}
  ]},
  {m:"Nc3",ko:"쓰리 나이츠",n:[
    {m:"Nc6",ko:"포 나이츠",n:[
      {m:"Bb5",ko:"스패니시 포 나이츠",n:[
        {m:"Bb4",ko:"더블 스패니시",n:[
          {m:"O-O O-O",n:[
            {m:"d3",n:[
              {m:"d6",n:[
                {m:"Bg5",n:[
                  {m:"Bxc3 bxc3",n:[
                    {m:"Qe7"},
                    {m:"h6"}
                  ]},
                  {m:"Ne7"}
                ]},
                {m:"Ne2"}
              ]},
              {m:"Bxc3",n:[
                {m:"bxc3 d6",n:[
                  {m:"Bg5"},
                  {m:"Re1"}
                ]}
              ]}
            ]},
            {m:"Bxc6",ko:"님조비치 변화",n:[
              {m:"dxc6"},
              {m:"bxc6"}
            ]}
          ]}
        ]},
        {m:"Nd4",ko:"루빈스타인 변화",n:[
          {m:"Ba4",n:[
            {m:"c6",n:[
              {m:"Nxe5"},
              {m:"d3"},
              {m:"O-O"}
            ]},
            {m:"Bc5",n:[
              {m:"Nxe5"},
              {m:"d3"},
              {m:"O-O"}
            ]},
            {m:"Nxf3+"}
          ]},
          {m:"Bc4",n:[
            {m:"Bc5",n:[
              {m:"Nxe5"},
              {m:"d3"}
            ]},
            {m:"Nxf3+"},
            {m:"d6"},
            {m:"c6"}
          ]},
          {m:"Nxd4",n:[
            {m:"exd4 e5 dxc3 exf6 Qxf6 dxc3"}
          ]},
          {m:"O-O",n:[
            {m:"Nxb5"},
            {m:"c6"}
          ]}
        ]},
        {m:"Bd6",n:[
          {m:"d3",n:[
            {m:"h6"},
            {m:"a6"},
            {m:"O-O"}
          ]},
          {m:"O-O O-O",n:[
            {m:"d3"},
            {m:"Re1"}
          ]},
          {m:"a3"}
        ]},
        {m:"Bc5",n:[
          {m:"O-O",n:[
            {m:"O-O",n:[
              {m:"Nxe5"},
              {m:"d3"},
              {m:"Bxc6"}
            ]},
            {m:"d6"}
          ]},
          {m:"Nxe5"},
          {m:"d3"}
        ]}
      ]},
      {m:"d4",ko:"스카치 포 나이츠",n:[
        {m:"exd4",n:[
          {m:"Nxd4 Bb4 Nxc6 bxc6 Bd3",n:[
            {m:"d5 exd5",n:[
              {m:"cxd5 O-O O-O",n:[
                {m:"Bg5 c6",n:[
                  {m:"Qf3"},
                  {m:"Na4"}
                ]},
                {m:"h3"}
              ]},
              {m:"O-O O-O"}
            ]},
            {m:"O-O O-O",n:[
              {m:"d5 exd5",n:[
                {m:"cxd5"},
                {m:"Bg4"}
              ]},
              {m:"Re8"}
            ]}
          ]},
          {m:"Nd5",ko:"벨그레이드 갬빗",n:[
            {m:"Be7"},
            {m:"Nb4"},
            {m:"Nxe4"},
            {m:"Nxd5"}
          ]}
        ]},
        {m:"Bb4",n:[
          {m:"Nxe5",n:[
            {m:"Qe7"},
            {m:"Bxc3+"},
            {m:"Nxe4"},
            {m:"O-O"}
          ]},
          {m:"d5"}
        ]}
      ]},
      {m:"g3",ko:"글레크 시스템",n:[
        {m:"Bc5 Bg2 d6",n:[
          {m:"d3",n:[
            {m:"a6",n:[
              {m:"O-O"},
              {m:"Be3"},
              {m:"h3"}
            ]},
            {m:"a5"}
          ]},
          {m:"O-O"}
        ]},
        {m:"d5 exd5 Nxd5 Bg2 Nxc3 bxc3",n:[
          {m:"Bc5"},
          {m:"Bd6"}
        ]},
        {m:"Bb4",n:[
          {m:"Bg2"},
          {m:"d3"}
        ]}
      ]}
    ]},
    {m:"Bb4",n:[
      {m:"Nxe5",n:[
        {m:"O-O",n:[
          {m:"Be2",n:[
            {m:"Re8 Nd3"},
            {m:"d6"}
          ]},
          {m:"Nd3 Bxc3"}
        ]},
        {m:"Qe7"}
      ]},
      {m:"Bc4",n:[
        {m:"O-O"},
        {m:"d6"},
        {m:"Bxc3"},
        {m:"Nc6"}
      ]},
      {m:"d3"}
    ]},
    {m:"d6",n:[
      {m:"d4",n:[
        {m:"Nbd7",n:[
          {m:"Bc4 Be7 O-O O-O",n:[
            {m:"Re1",n:[
              {m:"c6 a4",n:[
                {m:"b6",n:[
                  {m:"d5"},
                  {m:"b3"},
                  {m:"Ba2"}
                ]},
                {m:"a5",n:[
                  {m:"h3"},
                  {m:"b3"},
                  {m:"Ba2"}
                ]}
              ]},
              {m:"a6"}
            ]},
            {m:"a4",n:[
              {m:"c6",n:[
                {m:"Re1"},
                {m:"Ba2"},
                {m:"h3"}
              ]},
              {m:"a5"}
            ]}
          ]}
        ]},
        {m:"exd4",n:[
          {m:"Nxd4 Be7",n:[
            {m:"Be2 O-O O-O",n:[
              {m:"Re8"},
              {m:"c5"}
            ]},
            {m:"g3",n:[
              {m:"O-O Bg2"},
              {m:"d5"},
              {m:"Nc6"}
            ]},
            {m:"Bf4 O-O Qd2",n:[
              {m:"Nc6"},
              {m:"d5"},
              {m:"c6"},
              {m:"a6"}
            ]}
          ]},
          {m:"Qxd4"}
        ]}
      ]},
      {m:"g3"},
      {m:"Bc4"}
    ]}
  ]},
  {m:"d3",n:[
    {m:"Nc6",n:[
      {m:"Be2",n:[
        {m:"d5",n:[
          {m:"Nbd2",n:[
            {m:"Bc5"},
            {m:"Be7"},
            {m:"g6"}
          ]},
          {m:"exd5"}
        ]},
        {m:"g6"},
        {m:"Be7"},
        {m:"Bc5"}
      ]},
      {m:"g3",n:[
        {m:"d5",n:[
          {m:"exd5",n:[
            {m:"Nxd5"},
            {m:"Qxd5"}
          ]},
          {m:"Nbd2"}
        ]},
        {m:"Bc5 Bg2"},
        {m:"g6"}
      ]},
      {m:"c3",n:[
        {m:"d5",n:[
          {m:"Nbd2"},
          {m:"Qc2"}
        ]},
        {m:"Be7"},
        {m:"g6"},
        {m:"d6"}
      ]}
    ]},
    {m:"d6"},
    {m:"d5"}
  ]},
  {m:"Bc4",ko:"이탈리안 변화",n:[
    {m:"Nxe4",n:[
      {m:"Nc3",ko:"보든-키세리츠키 갬빗"},
      {m:"O-O"}
    ]},
    {m:"Nc6"}
  ]}
]},
kid:{m:"d4 Nf6 c4 g6",ko:"킹스 인디언",n:[
  {m:"Nc3",n:[
    {m:"Bg7 e4",n:[
      {m:"d6",l:["kid/main"],n:[
        {m:"Nf3",n:[
          {m:"O-O",n:[
            {m:"Be2",ko:"오소독스",n:[
              {m:"e5",n:[
                {m:"O-O Nc6",ko:"마르델플라타 변화",n:[
                  {m:"d5 Ne7",l:["kid/piket-kasparov"],n:[
                    {m:"b4",ko:"바요넷 어택",n:[
                      {m:"Nh5 Re1",n:[
                        {m:"f5"}
                      ]},
                      {m:"a5",n:[
                        {m:"Ba3"},
                        {m:"bxa5"}
                      ]}
                    ]},
                    {m:"Ne1",n:[
                      {m:"Nd7",n:[
                        {m:"Be3",n:[
                          {m:"f5"}
                        ]},
                        {m:"Nd3"},
                        {m:"f3"}
                      ]}
                    ]},
                    {m:"Nd2",n:[
                      {m:"a5"},
                      {m:"c5"}
                    ]}
                  ]}
                ]},
                {m:"Be3",ko:"글리고리치-타이마노프 시스템",n:[
                  {m:"Ng4 Bg5 f6",n:[
                    {m:"Bh4",n:[
                      {m:"g5"},
                      {m:"Nc6"}
                    ]},
                    {m:"Bc1"}
                  ]},
                  {m:"exd4 Nxd4 Re8"},
                  {m:"Na6"}
                ]},
                {m:"d5",ko:"페트로시안 변화",n:[
                  {m:"a5",ko:"스타인 디펜스",n:[
                    {m:"Bg5",n:[
                      {m:"h6",n:[
                        {m:"Bh4 Na6"},
                        {m:"Be3"}
                      ]},
                      {m:"Na6"}
                    ]}
                  ]},
                  {m:"Na6"}
                ]},
                {m:"dxe5",ko:"교환 변화",n:[
                  {m:"dxe5 Qxd8 Rxd8",l:["kid/trap-e5"],n:[
                    {m:"Bg5",n:[
                      {m:"Re8"},
                      {m:"c6"}
                    ]}
                  ]}
                ]}
              ]}
            ]},
            {m:"h3",n:[
              {m:"e5 d5",n:[
                {m:"a5",n:[
                  {m:"Bg5"},
                  {m:"g4"},
                  {m:"Be3"}
                ]},
                {m:"Nh5",n:[
                  {m:"g3",n:[
                    {m:"f5"},
                    {m:"Na6"},
                    {m:"a5"}
                  ]},
                  {m:"Nh2"}
                ]},
                {m:"Na6",n:[
                  {m:"Bg5"},
                  {m:"Be3"}
                ]}
              ]},
              {m:"Na6",n:[
                {m:"Bg5"},
                {m:"Be3"}
              ]},
              {m:"c5 d5 e6 Bd3",n:[
                {m:"exd5",n:[
                  {m:"exd5"},
                  {m:"cxd5"}
                ]},
                {m:"Na6"}
              ]}
            ]}
          ]}
        ]},
        {m:"Be2",n:[
          {m:"O-O",n:[
            {m:"Nf3",ko:"오소독스"},
            {m:"Bg5",ko:"아베르바흐 변화",n:[
              {m:"c5",n:[
                {m:"d5",n:[
                  {m:"h6",n:[
                    {m:"Bf4"},
                    {m:"Be3"}
                  ]},
                  {m:"e6"},
                  {m:"a6"},
                  {m:"b5"}
                ]},
                {m:"dxc5"}
              ]},
              {m:"Na6",n:[
                {m:"Qd2 e5"},
                {m:"f4"},
                {m:"Nf3"}
              ]},
              {m:"h6",n:[
                {m:"Be3",n:[
                  {m:"e5"},
                  {m:"c5"},
                  {m:"Nbd7"}
                ]}
              ]},
              {m:"Nbd7",ko:"겔러 디펜스",n:[
                {m:"Qd2"}
              ]}
            ]},
            {m:"Be3",ko:"세미 아베르바흐",n:[
              {m:"e5 d5",n:[
                {m:"Na6"},
                {m:"a5"}
              ]},
              {m:"c5",n:[
                {m:"d5"},
                {m:"dxc5"},
                {m:"e5"}
              ]},
              {m:"Na6"},
              {m:"Nc6"}
            ]}
          ]}
        ]},
        {m:"f3",ko:"제미슈",l:["kid/samisch"],n:[
          {m:"O-O",n:[
            {m:"Be3",n:[
              {m:"c5",ko:"제미슈 갬빗",n:[
                {m:"Nge2",n:[
                  {m:"Nc6",n:[
                    {m:"d5 Ne5"},
                    {m:"Qd2"}
                  ]},
                  {m:"Qa5"}
                ]},
                {m:"dxc5 dxc5"},
                {m:"d5"}
              ]},
              {m:"Nc6",ko:"예이츠 디펜스",n:[
                {m:"Nge2 a6",ko:"판노 변화",n:[
                  {m:"Qd2 Rb8",n:[
                    {m:"Rc1"},
                    {m:"Nc1"},
                    {m:"h4"}
                  ]}
                ]},
                {m:"Qd2"}
              ]},
              {m:"e5",ko:"오소독스",n:[
                {m:"d5",n:[
                  {m:"c6"},
                  {m:"Nh5"}
                ]},
                {m:"Nge2 c6"}
              ]},
              {m:"a6",n:[
                {m:"Qd2",n:[
                  {m:"Nbd7"},
                  {m:"Nc6"},
                  {m:"c6"}
                ]},
                {m:"Nge2"},
                {m:"Bd3"}
              ]}
            ]},
            {m:"Bg5",ko:"슈타이너 어택",n:[
              {m:"c5 d5",n:[
                {m:"e6 Qd2"},
                {m:"h6"}
              ]},
              {m:"a6"},
              {m:"Nc6"}
            ]},
            {m:"Nge2",n:[
              {m:"c5",n:[
                {m:"d5 e6 Ng3"},
                {m:"Be3"}
              ]},
              {m:"a6"},
              {m:"Nc6"}
            ]}
          ]}
        ]},
        {m:"h3",ko:"마코고노프 변화",n:[
          {m:"O-O",n:[
            {m:"Be3",ko:"카르포프 시스템",n:[
              {m:"e5 d5",n:[
                {m:"Na6"},
                {m:"a5"}
              ]},
              {m:"c5",n:[
                {m:"Nf3"},
                {m:"d5"}
              ]},
              {m:"Na6"}
            ]},
            {m:"Bg5",n:[
              {m:"c5 d5",n:[
                {m:"e6"},
                {m:"b5"}
              ]},
              {m:"Na6",n:[
                {m:"Bd3"},
                {m:"Nf3"}
              ]},
              {m:"Nbd7"}
            ]},
            {m:"Nf3"}
          ]}
        ]},
        {m:"f4",ko:"포 폰 어택",n:[
          {m:"O-O Nf3",n:[
            {m:"c5",n:[
              {m:"d5",n:[
                {m:"e6",n:[
                  {m:"Be2",n:[
                    {m:"exd5 cxd5"}
                  ]},
                  {m:"dxe6"}
                ]},
                {m:"b5"}
              ]},
              {m:"dxc5"}
            ]},
            {m:"Na6",n:[
              {m:"Bd3"},
              {m:"Be2"},
              {m:"e5"}
            ]}
          ]},
          {m:"c5",n:[
            {m:"d5 O-O Nf3"},
            {m:"dxc5"}
          ]}
        ]},
        {m:"Bd3",n:[
          {m:"O-O Nge2",n:[
            {m:"Nc6 O-O",n:[
              {m:"e5"},
              {m:"Nd7"},
              {m:"Nh5"}
            ]},
            {m:"c5"},
            {m:"e5"}
          ]},
          {m:"e5"},
          {m:"Nc6"}
        ]},
        {m:"Nge2",ko:"크라머 변화",n:[
          {m:"O-O",n:[
            {m:"Ng3",n:[
              {m:"e5 d5"},
              {m:"c5"},
              {m:"h5"}
            ]},
            {m:"f3"}
          ]}
        ]},
        {m:"Bg5",n:[
          {m:"O-O Qd2"},
          {m:"h6"}
        ]}
      ]},
      {m:"O-O",n:[
        {m:"Nf3"},
        {m:"Be2",n:[
          {m:"d6"},
          {m:"c6"}
        ]},
        {m:"Be3",n:[
          {m:"d6",n:[
            {m:"f3"},
            {m:"h3",ko:"카르포프 시스템"}
          ]},
          {m:"c6"}
        ]},
        {m:"f3",n:[
          {m:"d6"},
          {m:"c6"},
          {m:"c5"}
        ]}
      ]}
    ]}
  ]},
  {m:"g3",ko:"피안케토",n:[
    {m:"Bg7 Bg2",n:[
      {m:"O-O",n:[
        {m:"Nc3 d6 Nf3",n:[
          {m:"Nc6",n:[
            {m:"O-O"}
          ]},
          {m:"Nbd7",n:[
            {m:"O-O"}
          ]},
          {m:"c6 O-O"}
        ]},
        {m:"Nf3"}
      ]},
      {m:"d6",n:[
        {m:"Nf3 O-O"},
        {m:"Nc3 O-O"}
      ]}
    ]},
    {m:"c6",n:[
      {m:"Bg2"},
      {m:"Nf3 Bg7"}
    ]},
    {m:"c5",n:[
      {m:"d5",n:[
        {m:"b5"},
        {m:"Bg7"},
        {m:"d6"},
        {m:"e6"}
      ]},
      {m:"Nf3",n:[
        {m:"Bg7",n:[
          {m:"Bg2",n:[
            {m:"cxd4 Nxd4",n:[
              {m:"O-O"},
              {m:"Nc6"}
            ]},
            {m:"O-O",n:[
              {m:"O-O",n:[
                {m:"cxd4 Nxd4 Nc6 Nc3",n:[
                  {m:"Nxd4 Qxd4 d6 Qd3"},
                  {m:"Ng4"},
                  {m:"Qa5"}
                ]},
                {m:"d6"},
                {m:"Nc6"}
              ]},
              {m:"Nc3"},
              {m:"d5"}
            ]},
            {m:"Qa5+",n:[
              {m:"Nc3"},
              {m:"Bd2"},
              {m:"Nbd2"},
              {m:"Qd2"}
            ]}
          ]},
          {m:"d5"},
          {m:"Nc3"}
        ]},
        {m:"cxd4"}
      ]},
      {m:"dxc5"}
    ]}
  ]},
  {m:"Nf3",n:[
    {m:"Bg7",n:[
      {m:"Nc3",n:[
        {m:"O-O",n:[
          {m:"e4 d6"},
          {m:"Bg5",n:[
            {m:"d6 e3",n:[
              {m:"Nbd7",n:[
                {m:"Be2"},
                {m:"Qc2"}
              ]},
              {m:"c5"},
              {m:"c6"},
              {m:"h6"}
            ]},
            {m:"c5",n:[
              {m:"d5",n:[
                {m:"d6"},
                {m:"h6"},
                {m:"b5"}
              ]},
              {m:"e3"}
            ]},
            {m:"h6 Bh4",n:[
              {m:"d6"},
              {m:"c5"}
            ]}
          ]},
          {m:"g3",n:[
            {m:"d6 Bg2"},
            {m:"c5"}
          ]}
        ]},
        {m:"d6",n:[
          {m:"e4"},
          {m:"g3",ko:"피안케토",n:[
            {m:"O-O"}
          ]},
          {m:"Bg5",ko:"스미슬로프 변화",n:[
            {m:"h6 Bh4",n:[
              {m:"g5"},
              {m:"O-O"}
            ]},
            {m:"O-O"},
            {m:"Nbd7"}
          ]}
        ]}
      ]},
      {m:"g3",ko:"피안케토",n:[
        {m:"O-O Bg2",n:[
          {m:"d6",n:[
            {m:"O-O",l:["kid/fianchetto"],n:[
              {m:"Nc6",n:[
                {m:"Nc3",n:[
                  {m:"a6",ko:"판노 변화",n:[
                    {m:"h3",n:[
                      {m:"Rb8"},
                      {m:"Bd7"}
                    ]},
                    {m:"b3 Rb8",n:[
                      {m:"Nd5"},
                      {m:"Bb2"},
                      {m:"d5"}
                    ]},
                    {m:"d5 Na5",n:[
                      {m:"Nd2"},
                      {m:"b3"}
                    ]}
                  ]},
                  {m:"e5",ko:"울만-서보 시스템",n:[
                    {m:"d5",n:[
                      {m:"Ne7"},
                      {m:"Nb8"}
                    ]},
                    {m:"dxe5"}
                  ]},
                  {m:"Bf5",n:[
                    {m:"d5"},
                    {m:"b3"},
                    {m:"Ne1"}
                  ]}
                ]},
                {m:"d5 Na5"}
              ]},
              {m:"Nbd7",n:[
                {m:"Nc3 e5",n:[
                  {m:"e4",n:[
                    {m:"c6",n:[
                      {m:"h3",n:[
                        {m:"Qb6"},
                        {m:"Re8"}
                      ]},
                      {m:"b3"}
                    ]},
                    {m:"exd4 Nxd4",n:[
                      {m:"Re8",n:[
                        {m:"h3"},
                        {m:"Re1"}
                      ]},
                      {m:"Nc5"}
                    ]}
                  ]},
                  {m:"h3",n:[
                    {m:"c6"},
                    {m:"Re8"}
                  ]}
                ]},
                {m:"Qc2 e5 Rd1"}
              ]},
              {m:"c6 Nc3",n:[
                {m:"Qa5",ko:"카발레크 디펜스",n:[
                  {m:"e4",n:[
                    {m:"e5"},
                    {m:"Bg4"}
                  ]},
                  {m:"h3"}
                ]},
                {m:"Bf5",n:[
                  {m:"Ne1"},
                  {m:"Nh4"},
                  {m:"b3"}
                ]},
                {m:"Nbd7"},
                {m:"Qb6"}
              ]}
            ]},
            {m:"Nc3"}
          ]},
          {m:"c6",n:[
            {m:"O-O d6"},
            {m:"Nc3 d6"}
          ]}
        ]},
        {m:"c6",n:[
          {m:"Bg2 O-O"},
          {m:"Nc3"}
        ]}
      ]}
    ]},
    {m:"c5",n:[
      {m:"Nc3",n:[
        {m:"cxd4 Nxd4",n:[
          {m:"Bg7",n:[
            {m:"e4",n:[
              {m:"d6 Be2",n:[
                {m:"O-O"},
                {m:"Nc6"}
              ]},
              {m:"Nc6"},
              {m:"O-O"}
            ]},
            {m:"g3"}
          ]},
          {m:"Nc6",n:[
            {m:"e4",n:[
              {m:"d6 Be2",n:[
                {m:"Nxd4 Qxd4 Bg7",n:[
                  {m:"Be3 O-O Qd2"},
                  {m:"Bg5"},
                  {m:"O-O"}
                ]},
                {m:"Bg7"}
              ]},
              {m:"Nxd4 Qxd4 d6",n:[
                {m:"Be2"},
                {m:"Be3"},
                {m:"Bg5"}
              ]}
            ]},
            {m:"g3"}
          ]}
        ]},
        {m:"Bg7",n:[
          {m:"e4",n:[
            {m:"cxd4 Nxd4"},
            {m:"O-O"},
            {m:"Qa5"}
          ]},
          {m:"d5"},
          {m:"g3"}
        ]}
      ]},
      {m:"d5",n:[
        {m:"b5",n:[
          {m:"cxb5 a6",n:[
            {m:"b6"},
            {m:"bxa6"},
            {m:"Nc3"},
            {m:"e3"}
          ]},
          {m:"Qc2",n:[
            {m:"bxc4"},
            {m:"Bg7"},
            {m:"d6"},
            {m:"b4"},
            {m:"Na6"}
          ]}
        ]},
        {m:"Bg7",n:[
          {m:"Nc3",n:[
            {m:"O-O",n:[
              {m:"e4"},
              {m:"g3"}
            ]},
            {m:"d6"}
          ]},
          {m:"g3"}
        ]},
        {m:"d6"}
      ]},
      {m:"g3"}
    ]}
  ]},
  {m:"f3",n:[
    {m:"Bg7 e4",n:[
      {m:"d6",n:[
        {m:"Nc3",ko:"제미슈"},
        {m:"Ne2"},
        {m:"Be3"}
      ]},
      {m:"O-O",n:[
        {m:"Nc3"},
        {m:"Be3"},
        {m:"Ne2"}
      ]}
    ]},
    {m:"c5 d5",n:[
      {m:"d6",n:[
        {m:"e4",n:[
          {m:"Bg7"},
          {m:"e6"}
        ]},
        {m:"Nc3"}
      ]},
      {m:"Bg7"},
      {m:"e6"},
      {m:"b5"}
    ]},
    {m:"Nc6",n:[
      {m:"d5 Ne5 e4 d6"},
      {m:"Nc3"},
      {m:"e4"}
    ]},
    {m:"e6",n:[
      {m:"e4"},
      {m:"Nc3"}
    ]}
  ]}
]},
grunfeld:{m:"d4 Nf6 c4 g6",ko:"그룬펠드",n:[
  {m:"Nc3",n:[
    {m:"d5",l:["grunfeld-deep/what"],n:[
      {m:"cxd5 Nxd5",ko:"교환 변화",n:[
        {m:"e4 Nxc3 bxc3",l:["grunfeld/main"],n:[
          {m:"Bg7",l:["grunfeld-deep/order","grunfeld-deep/breaks"],n:[
            {m:"Bc4",n:[
              {m:"c5",l:["grunfeld-deep/ne2"],n:[
                {m:"Ne2",n:[
                  {m:"Nc6 Be3 O-O O-O",n:[
                    {m:"Bg4 f3",n:[
                      {m:"Na5",l:["grunfeld-deep/seville"]},
                      {m:"Bd7",l:["grunfeld-deep/so-mvl"]}
                    ]},
                    {m:"b6",l:["grunfeld-deep/b6"],n:[
                      {m:"Rc1",l:["grunfeld-deep/giri-ding"]},
                      {m:"dxc5"},
                      {m:"Qd2"}
                    ]},
                    {m:"Na5",l:["grunfeld-deep/na5","grunfeld-deep/shirov-mvl"]}
                  ]},
                  {m:"O-O",ko:"스파스키 변화",n:[
                    {m:"O-O Nc6 Be3",l:["grunfeld-deep/gelfand-carlsen"],n:[
                      {m:"Bg4"},
                      {m:"Qc7 Rc1"},
                      {m:"b6"}
                    ]},
                    {m:"Be3"}
                  ]}
                ]}
              ]},
              {m:"O-O Ne2",n:[
                {m:"c5",ko:"스파스키 변화"},
                {m:"Nc6"}
              ]}
            ]},
            {m:"Nf3",l:["grunfeld-deep/black-errors"],n:[
              {m:"c5",n:[
                {m:"Rb1",l:["grunfeld-deep/rb1"],n:[
                  {m:"O-O Be2",n:[
                    {m:"cxd4 cxd4 Qa5+",n:[
                      {m:"Bd2 Qxa2 O-O",n:[
                        {m:"Bg4"},
                        {m:"b6",l:["grunfeld-deep/bacrot-ivanchuk"]}
                      ]},
                      {m:"Qd2"}
                    ]},
                    {m:"Nc6 d5",l:["grunfeld-deep/d5"],n:[
                      {m:"Ne5 Nxe5 Bxe5"}
                    ]},
                    {m:"b6 O-O Bb7"}
                  ]}
                ]},
                {m:"Be3",n:[
                  {m:"Qa5 Qd2",n:[
                    {m:"Nc6",l:["grunfeld-deep/be3"],n:[
                      {m:"Rb1 a6"},
                      {m:"Rc1 cxd4",l:["grunfeld-deep/endgame"]}
                    ]},
                    {m:"O-O Rc1",n:[
                      {m:"Rd8",l:["grunfeld-deep/vidit-svidler"]},
                      {m:"Nd7"},
                      {m:"cxd4"}
                    ]}
                  ]},
                  {m:"Bg4 Rc1 Qa5 Qd2 Nc6",l:["grunfeld-deep/karjakin-svidler"]}
                ]},
                {m:"Bb5+",n:[
                  {m:"Nc6",l:["grunfeld-deep/bb5"],n:[
                    {m:"O-O",n:[
                      {m:"O-O"},
                      {m:"cxd4"}
                    ]}
                  ]},
                  {m:"Bd7"},
                  {m:"Nd7"}
                ]},
                {m:"Be2 Nc6",l:["grunfeld-deep/why"]},
                {m:"Bc4 Nc6 Be3",l:["grunfeld-deep/early-bg4"]}
              ]}
            ]},
            {m:"Be3 c5",n:[
              {m:"Qd2",n:[
                {m:"Qa5",n:[
                  {m:"Rc1"},
                  {m:"Rb1"},
                  {m:"Nf3"}
                ]},
                {m:"O-O"},
                {m:"cxd4"}
              ]},
              {m:"Rc1",n:[
                {m:"Qa5"},
                {m:"O-O"}
              ]},
              {m:"Nf3"}
            ]}
          ]}
        ]},
        {m:"Bd2",l:["grunfeld-deep/bd2"],n:[
          {m:"Bg7 e4",n:[
            {m:"Nb6 Be3 O-O",n:[
              {m:"h3",n:[
                {m:"e5"},
                {m:"f5"},
                {m:"Nc6"}
              ]},
              {m:"Be2"},
              {m:"Bb5"}
            ]},
            {m:"Nxc3 Bxc3",n:[
              {m:"O-O",n:[
                {m:"Qd2",n:[
                  {m:"c5"},
                  {m:"Nc6"}
                ]},
                {m:"Nf3"}
              ]},
              {m:"c5"}
            ]}
          ]},
          {m:"Nb6",n:[
            {m:"Nf3 Bg7"},
            {m:"Bg5 Bg7"},
            {m:"e3 Bg7"},
            {m:"Bf4"}
          ]}
        ]},
        {m:"g3 Bg7 Bg2",n:[
          {m:"Nb6",n:[
            {m:"Nf3"},
            {m:"e3"}
          ]},
          {m:"Nxc3 bxc3",n:[
            {m:"c5"},
            {m:"O-O"}
          ]}
        ]},
        {m:"Na4",ko:"나다니안 어택",n:[
          {m:"Bg7 e4 Nb6"},
          {m:"e5"},
          {m:"Nf6"}
        ]}
      ]},
      {m:"Nf3",n:[
        {m:"Bg7",n:[
          {m:"Qb3",ko:"러시안 시스템",l:["grunfeld/russian","grunfeld-deep/qb3"],n:[
            {m:"dxc4 Qxc4 O-O e4",n:[
              {m:"a6",ko:"헝가리안 변화",n:[
                {m:"Be2 b5 Qb3 c5",l:["grunfeld-deep/be2"],n:[
                  {m:"dxc5",n:[
                    {m:"Be6",l:["grunfeld-deep/wojtaszek-grischuk"]},
                    {m:"Bb7"}
                  ]}
                ]},
                {m:"e5",l:["grunfeld-deep/e5"],n:[
                  {m:"b5 Qb3"}
                ]},
                {m:"Qb3 b5 e5 Nfd7",n:[
                  {m:"e6"},
                  {m:"h4 c5",l:["grunfeld-deep/lautier-leko"]},
                  {m:"Be3"}
                ]}
              ]},
              {m:"Na6",ko:"프린스 변화",n:[
                {m:"Be2 c5 d5 e6"}
              ]},
              {m:"Nc6",ko:"번 변화",n:[
                {m:"Be2",n:[
                  {m:"Bg4"},
                  {m:"e5"}
                ]}
              ]},
              {m:"Bg4",ko:"스미슬로프 변화",n:[
                {m:"Be3 Nfd7",n:[
                  {m:"Qb3"},
                  {m:"Rd1"},
                  {m:"O-O-O"}
                ]}
              ]}
            ]}
          ]},
          {m:"cxd5 Nxd5 e4 Nxc3 bxc3"},
          {m:"Bg5",ko:"페트로시안 시스템",l:["grunfeld-deep/bg5"],n:[
            {m:"Ne4",n:[
              {m:"cxd5 Nxg5 Nxg5 e6",n:[
                {m:"Qd2",n:[
                  {m:"exd5 Qe3+"},
                  {m:"h6"}
                ]},
                {m:"Nf3 exd5",n:[
                  {m:"e3"},
                  {m:"b4"}
                ]}
              ]},
              {m:"Bh4",l:["grunfeld-deep/bh4"],n:[
                {m:"Nxc3 bxc3",n:[
                  {m:"dxc4",n:[
                    {m:"Qa4+"},
                    {m:"e3 b5 a4 c6 Be2 a6",l:["grunfeld-deep/sorin-kasparov"]}
                  ]},
                  {m:"c5"}
                ]},
                {m:"c5"}
              ]},
              {m:"Bf4 Nxc3 bxc3",n:[
                {m:"c5",n:[
                  {m:"e3"},
                  {m:"cxd5"}
                ]},
                {m:"dxc4"},
                {m:"O-O"}
              ]},
              {m:"Nxd5",l:["grunfeld-deep/two-knights"]}
            ]},
            {m:"dxc4",n:[
              {m:"e4 c5",n:[
                {m:"d5"},
                {m:"Bxc4"},
                {m:"dxc5"}
              ]},
              {m:"e3",n:[
                {m:"Be6"},
                {m:"c5"}
              ]}
            ]}
          ]},
          {m:"e3",ko:"뷰릴 변화",l:["grunfeld-deep/e3","grunfeld-deep/bareev-kasparov"],n:[
            {m:"O-O",n:[
              {m:"cxd5 Nxd5 Bc4",n:[
                {m:"Nb6 Bb3"},
                {m:"Nxc3 bxc3"}
              ]},
              {m:"Be2",n:[
                {m:"c5",n:[
                  {m:"O-O",n:[
                    {m:"cxd4 exd4"},
                    {m:"dxc4"}
                  ]},
                  {m:"dxc5"}
                ]},
                {m:"dxc4"}
              ]},
              {m:"Qb3",ko:"비엔나 변화",n:[
                {m:"e6",ko:"보트비닉 변화",n:[
                  {m:"Bd2"},
                  {m:"Be2"}
                ]},
                {m:"c6"},
                {m:"dxc4"}
              ]},
              {m:"b4",ko:"마코고노프 변화",n:[
                {m:"b6",n:[
                  {m:"Qb3"},
                  {m:"Ba3"},
                  {m:"Bb2"}
                ]},
                {m:"c6"}
              ]}
            ]}
          ]},
          {m:"Bf4",ko:"헝가리안 어택",n:[
            {m:"O-O",l:["grunfeld/byrne-fischer"],n:[
              {m:"Rc1",l:["grunfeld-deep/bf4-rc1"],n:[
                {m:"dxc4",n:[
                  {m:"e4",n:[
                    {m:"Bg4"},
                    {m:"c5"}
                  ]},
                  {m:"e3",n:[
                    {m:"Be6"},
                    {m:"c5"}
                  ]}
                ]},
                {m:"c5"},
                {m:"c6"}
              ]},
              {m:"e3",n:[
                {m:"c5 dxc5",n:[
                  {m:"Qa5 Rc1 dxc4 Bxc4"},
                  {m:"Ne4",n:[
                    {m:"Rc1"},
                    {m:"Be5"}
                  ]}
                ]}
              ]}
            ]},
            {m:"c5 dxc5 Qa5"}
          ]},
          {m:"Qa4+",ko:"플로어 변화",n:[
            {m:"Bd7 Qb3 dxc4 Qxc4",l:["grunfeld-deep/qa4"],n:[
              {m:"O-O"}
            ]},
            {m:"c6"}
          ]}
        ]}
      ]},
      {m:"Bf4",ko:"브링크만 어택",l:["grunfeld/bf4"],n:[
        {m:"Bg7",n:[
          {m:"e3",l:["grunfeld-deep/bf4"],n:[
            {m:"O-O",ko:"그룬펠드 갬빗",l:["grunfeld/trap-c7"],n:[
              {m:"Rc1",ko:"카파블랑카 변화",n:[
                {m:"Be6",n:[
                  {m:"c5"},
                  {m:"Qb3"},
                  {m:"cxd5"}
                ]},
                {m:"c5 dxc5",n:[
                  {m:"Be6"},
                  {m:"Qa5"}
                ]},
                {m:"c6",n:[
                  {m:"Nf3"},
                  {m:"h3"}
                ]}
              ]},
              {m:"cxd5 Nxd5 Nxd5 Qxd5 Bxc7"},
              {m:"Nf3"}
            ]},
            {m:"c5 dxc5 Qa5",n:[
              {m:"Rc1",n:[
                {m:"dxc4 Bxc4 O-O",n:[
                  {m:"Nf3"},
                  {m:"Ne2"}
                ]},
                {m:"Ne4"}
              ]},
              {m:"Qa4+"},
              {m:"cxd5",l:["grunfeld-deep/a1"]}
            ]},
            {m:"c6",n:[
              {m:"Nf3 O-O",n:[
                {m:"h3"},
                {m:"Be2"},
                {m:"Rc1"},
                {m:"Bd3"}
              ]},
              {m:"h3"}
            ]}
          ]},
          {m:"Rc1",n:[
            {m:"O-O",n:[
              {m:"e3",ko:"카파블랑카 변화"},
              {m:"Nf3"}
            ]},
            {m:"Nh5"},
            {m:"c6"}
          ]},
          {m:"Nf3",ko:"헝가리안 어택"}
        ]}
      ]},
      {m:"h4",ko:"자이체프 갬빗",l:["grunfeld-deep/h4"],n:[
        {m:"c5"},
        {m:"c6"},
        {m:"Bg7"},
        {m:"dxc4"},
        {m:"h5"}
      ]},
      {m:"g4",ko:"기번 갬빗"}
    ]}
  ]},
  {m:"g3",ko:"피안케토",n:[
    {m:"Bg7 Bg2",n:[
      {m:"O-O",n:[
        {m:"Nc3"},
        {m:"Nf3"}
      ]},
      {m:"d5",l:["grunfeld/g3","grunfeld-deep/g3"],n:[
        {m:"cxd5 Nxd5",n:[
          {m:"e4",n:[
            {m:"Nb6 Ne2",n:[
              {m:"c5 d5",n:[
                {m:"e6"},
                {m:"O-O"}
              ]},
              {m:"O-O",n:[
                {m:"O-O"},
                {m:"Nbc3"}
              ]}
            ]},
            {m:"Nb4",n:[
              {m:"d5"},
              {m:"a3"}
            ]}
          ]},
          {m:"Nf3",n:[
            {m:"Nb6",n:[
              {m:"Nc3",n:[
                {m:"Nc6 e3 O-O O-O",n:[
                  {m:"Re8",n:[
                    {m:"Re1",n:[
                      {m:"a5",l:["grunfeld-deep/carlsen-giri"]},
                      {m:"e5"}
                    ]},
                    {m:"d5"}
                  ]},
                  {m:"e5 d5"}
                ]},
                {m:"O-O"}
              ]},
              {m:"O-O Nc6",n:[
                {m:"e3",n:[
                  {m:"O-O"},
                  {m:"e5"}
                ]},
                {m:"Nc3"}
              ]}
            ]},
            {m:"O-O"}
          ]}
        ]},
        {m:"Nf3"}
      ]}
    ]},
    {m:"c6",n:[
      {m:"Bg2 d5",n:[
        {m:"cxd5 cxd5",n:[
          {m:"Nf3 Bg7"},
          {m:"Nc3 Bg7 Nf3"}
        ]},
        {m:"Nf3 Bg7"},
        {m:"Qa4",n:[
          {m:"Bg7 cxd5",n:[
            {m:"Nxd5 Nf3"},
            {m:"O-O"}
          ]},
          {m:"Nfd7",n:[
            {m:"cxd5"},
            {m:"Qc2"}
          ]},
          {m:"dxc4"}
        ]}
      ]},
      {m:"Nf3",n:[
        {m:"Bg7"},
        {m:"d5",n:[
          {m:"Bg2"},
          {m:"b3"},
          {m:"cxd5"},
          {m:"Qb3"}
        ]}
      ]}
    ]},
    {m:"d5",n:[
      {m:"cxd5 Nxd5",n:[
        {m:"Bg2",n:[
          {m:"Bg7"},
          {m:"Nb6"}
        ]},
        {m:"e4"}
      ]},
      {m:"Bg2"}
    ]}
  ]},
  {m:"Nf3",l:["grunfeld-deep/timing"],n:[
    {m:"Bg7",n:[
      {m:"Nc3",n:[
        {m:"O-O",n:[
          {m:"e4"},
          {m:"Bg5 h6 Bh4"},
          {m:"g3 d5",n:[
            {m:"cxd5 Nxd5 Bg2",n:[
              {m:"c5"},
              {m:"Nb6"},
              {m:"Nxc3"},
              {m:"Nc6"}
            ]},
            {m:"Bg2"}
          ]}
        ]},
        {m:"d5"}
      ]},
      {m:"g3",ko:"피안케토",n:[
        {m:"O-O Bg2",n:[
          {m:"d5",n:[
            {m:"cxd5 Nxd5 O-O",n:[
              {m:"Nb6 Nc3 Nc6",n:[
                {m:"e3"},
                {m:"d5 Na5",n:[
                  {m:"e4"},
                  {m:"Qc2"}
                ]}
              ]},
              {m:"Nc6",n:[
                {m:"Nc3 Nb6"},
                {m:"e4 Nb6"}
              ]}
            ]},
            {m:"O-O",n:[
              {m:"dxc4",n:[
                {m:"Na3",n:[
                  {m:"c3 bxc3 c5",n:[
                    {m:"e3 Nc6"},
                    {m:"Ne5"}
                  ]},
                  {m:"Nc6 Nxc4 Be6 b3",n:[
                    {m:"Bd5"},
                    {m:"a5"}
                  ]}
                ]}
              ]},
              {m:"c6"}
            ]}
          ]},
          {m:"c6",n:[
            {m:"O-O d5",n:[
              {m:"cxd5 cxd5",n:[
                {m:"Nc3",n:[
                  {m:"Ne4",n:[
                    {m:"Ne5"},
                    {m:"Nxe4"}
                  ]},
                  {m:"Nc6 Ne5",n:[
                    {m:"e6"},
                    {m:"Bf5"}
                  ]}
                ]},
                {m:"Ne5",n:[
                  {m:"e6"},
                  {m:"Ng4"},
                  {m:"Nc6"}
                ]}
              ]},
              {m:"b3",n:[
                {m:"dxc4 bxc4 c5 Bb2"},
                {m:"Bf5 Bb2"},
                {m:"Ne4"},
                {m:"a5"}
              ]},
              {m:"Qb3",n:[
                {m:"Qb6 Nc3",n:[
                  {m:"Rd8",n:[
                    {m:"Rd1"},
                    {m:"Bd2"},
                    {m:"c5"}
                  ]},
                  {m:"Bf5"}
                ]},
                {m:"dxc4 Qxc4"},
                {m:"a5"}
              ]}
            ]},
            {m:"Nc3 d5",n:[
              {m:"cxd5 cxd5"},
              {m:"Qb3"}
            ]}
          ]}
        ]},
        {m:"d5",n:[
          {m:"cxd5 Nxd5 Bg2"},
          {m:"Bg2",n:[
            {m:"dxc4",n:[
              {m:"Na3",n:[
                {m:"c3 bxc3",n:[
                  {m:"O-O"},
                  {m:"c5"}
                ]},
                {m:"O-O"},
                {m:"c5"}
              ]},
              {m:"Qa4+",n:[
                {m:"Nfd7"},
                {m:"c6"}
              ]},
              {m:"O-O",n:[
                {m:"O-O"},
                {m:"c6"}
              ]}
            ]},
            {m:"c6"},
            {m:"O-O"}
          ]}
        ]},
        {m:"c6",n:[
          {m:"Bg2",n:[
            {m:"d5",n:[
              {m:"O-O",n:[
                {m:"O-O"},
                {m:"dxc4 a4",n:[
                  {m:"Ne4"},
                  {m:"O-O"}
                ]}
              ]},
              {m:"cxd5 cxd5",n:[
                {m:"Nc3",n:[
                  {m:"O-O",n:[
                    {m:"Ne5",n:[
                      {m:"e6",n:[
                        {m:"O-O",n:[
                          {m:"Nfd7",n:[
                            {m:"f4"},
                            {m:"Nf3"}
                          ]}
                        ]},
                        {m:"Bg5"}
                      ]},
                      {m:"Nc6"}
                    ]},
                    {m:"O-O"}
                  ]},
                  {m:"Ne4"}
                ]},
                {m:"O-O O-O"},
                {m:"Ne5",n:[
                  {m:"O-O"},
                  {m:"Ne4"}
                ]}
              ]},
              {m:"Qb3 O-O",n:[
                {m:"O-O"},
                {m:"Nc3"}
              ]}
            ]},
            {m:"O-O"}
          ]},
          {m:"Nc3 d5",n:[
            {m:"Qb3"},
            {m:"cxd5"},
            {m:"Bg2"}
          ]}
        ]}
      ]}
    ]}
  ]},
  {m:"f3",l:["grunfeld-deep/f3"],n:[
    {m:"Bg7 e4 O-O",n:[
      {m:"Nc3 c6",n:[
        {m:"Be3"},
        {m:"Bg5"}
      ]},
      {m:"Be3"},
      {m:"Ne2"}
    ]},
    {m:"d5",ko:"고글리제 어택",n:[
      {m:"cxd5 Nxd5 e4 Nb6 Nc3 Bg7",n:[
        {m:"Be3 O-O Qd2",n:[
          {m:"Nc6 O-O-O",n:[
            {m:"Qd6"},
            {m:"f5"},
            {m:"e5"}
          ]},
          {m:"e5"}
        ]}
      ]}
    ]},
    {m:"e6",n:[
      {m:"e4 d5"},
      {m:"Nc3"}
    ]}
  ]}
]}
};
