"use strict";
/* 오프닝 목록. 학습 홈의 오프닝 칸(js/eg-learn.js)과 오프닝 페이지의 목차(js/book.js)가 같이 쓴다.
   id: book.html?b= 뒤의 이름(js/opening-books.js), plan과 traps: learn.html?c= 뒤의 레슨 이름,
   is, at: 전적 리포트가 레슨을 찾을 때 쓴다(js/lesson-links.js). 영어 이름에서 콜론, 아포스트로피, 발음 기호를 뺀 글자와 맞춰 본다.
   is는 이 오프닝의 이름, at은 변화마다 [이름, 주소, 버튼 글자]. 칸의 side는 그 오프닝을 두는 색이다.
   tree: 변화 나무가 있으면 true. 학습 홈에서 tree.html로 먼저 열린다(내용은 js/opening-trees.js).
   deep: 이 오프닝 안에 넣을 심화 레슨(book.html?b= 뒤의 이름). 새 심화 레슨은 여기에 이름을 더하고 book.html에서 파일을 읽으면 된다. */
window.OPENINGS=[
  {t:"백으로 둘 때",side:"w",list:[
    {id:"italian",ko:"이탈리안",tree:true,pic:{fen:"8/8/2n5/4p3/2B1P3/5N2/8/8 w - - 0 1",at:"c7",ar:[["c4","f7"]]},plan:"plan-italian",traps:[["opening-traps","초반 함정 피하기"]],deep:["giuoco"],
     is:/^Italian Game/,at:[[/Giuoco Pian/,"book.html?b=giuoco","지우코 피아노"],[/Two Knights/,"book.html?b=italian#two-knights","투 나이츠 디펜스"]]},
    {id:"ruy",ko:"루이 로페즈",tree:true,pic:{fen:"8/8/2n5/1B2p3/4P3/5N2/8/8 w - - 0 1",at:"b6",ar:[["b5","c6"]]},plan:"plan-ruy",traps:[["trap-noah","노아의 방주"],["trap-fishing","피싱 폴"]],deep:[],
     is:/^Ruy Lopez/,at:[[/Berlin/,"book.html?b=ruy#berlin","베를린 디펜스"],[/Marshall/,"book.html?b=ruy#marshall","마셜 어택"]]},
    {id:"queens",ko:"퀸즈 갬빗",tree:true,pic:{fen:"8/8/8/3p4/2PP4/8/8/8 w - - 0 1",at:"b6",ar:[["c4","d5"]]},plan:"plan-queens",traps:[["trap-elephant","엘리펀트 함정"],["trap-lasker","라스커 함정"],["trap-englund","잉글룬드 갬빗"]],deep:[],
     is:/^(Queens Gambit|Slav Defense|Semi-Slav Defense)/,at:[[/^Slav Defense/,"book.html?b=queens#slav","슬라브 디펜스"],[/Accepted/,"book.html?b=queens#accepted","퀸즈 갬빗 수락"],[/Albin/,"learn.html?c=trap-lasker","라스커 함정"]]},
    {id:"london",ko:"런던 시스템",tree:true,pic:{fen:"8/8/8/8/3P1B2/2P1P3/8/8 w - - 0 1",at:"c6"},plan:"plan-london",traps:[["trap-englund","잉글룬드 갬빗"]],deep:[],
     is:/^(.*London System|Englund Gambit)/,at:[[/^Englund/,"learn.html?c=trap-englund","잉글룬드 갬빗"]]}
  ]},
  {t:"흑으로 1.e4를 만날 때",side:"b",list:[
    {id:"sicilian",ko:"시실리안",tree:true,pic:{fen:"8/8/8/2p5/3PP3/8/8/8 b - - 0 1",at:"b6",ar:[["c5","d4"]]},plan:"plan-sicilian",traps:[["trap-siberian","시베리안 함정"]],deep:["najdorf"],
     is:/^Sicilian Defense/,at:[[/Najdorf/,"book.html?b=najdorf","나이도프"],[/Defense Dragon/,"book.html?b=sicilian#dragon","드래곤"],[/Alapin/,"book.html?b=sicilian#alapin","알라핀 (2.c3)"],[/Smith-Morra/,"learn.html?c=trap-siberian","시베리안 함정"]]},
    {id:"caro",ko:"카로칸",tree:true,pic:{fen:"8/8/2p5/3p4/3PP3/8/8/8 b - - 0 1",at:"c7",ar:[["d5","e4"]]},plan:"plan-caro",traps:[["trap-smothered","스머더드 함정"]],deep:[],
     is:/^Caro-Kann Defense/,at:[[/Advance/,"book.html?b=caro#advance","어드밴스 (3.e5)"],[/Panov/,"book.html?b=caro#panov","파노프 (4.c4)"]]},
    {id:"french",ko:"프렌치 디펜스",tree:true,pic:{fen:"8/8/4p3/3p4/3PP3/8/8/8 b - - 0 1",at:"c7",ar:[["d5","e4"]]},plan:"plan-french",traps:[["trap-advance","프렌치 d4 폰 함정"]],deep:[],
     is:/^French Defense/,at:[[/Advance/,"book.html?b=french#advance","어드밴스 (3.e5)"],[/Tarrasch/,"book.html?b=french#tarrasch","타라시 (3.Nd2)"]]},
    {id:"petrov",ko:"페트로프",tree:true,pic:{fen:"8/8/5n2/4p3/4P3/5N2/8/8 b - - 0 1",at:"d6",ar:[["f6","e4"]]},traps:[["trap-petrov","페트로프 함정"],["trap-stafford","스태퍼드 갬빗"]],deep:[],
     is:/^Petrovs Defense/,at:[[/Stafford/,"learn.html?c=trap-stafford","스태퍼드 갬빗"]]}
  ]},
  {t:"흑으로 1.d4를 만날 때",side:"b",list:[
    {id:"kid",ko:"킹스 인디언",tree:true,pic:{fen:"8/6b1/5np1/8/2PP4/8/8/8 b - - 0 1",at:"d7",ar:[["g7","d4"]]},plan:"plan-kid",traps:[],deep:[],
     is:/^Kings Indian Defense/,at:[[/Samisch/,"book.html?b=kid#samisch","제미슈 (5.f3)"],[/Fianchetto/,"book.html?b=kid#fianchetto","피안케토 (g3)"]]},
    {id:"grunfeld",ko:"그룬펠드",tree:true,pic:{fen:"8/6b1/5np1/3p4/2PP4/8/8/8 b - - 0 1",at:"c7",ar:[["d5","c4"]]},plan:"plan-grunfeld",traps:[],deep:["grunfeld-deep"],
     is:/^(Neo-)?Grunfeld Defense/,at:[[/Russian/,"book.html?b=grunfeld-deep#qb3","러시안 시스템 (5.Qb3)"],[/Exchange/,"book.html?b=grunfeld-deep#order","교환 변화"],[/^Neo-/,"book.html?b=grunfeld-deep#g3","3.g3"],[/Brinckmann/,"book.html?b=grunfeld-deep#bf4","4.Bf4"]]}
  ]}
];
/* 여기에 들어 있는 learn.html 레슨. 내용은 js/opening-plans.js와 js/opening-traps.js가 채운다 */
window.OPENING_LESSONS=[];
