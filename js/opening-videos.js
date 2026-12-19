/* 확인한 영상과 제작자 공개 정보. 시각은 영상 설명의 챕터를 기준으로 한다. */
(() => {
  const korea = { name: "Chesscom Korea", lang: "한국어", detail: "구독자 1천 명 이상" };
  const gotham = { name: "Levy Rozman · GothamChess", lang: "영어", detail: "IM" };
  const smirnov = { name: "Igor Smirnov · Remote Chess Academy", lang: "영어", detail: "GM" };
  const astaneh = { name: "Alex Astaneh · Chessfactor", lang: "영어", detail: "IM" };
  const video = (id, author, title, time = 0) => ({ id, author, title, time });
  const alapin = (title, time) => video("LEePJCRAT7c", korea, title, time);
  const greco = (title, time) => video("Hdj3Xvl-d-A", astaneh, title, time);
  const alapinTheory = video("VxV8l3x7hOg", gotham, "알라핀 백 레퍼토리", 36);
  const najdorf = "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6";
  const dragon = "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6";
  const grecoMoves = "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O";
  const accepted = "d4 d5 c4 dxc4";
  const lessons = [
    ["e4 c5 c3", [alapin("알라핀 기본 개요", 488), alapinTheory]],
    ["e4 c5 c3 d5", [alapin("알라핀 · 2…d5", 627), video("Uw6iaUxzFw0", smirnov, "알라핀 · 2…d5에 대한 백의 대응", 621)]],
    ["e4 c5 c3 Nf6", [alapin("알라핀 · 2…Nf6", 1265), video("WisFv1fkRy4", smirnov, "알라핀 · 2…Nf6에서 백의 공격", 52)]],
    ["e4 c5 Nf3 d6 c3", [alapin("지연된 알라핀", 1968)]],
    ["e4 c5 Nf3 Nc6 c3", [alapin("지연된 알라핀", 1968)]],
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
    ["e4 e5 Nf3 Nc6 Bb5 Nf6", [video("-P7V3wcU3ew", korea, "루이 로페즈 · 베를린 디펜스", 682)]],
    ["e4 e5 Nf3 Nc6 Bc4", [video("3w9-KWUL7k4", astaneh, "이탈리안 게임 기본 개요")]],
    [grecoMoves, [greco("그레코 갬빗 · 7.Nc3부터", 552)]],
    [`${grecoMoves} Nxc3`, [greco("그레코 갬빗 · 8…Nxc3", 604)]],
    [`${grecoMoves} Nxc3 bxc3 Bxc3 Qb3`, [greco("그레코 갬빗 · 10.Qb3", 645)]],
    [`${grecoMoves} Bxc3`, [greco("그레코 갬빗 · 8…Bxc3", 895)]],
    [`${grecoMoves} Bxc3 bxc3`, [greco("그레코 갬빗 · 9.bxc3", 900)]],
    [`${grecoMoves} Bxc3 d5`, [greco("묄러 공격 · 9.d5", 1000)]],
    [`${grecoMoves} Bxc3 d5 Ne5`, [greco("그레코 갬빗 기본 · 7.Nc3부터", 552)]],
    [`${grecoMoves} Bxc3 d5 Bf6`, [greco("묄러 공격 · 9…Bf6", 1035)]],
    [accepted, [video("FrO1ox-IBcA", korea, "퀸스 갬빗 수락 개요")]],
    ...[["e3", 474], ["e4", 739], ["Nf3", 1189]].map(([move, time]) => [
      `${accepted} ${move}`, [video("FrO1ox-IBcA", korea, `퀸스 갬빗 수락 · 3.${move}`, time)]
    ]),
    ["d4 d5 c4 e6", [video("4txSzaRy7R4", korea, "퀸스 갬빗 거절 개요")]],
    ["d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5", [video("-fu-kq3HNso", korea, "퀸스 갬빗 거절 · 익스체인지", 52)]],
    ["e4 Nf6", [video("1guvTZQQUno", korea, "알레힌 디펜스 개요")]]
  ].map(([line, videos]) => ({ moves: line.split(" "), videos }))
    .sort((a, b) => b.moves.length - a.moves.length);

  window.openingVideoLessons = moves => lessons.find(entry =>
    entry.moves.length <= moves.length && entry.moves.every((move, index) => moves[index] === move)
  )?.videos || [];
})();
