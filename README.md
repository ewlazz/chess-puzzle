# 한 수

체스 퍼즐, 체스닷컴 전적·분석, 엔진 대국 사이트. https://ewlazz.github.io/chess-puzzle/

## 페이지

- **첫 화면** (`index.html`): 체스닷컴 닉네임을 넣으면 약점 리포트로
- **퍼즐** (`puzzle.html`, `?theme=endgame#theme`)
  - 기본 12개(`#p1`~`#p12`), 오늘의 퍼즐, 추천(퍼즐 레이팅), 테마 28종, 러시(3분·5분·생존), 내 실수
  - 추천·테마·러시·오늘은 리체스 공개 퍼즐 API 사용
- **전적** (`stats.html?user=닉네임`)
  - 체스닷컴 프로필·레이팅, 기간(3개월·1년·전체)
  - 리포트(기본 탭): 게임 기록으로 빠른 진단(오프닝·색·시간패·일찍 끝난 패배·연달아 둘 때·시간대) + 엔진 진단(최근 10판: 국면별 정확도·블런더·시간 압박·놓친 기회), 항목마다 연습 바로가기
  - 게임 목록, 통계, 오프닝(레퍼토리 트리·정석 이탈·오프닝별 성적·엔진 점검), 정확도(여러 판 분석), 비교(레이팅·맞대결)
- **분석** (`analysis.html`)
  - PGN·FEN·리체스 링크 붙여넣기, 보드 에디터(`?fen=`)
  - 엔진 라인 3개, 변화수 두기, 수 분류·정확도, 오프닝 이름, 실수 퍼즐로 저장
- **복기 노트** (`note.html?id=...`)
  - 최근 경기, 전적의 복기 단추, PGN·리체스 링크로 시작
  - 수마다 코멘트, 화살표·칸 표시, 직접 둬 본 변화를 저장. 배운 점 한 줄은 노트 목록에 나온다
  - 몇 수부터 몇 수까지를 GIF로 만들고, 읽기에서는 고른 판과 GIF만 넣은 글로 보여 준다
  - 엔진은 꺼진 채로 시작하고, 켜면 수마다 평가와 최선 수, 코멘트를 달지 않은 내 실수가 나온다
  - 이 브라우저에 저장되고 기록 내보내기에 같이 들어간다
- **오프닝** (`opening.html?line=e4,c5`)
  - 한국어 이름(시실리안 디펜스: 나이도르프 바리에이션 등), 한국어·영어·ECO·수순(e4 c5)으로 검색, 갈래별 목록
  - 저장: 수순을 백/흑 레퍼토리로 저장, 메모, PGN 복사, 저장한 수순만 연습
  - 수 통계(리체스 마스터 DB: 판수·승무패·평균 레이팅), 대표 게임, 엔진 평가
  - 연습: 지금 위치부터 상대는 마스터들이 많이 둔 수로 두고, 내가 정석을 벗어나면 알려 줌
- **대국** (`play.html`)
  - Stockfish 레벨 1~10, 시간 제한, 프리무브, 무르기, 끝나면 분석

