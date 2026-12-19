/* 확인한 영상과 제작자 공개 정보. 시각은 영상 설명의 챕터를 기준으로 한다. */
(() => {
  const korea = { name: "Chesscom Korea", lang: "한국어", detail: "구독자 1천 명 이상" };
  const gotham = { name: "Levy Rozman · GothamChess", lang: "영어", detail: "IM" };
  const smirnov = { name: "Igor Smirnov · Remote Chess Academy", lang: "영어", detail: "GM" };
  const astaneh = { name: "Alex Astaneh · Chessfactor", lang: "영어", detail: "IM" };
  const freak = { name: "체스프릭 김창훈", lang: "한국어", detail: "CM · 구독자 1천 명 이상" };
  const naroditsky = { name: "Daniel Naroditsky", lang: "영어", detail: "GM" };
  const finegold = { name: "Ben Finegold", lang: "영어", detail: "GM" };
  const rosen = { name: "Eric Rosen", lang: "영어", detail: "IM" };
  const video = (id, author, title, time = 0) => ({ id, author, title, time });
  const alapin = (title, time) => video("LEePJCRAT7c", korea, title, time);
  const greco = (title, time) => video("Hdj3Xvl-d-A", astaneh, title, time);
  const alapinTheory = video("VxV8l3x7hOg", gotham, "알라핀 백 레퍼토리", 36);
  const najdorf = "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6";
  const dragon = "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6";
  const grecoMoves = "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O";
  const d5Videos = [alapin("알라핀 · 2…d5", 627), video("Uw6iaUxzFw0", smirnov, "알라핀 · 2…d5에 대한 백의 대응", 621)];
  const nf6Videos = [alapin("알라핀 · 2…Nf6", 1265), video("WisFv1fkRy4", smirnov, "알라핀 · 2…Nf6에서 백의 공격", 52)];
  const accepted = "d4 d5 c4 dxc4";
  const italian = "e4 e5 Nf3 Nc6 Bc4";
  const evans = `${italian} Bc5 b4`;
  const pianissimo = video("9Q2oa73y5PU", astaneh, "지우코 피아니시모");
  const grecoModern = video("iELaS3EybAE", astaneh, "그레코 갬빗 · 모던 라인 6.e5");
  const berlin = "e4 e5 Nf3 Nc6 Bb5 Nf6";
  const lopez = "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7";
  const caro = "e4 c6 d4 d5";
  const caroIntro = (title, time) => video("JASThoSmImw", astaneh, title, time);
  const caroAdvance = (title, time) => video("kRmwIRYnm8A", astaneh, title, time);
  const sicilianE6 = "e4 c5 Nf3 e6 d4 cxd4 Nxd4";
  const e6Chapter = (title, time) => video("lbyN_sIXfk4", korea, title, time);
  const lessons = [
    ["e4 c5 c3", [alapin("알라핀 기본 개요", 488), alapinTheory, video("kWk-UW7GdnY", naroditsky, "알라핀 대표 경기 복기", 1020)]],
    ["e4 c5 c3 d5", d5Videos],
    ["e4 c5 c3 Nf6", nf6Videos],
    ["e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3", [video("VxV8l3x7hOg", gotham, "알라핀 · Nf3와 Bc4 전개", 36)]],
    ["e4 c5 Nf3 d6 c3", [alapin("지연된 알라핀", 1968)]],
    ["e4 c5 Nf3 Nc6 c3", [alapin("지연된 알라핀", 1968)]],
    ["e4 c5 Nf3 e6 c3", [alapin("지연된 알라핀", 1968)]],
    [najdorf, [video("-U641KNVN3Q", korea, "시실리안 나이돌프 개요")]],
    ...[["Be2", 611], ["Bg5", 922], ["Be3", 1512]].map(([move, time]) => [
      `${najdorf} ${move}`, [video("-U641KNVN3Q", korea, `나이돌프 · 6.${move}`, time)]
    ]),
    [dragon, [video("PBUWaZAlkhs", korea, "시실리안 드래건 개요", 222)]],
    [`${dragon} Be3 Bg7 f3 O-O Qd2`, [video("PBUWaZAlkhs", korea, "드래건 · 유고슬라브 어택", 717)]],
    ["e4 c5 Nf3 Nc6 Bb5", [video("WN0Fa8WLh5E", korea, "시실리안 로쏠리모", 1460)]],
    ["e4 c5 Nf3 d6 Bb5+", [video("WN0Fa8WLh5E", korea, "시실리안 모스크바 개요")]],
    ["e4 c5 Nf3 d6 Bb5+ Bd7", [video("WN0Fa8WLh5E", korea, "모스크바 · 3…Bd7", 300)]],
    ["e4 c5 Nf3 d6 Bb5+ Nd7", [video("WN0Fa8WLh5E", korea, "모스크바 · 3…Nd7", 664)]],
    ["e4 c5 Nf3 d6 Bb5+ Nc6", [video("WN0Fa8WLh5E", korea, "모스크바 · 3…Nc6", 1037)]],
    ["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5", [video("56VCryPIz9M", korea, "시실리안 스베시니코프", 605)]],
    ["e4 c5 Nc3", [video("iTkgqHWHNPk", korea, "클로즈드 시실리안의 기본 아이디어")]],
    ["e4 c5 Nf3 e6", [e6Chapter("시실리안 · 2…e6 개요", 0)]],
    [`${sicilianE6} Nc6`, [e6Chapter("시실리안 · 타이마노프", 1901)]],
    [`${sicilianE6} a6`, [e6Chapter("시실리안 · 칸", 2532)]],
    [`${sicilianE6} Nf6 Nc3 Nc6`, [e6Chapter("시실리안 · 포 나이츠", 1429)]],
    ["e4 e5 Nf3 Nc6 Bb5", [video("-P7V3wcU3ew", korea, "루이 로페즈 기본 개요")]],
    [berlin, [video("-P7V3wcU3ew", korea, "루이 로페즈 · 베를린 디펜스", 682)]],
    [`${berlin} d3`, [video("-P7V3wcU3ew", korea, "안티 베를린 · 4.d3", 1858)]],
    [`${berlin} O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8`, [video("-P7V3wcU3ew", korea, "베를린 장벽 · 퀸 교환", 1124)]],
    ["e4 e5 Nf3 Nc6 Bb5 f5", [video("qvIY6E_FoZo", korea, "루이 로페즈 · 슐리먼 디펜스", 82)]],
    ["e4 e5 Nf3 Nc6 Bb5 a6 Bxc6", [video("qvIY6E_FoZo", korea, "루이 로페즈 · 익스체인지", 1706)]],
    [`${lopez} Re1 b5 Bb3 d6`, [video("Hu-DNXUBpeg", korea, "루이 로페즈 · 클로즈드 변형")]],
    [`${lopez} Re1 b5 Bb3 O-O c3 d5`, [video("0pech9PawI0", korea, "루이 로페즈 · 마샬 어택")]],
    [italian, [video("3w9-KWUL7k4", astaneh, "이탈리안 게임 기본 개요")]],
    [`${italian} Bc5`, [video("8zSvvxJemdM", freak, "지우코 피아노 기본 아이디어")]],
    [`${italian} Bc5 d3`, [pianissimo]],
    [`${italian} Bc5 c3 Nf6 d3`, [pianissimo]],
    [`${italian} Bc5 c3 Nf6 d4 exd4 e5`, [grecoModern]],
    [evans, [video("3w9-KWUL7k4", astaneh, "에반스 갬빗 개요", 301)]],
    [`${evans} Bxb4`, [video("ARVXLz8jyTk", astaneh, "에반스 갬빗 수락")]],
    [`${evans} Bb6`, [video("oOCsG4ZODSo", astaneh, "에반스 갬빗 거절")]],
    [`${italian} Nf6 Ng5 d5 exd5 Nxd5 Nxf7`, [video("hLFSufXxtuI", gotham, "프라이드 리버 어택", 24)]],
    [grecoMoves, [greco("그레코 갬빗 · 7.Nc3부터", 552)]],
    [`${grecoMoves} Nxc3`, [greco("그레코 갬빗 · 8…Nxc3", 604)]],
    [`${grecoMoves} Nxc3 bxc3 Bxc3 Qb3`, [greco("그레코 갬빗 · 10.Qb3", 645)]],
    [`${grecoMoves} Bxc3`, [greco("그레코 갬빗 · 8…Bxc3", 895)]],
    [`${grecoMoves} Bxc3 bxc3`, [greco("그레코 갬빗 · 9.bxc3", 900)]],
    [`${grecoMoves} Bxc3 d5`, [greco("묄러 공격 · 9.d5", 1000)]],
    [`${grecoMoves} Bxc3 d5 Bf6`, [greco("묄러 공격 · 9…Bf6", 1035)]],
    [accepted, [video("FrO1ox-IBcA", korea, "퀸스 갬빗 수락 개요")]],
    ...[["e3", 474], ["e4", 739], ["Nf3", 1189]].map(([move, time]) => [
      `${accepted} ${move}`, [video("FrO1ox-IBcA", korea, `퀸스 갬빗 수락 · 3.${move}`, time)]
    ]),
    ["d4 d5 c4 e6", [video("4txSzaRy7R4", korea, "퀸스 갬빗 거절 개요")]],
    ["d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5", [video("-fu-kq3HNso", korea, "퀸스 갬빗 거절 · 익스체인지", 52)]],
    ["d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4", [video("vaRc0lKXNbU", korea, "퀸스 갬빗 거절 · Bf4")]],
    ["d4 d5 c4 c6", [video("WmCImz1fv5s", naroditsky, "슬라브 디펜스 실전 해설")]],
    ["d4 d5 Bf4", [video("49H728S_VjM", gotham, "런던 시스템 기본 배치")]],
    ["d4 Nf6 c4 e6 Nc3 Bb4", [video("pBpEFAz5Afw", gotham, "님조 인디언 디펜스", 32)]],
    ["d4 Nf6 c4 e6 Nf3 b6", [video("xttTZuKnVhE", korea, "퀸스 인디언 디펜스")]],
    ["d4 Nf6 c4 e6 g3", [video("nMuvv1HksL4", gotham, "카탈란 오프닝 기본 배치")]],
    ["d4 f5", [video("ogmGNIk6W7I", gotham, "더치 디펜스 기본 배치")]],
    ["c4", [video("va0s92praEM", gotham, "잉글리시 오프닝 개요")]],
    ["e4 Nf6", [video("1guvTZQQUno", korea, "알레힌 디펜스 개요")]],
    ["e4 e6", [video("5pec-u6PSvA", gotham, "프렌치 디펜스 개요")]],
    ["e4 e6 d4 d5 Nc3 dxe4", [video("tWGrKGoNNEA", naroditsky, "프렌치 루빈스타인 실전 분석", 1874)]],
    ["e4 e6 d4 d5 Nd2 dxe4", [video("tWGrKGoNNEA", naroditsky, "프렌치 루빈스타인 실전 분석", 1874)]],
    ["e4 c6", [caroIntro("카로칸 변형 개요", 0), video("rmbU97iftC8", gotham, "10분 카로칸 입문")]],
    [`${caro} Nc3 dxe4 Nxe4 Bf5`, [caroIntro("카로칸 · 클래시컬", 164)]],
    [`${caro} e5`, [caroAdvance("카로칸 · 어드밴스", 0)]],
    ...[["h4", "탈", 175], ["Nc3", "판데르빌", 460], ["Nf3", "쇼트", 1016]].map(([move, title, time]) => [
      `${caro} e5 Bf5 ${move}`, [caroAdvance(`카로칸 · ${title} 4.${move}`, time)]
    ]),
    [`${caro} exd5 cxd5`, [caroIntro("카로칸 · 익스체인지", 220)]],
    [`${caro} exd5 cxd5 c4`, [caroIntro("카로칸 · 파노프 어택", 435), video("srNXYAsaX7I", naroditsky, "파노프 어택 실전 분석", 827)]],
    [`${caro} f3`, [caroIntro("카로칸 · 판타지", 263), video("k4T6TJGOSA0", naroditsky, "판타지 변형 실전 분석", 1805)]],
    ["e4 c6 Nc3 d5 Nf3", [caroIntro("카로칸 · 투 나이츠", 284)]],
    ["e4 c6 d3", [caroIntro("카로칸 · 브라이어", 333)]],
    ["e4 c6 c4", [caroIntro("카로칸 · 가속 파노프", 382)]],
    ["e4 d5 exd5 Qxd5", [video("Up9c5bbMJvE", gotham, "스칸디나비안 · 2…Qxd5", 21)]],
    ["e4 e5 Nf3 Nc6 d4", [video("akKC0-LV29E", finegold, "스카치 게임과 대표 실전")]],
    ["e4 e5 Nc3 Nf6 f4", [video("JVxENCPcCjU", gotham, "비엔나 갬빗", 45)]],
    ["e4 e5 Nc3 Nc6 Bc4", [video("JVxENCPcCjU", gotham, "비엔나 게임 · 3.Bc4", 820)]],
    ["e4 e5 Nf3 Nf6 Nxe5 Nc6", [video("nH_fiqlLp2U", rosen, "스태퍼드 갬빗")]]
  ];

  const byPosition = new Map(lessons);
  // 연속해서 표시하는 범위도 검토한 수순으로 명시한다. 이후 수나 다른 갈래에는 상속하지 않는다.
  function cover(line, fromPly, videos) {
    const moves = line.split(" ");
    for (let ply = fromPly; ply <= moves.length; ply++) {
      const key = moves.slice(0, ply).join(" ");
      if (!byPosition.has(key)) byPosition.set(key, videos);
    }
  }
  cover("e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3", 4, d5Videos);
  cover("e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4", 4, nf6Videos);
  cover(`${grecoMoves} Bxc3 bxc3 d5 Bd3 O-O Qc2 Re8 Re1 Bf5`, 17, [greco("그레코 갬빗 · 9.bxc3", 900)]);
  cover(`${grecoMoves} Bxc3 d5 Bf6 Re1 Ne7 Rxe4 d6 Bg5 Bxg5 Nxg5 O-O`, 18, [greco("묄러 공격 · 9…Bf6", 1035)]);
  cover(`${grecoMoves} Nxc3 bxc3 Bxc3`, 16, [greco("그레코 갬빗 · 8…Nxc3", 604)]);

  window.openingVideoLessons = moves => byPosition.get(moves.join(" ")) || [];
})();
