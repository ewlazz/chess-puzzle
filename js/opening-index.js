"use strict";
/* 오프닝 목록. 학습 홈의 오프닝 칸(js/eg-learn.js)과 오프닝 페이지의 목차(js/book.js)가 같이 쓴다.
   id: book.html?b= 뒤의 이름(js/opening-books.js), plan과 traps: learn.html?c= 뒤의 레슨 이름,
   deep: 이 오프닝 안에 넣을 심화 레슨(book.html?b= 뒤의 이름). 새 심화 레슨은 여기에 이름을 더하고 book.html에서 파일을 읽으면 된다. */
window.OPENINGS=[
  {t:"백으로 둘 때",list:[
    {id:"italian",ko:"이탈리안",pic:{fen:"8/8/2n5/4p3/2B1P3/5N2/8/8 w - - 0 1",at:"c7",ar:[["c4","f7"]]},plan:"plan-italian",traps:[["opening-traps","초반 함정 피하기"]],deep:["giuoco"]},
    {id:"ruy",ko:"루이 로페즈",pic:{fen:"8/8/2n5/1B2p3/4P3/5N2/8/8 w - - 0 1",at:"b6",ar:[["b5","c6"]]},plan:"plan-ruy",traps:[["trap-noah","노아의 방주"],["trap-fishing","피싱 폴"]],deep:[]},
    {id:"queens",ko:"퀸즈 갬빗",pic:{fen:"8/8/8/3p4/2PP4/8/8/8 w - - 0 1",at:"b6",ar:[["c4","d5"]]},plan:"plan-queens",traps:[["trap-elephant","엘리펀트 함정"],["trap-lasker","라스커 함정"],["trap-englund","잉글룬드 갬빗"]],deep:[]},
    {id:"london",ko:"런던 시스템",pic:{fen:"8/8/8/8/3P1B2/2P1P3/8/8 w - - 0 1",at:"c6"},plan:"plan-london",traps:[["trap-englund","잉글룬드 갬빗"]],deep:[]}
  ]},
  {t:"흑으로 1.e4를 만날 때",list:[
    {id:"sicilian",ko:"시실리안",pic:{fen:"8/8/8/2p5/3PP3/8/8/8 b - - 0 1",at:"b6",ar:[["c5","d4"]]},plan:"plan-sicilian",traps:[["trap-siberian","시베리안 함정"]],deep:["najdorf"]},
    {id:"caro",ko:"카로칸",pic:{fen:"8/8/2p5/3p4/3PP3/8/8/8 b - - 0 1",at:"c7",ar:[["d5","e4"]]},plan:"plan-caro",traps:[["trap-smothered","스머더드 함정"]],deep:[]},
    {id:"french",ko:"프렌치 디펜스",pic:{fen:"8/8/4p3/3p4/3PP3/8/8/8 b - - 0 1",at:"c7",ar:[["d5","e4"]]},plan:"plan-french",traps:[["trap-advance","프렌치 d4 폰 함정"]],deep:[]},
    {id:"petrov",ko:"페트로프",pic:{fen:"8/8/5n2/4p3/4P3/5N2/8/8 b - - 0 1",at:"d6",ar:[["f6","e4"]]},traps:[["trap-petrov","페트로프 함정"],["trap-stafford","스태퍼드 갬빗"]],deep:[]}
  ]},
  {t:"흑으로 1.d4를 만날 때",list:[
    {id:"kid",ko:"킹스 인디언",pic:{fen:"8/6b1/5np1/8/2PP4/8/8/8 b - - 0 1",at:"d7",ar:[["g7","d4"]]},plan:"plan-kid",traps:[],deep:[]},
    {id:"grunfeld",ko:"그룬펠드",pic:{fen:"8/6b1/5np1/3p4/2PP4/8/8/8 b - - 0 1",at:"c7",ar:[["d5","c4"]]},plan:"plan-grunfeld",traps:[],deep:["grunfeld-deep"],
     is:/^(Neo-)?Grunfeld Defense/,at:[[/Russian/,"book.html?b=grunfeld-deep#qb3","러시안 시스템 (5.Qb3)"],[/Exchange/,"book.html?b=grunfeld-deep#order","교환 변화"],[/^Neo-/,"book.html?b=grunfeld-deep#g3","3.g3"],[/Brinckmann/,"book.html?b=grunfeld-deep#bf4","4.Bf4"]]}
  ]}
];
/* 여기에 들어 있는 learn.html 레슨. 내용은 js/opening-plans.js와 js/opening-traps.js가 채운다 */
window.OPENING_LESSONS=[];