공통: 체스닷컴식 보드 조작(드래그 판정, 우클릭 화살표·칸 표시, 프리무브), 효과음, 보드 색, 홈 화면 앱 설치.

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 첫 화면 |
| `puzzle.html` | 퍼즐 페이지 (스타일·스크립트 포함) |
| `js/report.js` | 전적의 리포트 탭 |
| `js/lesson-links.js` | 리포트가 찾은 약점에 맞는 레슨 고르기. 엔드게임 종류와 실수마다 레슨을 적은 표 |
| `stats.html`, `js/stats.js` | 전적 |
| `js/openings-tab.js`, `js/batch-tab.js`, `js/compare.js` | 전적의 오프닝·정확도·비교 탭 |
| `analysis.html`, `js/editor.js` | 붙여넣기·에디터 |
| `js/analysis.js` | 분석 화면 (전적·분석·대국에서 공용) |
| `js/games.js` | 체스닷컴·리체스 게임과 PGN을 같은 모양으로 바꾸기 (전적, 분석, 복기 노트) |
| `note.html`, `js/note.js` | 복기 노트 |
| `js/board-image.js` | 판을 PNG와 GIF로 그리기 |
| `play.html`, `js/play.js` | 엔진 대국 |
| `opening.html`, `js/opening.js` | 오프닝 페이지 |
| `js/board-marks.js` | 보드 화살표, 우클릭 표시, 스테일메이트 표시, 레슨 그림. 한 장씩 넘기는 레슨의 내용은 `js/eg-learn.js`의 `STALEMATE`, `EN_PASSANT`, `CASTLING`, `PROMOTION`, `FORK`, `PIN`, `SKEWER`, `DISCOVERED`, `DISCOVERED_CHECK`, `DOUBLE_CHECK`, `WINDMILL`, `DEFENDER`, `DEFLECTION`, `ATTRACTION`, `OVERLOAD`, `INTERFERENCE`, `CLEARANCE`, `XRAY`, `ZWISCHENZUG`, `TRAPPING`, `BACK_RANK`, `SMOTHERED`, `ANASTASIA`, `ARABIAN`, `BODEN`, `DAMIANO`, `GREEK_GIFT`, `ZUGZWANG`, `UNDERPROMOTION`, `PERPETUAL`, `QUEEN_MATE`, `TWO_ROOKS`, `ROOK_MATE`, `TWO_BISHOPS`, `OPERA`, `LEGAL`, `EPAULETTE`, `HOOK`, `GRECO`, `PILLSBURY`, `DOVETAIL`, `SWALLOWTAIL`, `MATE_SAFETY`, `LUFT`, `SCHOLAR`, `FORTRESS`, `SQUARE`, `OPPOSITION`, `OPPOSITION_2`, `KEY_SQUARES`, `KEY_SQUARES_2`, `BREAKTHROUGH`, `BREAKTHROUGH_2`, `TRIANGULATION`, `SHOULDER`, `OUTSIDE_PASSER`, `PROTECTED_PASSER`, `SPARE_TEMPO`, `PAWN_QUIZ`, `LUCENA`, `LUCENA_2`, `LUCENA_3`, `LUCENA_4`, `ROOK_CORNER`, `PHILIDOR`, `PHILIDOR_2`, `PHILIDOR_3`, `LONGSIDE`, `CHECKS_BEHIND`, `FRONTAL`, `VANCURA`. 룩 엔드게임 심화 레슨은 `js/rook-lessons.js` |
| `js/other-endgames.js` | 다른 엔드게임 레슨(퀸 대 폰, 색이 다른 비숍, 맨 끝 줄 폰과 비숍, 좋은 비숍과 나쁜 비숍, 나이트 엔드게임, 비숍 대 나이트, 룩 대 비숍, 룩 대 나이트, 퀸 엔드게임, 퀸 대 룩, 룩과 비숍 대 룩)과 비숍과 나이트로 메이트(`BISHOP_KNIGHT_MATES`)의 내용 |
| `book.html`, `js/book.js` | 오프닝 페이지. 목차, 보드, 해설, 핵심 수 두기 |
| `tree.html`, `js/tree.js` | 오프닝 변화 나무. 고른 자리 아래에 다음 변화가 이어진다 |
| `js/position-panel.js` | 변화 나무 보드 옆의 엔진 평가, 수 통계, 대표 게임 |
| `js/opening-trees.js` | 변화 나무의 내용(이탈리안). 수순, 이름, 이어지는 레슨 |
| `js/review.js` | 레슨 복습(틀린 문제 다시 내기)과 이어서 하기 |
| `js/opening-index.js` | 학습 홈의 오프닝 목록. 오프닝마다 계획, 함정, 심화 레슨을 잇는다 |
| `js/opening-books.js`, `js/najdorf-book.js`, `js/giuoco-book.js`, `js/grunfeld-book.js` | 오프닝별 레슨과 나이도프, 지우코 피아노, 그룬펠드 심화 레슨의 내용 |
| `js/strategy.js` | 전략 레슨(약점, 기물 활동성, 교환 판단, 통과폰, 열린 줄, 예방 수와 굳히기)의 내용. 형식은 `js/eg-learn.js`의 책 레슨과 같고, 학습 홈 칸도 여기서 정한다 |
| `js/opening-lessons.js` | 오프닝 원칙 레슨의 내용. `js/strategy.js`의 목록 앞에 붙는다 |
| `js/pawn-structure.js` | 폰 구조 레슨의 내용. 오프닝 원칙 다음에 붙는다 |
| `js/opening-plans.js` | 오프닝 다음 계획 레슨의 내용(이탈리안 게임, 루이 로페즈, 시실리안, 프렌치 디펜스, 카로칸, 퀸즈 갬빗, 킹스 인디언, 런던 시스템, 그룬펠드). `js/opening-index.js`에 적은 오프닝 안에 들어간다 |
| `js/opening-traps.js` | 오프닝 함정 레슨의 내용. `js/opening-index.js`에 적은 오프닝 안에 들어간다 |
| `js/king-attack.js` | 킹 공격 레슨(중앙에 남은 킹, 폰 스톰, 룩 끌어올리기, 더블 비숍 희생)의 내용. `js/strategy.js` 다음에 불러와서 학습 홈 칸을 하나 더한다 |
| `js/calculation.js` | 수 읽기 레슨(강제 수, 후보 수, 상대의 대답, 두기 전에 확인하기)의 내용. 학습 홈에서는 수비 다음에 놓인다 |
| `js/famous-games.js` | 명국 따라 두기 레슨(모피, 안데르센, 라부르도네, 루빈스타인, 카파블랑카, 님조비치, 피셔의 여덟 판)의 내용 |
| `js/mixed-lessons.js` | 종합 문제 레슨의 내용 |
| `js/openings.js`, `data/openings.json` | 오프닝 이름·정석 판별 |
| `js/theme.js`, `manifest.json`, `sw.js` | 보드 색, 계정, 기록 내보내기·불러오기, 홈 화면 앱 |
| `css/site.css`, `pieces.css` | 공통 스타일, 기물 그림 |
| `engine/` | Stockfish 19 lite (단일 스레드) |

## 퍼즐 추가

`puzzle.html`의 `PUZ` 배열에 추가.

```js
{fen:"6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", sol:["Rd8#"], title:"백랭크 메이트", theme:"메이트", kind:"mate", goal:"1수 메이트", lv:"쉬움"}
```

`sol`은 내 수와 상대 수를 번갈아 SAN으로. `kind`는 `mate` 또는 `win`.

## 출처

- [Chess.com 공개 API](https://www.chess.com/news/view/published-data-api)
- [Lichess API](https://lichess.org/api) (퍼즐, 게임 내보내기, 마스터 오프닝 탐색기)
- [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0)
- [Stockfish.js](https://github.com/nmrugg/stockfish.js) 19 lite (GPLv3, `engine/COPYING.txt`)
- [chess.js](https://github.com/jhlywa/chess.js) 0.10.3 (BSD-2-Clause)
- 기물 그림: cburnett (CC BY-SA 3.0)
- 효과음 (`sounds/`)
