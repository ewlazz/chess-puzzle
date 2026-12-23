"use strict";
/* 오프닝 변화 나무(tree.html). 가지 하나에 m: 앞 갈림길부터 이어지는 수순, ko: 변화 이름(없으면 수만 보인다),
   l: "자세히 보기"가 여는 레슨("책 이름/레슨 이름", learn.html 레슨은 "learn/레슨 이름"), n: 다음 갈림길.
   형제 가지는 대체로 많이 두는 순서로 적는다. 수는 모두 Stockfish와 Lichess 마스터 대국으로 확인했다.
   새 나무를 더하면 js/opening-index.js의 그 오프닝에 tree:true도 적는다. */
window.TREES={
italian:{
  m:"e4 e5 Nf3 Nc6 Bc4",ko:"이탈리안",
  n:[
    {m:"Bc5",ko:"지우코 피아노",l:["giuoco/what"],n:[
      {m:"c3",n:[
        {m:"Nf6",l:["giuoco/order"],n:[
          {m:"d3",ko:"지우코 피아니시모",l:["giuoco/why-d3"],n:[
            {m:"d6 O-O O-O",ko:"천천히 두기",l:["giuoco/setup","giuoco/when-d4","giuoco/trade-e6","giuoco/queenside","giuoco/d5-ready"]},
            {m:"O-O O-O d5",ko:"캐슬링하고 d5",l:["giuoco/d5-castled","giuoco/giri-hari"]},
            {m:"d5",ko:"캐슬링 전에 d5",l:["giuoco/d5-early"]}
          ]},
          {m:"d4 exd4",ko:"빠른 d4",l:["giuoco/why-d3"],n:[
            {m:"e5 d5",l:["giuoco/e5-d5","giuoco/e5-wrong","giuoco/so-carlsen"]},
            {m:"cxd4 Bb4+",l:["italian/giuoco"],n:[
              {m:"Bd2",l:["giuoco/d4-bd2"]},
              {m:"Nc3",ko:"그레코 어택",l:["giuoco/d4-nc3"]},
              {m:"Kf1",ko:"크라쿠프 변화"}
            ]}
          ]},
          {m:"b4",ko:"버드 어택"}
        ]},
        {m:"Qe7",l:["giuoco/qe7"]},
        {m:"d6",l:["giuoco/d6"]},
        {m:"Bb6",l:["giuoco/bb6"]},
        {m:"Qf6",l:["giuoco/bb6"]}
      ]},
      {m:"O-O Nf6",n:[
        {m:"d3",l:["giuoco/ding"]},
        {m:"d4",ko:"이탈리안 갬빗"}
      ]},
      {m:"d3"},
      {m:"b4",ko:"에반스 갬빗",l:["italian/kasparov-anand"],n:[
        {m:"Bxb4 c3",ko:"에반스 갬빗 수락",n:[
          {m:"Ba5"},
          {m:"Be7",l:["italian/kasparov-anand"]},
          {m:"Bd6",ko:"스톤웨어 디펜스"},
          {m:"Bc5"}
        ]},
        {m:"Bb6",ko:"에반스 갬빗 거절"}
      ]},
      {m:"Nc3 Nf6",ko:"이탈리안 포 나이츠"},
      {m:"Bxf7+",ko:"제롬 갬빗"}
    ]},
    {m:"Nf6",ko:"투 나이츠 디펜스",l:["italian/two-knights"],n:[
      {m:"d3",n:[
        {m:"Bc5",l:["giuoco/order"]},
        {m:"Be7"},
        {m:"h6"}
      ]},
      {m:"Ng5",ko:"나이트 어택",l:["italian/two-knights","learn/opening-traps"],n:[
        {m:"d5 exd5",n:[
          {m:"Na5 Bb5+ c6 dxc6 bxc6",ko:"폴레리오 디펜스",l:["italian/two-knights"],n:[
            {m:"Bd3",l:["italian/two-knights"]},
            {m:"Be2"},
            {m:"Qf3"}
          ]},
          {m:"Nxd5",ko:"d5 되잡기",l:["learn/opening-traps"],n:[
            {m:"Nxf7 Kxf7 Qf3+",ko:"프라이드 리버",l:["learn/opening-traps"]},
            {m:"d4",ko:"롤리 어택"}
          ]},
          {m:"b5",ko:"울베스타드 변화"},
          {m:"Nd4",ko:"프리츠 변화"}
        ]},
        {m:"Bc5",ko:"트랙슬러 카운터어택",n:[
          {m:"Bxf7+"},
          {m:"Nxf7 Bxf2+"}
        ]}
      ]},
      {m:"d4 exd4",n:[
        {m:"e5 d5",ko:"모던 어택"},
        {m:"O-O Nxe4 Re1"},
        {m:"O-O Bc5 e5",ko:"막스 랑게 어택"}
      ]},
      {m:"Nc3 Nxe4",ko:"포크 트릭"}
    ]},
    {m:"Be7",ko:"헝가리안 디펜스"},
    {m:"d6",ko:"파리 디펜스"},
    {m:"h6",ko:"안티 프라이드 리버"},
    {m:"f5",ko:"루소 갬빗"},
    {m:"Nd4",ko:"블랙번 실링 갬빗",l:["learn/opening-traps"]}
  ]
}
};
