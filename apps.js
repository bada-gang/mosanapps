/*
  모산 교육자료 모음 - 사이트 설정과 앱 목록
  관리자 페이지(admin.html)에서 수정하면 이 파일이 자동으로 바뀝니다. 직접 고쳐도 됩니다.

  SITE.heroTitle : 상단 큰 제목. 줄바꿈은 \n, *별표* 안의 글자는 파란색 강조
  SITE.columns   : 한 줄에 놓을 카드 수 ("auto" 또는 2, 3, 4)
  APPS[].visible : false면 홈페이지에 표시하지 않음
  APPS[].url     : 비어 있으면 홈페이지에 표시하지 않음
*/
window.SITE = {
  "eyebrow": "2026 AI·디지털 활용 선도학교",
  "heroTitle": "작은 학교,\n*더 큰 세상*을 보다",
  "heroText": "모산초 선생님들이 AI로 직접 만든 수업·업무 도구를 한곳에 모았습니다.",
  "columns": "auto"
};

window.APPS = [
  {"title":"급식 순서 추첨기","desc":"추첨 버튼을 눌러 오늘의 급식 순서를 정해요.","url":"https://별빛반.my.canva.site/cceydqs0ftz0fw4d","category":"학급","tags":["추첨","급식"],"icon":"assets/icons/lunch.png","visible":true},
  {"title":"대진표","desc":"인원과 방식에 맞게 유연하게 변경 가능한 대진표","url":"https://bada-gang.github.io/league/%EB%8C%80%EC%A7%84%ED%91%9C.html","category":"학급","tags":["경기","학급 행사"],"icon":"assets/icons/league.png","visible":true},
  {"title":"랜덤 발표자 뽑기","desc":"발표자를 무작위로 뽑아요.","url":"https://switchseat.netlify.app/","category":"학급","tags":["발표","뽑기"],"icon":"assets/icons/picker.png","visible":true},
  {"title":"발표 로켓","desc":"번호 뽑기","url":"https://bada-gang.github.io/randomnumber/","category":"학급","tags":["번호 뽑기"],"icon":"assets/icons/rocket.png","visible":true},
  {"title":"불소 양치 확인","desc":"학년별 명단에서 이름표를 눌러 오늘 불소 양치를 했는지 확인하고 기록해요.","url":"https://harmonious-frangipane-a6d2d0.netlify.app/","category":"학급","tags":["보건","출석 확인"],"icon":"assets/icons/fluoride.png","visible":true},
  {"title":"자리 배치","desc":"자유로운 책상 배치가 가능해요.","url":"https://bada-gang.github.io/seat/%EC%9E%90%EB%A6%AC%EB%B0%94%EA%BE%B8%EA%B8%B0.html","category":"학급","tags":["교사용"],"icon":"assets/icons/seat.png","visible":true},
  {"title":"청소 당번 추첨기","desc":"청소 구역과 당번을 무작위로 뽑아요.","url":"","category":"학급","tags":["추첨","청소"],"icon":"assets/icons/cleaning.png","visible":true},
  {"title":"체크리스트","desc":"오늘 할 일을 학생들이 직접 확인하고 체크할 수 있어요.","url":"https://bada-gang.github.io/checklist/","category":"학급","tags":["전학년","할 일"],"icon":"assets/icons/checklist.png","visible":true},
  {"title":"강릉 나들이 계획서","desc":"추천 코스·식사·체험을 골라 가족 여행 경비를 계산하고 여행 티켓을 만들어요.","url":"apps/gangneung-trip.html","category":"수업","tags":["지역 탐구","경비 계산"],"icon":"assets/icons/trip.png","visible":true},
  {"title":"모산 타자왕","desc":"안전 주제 문장으로 타자를 연습하고 명예의 전당에 도전해요.","url":"https://mosan-typing.vercel.app/","category":"수업","tags":["타자 연습","안전교육"],"icon":"assets/icons/typing.png","visible":true},
  {"title":"생각 구름","desc":"워드클라우드","url":"https://wordcloud-bada.netlify.app/","category":"수업","tags":["워드클라우드","의견 모으기"],"icon":"assets/icons/wordcloud.png","visible":true},
  {"title":"시계 모형","desc":"2학년 '시각과 시간' 단원에서 쓰는 시계 모형이에요.","url":"https://bada-gang.github.io/clock/","category":"수업","tags":["2학년","수학"],"icon":"assets/icons/clock.png","visible":true},
  {"title":"합리적 소비 인생게임","desc":"용돈으로 꼭 필요한 물건을 비교해 사고 저축까지 해 보는 경제 게임이에요.","url":"apps/smart-consumer.html","category":"수업","tags":["경제 교육","합리적 선택"],"icon":"assets/icons/consumer.png","visible":true},
  {"title":"구구 마을","desc":"곱셈과 나눗셈을 연습할 수 있는 힐링 게임이에요.","url":"https://99village.simhanim.workers.dev/","category":"놀이","tags":["수학","구구단"],"icon":"assets/icons/googoodan.png","visible":true},
  {"title":"호박고누 놀이","desc":"호박 모양 판 위에서 말을 움직여 상대를 가두는 우리 전통 놀이예요.","url":"apps/hobakgonu.html","category":"놀이","tags":["전통 놀이","2인"],"icon":"assets/icons/hobakgonu.png","visible":true},
  {"title":"숲속 나 찾기 (1·2학년)","desc":"나의 강점을 찾고 생활·학습·독서 습관을 스스로 점검해요.","url":"https://letter0033-star.github.io/forest_12/","category":"상담","tags":["1~2학년","자기 점검"],"icon":"assets/icons/forest12.png","visible":true},
  {"title":"숲속 나 찾기 (3~6학년)","desc":"나의 강점을 찾고 생활·학습·독서 습관을 스스로 점검해요.","url":"https://letter0033-star.github.io/forest/","category":"상담","tags":["3~6학년","자기 점검"],"icon":"assets/icons/forest.png","visible":true},
  {"title":"학습준비물 공유","desc":"학년·특별실별로 함께 쓸 수 있는 학습 준비물을 찾아보고 대여·반납을 관리해요.","url":"https://glittery-gaufre-a320ad.netlify.app/","category":"업무","tags":["교사용","대여·반납"],"icon":"assets/icons/supplies.png","visible":true},
  {"title":"2027학년도 입학설명회","desc":"2026. 11. 20.(금) 입학설명회와 부모교육 특강 안내 페이지예요.","url":"https://letter0033-star.github.io/Information_Session/","category":"지난 홍보","tags":["입학","학부모"],"icon":"assets/icons/infosession.png","visible":true},
  {"title":"모산뜰 가족 함께 책 읽기의 밤","desc":"2026. 9. 11.(금) 만 5세 자녀 가족 초대 행사 안내 페이지예요.","url":"https://letter0033-star.github.io/bookschool/","category":"지난 홍보","tags":["독서","가족 행사"],"icon":"assets/icons/bookschool.png","visible":true}
];
