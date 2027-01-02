/*
 * 알고살자 - 블로그 글 목록 데이터
 * ==================================================================
 * ▷ 새 글을 추가하는 방법
 *   1) /posts/ 폴더에 새 글 HTML 파일을 만듭니다.
 *      (가장 쉬운 방법: posts/_template.html 을 복사해서 내용만 수정)
 *   2) 아래 POSTS 배열의 "맨 위"에 아래 형식으로 한 줄(객체)을 추가합니다.
 *      → 배열 앞쪽에 넣을수록 최신글로 취급되어 상단에 노출됩니다.
 *
 *   {
 *     id: "unique-slug",              // 영문/숫자 고유값 (파일명과 동일 권장)
 *     title: "글 제목",
 *     summary: "홈/목록에 노출될 1~2줄 요약",
 *     category: "food",               // "food"(건강음식) 또는 "info"(건강정보)
 *     date: "2026-11-21",             // 작성일 (YYYY-MM-DD)
 *     url: "/posts/unique-slug.html", // 실제 글 페이지 경로
 *     image: "/img/unique-slug.jpg",  // 대표 이미지 (없으면 "" 로 두면 됩니다)
 *   }
 *
 *   * 이미지가 없으면 image 를 "" 로 두세요. 색상 썸네일이 자동 생성됩니다.
 * ==================================================================
 */

/* 카테고리 정의 (ready:false = 준비중, 클릭 시 준비중 안내) */
const CATEGORIES = {
  food:     { slug: "food",     name: "건강음식", ready: true  },
  info:     { slug: "info",     name: "건강정보", ready: true  },
  lottery:  { slug: "lottery",  name: "복권",     ready: true  },
  exercise: { slug: "exercise", name: "건강운동", ready: false },
  diet:     { slug: "diet",     name: "다이어트", ready: false },
  disease:  { slug: "disease",  name: "질환·병",  ready: false },
  life:     { slug: "life",     name: "생활정보", ready: true },
};

/* 상단 네비게이션에 노출할 순서 */
const NAV_ORDER = ["food", "info", "lottery", "exercise", "diet", "disease", "life"];

/*
 * 실제 발행 글 목록 (최신 글이 위로).
 * 새 글을 추가할 때 이 배열 맨 위에 객체를 추가하세요.
 */
const POSTS = [
  {
    id: "lotto-645-1257",
    title: "로또 1257회 당첨번호 (3·6·15·25·35·42 보너스 21)",
    summary:
      "2027년 1월 2일 추첨 로또 6/45 제1257회 당첨번호(3·6·15·25·35·42, 보너스 21)와 등수별 당첨 기준, 다음 회차 일정을 정리했습니다.",
    category: "lottery",
    date: "2027-01-02",
    url: "/posts/lotto-645-1257.html",
    image: "/img/lotto-645-1257-1.jpg",
  },
  {
    id: "spanish-mackerel-benefits",
    title: "삼치 효능과 영양·먹는 법 | 겨울 제철 등푸른 생선",
    summary:
      "삼치 효능과 영양(오메가3·단백질), 가을·겨울 제철과 고등어와 차이, 비린내 줄여 맛있게 굽는 법, 신선도·보관 주의점을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2027-01-02",
    url: "/posts/spanish-mackerel-benefits.html",
    image: "/img/spanish-mackerel-benefits-1.jpg",
  },
  {
    id: "stair-climbing-benefits",
    title: "계단 오르기 효과와 올바른 방법 | 무릎 주의·칼로리",
    summary:
      "계단 오르기 효과(하체 근력·심폐·칼로리)와 올바른 방법·자세, 내려올 때 무릎 부담을 줄이는 법, 주의해야 할 사람을 근거 위주로 정리했습니다.",
    category: "info",
    date: "2027-01-02",
    url: "/posts/stair-climbing-benefits.html",
    image: "/img/stair-climbing-benefits-1.jpg",
  },
  {
    id: "megamillions-2027-01-01",
    title: "메가밀리언 당첨번호 (2027-01-01 추첨, 잭팟 약 $1.1억)",
    summary:
      "미국 메가밀리언 2027년 1월 1일 추첨 당첨번호(흰공 15·17·21·41·69, 메가볼 4)와 잭팟 약 1.1억 달러, 다음 추첨(1월 5일) 일정을 정리했습니다.",
    category: "lottery",
    date: "2027-01-02",
    url: "/posts/megamillions-2027-01-01.html",
    image: "/img/megamillions-2027-01-01-1.jpg",
  },
  {
    id: "tuna-benefits",
    title: "참치 효능과 영양·먹는 법 | 고단백·수은 주의",
    summary:
      "참치 효능과 영양(고단백·오메가3), 수은·나트륨 주의점, 기름 빼기·뚜껑 미리 열기 등 참치캔 먹는 법과 고르는 법을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2027-01-02",
    url: "/posts/tuna-benefits.html",
    image: "/img/tuna-benefits-1.jpg",
  },
  {
    id: "choking-swallowing",
    title: "사레 들리는 이유와 예방법 | 물 사레·노인 삼킴 신호",
    summary:
      "사레 들리는 이유(기도로 잘못 넘어감)와 나이 들수록 잦아지는 이유, 주의 신호와 턱 당기기 등 예방 습관, 병원 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2027-01-01",
    url: "/posts/choking-swallowing.html",
    image: "/img/choking-swallowing-1.jpg",
  },
  {
    id: "greek-yogurt-benefits",
    title: "그릭요거트 효능과 영양·일반 요거트 차이 | 단백질·유산균",
    summary:
      "그릭요거트 효능과 영양, 일반 요거트와의 차이(단백질·칼슘), 먹는 법·고르는 법과 당류 주의점을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2027-01-01",
    url: "/posts/greek-yogurt-benefits.html",
    image: "/img/greek-yogurt-benefits-1.jpg",
  },
  {
    id: "quit-smoking-withdrawal",
    title: "금연 금단증상 종류와 기간·완화법 | 초기 1~2주",
    summary:
      "금연 금단증상의 종류와 시기(초기 1~2주), 갈망 넘기기·보조 요법 등 완화법과 금연클리닉 등 공공 지원을 근거 위주로 정리했습니다.",
    category: "info",
    date: "2027-01-01",
    url: "/posts/quit-smoking-withdrawal.html",
    image: "/img/quit-smoking-withdrawal-1.jpg",
  },
  {
    id: "black-sesame-benefits",
    title: "흑임자 효능과 영양·먹는 법 | 검은깨 불포화지방·칼슘",
    summary:
      "흑임자(검은깨) 효능과 영양, 볶아 갈아 먹는 법과 보관, 열량·칼슘 등 주의점까지 과장 없이 근거 위주로 정리했습니다.",
    category: "food",
    date: "2027-01-01",
    url: "/posts/black-sesame-benefits.html",
    image: "/img/black-sesame-benefits-1.jpg",
  },
  {
    id: "cold-intolerance",
    title: "추위 많이 타는 이유와 관리법 | 갑상선·빈혈·근육량",
    summary:
      "추위를 많이 타는 이유(갑상선·빈혈·근육량·혈액순환)와 동반 신호, 보온·근력·식사 등 집에서 하는 관리법과 병원 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2027-01-01",
    url: "/posts/cold-intolerance.html",
    image: "/img/cold-intolerance-1.jpg",
  },
  {
    id: "tteokguk-calories",
    title: "떡국 칼로리와 영양·건강하게 먹는 법 | 나트륨·떡 양",
    summary:
      "떡국 칼로리와 영양, 나트륨 주의점, 떡 양·국물·고명을 조절해 건강하게 먹는 법을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-31",
    url: "/posts/tteokguk-calories.html",
    image: "/img/tteokguk-calories-1.jpg",
  },
  {
    id: "mouth-breathing",
    title: "입으로 숨쉬기(구호흡) 원인과 관리법 | 입 마름·코골이",
    summary:
      "입으로 숨쉬기(구호흡)의 원인과 입 마름·코골이 등 문제, 코 호흡 연습 등 집에서 하는 관리법과 병원 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-31",
    url: "/posts/mouth-breathing.html",
    image: "/img/mouth-breathing-1.jpg",
  },
  {
    id: "cod-fish-benefits",
    title: "대구 효능과 영양·대구탕 즐기는 법 | 저지방 고단백 겨울 생선",
    summary:
      "대구(생선) 효능과 영양, 저지방 고단백 특징, 맑은 대구탕 끓이는 법과 나트륨 주의점까지 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-31",
    url: "/posts/cod-fish-benefits.html",
    image: "/img/cod-fish-benefits-1.jpg",
  },
  {
    id: "pension720-347",
    title: "연금복권720+ 347회 당첨번호 (1등 5조 329786)",
    summary:
      "연금복권720+ 347회 당첨번호(1등 5조 329786, 보너스 각 조 080077)와 등위별 당첨금, 수령 시 알아둘 점을 정리했습니다.",
    category: "lottery",
    date: "2026-12-31",
    url: "/posts/pension720-347.html",
    image: "/img/pension720-347-1.jpg",
  },
  {
    id: "gum-recession",
    title: "잇몸 내려앉음(치은 퇴축) 원인과 관리법 | 치과 신호",
    summary:
      "잇몸 내려앉음(치은 퇴축)의 원인과 이가 시린 신호, 집에서 하는 양치 관리법과 치과 치료까지 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-31",
    url: "/posts/gum-recession.html",
    image: "/img/gum-recession-1.jpg",
  },
  {
    id: "powerball-2026-12-30",
    title: "파워볼 당첨번호 (2026-12-30 추첨, 잭팟 $1.46억)",
    summary:
      "미국 파워볼 2026년 12월 30일 추첨 당첨번호(8·11·22·30·58, 파워볼 10)와 잭팟·당첨 현황, 다음 추첨 정보를 정리했습니다.",
    category: "lottery",
    date: "2026-12-31",
    url: "/posts/powerball-2026-12-30.html",
    image: "/img/powerball-2026-12-30-1.jpg",
  },
  {
    id: "gondre-benefits",
    title: "곤드레 효능과 삶는 법·곤드레밥 | 칼슘·철분 산나물",
    summary:
      "곤드레 효능과 영양, 건곤드레 불려 삶는 법, 곤드레밥 짓는 법과 보관법까지 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-31",
    url: "/posts/gondre-benefits.html",
    image: "/img/gondre-benefits-1.jpg",
  },
  {
    id: "roof-of-mouth-sore",
    title: "입천장 까짐 원인과 관리법 | 데임·구내염·병원 신호",
    summary:
      "입천장 까짐(상처)의 원인(데임·긁힘·구내염)과 집에서 관리하는 법, 병원에 가야 하는 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-30",
    url: "/posts/roof-of-mouth-sore.html",
    image: "/img/roof-of-mouth-sore-1.jpg",
  },
  {
    id: "hijiki-benefits",
    title: "톳 효능과 손질·먹는 법 | 칼슘·철분 해조류",
    summary:
      "톳 효능과 영양(칼슘·철분·식이섬유·요오드), 손질·데치기·무침·보관 등 먹는 법과 요오드·갑상선 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-31",
    url: "/posts/hijiki-benefits.html",
    image: "/img/hijiki-benefits-1.jpg",
  },
  {
    id: "frostbite-symptoms",
    title: "동상 증상과 초기 대처·예방 | 겨울 손발 동상",
    summary:
      "동상 증상(초기·단계별)과 동창과의 차이, 미지근한 물 등 응급처치·대처법, 예방법과 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-30",
    url: "/posts/frostbite-symptoms.html",
    image: "/img/frostbite-symptoms-1.jpg",
  },
  {
    id: "acorn-jelly-benefits",
    title: "도토리묵 효능과 칼로리·먹는 법 | 저칼로리 묵무침",
    summary:
      "도토리묵 효능과 칼로리·영양, 데치기·무침·보관 등 먹는 법과 탄수화물 중복·양념 등 주의점을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-30",
    url: "/posts/acorn-jelly-benefits.html",
    image: "/img/acorn-jelly-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-29",
    title: "메가밀리언 당첨번호 (2026-12-29 추첨, 잭팟 약 $1억)",
    summary:
      "2026년 12월 29일 미국 메가밀리언 당첨번호(2·8·28·52·55, 메가볼 5)와 잭팟·당첨 현황, 다음 추첨 일정을 정보 전달 목적으로 정리했습니다.",
    category: "lottery",
    date: "2026-12-30",
    url: "/posts/megamillions-2026-12-29.html",
    image: "/img/megamillions-2026-12-29-1.jpg",
  },
  {
    id: "blurry-vision-causes",
    title: "눈이 침침한 이유와 완화법 | 노안·안구건조·병원 신호",
    summary:
      "눈이 침침한 이유(노안·안구건조·눈 피로·백내장)와 노안·건조 구분, 20-20-20 등 완화법, 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-30",
    url: "/posts/blurry-vision-causes.html",
    image: "/img/blurry-vision-causes-1.jpg",
  },
  {
    id: "kumquat-benefits",
    title: "금귤 효능과 먹는 법 | 껍질째·비타민C·금귤청",
    summary:
      "금귤 효능과 영양(비타민C·식이섬유·헤스페리딘), 껍질째 먹는 법·금귤청·보관법과 당분 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-29",
    url: "/posts/kumquat-benefits.html",
    image: "/img/kumquat-benefits-1.jpg",
  },
  {
    id: "waking-up-at-night",
    title: "자다가 자꾸 깨는 이유와 숙면하는 법 | 야간 각성 대처",
    summary:
      "자다가 자꾸 깨는 이유(카페인·음주·야간 배뇨·스트레스·수면무호흡)와 깼을 때 대처법, 숙면 습관, 병원 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-29",
    url: "/posts/waking-up-at-night.html",
    image: "/img/waking-up-at-night-1.jpg",
  },
  {
    id: "shepherds-purse-benefits",
    title: "냉이 효능과 손질·먹는 법 | 봄나물 영양·된장국",
    summary:
      "냉이 효능과 영양(비타민·칼슘·철분·식이섬유), 세척·데치기·무침·된장국 등 먹는 법과 보관법, 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-29",
    url: "/posts/shepherds-purse-benefits.html",
    image: "/img/shepherds-purse-benefits-1.jpg",
  },
  {
    id: "crick-neck-relief",
    title: "담 결림 원인과 푸는 법 | 목·등 담 걸렸을 때",
    summary:
      "담 결림의 원인과 집에서 푸는 법(휴식·온찜질·스트레칭), 병원에 가야 하는 신호까지 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-29",
    url: "/posts/crick-neck-relief.html",
    image: "/img/crick-neck-relief-1.jpg",
  },
  {
    id: "powerball-2026-12-28",
    title: "파워볼 당첨번호 (2026-12-28 추첨, 잭팟 약 $1.28억)",
    summary:
      "2026년 12월 28일 미국 파워볼 당첨번호(12·39·40·43·53, 파워볼 18)와 잭팟·이월 현황, 다음 추첨 일정을 정보 전달 목적으로 정리했습니다.",
    category: "lottery",
    date: "2026-12-29",
    url: "/posts/powerball-2026-12-28.html",
    image: "/img/powerball-2026-12-28-1.jpg",
  },
  {
    id: "scallop-benefits",
    title: "가리비 효능과 영양·먹는 법 | 관자·타우린",
    summary:
      "가리비 효능과 영양(저지방·고단백·타우린·아연), 손질·버터구이·찜으로 먹는 법과 신선도·패류독소 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-29",
    url: "/posts/scallop-benefits.html",
    image: "/img/scallop-benefits-1.jpg",
  },
  {
    id: "facial-flushing",
    title: "안면홍조 원인과 관리법 | 겨울철 얼굴 빨개짐",
    summary:
      "안면홍조의 원인(호르몬·온도차·자극)과 겨울에 심해지는 이유, 생활 관리법과 치료, 병원에 가야 할 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-29",
    url: "/posts/facial-flushing.html",
    image: "/img/facial-flushing-1.jpg",
  },
  {
    id: "flaxseed-benefits",
    title: "아마씨 효능과 영양·먹는 법 | 오메가3·갈아서",
    summary:
      "아마씨 효능과 영양(오메가3·리그난·식이섬유), 갈아서 하루 1~2큰술 먹는 법과 과다 섭취·대상별 주의점을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-29",
    url: "/posts/flaxseed-benefits.html",
    image: "/img/flaxseed-benefits-1.jpg",
  },
  {
    id: "hangnail-care",
    title: "손거스러미 원인과 안전하게 자르는 법 | 뜯으면 안 되는 이유",
    summary:
      "손거스러미가 생기는 원인(건조·물 접촉·뜯는 습관)과 뜯으면 안 되는 이유, 안전하게 자르는 법과 보습·예방, 병원 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-28",
    url: "/posts/hangnail-care.html",
    image: "/img/hangnail-care-1.jpg",
  },
  {
    id: "green-onion-benefits",
    title: "대파 효능과 영양·먹는 법 | 알리신·대파차",
    summary:
      "대파 효능과 영양(저열량·식이섬유·알리신), 영양 살리는 먹는 법과 대파차·감기 속설, 위 자극 등 주의점을 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-12-28",
    url: "/posts/green-onion-benefits.html",
    image: "/img/green-onion-benefits-1.jpg",
  },
  {
    id: "trigger-finger",
    title: "방아쇠수지 증후군 원인과 증상·치료 | 손가락 걸림",
    summary:
      "방아쇠수지 증후군의 원인과 증상(손가락 걸림·딸깍·통증), 휴식·부목·주사·수술 등 치료와 스트레칭·예방, 병원 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-28",
    url: "/posts/trigger-finger.html",
    image: "/img/trigger-finger-1.jpg",
  },
  {
    id: "sports-toto-seungmupae-76",
    title: "축구토토 승무패 76회 적중결과 (1등 1건·12억)",
    summary:
      "축구토토 승무패 76회차 적중결과(2026-12-21 발표): 1등 1건·약 12억 1,349만 원, 등위별 적중 건수와 총 환급금, 다음 77회차 정보를 정리했습니다.",
    category: "lottery",
    date: "2026-12-28",
    url: "/posts/sports-toto-seungmupae-76.html",
    image: "/img/sports-toto-seungmupae-76-1.jpg",
  },
  {
    id: "clam-benefits",
    title: "바지락 효능과 영양, 해감·먹는 법 | 철분·타우린",
    summary:
      "바지락 효능과 영양(저지방·고단백·타우린·철분), 모래 빼는 해감법과 국·찜으로 먹는 법, 신선도·알레르기 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-27",
    url: "/posts/clam-benefits.html",
    image: "/img/clam-benefits-1.jpg",
  },
  {
    id: "gray-hair-causes",
    title: "새치 원인과 예방, 뽑아도 될까 | 흰머리 관리",
    summary:
      "새치가 생기는 원인(유전·스트레스·영양)과 뽑아도 되는지, 예방·관리법과 병원에 가야 할 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-27",
    url: "/posts/gray-hair-causes.html",
    image: "/img/gray-hair-causes-1.jpg",
  },
  {
    id: "amberjack-benefits",
    title: "방어 효능과 영양, 겨울 제철 먹는 법",
    summary:
      "방어 효능과 영양(오메가3 DHA·EPA·비타민 D·타우린), 겨울 제철인 이유와 회·구이로 맛있게 먹는 법, 과식·기생충 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-27",
    url: "/posts/amberjack-benefits.html",
    image: "/img/amberjack-benefits-1.jpg",
  },
  {
    id: "knuckle-cracking",
    title: "손가락 꺾기, 관절염 생길까 | 소리 원인과 진실",
    summary:
      "손가락 꺾는 소리의 원인(관절 속 기포)과 관절염 유발 여부, 과도한 습관의 영향과 줄이는 법, 병원 가야 할 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-27",
    url: "/posts/knuckle-cracking.html",
    image: "/img/knuckle-cracking-1.jpg",
  },
  {
    id: "powerball-2026-12-26",
    title: "파워볼 당첨번호 (2026-12-26 추첨, 잭팟 약 $1.13억)",
    summary:
      "미국 파워볼 2026년 12월 26일(현지) 추첨 당첨번호(흰 공 5개+파워볼)와 잭팟·당첨 현황, 다음 추첨 일정을 신뢰할 수 있는 복수 출처로 교차 확인해 정리했습니다.",
    category: "lottery",
    date: "2026-12-27",
    url: "/posts/powerball-2026-12-26.html",
    image: "/img/powerball-2026-12-26-1.jpg",
  },
  {
    id: "squid-benefits",
    title: "오징어 효능과 영양, 건강하게 먹는 법",
    summary:
      "오징어 효능과 영양(고단백·저지방·타우린), 삶아 먹는 등 건강하게 먹는 법과 콜레스테롤·통풍·알레르기 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-27",
    url: "/posts/squid-benefits.html",
    image: "/img/squid-benefits-1.jpg",
  },
  {
    id: "white-spots-on-nails",
    title: "손톱 흰 반점의 원인과 칼슘 오해, 병원 가야 할 때",
    summary:
      "손톱 흰 반점(점상 백색조갑)의 원인과 칼슘 부족 오해, 외상·곰팡이 구별과 병원에 가야 할 신호를 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-26",
    url: "/posts/white-spots-on-nails.html",
    image: "/img/white-spots-on-nails-1.jpg",
  },
  {
    id: "gwamegi-benefits",
    title: "과메기 효능과 영양, 맛있게 먹는 법",
    summary:
      "과메기 효능과 영양(오메가3·단백질·비타민E), 해조류 쌈 등 맛있게 먹는 법과 통풍·중성지방 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-26",
    url: "/posts/gwamegi-benefits.html",
    image: "/img/gwamegi-benefits-1.jpg",
  },
  {
    id: "lotto-645-1256",
    title: "로또 1256회 당첨번호 (9·10·15·21·23·40, 보너스 28)",
    summary:
      "로또 6/45 제1256회(2026-12-26 추첨) 당첨번호 9·10·15·21·23·40, 보너스 28과 등수 구조, 다음 회차 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-26",
    url: "/posts/lotto-645-1256.html",
    image: "/img/lotto-645-1256-1.jpg",
  },
  {
    id: "chills-causes",
    title: "오한이 드는 이유와 대처법, 병원 가야 할 때",
    summary:
      "오한이 드는 이유(체온 반응·감염 전조)와 열 없이 오한이 들 때 원인(저혈당·갑상선·빈혈 등), 집에서 하는 대처법과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-26",
    url: "/posts/chills-causes.html",
    image: "/img/chills-causes-1.jpg",
  },
  {
    id: "sweet-persimmon-benefits",
    title: "단감 효능과 영양, 맛있게 먹는 법",
    summary:
      "단감 효능과 영양(비타민C·베타카로틴·식이섬유), 맛있게 먹는 법과 고르기·보관, 혈당·탄닌·공복 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-26",
    url: "/posts/sweet-persimmon-benefits.html",
    image: "/img/sweet-persimmon-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-25",
    title: "메가밀리언 당첨번호 (2026-12-25 추첨, 잭팟 $90M)",
    summary:
      "메가밀리언 2026년 12월 25일 추첨 당첨번호(3·18·30·42·65, 메가볼 6)와 잭팟 약 9,000만 달러 현황, 다음 추첨(12월 29일) 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-26",
    url: "/posts/megamillions-2026-12-25.html",
    image: "/img/megamillions-2026-12-25-1.jpg",
  },
  {
    id: "knee-cracking-sound",
    title: "무릎에서 소리 나는 이유와 병원 가야 할 때",
    summary:
      "무릎에서 소리 나는 이유(기포·힘줄 스침·연골 마찰)와 통증 없는 소리의 의미, 연골 손상 등 주의 신호와 병원 가야 할 때를 정리했습니다.",
    category: "info",
    date: "2026-12-26",
    url: "/posts/knee-cracking-sound.html",
    image: "/img/knee-cracking-sound-1.jpg",
  },
  {
    id: "pistachio-benefits",
    title: "피스타치오 효능과 영양, 하루 섭취량",
    summary:
      "피스타치오의 효능과 영양(완전 단백질·칼륨·불포화지방), 하루 적정 섭취량(약 30g)과 먹는 법, 알레르기·신장 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/pistachio-benefits.html",
    image: "/img/pistachio-benefits-1.jpg",
  },
  {
    id: "nail-lunula-meaning",
    title: "손톱 반달의 의미와 건강 신호, 오해 바로잡기",
    summary:
      "손톱 반달(조반월)이 무엇인지와 크기·유무로 건강을 판단할 수 있는지, 진짜 살펴야 할 변화와 손톱 관리 팁을 근거 위주로 정리했습니다.",
    category: "info",
    date: "2026-12-26",
    url: "/posts/nail-lunula-meaning.html",
    image: "/img/nail-lunula-meaning-1.jpg",
  },
  {
    id: "natto-benefits",
    title: "낫토 효능과 먹는 법, 와파린 주의점",
    summary:
      "낫토의 효능과 영양(비타민K2·단백질·나토키나제), 맛있게 먹는 법과 와파린 복용 시 꼭 알아야 할 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/natto-benefits.html",
    image: "/img/natto-benefits-1.jpg",
  },
  {
    id: "ear-pain-causes",
    title: "귀 통증 원인과 대처, 병원 가야 할 때",
    summary:
      "귀 통증 원인(외이도염·중이염·귀지)과 턱관절·치아에서 오는 연관 이통 구분, 진료과 선택과 병원에 바로 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/ear-pain-causes.html",
    image: "/img/ear-pain-causes-1.jpg",
  },
  {
    id: "bok-choy-benefits",
    title: "청경채 효능과 먹는 법, 보관 요령",
    summary:
      "청경채의 효능과 영양(비타민C·K·베타카로틴), 센 불에 빠르게 볶는 조리법과 물기 제거 보관법, 항응고제 주의까지 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/bok-choy-benefits.html",
    image: "/img/bok-choy-benefits-1.jpg",
  },
  {
    id: "back-acne-care",
    title: "등 여드름 없애는 법과 원인, 생활 관리",
    summary:
      "등 여드름(등드름)이 생기는 원인과 없애는 법(미온수 샤워·머리 먼저 감기·통기성 옷·짜지 않기), 피부과에 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/back-acne-care.html",
    image: "/img/back-acne-care-1.jpg",
  },
  {
    id: "enoki-mushroom-benefits",
    title: "팽이버섯 효능과 익혀 먹어야 하는 이유",
    summary:
      "팽이버섯의 효능과 영양(저칼로리·식이섬유·비타민B), 리스테리아 때문에 꼭 익혀 먹어야 하는 이유와 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/enoki-mushroom-benefits.html",
    image: "/img/enoki-mushroom-benefits-1.jpg",
  },
  {
    id: "winter-static-electricity",
    title: "겨울 정전기 없애는 법과 원인, 생활 속 예방",
    summary:
      "겨울 정전기가 심해지는 원인과 없애는 법(실내 습도 40~60%·보습·천연섬유·금속 방전)을 생활 팁으로 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/winter-static-electricity.html",
    image: "/img/winter-static-electricity-1.jpg",
  },
  {
    id: "celery-benefits",
    title: "셀러리 효능과 먹는 법, 셀러리주스까지",
    summary:
      "셀러리의 효능과 영양성분(비타민K·칼륨·저칼로리), 셀러리주스의 진실, 먹는 법과 나트륨·약물 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/celery-benefits.html",
    image: "/img/celery-benefits-1.jpg",
  },
  {
    id: "why-yawning",
    title: "하품이 계속 나오는 이유와 조심할 건강 신호",
    summary:
      "하품이 계속 나오는 이유(피로·탁한 공기·지루함)와 뇌 온도조절설, 수면무호흡·뇌졸중 등 조심해야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/why-yawning.html",
    image: "/img/why-yawning-1.jpg",
  },
  {
    id: "kohlrabi-benefits",
    title: "콜라비 효능과 먹는 법, 고르는 요령까지",
    summary:
      "콜라비의 효능과 영양성분(비타민C·식이섬유), 맛있게 먹는 법과 고르기·보관, 주의점까지 한눈에 정리했습니다.",
    category: "food",
    date: "2026-12-25",
    url: "/posts/kohlrabi-benefits.html",
    image: "/img/kohlrabi-benefits-1.jpg",
  },
  {
    id: "sleep-paralysis",
    title: "가위눌림 원인과 대처법, 병원 가야 할 때",
    summary:
      "가위눌림(수면마비)의 원인과 증상, 발작 중 대처법과 예방, 병원에 가야 할 신호까지 한눈에 정리했습니다.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/sleep-paralysis.html",
    image: "/img/sleep-paralysis-1.jpg",
  },
  {
    id: "perilla-leaf-benefits",
    title: "깻잎 효능과 똑똑하게 먹는 법 (영양·세척)",
    summary:
      "깻잎 효능과 영양(철분·베타카로틴·칼슘·비타민C), 생으로·고기와 먹는 법, 농약 세척과 보관법, 나트륨·신장 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-24",
    url: "/posts/perilla-leaf-benefits.html",
    image: "/img/perilla-leaf-benefits-1.jpg",
  },
  {
    id: "pension720-346",
    title: "연금복권720+ 346회 당첨번호 (1등 2조 658144)",
    summary:
      "연금복권720+ 제346회(2026-12-17 추첨) 1등 2조 658144, 2등·보너스(733563) 당첨번호와 월 지급 당첨금, 다음 회차 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-24",
    url: "/posts/pension720-346.html",
    image: "/img/pension720-346-1.jpg",
  },
  {
    id: "acne-causes",
    title: "여드름 원인과 관리법 (짜면 안 되는 이유·치료)",
    summary:
      "여드름 원인(피지·각질·세균·호르몬)과 종류, 짜면 안 되는 이유, 세안·보습·치료 관리법과 피부과 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/acne-causes.html",
    image: "/img/acne-causes-1.jpg",
  },
  {
    id: "napa-cabbage-benefits",
    title: "배추 효능과 똑똑하게 먹는 법 (영양·보관)",
    summary:
      "겨울 배추 효능과 영양(비타민C·식이섬유·칼로리), 생으로·익혀 먹는 법, 세워서 보관하는 법과 갑상선·신장 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-24",
    url: "/posts/napa-cabbage-benefits.html",
    image: "/img/napa-cabbage-benefits-1.jpg",
  },
  {
    id: "sinusitis-causes",
    title: "축농증 원인과 증상, 감기와 구별·치료법",
    summary:
      "축농증(부비동염) 원인과 증상, 감기와 구별하는 법(10일·얼굴 통증·누런 콧물), 코 세척·항생제 등 치료와 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/sinusitis-causes.html",
    image: "/img/sinusitis-causes-1.jpg",
  },
  {
    id: "powerball-2026-12-23",
    title: "파워볼 당첨번호 (2026-12-23 추첨, 잭팟 약 $8,900만)",
    summary:
      "미국 파워볼 2026년 12월 23일 추첨 당첨번호(31·41·46·55·64, 파워볼 19, 파워플레이 2배)와 잭팟 약 8,900만 달러 현황, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-24",
    url: "/posts/powerball-2026-12-23.html",
    image: "/img/powerball-2026-12-23-1.jpg",
  },
  {
    id: "facial-swelling-causes",
    title: "얼굴 붓기 원인과 빼는 법, 병원 가야 할 때",
    summary:
      "아침 얼굴 붓기 원인(나트륨·수면 자세·수분·음주)과 집에서 빼는 법, 신장·갑상선 등 병원 가야 할 신호를 정리했어요.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/facial-swelling-causes.html",
    image: "/img/facial-swelling-causes-1.jpg",
  },
  {
    id: "garlic-chives-benefits",
    title: "부추 효능과 영양, 먹는 법·손질과 보관법",
    summary:
      "부추 효능과 영양(비타민·무기질·알리신), 영양 살려 먹는 법과 냉장·냉동 보관법, 주의점을 정리했어요.",
    category: "food",
    date: "2026-12-23",
    url: "/posts/garlic-chives-benefits.html",
    image: "/img/garlic-chives-benefits-1.jpg",
  },
  {
    id: "sensitive-teeth-causes",
    title: "치아 시림 원인과 관리법, 치과 가야 할 때",
    summary:
      "치아 시림(시린 이)의 원인(상아질 노출·치경부 마모·잇몸 내려앉음)과 부드러운 양치·시린이 치약 등 관리법, 치과 가야 할 신호를 정리했어요.",
    category: "info",
    date: "2026-12-23",
    url: "/posts/sensitive-teeth-causes.html",
    image: "/img/sensitive-teeth-causes-1.jpg",
  },
  {
    id: "korean-zucchini-benefits",
    title: "애호박 효능과 영양·칼로리, 조리법과 보관법",
    summary:
      "애호박 효능과 영양(저열량·베타카로틴·칼륨), 기름에 짧게 익혀 영양 살리는 조리법과 고르기·보관법을 정리했어요.",
    category: "food",
    date: "2026-12-23",
    url: "/posts/korean-zucchini-benefits.html",
    image: "/img/korean-zucchini-benefits-1.jpg",
  },
  {
    id: "itchy-ear-causes",
    title: "귀 가려움증 원인과 관리법, 병원 가야 할 때",
    summary:
      "귀 가려움증의 원인(외이도염·귀지·곰팡이·습기)과 면봉을 피해야 하는 이유, 건조하게 유지하는 관리법, 병원 가야 할 신호를 정리했어요.",
    category: "info",
    date: "2026-12-23",
    url: "/posts/itchy-ear-causes.html",
    image: "/img/itchy-ear-causes-1.jpg",
  },
  {
    id: "megamillions-2026-12-22",
    title: "메가밀리언 당첨번호 (2026-12-22 추첨, 잭팟 약 $8,000만)",
    summary:
      "미국 메가밀리언 2026년 12월 22일(화) 추첨 당첨번호 13·17·20·32·50, 메가볼 20. 잭팟 약 8,000만 달러 이월과 다음 추첨 일정을 정리했어요.",
    category: "lottery",
    date: "2026-12-23",
    url: "/posts/megamillions-2026-12-22.html",
    image: "/img/megamillions-2026-12-22-1.jpg",
  },
  {
    id: "powerball-2026-12-21",
    title: "파워볼 당첨번호 (2026-12-21 추첨, 잭팟 약 $7,200만)",
    summary:
      "미국 파워볼 2026년 12월 21일(월) 추첨 당첨번호 3·6·10·28·52, 파워볼 8, 파워플레이 10배. 잭팟 약 7,200만 달러 이월과 다음 추첨 일정을 정리했어요.",
    category: "lottery",
    date: "2026-12-23",
    url: "/posts/powerball-2026-12-21.html",
    image: "/img/powerball-2026-12-21-1.jpg",
  },
  {
    id: "asparagus-benefits",
    title: "아스파라거스 효능과 손질·조리, 보관법 총정리",
    summary:
      "아스파라거스 효능과 영양(엽산·비타민), 밑동 손질과 조리법, 보관법, 섭취 주의점까지 한 번에 정리했어요.",
    category: "food",
    date: "2026-12-21",
    url: "/posts/asparagus-benefits.html",
    image: "/img/asparagus-benefits-1.jpg",
  },
  {
    id: "hair-loss-causes",
    title: "탈모 원인과 종류, 생활 관리와 병원 가야 할 때",
    summary:
      "탈모의 흔한 원인과 종류(유전성·휴지기·견인성·원형 등), 생활습관의 영향과 집에서 하는 관리, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-21",
    url: "/posts/hair-loss-causes.html",
    image: "/img/hair-loss-causes-1.jpg",
  },
  {
    id: "kale-benefits",
    title: "케일 효능과 먹는 법, 주의점·보관법",
    summary:
      "케일 효능과 비타민K·루테인·식이섬유 등 영양, 쓴맛 줄여 먹는 법과 항응고제·옥살산 주의점, 고르기·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-21",
    url: "/posts/kale-benefits.html",
    image: "/img/kale-benefits-1.jpg",
  },
  {
    id: "tongue-sore-causes",
    title: "혓바늘 원인과 구내염 차이, 빨리 낫는 법·예방",
    summary:
      "혓바늘(설염)의 원인과 구내염과의 차이, 자극 피하기 등 빨리 낫게 하는 법, 예방·생활 관리와 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-21",
    url: "/posts/tongue-sore-causes.html",
    image: "/img/tongue-sore-causes-1.jpg",
  },
  {
    id: "lentil-benefits",
    title: "렌틸콩 효능과 삶는 법, 먹는 법·주의점",
    summary:
      "렌틸콩 효능과 단백질·식이섬유·철분·엽산 등 영양, 칼로리, 삶는 법과 수프·샐러드·잡곡밥 활용, 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-21",
    url: "/posts/lentil-benefits.html",
    image: "/img/lentil-benefits-1.jpg",
  },
  {
    id: "swollen-gums",
    title: "잇몸 붓는 이유와 치은염·치주염, 관리·치과 신호",
    summary:
      "잇몸이 붓는 흔한 이유(치태·치석·치은염·사랑니)와 치은염·치주염 차이, 집에서 하는 구강 관리와 치과에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-21",
    url: "/posts/swollen-gums.html",
    image: "/img/swollen-gums-1.jpg",
  },
  {
    id: "quinoa-benefits",
    title: "퀴노아 효능과 밥 짓는 법, 먹는 법·주의점",
    summary:
      "퀴노아 효능과 단백질·식이섬유·글루텐프리 등 영양, 칼로리, 세척·물비율 밥 짓는 법과 샐러드 활용, 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-21",
    url: "/posts/quinoa-benefits.html",
    image: "/img/quinoa-benefits-1.jpg",
  },
  {
    id: "epigastric-pain",
    title: "명치 통증 원인과 원인별 특징, 병원 가야 할 신호",
    summary:
      "명치 통증의 흔한 원인(위염·역류성식도염·기능성소화불량·담석 등)과 원인별 특징, 바로 병원·응급실 가야 할 신호와 생활 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-20",
    url: "/posts/epigastric-pain.html",
    image: "/img/epigastric-pain-1.jpg",
  },
  {
    id: "chickpea-benefits",
    title: "병아리콩 효능과 삶는 법, 먹는 법·보관법",
    summary:
      "병아리콩 효능과 식물성 단백질·식이섬유 등 영양, 칼로리·주의점, 삶는 법과 샐러드·후무스 활용, 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/chickpea-benefits.html",
    image: "/img/chickpea-benefits-1.jpg",
  },
  {
    id: "eye-strain",
    title: "눈 피로 원인과 증상, 20-20-20 등 완화법",
    summary:
      "눈 피로(디지털 눈 피로)의 원인과 증상, 20-20-20 규칙과 의식적 깜빡임·온찜질·환경 조정, 간단한 눈 운동과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-20",
    url: "/posts/eye-strain.html",
    image: "/img/eye-strain-1.jpg",
  },
  {
    id: "chia-seeds-benefits",
    title: "치아시드 효능과 먹는 법, 하루 섭취량·주의점",
    summary:
      "치아시드 효능과 식물성 오메가3·식이섬유 등 영양, 불려 먹는 법과 활용, 하루 섭취량, 소화·삼킴 등 주의점과 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/chia-seeds-benefits.html",
    image: "/img/chia-seeds-benefits-1.jpg",
  },
  {
    id: "runny-nose-causes",
    title: "콧물 원인과 색깔별 의미, 감기·비염 구분과 관리",
    summary:
      "콧물의 원인과 맑은·누런 색깔별 의미, 감기와 알레르기 비염 구분, 수분·코 세척 등 완화·생활 관리법과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-20",
    url: "/posts/runny-nose-causes.html",
    image: "/img/runny-nose-causes-1.jpg",
  },
  {
    id: "hallabong-benefits",
    title: "한라봉 효능과 영양·칼로리, 고르는 법과 보관·후숙",
    summary:
      "한라봉 효능과 비타민C·헤스페리딘 등 영양, 칼로리와 당도, 맛있게 고르는 법과 상온 보관·후숙법, 활용법을 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/hallabong-benefits.html",
    image: "/img/hallabong-benefits-1.jpg",
  },
  {
    id: "itchy-scalp",
    title: "두피 가려움증 원인과 두피 타입별 관리법",
    summary:
      "두피 가려움증의 원인(건조·피지·지루성 두피염)과 건성·지성 구분, 샴푸 선택과 세정·건조 관리법, 생활 습관을 정리했습니다.",
    category: "info",
    date: "2026-12-20",
    url: "/posts/itchy-scalp.html",
    image: "/img/itchy-scalp-1.jpg",
  },
  {
    id: "powerball-2026-12-19",
    title: "파워볼 당첨번호 (2026-12-19 추첨, 잭팟 $60M)",
    summary:
      "미국 파워볼 2026년 12월 19일(현지) 추첨 당첨번호 6·50·54·58·66, 파워볼 25, 파워플레이 2배와 잭팟 약 6천만 달러 결과를 정리했습니다.",
    category: "lottery",
    date: "2026-12-20",
    url: "/posts/powerball-2026-12-19.html",
    image: "/img/powerball-2026-12-19-1.jpg",
  },
  {
    id: "strawberry-benefits",
    title: "딸기 효능과 영양, 혈당·칼로리와 손질·보관법",
    summary:
      "딸기 효능과 비타민C·안토시아닌 등 영양, 혈당·칼로리 참고, 맛있게 고르는 법과 손질·세척·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/strawberry-benefits.html",
    image: "/img/strawberry-benefits-1.jpg",
  },
  {
    id: "shiitake-benefits",
    title: "표고버섯 효능과 비타민D 늘리는 법, 손질·보관",
    summary:
      "표고버섯 효능과 식이섬유·칼륨·비타민D 전구체·렌티난 등 영양, 햇볕 건조로 비타민D 늘리는 법과 생·건 차이, 손질·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/shiitake-benefits.html",
    image: "/img/shiitake-benefits-1.jpg",
  },
  {
    id: "oatmeal-benefits",
    title: "귀리(오트밀) 효능과 종류별 차이, 먹는 법·주의점",
    summary:
      "귀리(오트밀) 효능과 베타글루칸의 콜레스테롤·혈당 관리, 단백질 등 영양, 스틸컷·롤드·인스턴트 종류 차이와 먹는 법·주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/oatmeal-benefits.html",
    image: "/img/oatmeal-benefits-1.jpg",
  },
  {
    id: "night-leg-cramps",
    title: "종아리 쥐(야간 다리 경련) 원인과 대처·예방, 병원 신호",
    summary:
      "자다가 종아리에 쥐가 나는 야간 다리 경련의 원인(피로·수분·전해질·약물)과 났을 때 대처법, 자기 전 스트레칭 등 예방과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-19",
    url: "/posts/night-leg-cramps.html",
    image: "/img/night-leg-cramps-1.jpg",
  },
  {
    id: "lotto-645-1255",
    title: "로또 1255회 당첨번호 (2026-12-19 추첨)",
    summary:
      "로또 6/45 제1255회(2026년 12월 19일) 당첨번호 4·14·16·23·31·45, 보너스 27과 등수별 당첨 현황, 다음 1256회 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-19",
    url: "/posts/lotto-645-1255.html",
    image: "/img/lotto-645-1255-1.jpg",
  },
  {
    id: "sweet-pumpkin-benefits",
    title: "단호박 효능과 혈당·다이어트, 손질·먹는 법",
    summary:
      "단호박 효능과 베타카로틴·칼륨·식이섬유 등 영양, 혈당·다이어트 관점과 안전한 손질·찌는 법, 고르기·보관법과 당뇨 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/sweet-pumpkin-benefits.html",
    image: "/img/sweet-pumpkin-benefits-1.jpg",
  },
  {
    id: "korean-radish-benefits",
    title: "무 효능과 영양, 부위별 먹는 법·손질 주의 정리",
    summary:
      "무 효능과 비타민C·디아스타제·식이섬유 등 영양, 부위별 맛과 영양 살려 먹는 법, 껍질 손질·보관법을 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/korean-radish-benefits.html",
    image: "/img/korean-radish-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-18",
    title: "메가밀리언 당첨번호 (2026-12-18 추첨, 잭팟 $70M)",
    summary:
      "미국 메가밀리언 2026년 12월 18일 추첨 당첨번호(17·48·50·55·70, 메가볼 13)와 잭팟 7천만 달러 현황, 다음 추첨(12/22) 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-19",
    url: "/posts/megamillions-2026-12-18.html",
    image: "/img/megamillions-2026-12-18-1.jpg",
  },
  {
    id: "stye-eye",
    title: "다래끼 원인과 빨리 가라앉히는 법, 짜면 안 되는 이유",
    summary:
      "눈 다래끼의 원인과 종류, 온찜질 등 빨리 가라앉히는 법, 짜면 안 되는 이유와 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-19",
    url: "/posts/stye-eye.html",
    image: "/img/stye-eye-1.jpg",
  },
  {
    id: "seaweed-gim-benefits",
    title: "김 효능과 영양, 요오드·나트륨 주의와 먹는 법 정리",
    summary:
      "김 효능과 단백질·비타민·무기질 등 영양, 요오드 과다·조미김 나트륨 주의, 재래김 먹는 법과 고르기·보관법을 균형 있게 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/seaweed-gim-benefits.html",
    image: "/img/seaweed-gim-benefits-1.jpg",
  },
  {
    id: "canker-sore",
    title: "구내염 원인과 빨리 낫는 법, 예방·병원 가야 할 때",
    summary:
      "구내염(입병)의 원인과 아프타성 구내염 특징, 빨리 낫는 법과 하지 말아야 할 것, 예방 습관과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/canker-sore.html",
    image: "/img/canker-sore-1.jpg",
  },
  {
    id: "bean-sprout-benefits",
    title: "콩나물 효능과 해장 진실, 영양 살리는 손질·먹는 법",
    summary:
      "콩나물 효능과 비타민C·아스파라긴산 등 영양, 해장 효과의 진실과 뿌리 손질·영양 살리는 조리법, 고르기·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/bean-sprout-benefits.html",
    image: "/img/bean-sprout-benefits-1.jpg",
  },
  {
    id: "hand-tremor",
    title: "손떨림 원인과 본태성 진전·파킨슨 구분, 병원 가야 할 때",
    summary:
      "손떨림(수전증)의 원인과 본태성 진전·파킨슨병 구분법, 카페인·피로 등 생활 관리와 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/hand-tremor.html",
    image: "/img/hand-tremor-1.jpg",
  },
  {
    id: "taro-benefits",
    title: "토란 효능과 영양, 아린 맛 빼는 손질·먹는 법 정리",
    summary:
      "토란 효능과 식이섬유·칼륨·갈락탄 등 영양, 아린 맛 빼는 손질법과 국·조림 먹는 법, 생식 금지·결석 주의 등을 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/taro-benefits.html",
    image: "/img/taro-benefits-1.jpg",
  },
  {
    id: "dry-eye-syndrome",
    title: "안구건조증 원인과 겨울 관리법, 병원 가야 할 때",
    summary:
      "눈이 뻑뻑한 안구건조증의 원인과 겨울에 심해지는 이유, 습도·눈 휴식·인공눈물 등 관리법과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/dry-eye-syndrome.html",
    image: "/img/dry-eye-syndrome-1.jpg",
  },
  {
    id: "mandarin-orange-benefits",
    title: "귤 효능과 비타민C 영양, 똑똑하게 먹는 법·주의할 점",
    summary:
      "귤 효능과 비타민C·헤스페리딘·펙틴 등 영양, 흰 부분·껍질 활용과 먹는 법, 당분·과식 등 주의점을 균형 있게 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/mandarin-orange-benefits.html",
    image: "/img/mandarin-orange-benefits-1.jpg",
  },
  {
    id: "heel-pain",
    title: "발뒤꿈치 통증 원인과 족저근막염, 스트레칭·병원 가야 할 때",
    summary:
      "아침 첫걸음이 아픈 발뒤꿈치 통증의 원인(족저근막염)과 전형적 증상, 스트레칭·신발 관리법, 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/heel-pain.html",
    image: "/img/heel-pain-1.jpg",
  },
  {
    id: "balloon-flower-root-benefits",
    title: "도라지 효능과 사포닌, 먹는 법·주의할 점 정리",
    summary:
      "도라지 효능의 핵심 사포닌과 목·호흡기 관리, 나물·차·청 등 먹는 법과 쓴맛 빼는 손질법, 농축액 과다 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/balloon-flower-root-benefits.html",
    image: "/img/balloon-flower-root-benefits-1.jpg",
  },
  {
    id: "ear-fullness",
    title: "귀 먹먹함 원인과 이관, 집에서 하는 방법·병원 가야 할 때",
    summary:
      "귀가 먹먹한 원인(이관 기능 장애·비염·기압)과 집에서 해볼 수 있는 방법, 청력 저하 등 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/ear-fullness.html",
    image: "",
  },
  {
    id: "jerusalem-artichoke-benefits",
    title: "돼지감자 효능과 이눌린, 먹는 법·주의할 점 정리",
    summary:
      "돼지감자 효능의 핵심 이눌린과 혈당·장 건강, 차·생·반찬 등 먹는 법과 보관법, 소화 장애 등 주의점을 균형 있게 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/jerusalem-artichoke-benefits.html",
    image: "/img/jerusalem-artichoke-benefits-1.jpg",
  },
  {
    id: "subconjunctival-hemorrhage",
    title: "결막하출혈 원인과 증상, 충혈과 차이·병원 가야 할 때",
    summary:
      "흰자에 피가 고이는 결막하출혈의 원인과 증상, 충혈과의 차이, 관리법과 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/subconjunctival-hemorrhage.html",
    image: "/img/subconjunctival-hemorrhage-1.jpg",
  },
  {
    id: "mung-bean-benefits",
    title: "녹두 효능과 영양, 먹는 법과 주의할 점",
    summary:
      "녹두 효능과 단백질·아미노산 등 영양, 청포묵·빈대떡·숙주 등 먹는 법과 고르기·보관법, 저혈압·소화 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/mung-bean-benefits.html",
    image: "/img/mung-bean-benefits-1.jpg",
  },
  {
    id: "burning-feet",
    title: "발바닥 화끈거림 원인과 생활 관리, 병원 가야 할 때",
    summary:
      "밤에 발바닥이 화끈거리는 열감의 원인(말초신경병증·당뇨·갱년기·혈액순환·무좀)과 생활 관리법, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/burning-feet.html",
    image: "/img/burning-feet-1.jpg",
  },
  {
    id: "kelp-benefits",
    title: "다시마 효능과 영양, 요오드 과다 주의와 먹는 법",
    summary:
      "다시마 효능과 알긴산·미네랄 등 영양, 갑상선에 영향을 주는 요오드 과다 주의, 고르기·보관법과 맛있게 먹는 법을 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/kelp-benefits.html",
    image: "/img/kelp-benefits-1.jpg",
  },
  {
    id: "wrist-ganglion-cyst",
    title: "손목 결절종(물혹) 원인과 증상, 치료 정리",
    summary:
      "손목에 생기는 양성 물혹 결절종의 원인과 증상, 경과 관찰·흡인·수술 등 치료와 재발, 민간요법 주의점을 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/wrist-ganglion-cyst.html",
    image: "/img/wrist-ganglion-cyst-1.jpg",
  },
  {
    id: "mussel-benefits",
    title: "홍합 효능과 영양, 패류독소 주의와 먹는 법",
    summary:
      "홍합 효능과 단백질·철분·비타민B12 등 영양, 봄~여름 패류독소 주의와 제철 먹는 법, 고르기·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/mussel-benefits.html",
    image: "/img/mussel-benefits-1.jpg",
  },
  {
    id: "morning-headache",
    title: "아침 두통 원인과 생활 관리, 병원 가야 할 때",
    summary:
      "자고 일어나면 머리가 아픈 아침 두통의 원인(수면무호흡·이갈이·카페인 금단 등)과 생활 관리법, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/morning-headache.html",
    image: "/img/morning-headache-1.jpg",
  },
  {
    id: "buckwheat-benefits",
    title: "메밀 효능과 루틴, 영양 살려 먹는 법",
    summary:
      "메밀 효능의 핵심인 루틴과 단백질·식이섬유 등 영양, 메밀차·국수·밥으로 영양을 살려 먹는 법, 알레르기·소화 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/buckwheat-benefits.html",
    image: "/img/buckwheat-benefits-1.jpg",
  },
  {
    id: "powerball-2026-12-16",
    title: "파워볼 당첨번호 (2026-12-16 추첨, 잭팟 $4,300만)",
    summary:
      "2026년 12월 16일 미국 파워볼 당첨번호(1·12·15·28·67, 파워볼 16)와 잭팟 약 4,300만 달러, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-17",
    url: "/posts/powerball-2026-12-16.html",
    image: "/img/powerball-2026-12-16-1.jpg",
  },
  {
    id: "orthostatic-hypotension",
    title: "기립성 저혈압 증상과 원인, 생활 관리법",
    summary:
      "일어설 때 어지러운 기립성 저혈압의 증상과 원인, 천천히 일어나기·수분·압박스타킹 등 생활습관 예방법과 병원에 가야 할 때를 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/orthostatic-hypotension.html",
    image: "/img/orthostatic-hypotension-1.jpg",
  },
  {
    id: "potato-benefits",
    title: "감자 효능과 영양, 싹 주의와 똑똑하게 먹는 법",
    summary:
      "감자 효능과 칼륨·비타민C 등 영양, 싹·녹색 부분 솔라닌 주의, 냉장 피하는 보관법과 똑똑하게 먹는 법을 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/potato-benefits.html",
    image: "/img/potato-benefits-1.jpg",
  },
  {
    id: "nocturia-night-urination",
    title: "야간뇨 원인과 생활 관리, 병원 가야 할 때",
    summary:
      "밤에 소변 때문에 자주 깨는 야간뇨의 원인과 생활습관 관리법, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/nocturia-night-urination.html",
    image: "/img/nocturia-night-urination-1.jpg",
  },
  {
    id: "cucumber-benefits",
    title: "오이 효능과 영양, 똑똑하게 먹는 법",
    summary:
      "오이 효능과 수분·칼륨·저열량 등 영양, 다이어트 활용과 맛있게 먹는 법, 좋은 오이 고르기·보관법, 주의할 점을 정리했습니다.",
    category: "food",
    date: "2026-12-16",
    url: "/posts/cucumber-benefits.html",
    image: "/img/cucumber-benefits-1.jpg",
  },
  {
    id: "ankle-sprain",
    title: "발목 염좌, 삐었을 때 처치와 병원 가야 할 때",
    summary:
      "발목 염좌 응급처치(RICE), 병원에 가야 할 신호, 손상 등급별 회복 기간과 재활·재발 예방법을 정리했습니다.",
    category: "info",
    date: "2026-12-16",
    url: "/posts/ankle-sprain.html",
    image: "/img/ankle-sprain-1.jpg",
  },
  {
    id: "eggplant-benefits",
    title: "가지 효능과 나스닌, 똑똑하게 먹는 법",
    summary:
      "가지 효능과 나스닌·클로로겐산 등 항산화 성분, 저열량 특징, 기름 흡수를 줄이는 조리법과 고르기·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-16",
    url: "/posts/eggplant-benefits.html",
    image: "/img/eggplant-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-15",
    title: "메가밀리언 당첨번호 (2026-12-15 추첨, 잭팟 $6,000만)",
    summary:
      "2026년 12월 15일 미국 메가밀리언 당첨번호(10·22·24·58·60, 메가볼 6)와 잭팟 약 6,000만 달러, 이월 현황, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-16",
    url: "/posts/megamillions-2026-12-15.html",
    image: "/img/megamillions-2026-12-15-1.jpg",
  },
  {
    id: "powerball-2026-12-14",
    title: "파워볼 당첨번호 (2026-12-14 추첨, 잭팟 $2,900만)",
    summary:
      "2026년 12월 14일 미국 파워볼 당첨번호(1·2·49·55·56, 파워볼 11)와 잭팟 약 2,900만 달러, 이월 현황, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-16",
    url: "/posts/powerball-2026-12-14.html",
    image: "/img/powerball-2026-12-14-1.jpg",
  },
  {
    id: "foamy-urine-causes",
    title: "소변 거품 원인과 단백뇨 신호, 병원 가야 할 때",
    summary:
      "소변 거품이 정상인지, 거품이 생기는 이유(탈수·단백뇨)와 부종 등 병원에 가야 할 신호, 생활 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-16",
    url: "/posts/foamy-urine-causes.html",
    image: "/img/foamy-urine-causes-1.jpg",
  },
  {
    id: "ginkgo-nut-benefits",
    title: "은행 효능과 영양, 먹는 법·과다 섭취 주의 정리",
    summary:
      "은행 효능과 영양, 반드시 익혀 먹는 법과 하루 적정량, 과다 섭취 중독·손질 장갑 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/ginkgo-nut-benefits.html",
    image: "/img/ginkgo-nut-benefits-1.jpg",
  },
  {
    id: "eye-discharge-causes",
    title: "눈곱 많이 끼는 이유와 관리법, 병원 신호 정리",
    summary:
      "눈곱이 많이 끼는 이유(눈 건조·수면 자세·알레르기)와 색으로 보는 신호, 집에서 하는 관리와 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-14",
    url: "/posts/eye-discharge-causes.html",
    image: "/img/eye-discharge-causes-1.jpg",
  },
  {
    id: "perilla-oil-benefits",
    title: "들기름 효능과 오메가3, 먹는 법·보관 정리",
    summary:
      "들기름 효능과 오메가3(알파-리놀렌산) 등 영양, 생으로 먹는 법과 냉장 보관, 산패·과식 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/perilla-oil-benefits.html",
    image: "/img/perilla-oil-benefits-1.jpg",
  },
  {
    id: "bitter-taste-mouth-causes",
    title: "입 안 쓴맛 원인과 해결법, 병원 신호 정리",
    summary:
      "입에서 쓴맛이 나는 이유(구강 건조·위생·위식도 역류·약물)와 집에서 하는 관리, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-14",
    url: "/posts/bitter-taste-mouth-causes.html",
    image: "/img/bitter-taste-mouth-causes-1.jpg",
  },
  {
    id: "cheonggukjang-benefits",
    title: "청국장 효능과 영양, 먹는 법·주의점 정리",
    summary:
      "청국장 효능과 발효 콩·이소플라본 등 영양, 유산균이 아닌 고초균 발효, 먹는 법과 나트륨·통풍 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/cheonggukjang-benefits.html",
    image: "/img/cheonggukjang-benefits-1.jpg",
  },
  {
    id: "plantar-fasciitis-causes",
    title: "족저근막염 원인과 증상, 완화 스트레칭 정리",
    summary:
      "족저근막염의 원인과 증상(아침 첫걸음 통증), 집에서 하는 스트레칭·얼음 마사지·신발 관리와 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-14",
    url: "/posts/plantar-fasciitis-causes.html",
    image: "/img/plantar-fasciitis-causes-1.jpg",
  },
  {
    id: "sports-toto-seungmupae-73",
    title: "축구토토 승무패 73회 적중결과 (1등 0건·이월 5.4억)",
    summary:
      "축구토토 승무패 73회차 적중결과(1등 0건 이월 약 5억 3,658만 원, 2등 2건)와 등위별 적중금, 다음 74회차 정보를 정리했습니다.",
    category: "lottery",
    date: "2026-12-14",
    url: "/posts/sports-toto-seungmupae-73.html",
    image: "/img/sports-toto-seungmupae-73-1.jpg",
  },
  {
    id: "brown-rice-benefits",
    title: "현미 효능과 백미 차이, 먹는 법·주의점 정리",
    summary:
      "현미 효능과 식이섬유·혈당 등 영양, 백미와의 차이, 불려 짓는 법과 소화·피트산·비소 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/brown-rice-benefits.html",
    image: "/img/brown-rice-benefits-1.jpg",
  },
  {
    id: "dry-nose-causes",
    title: "코 건조증 원인과 완화법, 병원 신호 정리",
    summary:
      "코 건조증(비강건조증)의 원인(건조한 공기·난방·약물)과 습도·보습·식염수 등 관리법, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/dry-nose-causes.html",
    image: "/img/dry-nose-causes-1.jpg",
  },
  {
    id: "pine-nut-benefits",
    title: "잣 효능과 영양, 먹는 법·주의점 정리",
    summary:
      "잣 효능과 불포화지방·미네랄 등 영양, 적정량과 먹는 법, 과식·산패·보관 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/pine-nut-benefits.html",
    image: "/img/pine-nut-benefits-1.jpg",
  },
  {
    id: "frequent-gas-causes",
    title: "방귀 자주 나오는 이유와 줄이는 법 정리",
    summary:
      "방귀가 자주 나오는 이유(음식·공기 삼킴·습관)와 정상 횟수, 줄이는 생활 습관, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/frequent-gas-causes.html",
    image: "/img/frequent-gas-causes-1.jpg",
  },
  {
    id: "yam-benefits",
    title: "마 효능과 영양, 먹는 법·주의점 정리",
    summary:
      "마 효능과 점액질·식이섬유 등 영양, 생즙과 익혀 먹는 법, 손질 시 장갑·체질 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/yam-benefits.html",
    image: "/img/yam-benefits-1.jpg",
  },
  {
    id: "watery-eyes-causes",
    title: "눈물 많이 나는 이유, 원인과 관리 총정리",
    summary:
      "눈물이 많이 나는 이유(안구건조증·알레르기·눈물길 막힘)와 온찜질·인공눈물 등 관리, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/watery-eyes-causes.html",
    image: "/img/watery-eyes-causes-1.jpg",
  },
  {
    id: "chestnut-benefits",
    title: "밤 효능과 영양, 삶는 법·주의점 정리",
    summary:
      "밤 효능과 비타민C·식이섬유 등 영양, 소금물 불려 삶는 법과 군밤, 과식·혈당 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/chestnut-benefits.html",
    image: "/img/chestnut-benefits-1.jpg",
  },
  {
    id: "white-tongue-coating-causes",
    title: "혀 백태 원인과 없애는 법, 관리 총정리",
    summary:
      "혀 백태의 원인(구강 건조·구강 호흡·위생·칸디다)과 혀 클리너 등 없애는 법, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/white-tongue-coating-causes.html",
    image: "/img/white-tongue-coating-causes-1.jpg",
  },
  {
    id: "siraegi-benefits",
    title: "시래기 효능과 영양, 삶는 법·주의점 정리",
    summary:
      "시래기 효능과 식이섬유·칼슘 등 영양, 불려 삶는 법과 손질, 염분·소화·보관 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/siraegi-benefits.html",
    image: "/img/siraegi-benefits-1.jpg",
  },
  {
    id: "powerball-2026-12-12",
    title: "파워볼 당첨번호 (2026-12-12 추첨, 잭팟 약 $2,000만)",
    summary:
      "미국 파워볼 2026년 12월 12일 추첨 당첨번호(19·33·51·54·55, 파워볼 25)와 잭팟 약 2,000만 달러, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-13",
    url: "/posts/powerball-2026-12-12.html",
    image: "/img/powerball-2026-12-12-1.jpg",
  },
  {
    id: "cold-sweat-causes",
    title: "식은땀 원인과 대처, 병원 가야 할 신호 정리",
    summary:
      "식은땀의 원인(저혈당·갑상선·감염 등)과 다한증과의 차이, 병원에 가야 할 위험 신호와 생활 속 점검법을 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/cold-sweat-causes.html",
    image: "/img/cold-sweat-causes-1.jpg",
  },
  {
    id: "deodeok-benefits",
    title: "더덕 효능과 사포닌, 손질·먹는 법·주의점 정리",
    summary:
      "더덕 효능과 사포닌·이눌린 등 영양, 쓴맛 빼는 손질법과 구이·무침, 과식·찬 성질 등 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/deodeok-benefits.html",
    image: "",
  },
  {
    id: "cervical-disc",
    title: "목디스크 증상과 원인, 예방·치료 정리",
    summary:
      "목디스크(경추 추간판 탈출증)의 증상과 거북목 등 원인, 자세·스트레칭 예방법과 치료·수술이 필요한 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/cervical-disc.html",
    image: "/img/cervical-disc-1.jpg",
  },
  {
    id: "maesaengi-benefits",
    title: "매생이 효능과 영양, 먹는 법·요오드 주의점 정리",
    summary:
      "매생이 효능과 칼슘·철분·식이섬유 등 영양, 겨울 제철 매생이국 끓이는 법과 보관, 갑상선 요오드 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/maesaengi-benefits.html",
    image: "/img/maesaengi-benefits-1.jpg",
  },
  {
    id: "snoring-causes",
    title: "코골이 원인과 줄이는 법, 수면무호흡 신호 정리",
    summary:
      "코골이의 원인과 수면무호흡증과의 관계, 옆으로 자기·체중 감량·금주 등 줄이는 생활습관과 병원 치료가 필요한 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/snoring-causes.html",
    image: "/img/snoring-causes-1.jpg",
  },
  {
    id: "cockle-benefits",
    title: "꼬막 효능과 영양, 해감·삶는 법·주의점 정리",
    summary:
      "꼬막 효능과 단백질·철분·비타민B12 등 영양, 겨울 제철 해감·삶는 법과 식중독 주의 등 안전수칙을 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/cockle-benefits.html",
    image: "/img/cockle-benefits-1.jpg",
  },
  {
    id: "bronchitis-symptoms",
    title: "기관지염 증상과 원인, 치료·생활 관리 정리",
    summary:
      "기관지염의 급성·만성 구분과 증상·원인, 항생제·수분·가습 등 치료와 생활 관리, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/bronchitis-symptoms.html",
    image: "/img/bronchitis-symptoms-1.jpg",
  },
  {
    id: "red-bean-benefits",
    title: "팥 효능과 영양, 먹는 법·칼륨 주의점 정리",
    summary:
      "팥 효능과 식이섬유·칼륨 등 영양, 부기·장 건강, 팥죽 등 먹는 법과 신장 질환자의 칼륨 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/red-bean-benefits.html",
    image: "/img/red-bean-benefits-1.jpg",
  },
  {
    id: "gastritis-symptoms",
    title: "위염 증상과 원인, 좋은 음식·주의점 정리",
    summary:
      "위염 증상(급성·만성)과 원인, 좋은 음식과 피할 음식, 생활습관 관리와 내시경이 필요한 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/gastritis-symptoms.html",
    image: "/img/gastritis-symptoms-1.jpg",
  },
  {
    id: "minari-benefits",
    title: "미나리 효능과 영양, 생식 기생충 주의점 정리",
    summary:
      "미나리 효능과 비타민·식이섬유 등 영양, 해독 효과의 진실, 생식 시 간흡충 주의와 손질·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/minari-benefits.html",
    image: "/img/minari-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-11",
    title: "메가밀리언 당첨번호 (2026-12-11 추첨, 잭팟 $50M)",
    summary:
      "미국 메가밀리언 2026년 12월 11일 추첨 당첨번호(10·19·33·40·41, 메가볼 1)와 잭팟 약 5,000만 달러, 다음 추첨 정보를 정리했습니다.",
    category: "lottery",
    date: "2026-12-12",
    url: "/posts/megamillions-2026-12-11.html",
    image: "/img/megamillions-2026-12-11-1.jpg",
  },
  {
    id: "anemia-symptoms",
    title: "빈혈 증상과 원인, 철분 먹는 법·주의점 정리",
    summary:
      "빈혈 증상과 원인·종류, 헴철·비타민C 등 철분 흡수를 돕는 식사법과 진단·철분제 복용 시 주의점을 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/anemia-symptoms.html",
    image: "/img/anemia-symptoms-1.jpg",
  },
  {
    id: "doraji-benefits",
    title: "도라지 효능과 사포닌, 먹는 법·주의점 정리",
    summary:
      "도라지 효능과 사포닌 등 영양, 목·기관지 관련 설명, 나물·도라지청·도라지차로 먹는 법과 과다 섭취 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/doraji-benefits.html",
    image: "/img/doraji-benefits-1.jpg",
  },
  {
    id: "dizziness-causes",
    title: "어지럼증 원인과 종류, 응급 신호·대처법 정리",
    summary:
      "어지럼증의 원인과 종류(귀·뇌·전신), 이석증과 기립성 저혈압, 응급실에 가야 할 위험 신호와 생활 속 대처법을 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/dizziness-causes.html",
    image: "/img/dizziness-causes-1.jpg",
  },
  {
    id: "yuzu-benefits",
    title: "유자 효능과 유자차·유자청 당 주의점 정리",
    summary:
      "유자 효능과 비타민C·헤스페리딘 등 영양성분, 유자차·유자청의 당 주의, 먹는 법과 보관·주의사항을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/yuzu-benefits.html",
    image: "/img/yuzu-benefits-1.jpg",
  },
  {
    id: "cold-hands-feet",
    title: "수족냉증 원인과 레이노증후군 차이, 개선법 정리",
    summary:
      "수족냉증이 생기는 원인과 레이노증후군과의 차이, 몸을 따뜻하게 하는 생활 습관과 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/cold-hands-feet.html",
    image: "/img/cold-hands-feet-1.jpg",
  },
  {
    id: "grape-benefits",
    title: "포도 효능과 껍질·씨, 당뇨 주의점까지 정리",
    summary:
      "포도 효능과 항산화 성분, 껍질·씨 섭취법, 당뇨·혈당 주의, 적당량과 세척·보관 요령을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/grape-benefits.html",
    image: "/img/grape-benefits-1.jpg",
  },
  {
    id: "overactive-bladder",
    title: "과민성 방광 증상과 원인, 치료 (빈뇨·절박뇨·야간뇨)",
    summary:
      "과민성 방광의 증상(빈뇨·절박뇨·야간뇨)과 방광염과의 차이, 원인, 방광훈련·식습관·약물 등 진단·치료와 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/overactive-bladder.html",
    image: "/img/overactive-bladder-1.jpg",
  },
  {
    id: "sesame-benefits",
    title: "참깨 효능과 검은깨 차이 (세사민·비타민E·칼슘·보관)",
    summary:
      "참깨의 효능(불포화지방·비타민E·칼슘·세사민 리그난)과 검은깨·흰깨 차이, 빻아 먹기·적정량 등 잘 먹는 법과 산패를 막는 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/sesame-benefits.html",
    image: "/img/sesame-benefits-1.jpg",
  },
  {
    id: "seborrheic-dermatitis",
    title: "지루성 피부염 증상과 원인, 치료 (두피·얼굴 각질·비듬)",
    summary:
      "지루성 피부염의 증상(두피 비듬·얼굴 홍반 각질)과 원인(말라세지아·피지), 건선·아토피와 구분, 약용 샴푸·바르는 약 치료와 생활 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/seborrheic-dermatitis.html",
    image: "/img/seborrheic-dermatitis-1.jpg",
  },
  {
    id: "abalone-benefits",
    title: "전복 효능과 내장 (타우린·단백식·알레르기·통풍 주의)",
    summary:
      "전복의 효능(저칼로리·고단백·타우린)과 전복 내장(게우) 섭취 시 주의, 산란기·알레르기·통풍 등 주의점과 손질·보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/abalone-benefits.html",
    image: "/img/abalone-benefits-1.jpg",
  },
  {
    id: "rheumatoid-arthritis",
    title: "류마티스관절염 증상과 원인, 치료 (아침 강직·퇴행성 차이)",
    summary:
      "류마티스관절염의 증상(아침 강직·대칭 관절)과 원인(자가면역), 퇴행성 관절염과의 차이, 조기 진단·치료와 생활 관리·운동법을 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/rheumatoid-arthritis.html",
    image: "/img/rheumatoid-arthritis-1.jpg",
  },
  {
    id: "shrimp-benefits",
    title: "새우 효능과 콜레스테롤 (단백질·타우린·알레르기·통풍)",
    summary:
      "새우의 효능(저칼로리·고단백·타우린·아스타잔틴)과 콜레스테롤 걱정에 대한 진실, 갑각류 알레르기·통풍 등 주의점과 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/shrimp-benefits.html",
    image: "/img/shrimp-benefits-1.jpg",
  },
  {
    id: "asthma",
    title: "천식 증상과 원인, 치료 (기침·쌕쌕거림·흡입기)",
    summary:
      "천식의 증상(기침·쌕쌕거림·호흡곤란)과 원인·유발인자, 폐기능검사 진단, 흡입 스테로이드 치료와 겨울철 생활 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/asthma.html",
    image: "/img/asthma-1.jpg",
  },
  {
    id: "grapefruit-benefits",
    title: "자몽 효능과 약물 주의 (비타민C·다이어트·약 상호작용)",
    summary:
      "자몽의 효능(비타민C·항산화·포만감)과 고혈압약·스타틴 등 약물 상호작용 주의점, 잘 먹는 법과 주의사항을 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/grapefruit-benefits.html",
    image: "/img/grapefruit-benefits-1.jpg",
  },
  {
    id: "allergic-rhinitis",
    title: "알레르기 비염 증상과 원인, 치료 (재채기·콧물·감기 차이)",
    summary:
      "알레르기 비염의 증상(재채기·콧물·코막힘)과 감기와의 차이, 원인(꽃가루·집먼지진드기), 회피·약물 치료와 생활 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/allergic-rhinitis.html",
    image: "/img/allergic-rhinitis-1.jpg",
  },
  {
    id: "bean-sprouts-benefits",
    title: "콩나물 효능과 보관법 (숙취·비타민C·숙주 차이)",
    summary:
      "콩나물의 효능(저칼로리·비타민C·식이섬유)과 숙취 해소 진실(아스파라긴산), 콩나물과 숙주 차이, 손질·보관법과 안전하게 먹는 법을 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/bean-sprouts-benefits.html",
    image: "/img/bean-sprouts-benefits-1.jpg",
  },
  {
    id: "hyperthyroidism",
    title: "갑상선기능항진증 증상과 원인, 치료 (체중감소·두근거림)",
    summary:
      "갑상선기능항진증의 증상(체중감소·두근거림·손떨림)과 원인(그레이브스병), 혈액검사 진단, 약물·방사성요오드·수술 치료와 요오드 음식 관리를 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/hyperthyroidism.html",
    image: "/img/hyperthyroidism-1.jpg",
  },
  {
    id: "pension720-345",
    title: "연금복권720+ 345회 당첨번호 (1등 4조 408182)",
    summary:
      "연금복권720+ 제345회(2026-12-10 추첨) 당첨번호 1등 4조 408182, 보너스 각조 682465와 등위별 지급 구조, 다음 346회 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-10",
    url: "/posts/pension720-345.html",
    image: "/img/pension720-345-1.jpg",
  },
  {
    id: "pear-benefits",
    title: "배 효능과 하루 적정량 (기침·변비·당뇨·칼륨)",
    summary:
      "배의 효능(기침·가래·변비·혈압)과 수분·식이섬유·칼륨 등 성분, 당뇨·혈당과 하루 적정량, 배숙 등 잘 먹는 법과 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/pear-benefits.html",
    image: "/img/pear-benefits-1.jpg",
  },
  {
    id: "kidney-stones",
    title: "요로결석 증상과 원인, 치료·예방 (옆구리 통증·물)",
    summary:
      "요로결석의 증상(옆구리 통증·혈뇨)과 원인(수분 부족·나트륨), 체외충격파 등 치료, 물·식이로 재발을 막는 예방법까지 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/kidney-stones.html",
    image: "/img/kidney-stones-1.jpg",
  },
  {
    id: "peanut-benefits",
    title: "땅콩 효능과 하루 적정량 (불포화지방·알레르기·보관)",
    summary:
      "땅콩의 효능(불포화지방·단백질·비타민E)과 콜레스테롤·혈관 건강, 하루 적정량과 칼로리, 알레르기·아플라톡신 등 보관 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/peanut-benefits.html",
    image: "/img/peanut-benefits-1.jpg",
  },
  {
    id: "powerball-2026-12-09",
    title: "파워볼 당첨번호 (2026-12-09 추첨, 잭팟 $1.26억)",
    summary:
      "미국 파워볼 2026년 12월 9일(수) 추첨 당첨번호(11·19·46·47·60, 파워볼 5)와 잭팟 약 1억2600만 달러, 다음 추첨 일정을 정리했습니다.",
    category: "lottery",
    date: "2026-12-10",
    url: "/posts/powerball-2026-12-09.html",
    image: "/img/powerball-2026-12-09-1.jpg",
  },
  {
    id: "sleep-apnea",
    title: "수면무호흡증 증상과 원인, 치료 (코골이·양압기)",
    summary:
      "수면무호흡증의 증상(코골이·주간 졸음)과 원인, 고혈압 등 합병증, 수면다원검사 진단과 양압기·체중 감량 등 치료법을 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/sleep-apnea.html",
    image: "/img/sleep-apnea-1.jpg",
  },
  {
    id: "kiwi-benefits",
    title: "키위 효능과 그린·골드 차이 (비타민C·변비·소화)",
    summary:
      "키위의 효능(비타민C·식이섬유·액티니딘)과 변비·장 건강 효과, 그린키위와 골드키위 차이, 하루 섭취량·알레르기 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/kiwi-benefits.html",
    image: "/img/kiwi-benefits-1.jpg",
  },
  {
    id: "ibs",
    title: "과민성대장증후군 증상과 원인, 관리법 (복통·설사·변비)",
    summary:
      "과민성대장증후군(IBS)의 증상(복통·설사·변비·가스)과 원인(스트레스·뇌장축), 로마 기준 진단, 저포드맵 식이·심리치료 등 관리법과 경고 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/ibs.html",
    image: "/img/ibs-1.jpg",
  },
  {
    id: "dried-pollack-benefits",
    title: "황태 효능과 북어와의 차이 (단백질·메티오닌·해장)",
    summary:
      "황태의 효능(저지방 고단백·메티오닌)과 근거, 북어와의 차이(건조 방식), 해장·간 건강 주장의 한계, 먹는 법과 나트륨 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/dried-pollack-benefits.html",
    image: "/img/dried-pollack-benefits-1.jpg",
  },
  {
    id: "gout",
    title: "통풍 증상과 원인, 치료 (요산·엄지발가락 통증·발작)",
    summary:
      "통풍의 증상(엄지발가락 발작·밤 통증)과 원인(요산 결정 축적·음주·퓨린), 고요산혈증과의 차이, 진단과 급성 발작·요산저하제 치료, 생활 관리까지 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/gout.html",
    image: "/img/gout-1.jpg",
  },
  {
    id: "oyster-benefits",
    title: "굴 효능과 안전하게 먹는 법 (아연·철분·노로바이러스 주의)",
    summary:
      "굴의 효능(아연·철분·타우린·비타민B12)과 근거, 겨울 제철, 생굴 노로바이러스·비브리오 주의와 85℃ 가열 등 안전하게 먹는 법까지 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/oyster-benefits.html",
    image: "/img/oyster-benefits-1.jpg",
  },
  {
    id: "atopic-dermatitis",
    title: "아토피 증상과 원인, 관리법 (가려움·보습·겨울 악화)",
    summary:
      "아토피 피부염의 증상(가려움·건조)과 원인(피부장벽·유전·환경), 겨울 악화 이유, 보습·목욕 등 생활 관리와 스테로이드 치료, 성인 아토피까지 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/atopic-dermatitis.html",
    image: "/img/atopic-dermatitis-1.jpg",
  },
  {
    id: "burdock-root-benefits",
    title: "우엉 효능과 우엉차·손질법 (식이섬유·이눌린·주의점)",
    summary:
      "우엉의 효능(식이섬유 변비·이눌린 프리바이오틱스)과 근거, 혈당 주장의 한계, 우엉차 과다섭취 주의(신장·간·알레르기), 갈변 손질법까지 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/burdock-root-benefits.html",
    image: "",
  },
  {
    id: "cataract",
    title: "백내장 초기 증상과 원인, 수술 시기 (인공수정체·노안)",
    summary:
      "백내장의 초기 증상(뿌연 시야·불빛 번짐)과 원인(노화·당뇨·자외선), 노안과의 차이, 수술 시기 기준과 인공수정체(단초점·다초점) 선택까지 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/cataract.html",
    image: "/img/cataract-1.jpg",
  },
  {
    id: "lotus-root-benefits",
    title: "연근 효능과 손질·먹는 법 (비타민C·식이섬유·아린맛 제거)",
    summary:
      "연근의 효능(비타민C·식이섬유·철분·뮤신)과 근거, 식초물로 아린맛·갈변 잡는 손질법, 보관·조림 팁과 당뇨 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/lotus-root-benefits.html",
    image: "/img/lotus-root-benefits-1.jpg",
  },
  {
    id: "megamillions-2026-12-08",
    title: "메가밀리언 당첨번호 (2026-12-08 추첨, 잭팟 7.81억 달러)",
    summary:
      "미국 메가밀리언 2026년 12월 8일 추첨 당첨번호(29·32·42·45·57, 메가볼 15)와 잭팟 약 7억 8,100만 달러 이월 현황, 다음 추첨일까지 정리했습니다.",
    category: "lottery",
    date: "2026-12-09",
    url: "/posts/megamillions-2026-12-08.html",
    image: "/img/megamillions-2026-12-08-1.jpg",
  },
  {
    id: "gallstones",
    title: "담석 증상과 원인, 치료 (담낭결석·오른쪽 윗배 통증)",
    summary:
      "담석(담낭결석)의 증상(오른쪽 윗배·명치 통증)과 원인·위험인자(여성·비만·급격한 감량), 복부 초음파 진단, 담낭절제술 치료와 응급 신호·예방까지 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/gallstones.html",
    image: "/img/gallstones-1.jpg",
  },
  {
    id: "soy-milk-benefits",
    title: "두유 효능과 똑똑하게 고르는 법 (우유 비교·이소플라본)",
    summary:
      "두유의 효능(식물성 단백질·이소플라본·콜레스테롤 0)과 우유와의 차이(칼슘·단백질 질), 유당불내증 대안, 무가당·칼슘 강화 고르는 법과 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/soy-milk-benefits.html",
    image: "/img/soy-milk-benefits-1.jpg",
  },
  {
    id: "glaucoma",
    title: "녹내장 초기 증상과 원인, 치료법 (시야·안압·정기검진)",
    summary:
      "녹내장의 초기 증상(주변 시야 좁아짐)과 원인(방수 배출 이상·고도근시·가족력), 정상안압녹내장, 안압·OCT·시야검사 진단, 안약·수술 치료와 정기검진까지 정리했습니다.",
    category: "info",
    date: "2026-12-08",
    url: "/posts/glaucoma.html",
    image: "/img/glaucoma-1.jpg",
  },
  {
    id: "dried-persimmon-benefits",
    title: "곶감 효능과 먹을 때 주의점 (시상·변비·당 주의)",
    summary:
      "곶감의 효능(탄닌·베타카로틴·식이섬유)과 근거, 겉면 하얀 가루(시상)의 정체, 변비·당·철분 흡수·위석 등 많이 먹을 때 주의점과 똑똑하게 먹는 법까지 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/dried-persimmon-benefits.html",
    image: "/img/dried-persimmon-benefits-1.jpg",
  },
  {
    id: "osteoporosis",
    title: "골다공증 원인과 증상, 예방법 (골밀도 검사·칼슘·비타민D)",
    summary:
      "골다공증의 원인(폐경·노화)과 증상(무증상 '조용한 도둑'), 골밀도 검사(DXA·T점수) 진단 기준, 칼슘·비타민D·운동 예방과 치료·검사 시기까지 정리했습니다.",
    category: "info",
    date: "2026-12-08",
    url: "/posts/osteoporosis.html",
    image: "/img/osteoporosis-1.jpg",
  },
  {
    id: "red-ginseng-benefits",
    title: "홍삼 효능과 먹을 때 주의점 (식약처 기능성·약물 상호작용)",
    summary:
      "홍삼의 식약처 인정 기능성(면역력·피로·혈행·기억력·항산화)과 진세노사이드, 건강기능식품 고르는 법, 고혈압·혈압약·항응고제·당뇨약 복용 시 주의점과 섭취량까지 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/red-ginseng-benefits.html",
    image: "/img/red-ginseng-benefits-1.jpg",
  },
  {
    id: "varicose-veins",
    title: "하지정맥류 초기 증상과 원인, 치료법 (압박스타킹·예방)",
    summary:
      "하지정맥류의 초기 증상(다리 무거움·붓기·야간 경련)과 원인(판막 이상·유전·오래 서기), 정맥 초음파 진단, 압박스타킹·경화요법·정맥폐쇄술 치료와 생활습관 예방까지 정리했습니다.",
    category: "info",
    date: "2026-12-08",
    url: "/posts/varicose-veins.html",
    image: "/img/varicose-veins-1.jpg",
  },
  {
    id: "quince-benefits",
    title: "모과 효능과 모과차·모과청 만드는 법 (씨 독성 주의)",
    summary:
      "모과의 효능(사포닌 기침·가래, 비타민C·폴리페놀 항산화)과 근거, 씨 아미그달린 독성 주의, 씨 제거·모과청·모과차 안전하게 만들고 먹는 법과 당·위장 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/quince-benefits.html",
    image: "/img/quince-benefits-1.jpg",
  },
  {
    id: "panic-disorder",
    title: "공황장애 증상과 원인, 치료법 (공황발작·대처법)",
    summary:
      "공황장애의 증상(공황발작)과 원인, 광장공포증과의 관계, 심장질환 감별, 호흡 대처법과 약물·인지행동치료, 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-08",
    url: "/posts/panic-disorder.html",
    image: "/img/panic-disorder-1.jpg",
  },
  {
    id: "maesil-benefits",
    title: "매실 효능과 똑똑하게 먹는 법 (매실청·독성 주의)",
    summary:
      "매실의 효능(구연산 피로 회복·소화)과 근거, 생매실·씨앗의 아미그달린 독성 주의, 씨 제거·황매실·숙성 등 매실청 안전하게 담그고 먹는 법과 당뇨 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/maesil-benefits.html",
    image: "/img/maesil-benefits-1.jpg",
  },
  {
    id: "powerball-2026-12-07",
    title: "파워볼 당첨번호 (2026-12-07 추첨, 잭팟 약 $1.1억)",
    summary:
      "미국 파워볼 2026년 12월 7일(현지) 추첨 당첨번호(3·6·19·60·69, 파워볼 19, 파워플레이 3배)와 잭팟 약 1억 1천만 달러·이월 현황, 다음 추첨일을 정리했습니다.",
    category: "lottery",
    date: "2026-12-08",
    url: "/posts/powerball-2026-12-07.html",
    image: "/img/powerball-2026-12-07-1.jpg",
  },
  {
    id: "fatty-liver",
    title: "지방간 원인과 증상, 개선법 (알코올성·비알코올성)",
    summary:
      "지방간의 원인(알코올성·비알코올성 MASLD)과 증상, 혈액검사 진단, 간염·간경변 위험, 체중 감량·과당 줄이기·운동 등 생활습관 개선법까지 정리했습니다.",
    category: "info",
    date: "2026-12-08",
    url: "/posts/fatty-liver.html",
    image: "/img/fatty-liver-1.jpg",
  },
  {
    id: "lemon-benefits",
    title: "레몬 효능과 똑똑하게 먹는 법 (레몬물·치아 주의)",
    summary:
      "레몬의 효능(비타민C·플라보노이드 항산화·구연산)과 근거 수준, 레몬물의 치아 에나멜 주의와 빨대·헹굼 등 올바른 방법, 공복·위 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/lemon-benefits.html",
    image: "/img/lemon-benefits-1.jpg",
  },
  {
    id: "wisdom-tooth",
    title: "사랑니 꼭 빼야 할까 | 발치 기준과 발치 후 관리법",
    summary:
      "사랑니를 꼭 빼야 하는지 발치 기준(매복·반복 염증·충치)과 발치 후 붓기·냉찜질·양치 등 관리, 드라이소켓 신호와 병원 가야 할 경우까지 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/wisdom-tooth.html",
    image: "/img/wisdom-tooth-1.jpg",
  },
  {
    id: "jujube-benefits",
    title: "대추 효능과 똑똑하게 먹는 법 (대추차·주의점)",
    summary:
      "대추의 효능(비타민C·식이섬유·칼륨·항산화)과 근거 수준, 꿀 없이 대추차 만드는 법, 말린 대추의 당·열량과 당뇨·수면 주의점, 하루 섭취량까지 정리했습니다.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/jujube-benefits.html",
    image: "/img/jujube-benefits-1.jpg",
  },
  {
    id: "frozen-shoulder",
    title: "오십견 원인과 증상, 치료법 (유착성 관절낭염·스트레칭)",
    summary:
      "오십견(유착성 관절낭염)의 원인(당뇨 등)과 증상, 회전근개 질환과의 구별, 진행 단계와 경과, 집에서 하는 스트레칭·치료와 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/frozen-shoulder.html",
    image: "/img/frozen-shoulder-1.jpg",
  },
  {
    id: "pomegranate-benefits",
    title: "석류 효능과 똑똑하게 먹는 법 (폴리페놀·주의점)",
    summary:
      "석류의 효능(폴리페놀·항산화·갱년기 식물성 에스트로겐)과 영양, 주스보다 알맹이째 먹는 법과 까는 법, 호르몬 질환·혈압약·당뇨약·변비 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/pomegranate-benefits.html",
    image: "/img/pomegranate-benefits-1.jpg",
  },
  {
    id: "honey-benefits",
    title: "꿀 효능과 똑똑하게 먹는 법 (설탕 대용·주의점)",
    summary:
      "꿀의 효능(항산화·항균·목 완화)과 설탕과의 차이(열량·혈당), 설탕 대용으로 똑똑하게 먹는 법, 만 1세 미만 영아 보툴리누스·당뇨 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/honey-benefits.html",
    image: "/img/honey-benefits-1.jpg",
  },
  {
    id: "seasonal-depression-winter",
    title: "계절성 우울증 원인과 증상, 극복법 (겨울 우울)",
    summary:
      "겨울에 유독 처지는 계절성 우울증의 원인(일조량·세로토닌·멜라토닌·비타민D)과 증상, 아침 햇빛·운동·수면 등 극복법, 광치료·병원 치료와 진료 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/seasonal-depression-winter.html",
    image: "/img/seasonal-depression-winter-1.jpg",
  },
  {
    id: "yogurt-benefits",
    title: "요거트 효능과 고르는 법 (유산균·단백질·당 주의)",
    summary:
      "요거트 효능(유산균·단백질·칼슘)과 그릭요거트·일반 요거트 차이, 첨가당 확인 등 고르는 법, 무가당 플레인+생과일 먹는 법과 유당불내증 주의까지 정리했습니다.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/yogurt-benefits.html",
    image: "/img/yogurt-benefits-1.jpg",
  },
  {
    id: "restless-legs-syndrome",
    title: "하지불안증후군 원인과 증상, 관리법 (밤 다리 불편)",
    summary:
      "밤에 다리가 근질거려 잠을 설치는 하지불안증후군의 원인(도파민·철분·유전)과 증상, 진단·철분 검사, 카페인 줄이기·마사지 등 생활 관리와 치료, 진료과까지 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/restless-legs-syndrome.html",
    image: "/img/restless-legs-syndrome-1.jpg",
  },
  {
    id: "eye-floaters-causes",
    title: "비문증 원인과 증상, 위험 신호 (눈앞 날파리)",
    summary:
      "눈앞에 날파리·점이 떠다니는 비문증의 원인(노화·근시·망막질환)과 증상, 광시증·시야 가림 등 바로 안과 가야 할 위험 신호, 진단·치료와 관리법을 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/eye-floaters-causes.html",
    image: "/img/eye-floaters-causes-1.jpg",
  },
  {
    id: "kimchi-benefits",
    title: "김치 효능과 똑똑하게 먹는 법 (유산균·나트륨)",
    summary:
      "김치 효능(유산균·식이섬유)과 장 건강·체중·면역 연구, 나트륨 주의와 하루 적정량, 저염·백김치 등 똑똑하게 먹는 법까지 정리했습니다.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/kimchi-benefits.html",
    image: "/img/kimchi-benefits-1.jpg",
  },
  {
    id: "mushroom-benefits",
    title: "버섯 효능과 똑똑하게 먹는 법 (베타글루칸·비타민D)",
    summary:
      "버섯 효능(베타글루칸·식이섬유·비타민D)과 종류별 강점, 햇볕에 말려 비타민D 늘리는 법, 기름과 함께 먹는 법, 야생버섯·신장 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/mushroom-benefits.html",
    image: "/img/mushroom-benefits-1.jpg",
  },
  {
    id: "sports-toto-soccer-72",
    title: "스포츠토토 축구토토 승무패 72회차 결과 (1등 1건)",
    summary:
      "스포츠토토 축구토토 승무패 72회차 적중 결과. 1등 1건 4억 7,983만원, 14경기 원정 강세(홈1·무4·원정9). 등수별 적중 건수·적중금 정리.",
    category: "lottery",
    date: "2026-12-06",
    url: "/posts/sports-toto-soccer-72.html",
    image: "/img/sports-toto-soccer-72-1.jpg",
  },
  {
    id: "mega-millions-2026-12-04",
    title: "메가밀리언 당첨번호 (2026년 12월 4일 추첨)",
    summary:
      "미국 메가밀리언 2026년 12월 4일 당첨번호 10·17·23·33·49, 메가볼 13. 잭팟 약 7억 3,400만 달러, 1등 당첨자 없음. 다음 추첨 정보 정리.",
    category: "lottery",
    date: "2026-12-06",
    url: "/posts/mega-millions-2026-12-04.html",
    image: "/img/mega-millions-2026-12-04-1.jpg",
  },
  {
    id: "powerball-2026-12-05",
    title: "파워볼 당첨번호 (2026년 12월 5일 추첨)",
    summary:
      "미국 파워볼 2026년 12월 5일 당첨번호 3·8·36·38·44, 파워볼 7, 파워플레이 2배. 잭팟 약 9,500만 달러, 1등 당첨자 없음. 다음 추첨 정보 정리.",
    category: "lottery",
    date: "2026-12-06",
    url: "/posts/powerball-2026-12-05.html",
    image: "/img/powerball-2026-12-05-1.jpg",
  },
  {
    id: "pension-lottery-720-344",
    title: "연금복권720+ 344회 당첨번호 (2026년 12월 3일 추첨)",
    summary:
      "연금복권720+ 344회 1등 당첨번호 2조 980317, 보너스 각 조 023986. 1등 2명 월 700만원 20년. 등수별 당첨 결과와 당첨금, 확인 방법 정리.",
    category: "lottery",
    date: "2026-12-06",
    url: "/posts/pension-lottery-720-344.html",
    image: "/img/pension-lottery-720-344-1.jpg",
  },
  {
    id: "lotto-645-1253",
    title: "로또 1253회 당첨번호 (2026년 12월 5일 추첨)",
    summary:
      "로또 1253회 당첨번호 6·12·16·20·32·41, 보너스 18. 1등 16명 각 16억 8143만원. 등수별 당첨자 수와 당첨금, 확인·수령 방법 정리.",
    category: "lottery",
    date: "2026-12-06",
    url: "/posts/lotto-645-1253.html",
    image: "/img/lotto-645-1253-1.jpg",
  },
  {
    id: "bell-pepper-benefits",
    title: "파프리카 효능과 똑똑하게 먹는 법",
    summary:
      "파프리카 효능(비타민C·베타카로틴)과 색깔별 영양 차이, 먹는 법·보관, 피망과 차이까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/bell-pepper-benefits.html",
    image: "/img/bell-pepper-benefits-1.jpg",
  },
  {
    id: "walnut-benefits",
    title: "호두 효능과 똑똑하게 먹는 법",
    summary:
      "호두 효능(오메가3 ALA·불포화지방)과 뇌 건강 근거, 하루 적정량·보관법, 열량·알레르기 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/walnut-benefits.html",
    image: "/img/walnut-benefits-1.jpg",
  },
  {
    id: "seaweed-benefits",
    title: "미역 효능과 똑똑하게 먹는 법",
    summary:
      "미역 효능(요오드·알긴산·칼슘)과 요오드 과잉·갑상선 관계, 하루 적정량, 임산부 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/seaweed-benefits.html",
    image: "/img/seaweed-benefits-1.jpg",
  },
  {
    id: "black-bean-benefits",
    title: "검은콩 효능과 똑똑하게 먹는 법",
    summary:
      "검은콩 효능(안토시아닌·이소플라본·단백질)과 탈모·갱년기 근거, 콩물·보관법, 통풍·신장 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/black-bean-benefits.html",
    image: "/img/black-bean-benefits-1.jpg",
  },
  {
    id: "beetroot-benefits",
    title: "비트 효능과 똑똑하게 먹는 법",
    summary:
      "비트 효능(질산염·혈압·베탈레인)과 생즙·샐러드 먹는 법, 보관법, 신장결석·소변 붉어짐 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/beetroot-benefits.html",
    image: "/img/beetroot-benefits-1.jpg",
  },
  {
    id: "almond-benefits",
    title: "아몬드 효능과 똑똑하게 먹는 법",
    summary:
      "아몬드 효능(비타민E·불포화지방·식이섬유)과 하루 적정량, 생·구운·보관법, 신장결석 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/almond-benefits.html",
    image: "/img/almond-benefits-1.jpg",
  },
  {
    id: "mackerel-benefits",
    title: "고등어 효능과 똑똑하게 먹는 법",
    summary:
      "고등어 효능(오메가3·단백질·비타민D)과 구이·조림 요령, 보관법, 통풍·나트륨 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-06",
    url: "/posts/mackerel-benefits.html",
    image: "/img/mackerel-benefits-1.jpg",
  },
  {
    id: "salmon-benefits",
    title: "연어 효능과 똑똑하게 먹는 법",
    summary:
      "연어 효능(오메가3·단백질·비타민D)과 생·구이·훈제 차이, 보관법, 수은·임산부 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/salmon-benefits.html",
    image: "/img/salmon-benefits-1.jpg",
  },
  {
    id: "acid-reflux-gerd",
    title: "역류성 식도염 증상과 생활 관리법",
    summary:
      "역류성 식도염 증상(가슴 쓰림·목 이물감)과 원인, 피해야 할 음식·자는 자세, 병원 신호까지 정리했어요.",
    category: "info",
    date: "2026-12-05",
    url: "/posts/acid-reflux-gerd.html",
    image: "/img/acid-reflux-gerd-1.jpg",
  },
  {
    id: "blueberry-benefits",
    title: "블루베리 효능과 똑똑하게 먹는 법",
    summary:
      "블루베리 효능(안토시아닌·항산화·눈)과 생·냉동 차이, 하루 적정량, 당뇨·가당 주의까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/blueberry-benefits.html",
    image: "/img/blueberry-benefits-1.jpg",
  },
  {
    id: "cabbage-benefits",
    title: "양배추 효능과 똑똑하게 먹는 법",
    summary:
      "양배추 효능(비타민U·식이섬유·설포라판)과 생·익힘 조리법, 하루 적정량·보관, 갑상선·가스 주의까지 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/cabbage-benefits.html",
    image: "/img/cabbage-benefits-1.jpg",
  },
  {
    id: "spinach-benefits",
    title: "시금치 효능과 똑똑하게 먹는 법",
    summary:
      "시금치 효능(철분·엽산·루테인)과 수산·결석 걱정, 데치기·보관법, 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/spinach-benefits.html",
    image: "/img/spinach-benefits-1.jpg",
  },
  {
    id: "carrot-benefits",
    title: "당근 효능과 똑똑하게 먹는 법",
    summary:
      "당근 효능(베타카로틴·비타민A·눈 건강)과 생·익힘 흡수율, 하루 적정량, 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/carrot-benefits.html",
    image: "/img/carrot-benefits-1.jpg",
  },
  {
    id: "mandarin-benefits",
    title: "귤 효능과 똑똑하게 먹는 법",
    summary:
      "귤 효능(비타민C·식이섬유·칼륨)과 하루 적정량, 흰 부분·보관법, 당뇨 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/mandarin-benefits.html",
    image: "/img/mandarin-benefits-1.jpg",
  },
  {
    id: "tofu-benefits",
    title: "두부 효능과 똑똑하게 먹는 법",
    summary:
      "두부 효능(식물성 단백질·이소플라본·칼슘)과 종류·보관법, 신장·갑상선 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/tofu-benefits.html",
    image: "/img/tofu-benefits-1.jpg",
  },
  {
    id: "green-tea-benefits",
    title: "녹차 효능과 똑똑하게 마시는 법",
    summary:
      "녹차 효능(카테킨·EGCG 항산화)과 우리는 법, 하루 적정량·철분·카페인 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/green-tea-benefits.html",
    image: "/img/green-tea-benefits-1.jpg",
  },
  {
    id: "egg-benefits",
    title: "달걀 효능과 똑똑하게 먹는 법",
    summary:
      "달걀 효능(완전 단백질·콜린·루테인)과 콜레스테롤 논점, 하루 적정량·당뇨 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/egg-benefits.html",
    image: "/img/egg-benefits-1.jpg",
  },
  {
    id: "avocado-benefits",
    title: "아보카도 효능과 똑똑하게 먹는 법",
    summary:
      "아보카도 효능(단일불포화지방·칼륨·식이섬유)과 고르기·후숙법, 하루 적정량·신장·항응고제 주의점까지 정리했어요.",
    category: "food",
    date: "2026-12-05",
    url: "/posts/avocado-benefits.html",
    image: "/img/avocado-benefits-1.jpg",
  },
  {
    id: "banana-benefits",
    title: "바나나 효능과 똑똑하게 먹는 법",
    summary:
      "바나나 효능(칼륨·식이섬유)과 익은 정도별 혈당 차이, 하루 적정량·신장·당뇨 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/banana-benefits.html",
    image: "/img/banana-benefits-1.jpg",
  },
  {
    id: "constipation-causes",
    title: "변비 원인과 완화법",
    summary:
      "변비 원인(수분·식이섬유·배변 습관)과 완화 방법, 변비약 주의점, 병원 가야 할 경고 신호까지 정리했어요.",
    category: "info",
    date: "2026-12-04",
    url: "/posts/constipation-causes.html",
    image: "/img/constipation-causes-1.jpg",
  },
  {
    id: "tomato-benefits",
    title: "토마토 효능과 똑똑하게 먹는 법",
    summary:
      "토마토 효능(리코펜 항산화)과 기름과 함께 익혀 먹는 법, 신장질환·보충제 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/tomato-benefits.html",
    image: "/img/tomato-benefits-1.jpg",
  },
  {
    id: "garlic-benefits",
    title: "마늘 효능과 똑똑하게 먹는 법",
    summary:
      "마늘 효능(알리신·혈압 관리 근거)과 생마늘·익힌 마늘 먹는 법, 위장 자극·약 상호작용 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/garlic-benefits.html",
    image: "/img/garlic-benefits-1.jpg",
  },
  {
    id: "radish-benefits",
    title: "무 효능과 똑똑하게 먹는 법",
    summary:
      "무 효능(디아스타제 소화 효소·비타민C·식이섬유)과 생채·무즙 먹는 법, 위장 자극 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/radish-benefits.html",
    image: "/img/radish-benefits-1.jpg",
  },
  {
    id: "ginger-benefits",
    title: "생강 효능과 똑똑하게 먹는 법",
    summary:
      "생강 효능(진저롤·쇼가올)과 메스꺼움 완화 근거, 생강차 먹는 법, 위장 자극·항응고제 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/ginger-benefits.html",
    image: "/img/ginger-benefits-1.jpg",
  },
  {
    id: "kabocha-benefits",
    title: "단호박 효능과 똑똑하게 먹는 법",
    summary:
      "단호박 효능(베타카로틴·식이섬유·칼륨)과 손질·찌는 법, 껍질째 먹기, 당뇨·신장 주의점까지 한눈에 정리했어요.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/kabocha-benefits.html",
    image: "/img/kabocha-benefits-1.jpg",
  },
  {
    id: "shingles",
    title: "대상포진 초기 증상과 원인, 치료 골든타임 72시간",
    summary:
      "대상포진의 원인(수두 바이러스 재활성화)과 초기 증상, 발진 후 72시간 치료 골든타임, 포진 후 신경통 등 합병증과 예방·병원까지 정리했습니다.",
    category: "info",
    date: "2026-12-04",
    url: "/posts/shingles.html",
    image: "/img/shingles-1.jpg",
  },
  {
    id: "apple-benefits",
    title: "사과 효능과 똑똑하게 먹는 법 (펙틴·껍질째)",
    summary:
      "사과의 효능(펙틴·폴리페놀)과 콜레스테롤·혈당·항산화 관점, 껍질째 먹는 법과 씨·당·보관 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-04",
    url: "/posts/apple-benefits.html",
    image: "/img/apple-benefits-1.jpg",
  },
  {
    id: "tonsillitis",
    title: "편도염 증상과 원인, 치료·관리법 (목감기와 구별)",
    summary:
      "편도염의 원인(세균·바이러스)과 증상, 목감기와의 구별, 수분·휴식 관리와 항생제, 병원에 가야 하는 신호·수술 기준까지 정리했습니다.",
    category: "info",
    date: "2026-12-04",
    url: "/posts/tonsillitis.html",
    image: "/img/tonsillitis-1.jpg",
  },
  {
    id: "onion-benefits",
    title: "양파 효능과 똑똑하게 먹는 법 (퀘르세틴·생양파 주의)",
    summary:
      "양파의 효능(퀘르세틴·알리신)과 혈관·콜레스테롤 관점의 근거, 생양파·익힌 양파·매운맛 줄이기·보관법과 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-03",
    url: "/posts/onion-benefits.html",
    image: "/img/onion-benefits-1.jpg",
  },
  {
    id: "male-menopause",
    title: "남성 갱년기 증상과 원인, 관리·치료법 총정리",
    summary:
      "남성 갱년기의 원인(테스토스테론 감소)과 증상(성욕 저하·피로·우울), 운동·수면·식단 관리와 호르몬 치료·검사까지 정리했습니다.",
    category: "info",
    date: "2026-12-03",
    url: "/posts/male-menopause.html",
    image: "/img/male-menopause-1.jpg",
  },
  {
    id: "broccoli-benefits",
    title: "브로콜리 효능과 영양 살려 먹는 법 (데치기·주의점)",
    summary:
      "브로콜리의 효능(비타민C·K·식이섬유·항산화)과 영양 살려 먹는 법(데치기·찌기·줄기), 가스·갑상선·와파린 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-03",
    url: "/posts/broccoli-benefits.html",
    image: "/img/broccoli-benefits-1.jpg",
  },
  {
    id: "hand-eczema",
    title: "주부습진 원인과 관리법, 손 습진 제대로 다스리는 법",
    summary:
      "주부습진(손 습진)의 원인(물·세제 자극)과 증상, 보습·스테로이드 연고·냉습포 관리, 고무장갑·면장갑 사용법과 예방 수칙까지 정리했습니다.",
    category: "info",
    date: "2026-12-03",
    url: "/posts/hand-eczema.html",
    image: "/img/hand-eczema-1.jpg",
  },
  {
    id: "sweet-potato-benefits",
    title: "고구마 효능과 똑똑하게 먹는 법 (다이어트·혈당)",
    summary:
      "고구마의 효능(식이섬유·베타카로틴·칼륨)과 다이어트·혈당 관점, 찌기·껍질째 먹는 법, 가스·당뇨·신장 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-03",
    url: "/posts/sweet-potato-benefits.html",
    image: "/img/sweet-potato-benefits-1.jpg",
  },
  {
    id: "knee-pain-causes",
    title: "무릎 통증 원인과 관리법, 원인별 특징 총정리",
    summary:
      "무릎 통증의 원인별 특징(퇴행성 관절염·연골연화증·연골판 손상·슬개건염)과 체중·근력·찜질 관리, 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-03",
    url: "/posts/knee-pain-causes.html",
    image: "/img/knee-pain-causes-1.jpg",
  },
  {
    id: "carpal-tunnel-syndrome",
    title: "손목터널증후군 원인과 증상, 관리·치료법 총정리",
    summary:
      "손목터널증후군(수근관증후군)의 원인·증상(엄지·검지 저림, 야간 저림), 보조기·스트레칭 관리와 치료, 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-03",
    url: "/posts/carpal-tunnel-syndrome.html",
    image: "/img/carpal-tunnel-syndrome-1.jpg",
  },
  {
    id: "dandruff-causes",
    title: "비듬 원인과 관리법, 약용 샴푸 제대로 쓰는 법",
    summary:
      "비듬의 원인(말라세지아·피지·건조)과 지루성 두피염 차이, 약용 샴푸 성분·사용법, 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-03",
    url: "/posts/dandruff-causes.html",
    image: "/img/dandruff-causes-1.jpg",
  },
  {
    id: "vitamin-k-foods",
    title: "비타민K 많은 음식과 K1·K2 차이, 섭취 주의점",
    summary:
      "비타민K가 많은 음식(녹색 잎채소·발효식품)과 K1·K2 차이, 혈액응고·뼈 건강 역할, 와파린 복용 시 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-03",
    url: "/posts/vitamin-k-foods.html",
    image: "/img/vitamin-k-foods-1.jpg",
  },
  {
    id: "thehyundai-christmas-village",
    title: "더현대 서울 크리스마스 빌리지 2026 방문 가이드와 웨이팅 꿀팁",
    summary:
      "더현대 서울 크리스마스 빌리지 2026 운영 기간·테마·예약 방법을 정리했어요. 더현대Hi 앱 사전예약과 현장 대기, 덜 붐비는 시간 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/thehyundai-christmas-village.html",
    image: "",
  },
  {
    id: "seoul-christmas-date-course",
    title: "2026 서울 크리스마스 데이트 코스 가볼만한 곳 BEST 7",
    summary:
      "2026 서울 크리스마스 데이트 코스를 BEST 7로 정리했어요. 더현대·롯데타운·신세계 미디어파사드 등 명소별 기간·시간·교통과 낮/야경 추천 코스를 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/seoul-christmas-date-course.html",
    image: "",
  },
  {
    id: "seoul-christmas-cafe",
    title: "서울 근교 크리스마스 분위기 카페 BEST 5",
    summary:
      "서울 근교 크리스마스 분위기 카페를 유형별로 고르는 법과 사진 잘 나오는 시간대까지 정리했어요. 트리·포토존 카페 찾는 팁과 방문 전 확인 포인트를 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/seoul-christmas-cafe.html",
    image: "",
  },
  {
    id: "no-oven-christmas-food",
    title: "오븐 없이 만드는 크리스마스 홈파티 음식 10가지",
    summary:
      "오븐 없이 에어프라이어·프라이팬·전자레인지로 만드는 크리스마스 홈파티 음식 10가지를 재료·순서·시간과 함께 정리했어요. 플레이팅 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/no-oven-christmas-food.html",
    image: "",
  },
  {
    id: "netflix-christmas-movies",
    title: "넷플릭스 크리스마스 영화 추천 BEST 10 (2026)",
    summary:
      "넷플릭스 크리스마스 영화 추천 10편을 가족·로맨스·애니 장르별로 정리했어요. 스포일러 없는 소개와 정주행 순서, 시청 전 제공 여부 확인 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/netflix-christmas-movies.html",
    image: "",
  },
  {
    id: "kindergarten-christmas-card",
    title: "어린이집·유치원 크리스마스 카드 문구 예시",
    summary:
      "어린이집·유치원 크리스마스 카드 문구를 선생님·학부모·아이용으로 정리했어요. 바로 복사해 쓰는 예시와 카드 꾸미기 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/kindergarten-christmas-card.html",
    image: "",
  },
  {
    id: "indoor-christmas-date",
    title: "비 와도 OK! 크리스마스 실내 데이트 명소 BEST 7",
    summary:
      "비·추위 걱정 없는 크리스마스 실내 데이트 명소 7곳을 정리했어요. 아쿠아리움·전시·공방 등 날씨 상관없는 코스와 예약 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/indoor-christmas-date.html",
    image: "",
  },
  {
    id: "gyeonggi-christmas-spots",
    title: "경기·서울 근교 크리스마스 명소 BEST 6 (루덴시아·시몬스테라스 등)",
    summary:
      "경기·서울 근교 크리스마스 명소 6곳을 거리·입장료·추천 시간대와 함께 정리했어요. 루덴시아·시몬스테라스 등 당일치기 코스와 차 없이 가는 법까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/gyeonggi-christmas-spots.html",
    image: "",
  },
  {
    id: "english-christmas-card-messages",
    title: "영어 크리스마스 카드 문구 + 한글 해석 모음",
    summary:
      "영어 크리스마스 카드 문구를 연인·가족·친구·비즈니스별로 한글 해석과 함께 정리했어요. 자주 틀리는 표현과 카드 맺음말까지 바로 복사해 쓰세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/english-christmas-card-messages.html",
    image: "",
  },
  {
    id: "daiso-christmas-decor",
    title: "다이소 크리스마스 소품으로 집 꾸미기｜1만 원대 인테리어",
    summary:
      "다이소 크리스마스 소품으로 1만 원대 집 꾸미기를 공간별로 정리했어요. 현관·거실·창문·식탁 꾸미기 아이디어와 시즌 후 보관법까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/daiso-christmas-decor.html",
    image: "",
  },
  {
    id: "christmas-tree-decor",
    title: "2026 크리스마스 트리 꾸미기 아이디어 & 컬러 테마 20선",
    summary:
      "2026 크리스마스 트리 꾸미기를 컬러 테마 20가지로 정리했어요. 공간별 트리 크기 고르는 법, 조명 감는 순서, 반려동물·아이 안전 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-tree-decor.html",
    image: "",
  },
  {
    id: "christmas-tree-cake",
    title: "크리스마스 트리 케이크 만들기 (롤케이크로 쉽게)",
    summary:
      "크리스마스 트리 케이크를 시판 롤케이크로 쉽게 만드는 법을 재료표·단계별로 정리했어요. 생크림 실패 줄이는 팁과 장식 아이디어, 보관법까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-tree-cake.html",
    image: "",
  },
  {
    id: "christmas-party-food-21",
    title: "크리스마스 홈파티 음식 21가지 모음｜안주·메인·디저트까지",
    summary:
      "크리스마스 홈파티 음식 21가지를 핑거푸드·메인·디저트 카테고리별로 모았어요. 아이 있는 집 추천 조합과 한눈 표까지 참고해 메뉴를 쉽게 정하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-party-food-21.html",
    image: "",
  },
  {
    id: "christmas-movies-kids",
    title: "아이랑 보기 좋은 크리스마스 영화 추천｜연령별 가족 영화 리스트",
    summary:
      "아이와 보기 좋은 크리스마스 영화를 미취학·초등 저학년·고학년 연령별로 정리했어요. 영화별 특징과 고르는 기준, 관람등급·OTT 확인 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-movies-kids.html",
    image: "",
  },
  {
    id: "christmas-market-2026",
    title: "크리스마스 마켓 가볼만한 곳 2026 (잠실·청계천·광화문)",
    summary:
      "2026 크리스마스 마켓 일정을 잠실 롯데타운·광화문·청계천 중심으로 정리했어요. 마켓별 특징과 먹거리·쇼핑 팁, 방문 전 준비물까지 한눈에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-market-2026.html",
    image: "",
  },
  {
    id: "christmas-kids-craft",
    title: "아이와 만드는 크리스마스 리스·미술 놀이 5가지",
    summary:
      "아이와 함께하는 크리스마스 리스·미술 놀이 5가지를 준비물·순서·소요 시간·안전 주의와 함께 정리했어요. 완성작 활용법까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-kids-craft.html",
    image: "",
  },
  {
    id: "christmas-kakao-messages",
    title: "카톡으로 보내기 좋은 크리스마스 인사말 50가지",
    summary:
      "카톡으로 바로 복사해 쓰는 크리스마스 인사말 50가지를 단체방·개인·거래처·재치·짧은 문구로 정리했어요. 보내기 좋은 시간과 매너까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-kakao-messages.html",
    image: "",
  },
  {
    id: "christmas-homeparty-menu",
    title: "크리스마스 홈파티 메뉴 BEST 9, 쉬운 연말 파티요리 레시피",
    summary:
      "크리스마스 홈파티 메뉴를 전채·메인·디저트 BEST 9로 정리했어요. 4인·6인 구성 공식과 하루 전/당일 준비 타임라인, 장보기 리스트까지 한 번에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-homeparty-menu.html",
    image: "",
  },
  {
    id: "christmas-gift-under-30000",
    title: "3만 원 이하 크리스마스 선물 추천 BEST 15 (남자·여자)",
    summary:
      "3만원 이하 크리스마스 선물을 남자·여자·공통템으로 15가지 정리했어요. 저렴해도 센스 있어 보이는 기준과 포장·메시지 팁까지 한 번에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-under-30000.html",
    image: "",
  },
  {
    id: "christmas-gift-top30",
    title: "2026 크리스마스 선물 추천 TOP 30｜연령대별 인기 선물과 예산 총정리",
    summary:
      "2026 크리스마스 선물 추천을 연령대별·예산별로 정리했어요. 영유아부터 부모님까지 받는 사람에 맞는 선물과 1만~10만원대 예산 가이드를 한눈에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-top30.html",
    image: "",
  },
  {
    id: "christmas-gift-for-parents",
    title: "부모님 크리스마스 선물 추천｜건강·실용템 위주 8가지",
    summary:
      "부모님 크리스마스 선물을 건강·실용·추억 중심 8가지로 정리했어요. 고르는 기준과 건강기능식품 선물 시 주의점, 경험 선물 아이디어까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-for-parents.html",
    image: "",
  },
  {
    id: "christmas-gift-for-kids",
    title: "아이들이 받고 싶어 하는 크리스마스 선물 BEST 10 (나이별 정리)",
    summary:
      "아이 크리스마스 선물을 3~5세·6~8세·9~12세 나이별로 정리했어요. 발달 포인트와 안전(KC 인증) 체크, 산타 선물 준비 팁까지 한눈에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-for-kids.html",
    image: "",
  },
  {
    id: "christmas-gift-for-couple",
    title: "연인에게 주기 좋은 크리스마스 선물 BEST 20, 커플템부터 각인 액세서리까지",
    summary:
      "연인 크리스마스 선물을 연애 기간별로 정리했어요. 여자친구·남자친구 선물 BEST와 커플템·각인 액세서리, 주문 제작 마감 일정 주의까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-for-couple.html",
    image: "",
  },
  {
    id: "christmas-gift-coworker",
    title: "직장 동료·상사에게 부담 없는 크리스마스 선물 10가지",
    summary:
      "직장 동료·상사 크리스마스 선물을 부담 없는 10가지로 정리했어요. 금액선·피해야 할 선물 같은 매너와 팀 전체용 선물, 카드 문구 예시까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-coworker.html",
    image: "",
  },
  {
    id: "christmas-gift-by-price",
    title: "금액대별 크리스마스 선물 추천｜1만·3만·5만·10만 원대",
    summary:
      "금액대별 크리스마스 선물을 1만·3만·5만·10만 원대로 정리했어요. 교환선물·마니또부터 특별한 선물까지 예산에 맞는 아이템과 고르는 원칙을 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-by-price.html",
    image: "",
  },
  {
    id: "christmas-gift-by-friend-type",
    title: "친구 유형별 크리스마스·연말 선물 추천 총정리",
    summary:
      "친구 크리스마스·연말 선물을 유형별로 정리했어요. 집순이·운동파·커피러버·뷰티덕후·자취 친구 등 성향에 딱 맞는 선물을 매칭표와 함께 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-gift-by-friend-type.html",
    image: "",
  },
  {
    id: "christmas-facts-trivia",
    title: "크리스마스에 대해 몰랐던 사실 10가지｜유래와 상식 총정리",
    summary:
      "크리스마스 유래와 산타·트리·양말 풍습의 기원, 나라별 크리스마스, 한국의 성탄절까지 흥미로운 사실 10가지로 정리했어요. 통설과 사실을 구분해 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-facts-trivia.html",
    image: "",
  },
  {
    id: "christmas-card-messages",
    title: "크리스마스 카드 문구 모음집｜연인·가족·직장 동료별 총정리",
    summary:
      "크리스마스 카드 문구를 연인·가족·친구·직장 동료별로 바로 복사해 쓸 수 있게 정리했어요. 짧은 한 줄 문구와 카드 쓰는 기본 구조까지 한 번에 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-card-messages.html",
    image: "",
  },
  {
    id: "christmas-cake-2026",
    title: "2026 호텔·브랜드 크리스마스 케이크 총정리｜가격·예약 일정",
    summary:
      "2026 크리스마스 케이크를 호텔·베이커리 브랜드·가성비로 나눠 가격과 예약 일정을 정리했어요. 신라·조선·파리바게뜨·뚜레쥬르 가격과 예약 오픈일을 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/christmas-cake-2026.html",
    image: "",
  },
  {
    id: "busan-christmas-spots",
    title: "부산 크리스마스 가볼만한 곳｜빛축제·데이트 코스 총정리",
    summary:
      "부산 크리스마스 명소를 해운대 빛축제·광복로 트리축제 등 빛축제 일정과 함께 정리했어요. 1일 데이트 코스와 주차·교통 팁까지 확인하세요.",
    category: "life",
    date: "2026-12-03",
    url: "/posts/busan-christmas-spots.html",
    image: "",
  },
  {
    id: "hoarse-voice-causes",
    title: "쉰 목소리 원인과 관리법, 언제 병원 가야 할까",
    summary:
      "쉰 목소리의 원인부터 집에서 하는 관리법, 2주 이상 지속·목소리가 안 나올 때 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/hoarse-voice-causes.html",
    image: "/img/hoarse-voice-causes-1.jpg",
  },
  {
    id: "oatmeal-oats-benefits",
    title: "오트밀(귀리) 효능과 똑똑하게 먹는 법 (종류·혈당)",
    summary:
      "오트밀(귀리)의 효능(베타글루칸·콜레스테롤·혈당)과 스틸컷·롤드·인스턴트 종류 차이, 혈당을 생각한 먹는 법과 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-02",
    url: "/posts/oatmeal-oats-benefits.html",
    image: "/img/oatmeal-oats-benefits-1.jpg",
  },
  {
    id: "earwax-removal",
    title: "귀지 제거, 면봉으로 파도 될까 (올바른 관리법·병원)",
    summary:
      "귀지의 역할과 자연 배출, 면봉으로 귀 파면 안 되는 이유, 안전한 귀 관리법과 이비인후과에 가야 하는 경우까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/earwax-removal.html",
    image: "/img/earwax-removal-1.jpg",
  },
  {
    id: "nuts-daily-amount",
    title: "견과류 하루 적정량과 똑똑하게 먹는 법 (효능·보관)",
    summary:
      "견과류 하루 적정량(한 줌·아몬드 20~25알)과 견과류별 효능, 똑똑하게 먹는 법, 과다 섭취·보관·알레르기 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-02",
    url: "/posts/nuts-daily-amount.html",
    image: "/img/nuts-daily-amount-1.jpg",
  },
  {
    id: "pms-premenstrual-syndrome",
    title: "월경전증후군(PMS) 증상과 완화법 (원인·PMDD 차이)",
    summary:
      "월경전증후군(PMS)의 원인과 감정·신체 증상, 집에서의 완화 생활습관, PMDD와의 차이와 병원에 가야 하는 경우까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/pms-premenstrual-syndrome.html",
    image: "/img/pms-premenstrual-syndrome-1.jpg",
  },
  {
    id: "daily-water-intake",
    title: "하루 물 섭취량, 얼마가 적당할까 (체중 공식·주의점)",
    summary:
      "하루 물 섭취량 권장량과 체중 공식, 운동·더위 등 상황별 조절, 너무 많이 마실 때의 위험과 질환 시 주의까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/daily-water-intake.html",
    image: "/img/daily-water-intake-1.jpg",
  },
  {
    id: "teeth-grinding-bruxism",
    title: "이갈이 원인과 치료, 관리법 (마우스피스·보톡스·증상)",
    summary:
      "이갈이의 원인과 치아 마모·턱 통증 증상, 스트레스·수면 관리와 맞춤 마우스피스·보톡스 치료, 병원 진료가 필요한 경우까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/teeth-grinding-bruxism.html",
    image: "/img/teeth-grinding-bruxism-1.jpg",
  },
  {
    id: "nail-biting-habit",
    title: "손톱 물어뜯는 습관, 원인과 고치는 법 (교조증·건강 영향)",
    summary:
      "손톱 물어뜯는 습관의 원인(불안·교조증)과 감염·치아 손상 등 건강 영향, 끊는 방법과 전문가 상담이 필요한 경우까지 정리했습니다.",
    category: "info",
    date: "2026-12-02",
    url: "/posts/nail-biting-habit.html",
    image: "/img/nail-biting-habit-1.jpg",
  },
  {
    id: "winter-seasonal-fruits",
    title: "겨울 제철 과일 종류와 효능 (귤·한라봉·딸기·사과)",
    summary:
      "겨울 제철 과일(귤·한라봉·딸기·사과)의 영양과 효능, 비타민C를 잘 챙기는 법, 당뇨 등 섭취 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-02",
    url: "/posts/winter-seasonal-fruits.html",
    image: "/img/winter-seasonal-fruits-1.jpg",
  },
  {
    id: "angular-cheilitis",
    title: "입꼬리 갈라짐(구각염) 원인과 관리법 (연고·비타민·병원)",
    summary:
      "입꼬리 갈라짐(구각염)의 원인과 보습·자극 줄이기, 원인별 연고 사용과 비타민 관리, 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/angular-cheilitis.html",
    image: "/img/angular-cheilitis-1.jpg",
  },
  {
    id: "frequent-burping-causes",
    title: "트림이 자주 나오는 이유와 줄이는 법 (원인·병원 신호)",
    summary:
      "트림이 자주 나오는 이유(공기 삼킴·음식·위장 질환)와 줄이는 생활습관, 병원에 가야 하는 위험 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/frequent-burping-causes.html",
    image: "/img/frequent-burping-causes-1.jpg",
  },
  {
    id: "athletes-foot-tinea",
    title: "무좀 원인과 치료, 재발 막는 법 (지간형·수포형·각화형)",
    summary:
      "무좀의 원인과 지간형·수포형·각화형 종류, 바르는 약·먹는 약 치료와 손발톱 무좀 차이, 재발을 막는 생활수칙까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/athletes-foot-tinea.html",
    image: "/img/athletes-foot-tinea-1.jpg",
  },
  {
    id: "hyperhidrosis-sweating",
    title: "다한증 원인과 관리법 (손·발·겨드랑이 땀, 치료)",
    summary:
      "다한증(손·발·겨드랑이 땀)의 원인과 집에서의 생활관리, 바르는 약·이온영동·보톡스·수술 치료, 병원에 가야 하는 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/hyperhidrosis-sweating.html",
    image: "/img/hyperhidrosis-sweating-1.jpg",
  },
  {
    id: "easy-bruising-causes",
    title: "멍이 잘 드는 이유와 빨리 빼는 법 (냉·온찜질·병원 신호)",
    summary:
      "멍이 잘 드는 이유(나이·약물·영양·질환)와 냉찜질·온찜질로 빨리 빼는 법, 병원에 가야 하는 위험 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/easy-bruising-causes.html",
    image: "/img/easy-bruising-causes-1.jpg",
  },
  {
    id: "collagen-rich-foods",
    title: "콜라겐 많은 음식과 제대로 챙기는 법 (비타민C·흡수)",
    summary:
      "콜라겐 많은 음식과 흡수의 진실, 단백질·비타민C를 함께 챙기는 법, 콜라겐을 지키는 생활 습관과 보충제 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-01",
    url: "/posts/collagen-rich-foods.html",
    image: "/img/collagen-rich-foods-1.jpg",
  },
  {
    id: "motion-sickness-remedies",
    title: "멀미 예방법과 멀미약 제대로 쓰는 법 (원인·생강·주의)",
    summary:
      "멀미가 생기는 원인부터 차에서 멀미를 줄이는 법, 먹는 약·붙이는 패치 복용 시점과 주의, 생강 등 보조법까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/motion-sickness-remedies.html",
    image: "/img/motion-sickness-remedies-1.jpg",
  },
  {
    id: "hives-urticaria-causes",
    title: "두드러기 원인과 증상, 가라앉히는 법 (급성·만성·응급 신호)",
    summary:
      "두드러기 원인과 증상, 집에서 가라앉히는 관리법, 그리고 호흡곤란·입술 부종 등 응급실에 가야 하는 위험 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/hives-urticaria-causes.html",
    image: "/img/hives-urticaria-causes-1.jpg",
  },
  {
    id: "low-blood-pressure",
    title: "저혈압 원인과 증상, 관리법 (기립성 저혈압·어지럼)",
    summary:
      "저혈압(90/60) 기준과 원인·증상(탈수·약물·심장·기립성 저혈압), 천천히 일어나기·수분·염분 주의 등 관리법, 실신·흉통 등 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/low-blood-pressure.html",
    image: "/img/low-blood-pressure-1.jpg",
  },
  {
    id: "cystitis-care",
    title: "방광염 원인과 증상, 예방법 (빈뇨·배뇨통·재발)",
    summary:
      "방광염의 원인·증상(세균·빈뇨·요절박·배뇨통·혈뇨)과 수분 섭취·소변 참지 않기·올바른 위생 등 예방·관리법, 고열·옆구리 통증(신우신염)·재발 등 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-01",
    url: "/posts/cystitis-care.html",
    image: "/img/cystitis-care-1.jpg",
  },
  {
    id: "sleep-foods",
    title: "잠 잘 오는 음식 | 우유·바나나·키위, 수면에 좋은 식품",
    summary:
      "수면에 좋은 잠 잘 오는 음식(우유·바나나·체리·견과·키위)과 먹는 시점, 카페인·술·야식 등 피해야 할 음식, 음식의 한계와 규칙적인 수면 습관까지 정리했습니다.",
    category: "food",
    date: "2026-11-30",
    url: "/posts/sleep-foods.html",
    image: "/img/sleep-foods-1.jpg",
  },
  {
    id: "diarrhea-causes-care",
    title: "설사 원인과 멈추는 법 (장염·식중독·수분 보충)",
    summary:
      "설사의 원인(바이러스 장염·식중독·과민성대장·약물)과 수분·전해질 보충·부드러운 음식 등 집에서 하는 관리, 지사제 주의점과 혈변·고열·탈수 등 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/diarrhea-causes-care.html",
    image: "/img/diarrhea-causes-care-1.jpg",
  },
  {
    id: "indigestion-relief",
    title: "소화불량 원인과 완화법 (기능성 소화불량·식습관)",
    summary:
      "소화불량(기능성 소화불량)의 원인(위 운동 저하·스트레스·식습관·헬리코박터)과 규칙적 소량 식사·자극 음식 줄이기 등 완화법, 체중감소·삼킴곤란·토혈 등 병원에 가야 할 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/indigestion-relief.html",
    image: "/img/indigestion-relief-1.jpg",
  },
  {
    id: "vitamin-e-foods",
    title: "비타민E 많은 음식 | 아몬드·씨앗·식물성 기름, 함량과 주의",
    summary:
      "항산화 비타민E가 많은 음식(아몬드·해바라기씨·밀배아유·올리브유·시금치)과 함량, 지방과 함께 먹는 흡수법, 하루 섭취 기준, 고용량 보충제 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-30",
    url: "/posts/vitamin-e-foods.html",
    image: "/img/vitamin-e-foods-1.jpg",
  },
  {
    id: "hemorrhoids-care",
    title: "치질 원인과 관리법 (치핵·변비·좌욕)",
    summary:
      "치질(치핵)의 원인·증상(힘주기·변비·임신·출혈·탈항)과 식이섬유·좌욕·배변습관 등 집에서 할 수 있는 관리법, 출혈 반복·3도 이상 등 병원·수술이 필요한 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/hemorrhoids-care.html",
    image: "/img/hemorrhoids-care-1.jpg",
  },
  {
    id: "heart-palpitations-causes",
    title: "가슴 두근거림 원인과 완화법 (카페인·불안·부정맥)",
    summary:
      "가슴 두근거림(심계항진)의 원인(카페인·불안·부정맥·갑상선·빈혈)과 집에서 할 수 있는 관리법, 흉통·실신·호흡곤란 등 병원에 가야 할 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/heart-palpitations-causes.html",
    image: "/img/heart-palpitations-causes-1.jpg",
  },
  {
    id: "leg-swelling-edema",
    title: "다리 붓기 원인과 빼는 법 (오래 앉기·염분·부종)",
    summary:
      "다리 붓기(하지부종)의 원인(오래 앉기·염분·정맥·심장/신장 질환)과 다리 올리기·저염·압박스타킹 등 빼는 법, 한쪽만 붓거나 숨찰 때 병원 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/leg-swelling-edema.html",
    image: "/img/leg-swelling-edema-1.jpg",
  },
  {
    id: "menstrual-cramps-relief",
    title: "생리통 원인과 완화법 (온찜질·진통제·산부인과)",
    summary:
      "생리통의 원인(프로스타글란딘·일차성/이차성)과 온찜질·소염진통제 선제 복용 등 완화법, 자궁내막증 등 산부인과에 가야 할 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/menstrual-cramps-relief.html",
    image: "/img/menstrual-cramps-relief-1.jpg",
  },
  {
    id: "lower-back-pain",
    title: "허리 통증 원인과 완화법 (자세·근육·디스크)",
    summary:
      "허리 통증의 원인(자세·근육 긴장·운동부족·디스크)과 집에서 할 수 있는 스트레칭·관리법, 다리 저림·대소변 장애 등 병원에 가야 할 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/lower-back-pain.html",
    image: "/img/lower-back-pain-1.jpg",
  },
  {
    id: "tmj-jaw-pain",
    title: "턱관절 통증·소리 원인과 관리법 (이갈이·스트레스)",
    summary:
      "턱에서 소리가 나고 아픈 턱관절 통증의 원인과 집에서 할 수 있는 관리법, 병원에 가야 할 신호를 정리했습니다. 이갈이·이악물기·스트레스 관리가 핵심입니다.",
    category: "info",
    date: "2026-11-30",
    url: "/posts/tmj-jaw-pain.html",
    image: "/img/tmj-jaw-pain-1.jpg",
  },
  {
    id: "frequent-sneezing-causes",
    title: "재채기 자주 나는 원인과 줄이는 법 (알레르기 비염)",
    summary:
      "재채기가 자주 나는 원인(알레르기 비염·집먼지진드기·온도차·자극물)과 알레르겐 관리·코세척·습도 등 줄이는 법, 감기와 구별, 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/frequent-sneezing-causes.html",
    image: "/img/frequent-sneezing-causes-1.jpg",
  },
  {
    id: "empty-stomach-foods-avoid",
    title: "공복에 먹으면 안 좋은 음식과 괜찮은 음식 (속쓰림 주의)",
    summary:
      "공복에 먹으면 위를 자극할 수 있는 음식(커피·산성 과일·탄산·단 음식)과 비교적 괜찮은 음식, 근거의 한계, 위염·역류성 식도염이 있는 사람이 주의할 점을 정리했습니다.",
    category: "food",
    date: "2026-11-29",
    url: "/posts/empty-stomach-foods-avoid.html",
    image: "/img/empty-stomach-foods-avoid-1.jpg",
  },
  {
    id: "armpit-odor-causes",
    title: "겨드랑이 냄새 원인과 줄이는 법 (액취증·관리)",
    summary:
      "겨드랑이 냄새(암내)의 원인(아포크린샘·세균·땀·음식·액취증)과 위생·데오드란트·옷 등 줄이는 법, 자가 확인, 심한 액취증 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/armpit-odor-causes.html",
    image: "/img/armpit-odor-causes-1.jpg",
  },
  {
    id: "fatigue-recovery-foods",
    title: "피로회복에 좋은 음식과 피해야 할 음식 (비타민B·복합탄수화물)",
    summary:
      "피로회복에 좋은 음식(비타민B·복합탄수화물·단백질·철분)과 피해야 할 음식(과한 카페인·과음·단 음식), 수면·운동의 중요성, 만성 피로 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-29",
    url: "/posts/fatigue-recovery-foods.html",
    image: "/img/fatigue-recovery-foods-1.jpg",
  },
  {
    id: "cold-sore-herpes",
    title: "입술 물집 원인과 관리법 (단순포진·재발)",
    summary:
      "입술 물집(단순포진)의 원인과 재발 유발 요인(피로·스트레스·햇빛), 집에서 할 수 있는 관리와 전염 주의, 눈 주위·잦은 재발 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/cold-sore-herpes.html",
    image: "/img/cold-sore-herpes-1.jpg",
  },
  {
    id: "ear-fullness-causes",
    title: "귀 먹먹함 원인과 완화법 (이관장애·돌발성 난청 주의)",
    summary:
      "귀가 먹먹한 느낌의 원인(이관기능장애·귀지·중이염·돌발성 난청)과 침 삼키기 등 완화법, 갑작스런 난청·이명·어지럼 등 바로 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/ear-fullness-causes.html",
    image: "/img/ear-fullness-causes-1.jpg",
  },
  {
    id: "prostate-health-foods",
    title: "전립선에 좋은 음식과 피해야 할 음식 (토마토·호박씨)",
    summary:
      "전립선 건강에 좋은 음식(토마토 리코펜·호박씨 아연·오메가3·녹차)과 피해야 할 음식·습관(술·카페인·야식·일부 감기약), 배뇨 증상 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-29",
    url: "/posts/prostate-health-foods.html",
    image: "/img/prostate-health-foods-1.jpg",
  },
  {
    id: "throat-globus-causes",
    title: "목 이물감 원인과 완화법 (역류·후비루·스트레스)",
    summary:
      "목에 뭔가 걸린 느낌(목 이물감)의 원인(역류성 후두염·후비루·인두신경증·스트레스)과 자극 음식 줄이기 등 관리법, 이비인후과에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/throat-globus-causes.html",
    image: "/img/throat-globus-causes-1.jpg",
  },
  {
    id: "brain-memory-foods",
    title: "기억력에 좋은 음식과 뇌 건강 식단 (오메가3·베리)",
    summary:
      "기억력·뇌 건강에 좋은 음식(오메가3 생선·블루베리·견과·달걀 콜린·녹색채소)과 피해야 할 음식, 수면·운동의 중요성, 치매 감별 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-29",
    url: "/posts/brain-memory-foods.html",
    image: "/img/brain-memory-foods-1.jpg",
  },
  {
    id: "brittle-nails-causes",
    title: "손톱 깨짐·갈라짐 원인과 관리법 (건조·영양)",
    summary:
      "손톱이 잘 깨지고 갈라지는 원인(건조·물세제·영양부족·매니큐어·갑상선/빈혈)과 장갑·보습·식단 등 관리법, 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-29",
    url: "/posts/brittle-nails-causes.html",
    image: "/img/brittle-nails-causes-1.jpg",
  },
  {
    id: "joint-health-foods",
    title: "관절에 좋은 음식과 피해야 할 음식 (오메가3·항염)",
    summary:
      "관절 건강에 좋은 음식(오메가3·칼슘·비타민D·비타민C·항산화 채소)과 피해야 할 음식(정제당·가공육·짠음식·튀김·술), 체중 관리의 중요성과 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-28",
    url: "/posts/joint-health-foods.html",
    image: "/img/joint-health-foods-1.jpg",
  },
  {
    id: "hair-loss-foods",
    title: "탈모에 좋은 음식과 영양소 (단백질·철분·아연)",
    summary:
      "탈모·모발 건강에 도움되는 음식(단백질·철분·아연·비오틴·오메가3·비타민D)과 음식의 한계, 주의할 음식(정제탄수·비타민A·셀레늄 과다), 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-28",
    url: "/posts/hair-loss-foods.html",
    image: "/img/hair-loss-foods-1.jpg",
  },
  {
    id: "cracked-heels-care",
    title: "발뒤꿈치 갈라짐 원인과 관리법 (보습·각질)",
    summary:
      "겨울 발뒤꿈치 갈라짐의 원인(건조·반복압력·각질·피부질환)과 씻은 뒤 보습·밤 집중 관리·보습 성분, 당뇨·출혈 등 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/cracked-heels-care.html",
    image: "/img/cracked-heels-care-1.jpg",
  },
  {
    id: "hiccup-stop-remedies",
    title: "딸꾹질 멈추는 법과 원인 (숨참기·찬물)",
    summary:
      "딸꾹질의 원인(횡격막 경련·과식·탄산·스트레스)과 바로 멈추는 법(숨참기·찬물·종이봉투), 자주 날 때 관리, 48시간 이상 지속 시 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/hiccup-stop-remedies.html",
    image: "/img/hiccup-stop-remedies-1.jpg",
  },
  {
    id: "hand-tremor-causes",
    title: "손 떨림 원인과 구별법 (본태성 진전·파킨슨·갑상선)",
    summary:
      "손 떨림의 흔한 원인(생리적 진전·본태성 진전·파킨슨병·갑상선 항진·약물)과 본태성 진전·파킨슨 구별법, 카페인·수면 등 생활 관리, 신경과에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/hand-tremor-causes.html",
    image: "/img/hand-tremor-causes-1.jpg",
  },
  {
    id: "cough-phlegm-foods",
    title: "기침 가래에 좋은 음식 7가지 (도라지·배·꿀)",
    summary:
      "환절기 기침·가래 완화에 도움되는 음식(도라지·배·꿀·생강·따뜻한 차)과 배숙 먹는 법, 수분·습도 관리 생활습관, 병원에 가야 하는 신호를 정리했습니다.",
    category: "food",
    date: "2026-11-28",
    url: "/posts/cough-phlegm-foods.html",
    image: "/img/cough-phlegm-foods-1.jpg",
  },
  {
    id: "bloating-gas-causes",
    title: "복부 팽만 원인과 가스 빼는 법 (과민성대장·공기삼킴)",
    summary:
      "배에 가스가 차는 복부 팽만의 원인(공기삼킴·발효 음식·유당불내증·과민성대장증후군·변비)과 천천히 먹기·식후 걷기 등 가스 빼는 법, 병원에 가야 하는 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/bloating-gas-causes.html",
    image: "/img/bloating-gas-causes-1.jpg",
  },
  {
    id: "eye-redness-causes",
    title: "눈 충혈 원인과 완화법 (결막염·안구건조·피로)",
    summary:
      "눈 충혈의 흔한 원인(결막염·안구건조·눈 피로·렌즈·알레르기·결막하출혈)과 냉찜질·인공눈물 등 집에서 할 수 있는 관리, 병원에 가야 하는 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/eye-redness-causes.html",
    image: "/img/eye-redness-causes-1.jpg",
  },
  {
    id: "gum-bleeding",
    title: "잇몸 출혈 원인과 관리법 (치태·치석·양치)",
    summary:
      "양치할 때 피가 난다면? 잇몸 출혈 원인(치태·치석·호르몬·영양)과 올바른 양치·치실법, 스케일링 등 치과 관리, 치과 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/gum-bleeding.html",
    image: "/img/gum-bleeding-1.jpg",
  },
  {
    id: "food-coma-drowsiness",
    title: "식곤증 원인과 줄이는 법 (혈당·과식·수면)",
    summary:
      "점심만 먹으면 졸리다면? 식곤증 원인(정제 탄수화물·혈당·과식·수면 부족)과 식사 순서·식후 걷기·낮잠으로 줄이는 법, 당뇨·갑상선 등 주의 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-28",
    url: "/posts/food-coma-drowsiness.html",
    image: "/img/food-coma-drowsiness-1.jpg",
  },
  {
    id: "shoulder-stiffness",
    title: "어깨 결림 원인과 스트레칭 (자세·거북목·근막통증)",
    summary:
      "어깨가 돌처럼 뭉친다면? 어깨 결림 원인(자세·거북목·스트레스·근막통증)과 스트레칭·온찜질 완화법, 오십견과의 차이, 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-27",
    url: "/posts/shoulder-stiffness.html",
    image: "/img/shoulder-stiffness-1.jpg",
  },
  {
    id: "skin-health-foods",
    title: "피부에 좋은 음식 총정리 (항산화·오메가3·수분)",
    summary:
      "화장품만으로 부족하다면? 피부에 좋은 음식(비타민C·항산화 채소과일·오메가3·수분)과 오히려 나쁜 음식(당·가공식품), 콜라겐 음식의 진실과 생활습관까지 정리했습니다.",
    category: "food",
    date: "2026-11-27",
    url: "/posts/skin-health-foods.html",
    image: "/img/skin-health-foods-1.jpg",
  },
  {
    id: "nail-ridges",
    title: "손톱 세로줄 원인과 관리법 (노화·건조·보습)",
    summary:
      "손톱에 세로줄이 생겼다면? 대부분 노화·건조가 원인입니다. 세로줄 원인과 가로줄(보우라인) 차이, 보습 관리법과 검은 세로줄·숟가락손톱 등 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-27",
    url: "/posts/nail-ridges.html",
    image: "/img/nail-ridges-1.jpg",
  },
  {
    id: "vitamin-b12-foods",
    title: "비타민B12 많은 음식 총정리 (조개·간·달걀)",
    summary:
      "빈혈·손발저림이 걱정된다면? 비타민B12 많은 음식(조개·간·생선·달걀·유제품)과 채식 시 공급원, 하루 섭취 기준, 노인·약물로 흡수가 떨어지는 경우까지 정리했습니다.",
    category: "food",
    date: "2026-11-27",
    url: "/posts/vitamin-b12-foods.html",
    image: "/img/vitamin-b12-foods-1.jpg",
  },
  {
    id: "nosebleed-causes",
    title: "코피 자주 나는 이유와 멈추는 법 (건조·비염)",
    summary:
      "환절기에 코피가 잦다면? 코피 자주 나는 이유(건조·코 자극·비염·약물)와 고개 숙여 코 끝 압박하는 올바른 지혈법, 재발 예방과 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-27",
    url: "/posts/nosebleed-causes.html",
    image: "/img/nosebleed-causes-1.jpg",
  },
  {
    id: "dark-circles-causes",
    title: "다크서클 원인과 없애는 법 (혈관형·색소형·그림자형)",
    summary:
      "잘 자도 생기는 다크서클, 원인이 다릅니다. 혈관형·색소형·그림자형과 유전·비염 원인을 유형별로 정리하고 수면·냉찜질·자외선 차단 등 관리법과 시술 기준까지 알려드립니다.",
    category: "info",
    date: "2026-11-27",
    url: "/posts/dark-circles-causes.html",
    image: "/img/dark-circles-causes-1.jpg",
  },
  {
    id: "canker-sore-relief",
    title: "구내염 빨리 낫는 법 (원인·소금물·연고·병원)",
    summary:
      "입안이 헐어 따갑다면? 구내염 원인(스트레스·피로·영양결핍)과 빨리 낫는 법(자극 줄이기·소금물·연고·휴식), 피할 민간요법과 2주 넘으면 병원 가는 기준까지 정리했습니다.",
    category: "info",
    date: "2026-11-27",
    url: "/posts/canker-sore-relief.html",
    image: "/img/canker-sore-relief-1.jpg",
  },
  {
    id: "protein-foods",
    title: "단백질 많은 음식 총정리 (닭가슴살·달걀·콩)",
    summary:
      "근육·근감소증이 걱정된다면? 단백질 많은 음식(닭가슴살·달걀·생선·콩·두부)과 함량, 동물성·식물성 차이, 체중당 하루 섭취 기준과 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-27",
    url: "/posts/protein-foods.html",
    image: "/img/protein-foods-1.jpg",
  },
  {
    id: "omega3-foods",
    title: "오메가3 많은 음식 총정리 (고등어·들기름·호두)",
    summary:
      "중성지방이 걱정된다면? 오메가3 많은 음식(고등어·연어·들기름·호두)과 EPA·DHA·ALA 차이, 하루 섭취 기준, 보충제 출혈·약물 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-27",
    url: "/posts/omega3-foods.html",
    image: "/img/omega3-foods-1.jpg",
  },
  {
    id: "calcium-foods",
    title: "칼슘 많은 음식 총정리 (멸치·우유·두부)",
    summary:
      "뼈 건강이 걱정된다면? 칼슘 많은 음식(멸치·우유·두부·채소)과 함량, 비타민D로 흡수 높이는 법, 하루 섭취 기준과 보충제 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/calcium-foods.html",
    image: "/img/calcium-foods-1.jpg",
  },
  {
    id: "iron-foods",
    title: "철분 많은 음식 총정리 (소고기·시금치·콩)",
    summary:
      "쉽게 피로하고 어지럽다면? 철분 많은 음식(소고기·시금치·콩·굴)과 헴철·비헴철 차이, 비타민C로 흡수 높이는 법, 하루 섭취 기준과 보충제 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/iron-foods.html",
    image: "/img/iron-foods-1.jpg",
  },
  {
    id: "vitamin-a-foods",
    title: "비타민A 많은 음식 총정리 (당근·고구마·시금치)",
    summary:
      "눈·피부 건강에 필요한 비타민A, 어떤 음식에 많을까요? 당근·고구마·시금치 등 비타민A 많은 음식과 베타카로틴 흡수 높이는 조리법, 하루 기준과 과다·임신 주의점까지.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/vitamin-a-foods.html",
    image: "/img/vitamin-a-foods-1.jpg",
  },
  {
    id: "chapped-lips",
    title: "입술 트는 이유와 관리법 (건조·습관·영양)",
    summary:
      "겨울마다 입술이 갈라진다면? 입술 트는 이유를 건조·자외선·핥는 습관·구강호흡·영양 부족으로 나눠 정리했습니다. 올바른 립밤 보습과 피할 습관, 병원 신호까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/chapped-lips.html",
    image: "/img/chapped-lips-1.jpg",
  },
  {
    id: "fiber-foods",
    title: "식이섬유 많은 음식 총정리 (콩·통곡물·채소·과일)",
    summary:
      "변비·더부룩함이 걱정된다면? 식이섬유 많은 음식(콩·통곡물·채소·과일)을 수용성·불용성으로 나눠 정리했습니다. 하루 섭취 기준과 갑자기 늘릴 때 주의점까지.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/fiber-foods.html",
    image: "/img/fiber-foods-1.jpg",
  },
  {
    id: "seongnam-property-tax-reduction-issue",
    title: "성남시 재산세 감면 논란 — 지자체 감면, 내 재산세도 줄까",
    summary:
      "성남시 1세대 1주택 재산세 한시 감면 조례안이 시의회 상임위에서 부결된 논란을 정리했습니다. 감면 내용(9억 이하 50%·9~12억 20%), 쟁점, 진행 상황과 내 재산세에 미칠 영향까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/seongnam-property-tax-reduction-issue.html",
    image: "/img/seongnam-property-tax-reduction-issue-1.jpg",
  },
  {
    id: "property-tax-ctax-health-insurance-link",
    title: "재산세·종부세·건강보험료, 공시가격 오르면 다 오른다? 연결 구조",
    summary:
      "공시가격 하나가 오르면 재산세, 종합부동산세, 지역가입자 건강보험료와 피부양자 자격까지 함께 움직입니다. 공시가격이 세금·보험료로 번지는 연결 구조를 한 번에 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-ctax-health-insurance-link.html",
    image: "/img/property-tax-ctax-health-insurance-link-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-exclusion",
    title: "종부세 합산배제(임대주택 등) 신청 대상과 기간",
    summary:
      "임대주택·사원용주택 등은 종부세 합산배제를 신청하면 과세 대상에서 빠집니다. 합산배제 대상과 9월 신청 기간, 주의할 점을 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-exclusion.html",
    image: "/img/comprehensive-real-estate-tax-exclusion-1.jpg",
  },
  {
    id: "property-holding-tax-reform-2026",
    title: "2026 보유세 개편안 정리 — 내 세금 어떻게 바뀌나(확정 전 포함)",
    summary:
      "2026년 발표된 보유세·종부세 개편안(실거주 1주택 공제 14억, 공정시장가액비율 단계 인상 등)을 정리했습니다. 아직 입법 전으로 2026년 고지는 현행 기준이 적용된다는 점까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-holding-tax-reform-2026.html",
    image: "/img/property-holding-tax-reform-2026-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-joint-ownership",
    title: "부부 공동명의 종부세, 1주택 특례 vs 각자 9억 뭐가 유리할까",
    summary:
      "부부 공동명의 1주택은 각자 9억씩 합 18억을 공제받거나, 1세대 1주택 특례(12억+고령·장기보유 공제)를 선택할 수 있습니다. 어느 쪽이 유리한지 기준을 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-joint-ownership.html",
    image: "/img/comprehensive-real-estate-tax-joint-ownership-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-installment-deferral",
    title: "종부세 분납·납부유예 신청 조건과 절차",
    summary:
      "종부세 세액이 250만원을 넘으면 6개월 내 분납할 수 있고, 고령·장기보유 1주택자는 납부유예도 가능합니다. 분납·납부유예의 조건과 신청 절차를 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-installment-deferral.html",
    image: "/img/comprehensive-real-estate-tax-installment-deferral-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-credit-80",
    title: "종부세 세액공제(고령·장기보유) 최대 80% 받는 법",
    summary:
      "1세대 1주택 종부세는 고령자 공제(최대 40%)와 장기보유 공제(최대 50%)를 합쳐 최대 80%까지 세액공제를 받을 수 있습니다. 연령·보유기간별 공제율과 요건을 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-credit-80.html",
    image: "/img/comprehensive-real-estate-tax-credit-80-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-2026-criteria",
    title: "2026 종부세 대상 기준 — 공시 9억·1주택 12억 쉽게 이해",
    summary:
      "2026년 종합부동산세 대상 기준을 쉽게 정리했습니다. 1세대 1주택 12억·일반 9억 공제, 공정시장가액비율 60%, 공시가격 합산 방식과 내가 대상인지 확인하는 법까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-2026-criteria.html",
    image: "/img/comprehensive-real-estate-tax-2026-criteria-1.jpg",
  },
  {
    id: "comprehensive-real-estate-tax-vs-property-tax",
    title: "종합부동산세란? 재산세와 뭐가 다른지 한눈에",
    summary:
      "종합부동산세(종부세)가 무엇인지, 재산세와 무엇이 다른지 과세 주체·시기·대상·계산 방식까지 한눈에 비교했습니다. 둘을 묶은 보유세 개념까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/comprehensive-real-estate-tax-vs-property-tax.html",
    image: "/img/comprehensive-real-estate-tax-vs-property-tax-1.jpg",
  },
  {
    id: "property-tax-objection-correction",
    title: "재산세 많이 나왔을 때 이의신청·경정청구 하는 법",
    summary:
      "재산세가 잘못 부과됐다고 판단될 때 이의신청(90일), 경정청구, 심사·심판청구 등 대응 방법과 기한을 정리했습니다. 공시가격 이의와의 차이까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-objection-correction.html",
    image: "/img/property-tax-objection-correction-1.jpg",
  },
  {
    id: "property-tax-commercial-land-difference",
    title: "상가·토지 재산세는 주택과 뭐가 다를까",
    summary:
      "상가(건축물)와 토지의 재산세가 주택과 어떻게 다른지, 부과 시기·세율·토지 합산 방식(종합합산·별도합산)까지 쉽게 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-commercial-land-difference.html",
    image: "/img/property-tax-commercial-land-difference-1.jpg",
  },
  {
    id: "property-tax-how-to-check-pay",
    title: "재산세 조회·납부 방법 (위택스·인터넷지로 따라하기)",
    summary:
      "재산세를 위택스, 인터넷지로, 스마트위택스 앱, ARS, 은행에서 조회하고 납부하는 방법을 단계별로 정리했습니다. 전자송달·자동납부 신청까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-how-to-check-pay.html",
    image: "/img/property-tax-how-to-check-pay-1.jpg",
  },
  {
    id: "property-tax-card-installment-reduction",
    title: "재산세 카드납부·분할납부·감면 총정리(절세 체크)",
    summary:
      "재산세를 카드로 내는 법, 세액 250만원 초과 시 분할납부, 전자송달·자동납부 세액공제, 각종 감면까지 재산세 부담을 줄이는 방법을 한 번에 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-card-installment-reduction.html",
    image: "/img/property-tax-card-installment-reduction-1.jpg",
  },
  {
    id: "property-tax-one-house-special-check",
    title: "1세대 1주택 재산세 특례, 나도 받고 있나 확인하는 법",
    summary:
      "1세대 1주택자는 공정시장가액비율 43~45%와 특례세율(0.05~0.35%)로 재산세가 크게 줄어듭니다. 요건과 고지서에서 특례 적용 여부를 확인하는 법을 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-one-house-special-check.html",
    image: "/img/property-tax-one-house-special-check-1.jpg",
  },
  {
    id: "property-tax-official-price-how-determined",
    title: "재산세 공시가격은 어떻게 정해지나 — 공시가격 알리미 확인법",
    summary:
      "재산세의 출발점인 공시가격이 어떻게 산정되는지, 시세와 무엇이 다른지, 부동산 공시가격 알리미에서 내 집 공시가격을 확인하고 이의신청하는 법까지 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-official-price-how-determined.html",
    image: "/img/property-tax-official-price-how-determined-1.jpg",
  },
  {
    id: "property-tax-why-july-september",
    title: "재산세 7월·9월 왜 두 번 나눠 낼까 (주택·건물·토지 구분)",
    summary:
      "재산세가 7월과 9월 두 번 나오는 이유와, 주택·건축물·토지가 각각 언제 부과되는지 정리했습니다. 주택분은 절반씩, 연세액 20만원 이하는 7월에 한 번.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-why-july-september.html",
    image: "/img/property-tax-why-july-september-1.jpg",
  },
  {
    id: "property-tax-assessment-date-june-1",
    title: "재산세 과세 기준일 6월 1일이 중요한 이유, 매매 시 누가 낼까",
    summary:
      "재산세는 매년 6월 1일 현재 소유자가 1년치를 전부 냅니다. 집을 사고팔 때 잔금일·등기일에 따라 누가 재산세를 부담하는지, 하루 차이로 수십만 원이 갈리는 기준을 사례로 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-assessment-date-june-1.html",
    image: "/img/property-tax-assessment-date-june-1-1.jpg",
  },
  {
    id: "property-tax-assessment-criteria",
    title: "재산세 책정 기준 완전정리 — 공시가격·공정시장가액비율·세율",
    summary:
      "재산세가 어떤 기준으로 책정되는지 공시가격, 공정시장가액비율(일반 60%·1주택 43~45%), 누진세율, 과세표준상한제까지 2026년 기준으로 한 번에 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-assessment-criteria.html",
    image: "/img/property-tax-assessment-criteria-1.jpg",
  },
  {
    id: "property-tax-basics-who-when-how-much",
    title: "재산세란? 누가·언제·얼마 내는지 처음부터 쉽게",
    summary:
      "재산세가 무엇인지, 누가(6월 1일 소유자) 언제(7·9월) 얼마나 내는지 처음 보는 사람도 이해하도록 정리했습니다. 공시가격·공정시장가액비율·세율 구조와 바로 계산하는 법까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/property-tax-basics-who-when-how-much.html",
    image: "/img/property-tax-basics-who-when-how-much-1.jpg",
  },
  {
    id: "foot-odor",
    title: "발 냄새 원인과 없애는 법 (땀·세균·신발 관리)",
    summary:
      "발 냄새, 땀 아닌 세균이 핵심입니다. 발 냄새 원인(땀+세균·밀폐 신발·무좀·다한증)과 씻고 말리기·신발 2~3켤레 번갈아 신기 등 없애는 법, 피할 방법까지 정리했습니다.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/foot-odor.html",
    image: "/img/foot-odor-1.jpg",
  },
  {
    id: "folate-foods",
    title: "엽산 많은 음식 총정리 (콩·시금치·아스파라거스)",
    summary:
      "임신 준비·빈혈이 걱정된다면? 엽산 많은 음식(콩류·녹색 잎채소·아스파라거스)과 함량, 조리 손실 줄이는 법, 하루 섭취 기준과 보충제 주의점(B12)까지 정리했습니다.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/folate-foods.html",
    image: "/img/folate-foods-1.jpg",
  },
  {
    id: "eyelid-twitch",
    title: "눈 밑 떨림 원인과 완화법 (피로·카페인·마그네슘)",
    summary:
      "눈 밑이 파르르 떨린다면? 눈 밑 떨림 원인을 피로·스트레스·카페인·눈 피로로 나눠 정리했습니다. 마그네슘 부족 여부, 집에서 하는 관리와 병원 가야 할 신호까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/eyelid-twitch.html",
    image: "/img/eyelid-twitch-1.jpg",
  },
  {
    id: "vitamin-c-foods",
    title: "비타민C 많은 음식 총정리 (파프리카·브로콜리·키위)",
    summary:
      "레몬보다 많은 비타민C 음식? 파프리카·브로콜리·딸기·키위 등 비타민C 많은 음식과 함량, 손실 줄이는 조리법, 하루 섭취 기준과 과다·보충제 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-11-26",
    url: "/posts/vitamin-c-foods.html",
    image: "/img/vitamin-c-foods-1.jpg",
  },
  {
    id: "dry-mouth-causes",
    title: "입 마름 원인과 완화법 (구강건조증·약물·당뇨)",
    summary:
      "물을 마셔도 입이 마른다면? 입 마름(구강건조증) 원인을 약물·당뇨·생활습관·침샘 질환으로 나눠 정리했습니다. 침 분비 자극·수분 관리와 병원 가야 할 신호까지.",
    category: "info",
    date: "2026-11-26",
    url: "/posts/dry-mouth-causes.html",
    image: "/img/dry-mouth-causes-1.jpg",
  },
  {
    id: "zinc-foods",
    title: "아연 많은 음식 총정리 (굴·소고기·견과·콩)",
    summary:
      "면역·상처 회복에 필요한 아연, 어떤 음식에 많을까요? 굴·소고기·갑각류·씨앗·콩 등 아연 많은 음식과 함량, 하루 섭취 기준, 보충제 주의점(구리·철분)까지 정리했습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/zinc-foods.html",
    image: "/img/zinc-foods-1.jpg",
  },
  {
    id: "leg-cramps-night",
    title: "다리에 쥐 나는 이유와 예방법 (야간 종아리 경련)",
    summary:
      "자다가 종아리에 쥐가 난다면? 다리에 쥐 나는 이유(탈수·전해질·순환·피로)와 쥐 났을 때 푸는 법, 스트레칭·수분 예방법, 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/leg-cramps-night.html",
    image: "/img/leg-cramps-night-1.jpg",
  },
  {
    id: "potassium-foods",
    title: "칼륨 많은 음식 총정리 (감자·시금치·바나나)",
    summary:
      "짜게 먹고 붓거나 혈압이 걱정된다면? 칼륨 많은 음식(감자·시금치·바나나·콩)과 함량, 하루 섭취 기준, 신장질환 주의점과 조리법까지 정리했습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/potassium-foods.html",
    image: "/img/potassium-foods-1.jpg",
  },
  {
    id: "tinnitus-causes",
    title: "이명 원인과 완화법 (소음·스트레스·돌발성 난청)",
    summary:
      "귀에서 삐 소리가 난다면? 이명 원인을 소음·노화, 스트레스, 질환, 박동성으로 나눠 정리했습니다. 돌발성 난청 신호, 집에서 하는 소리 관리와 병원 가야 할 경우까지.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/tinnitus-causes.html",
    image: "/img/tinnitus-causes-1.jpg",
  },
  {
    id: "uric-acid-foods",
    title: "요산 낮추는 음식과 피해야 할 음식 (통풍 식단)",
    summary:
      "통풍·고요산이 걱정된다면? 요산 낮추는 음식(물·저지방 유제품·콩·체리)과 피해야 할 음식(술·내장·과당), 커피 효과, 생활습관까지 근거 위주로 정리했습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/uric-acid-foods.html",
    image: "/img/uric-acid-foods-1.jpg",
  },
  {
    id: "hand-foot-numbness",
    title: "손발 저림 원인과 관리법 (손목터널·당뇨·디스크)",
    summary:
      "손발 저림, 혈액순환 탓만은 아닙니다. 손목터널증후군·목디스크·당뇨병성 신경병증 등 원인과 저리는 위치로 구분하는 법, 집에서 하는 관리와 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/hand-foot-numbness.html",
    image: "/img/hand-foot-numbness-1.jpg",
  },
  {
    id: "gut-health-foods",
    title: "장 건강에 좋은 음식 총정리 (발효식품·식이섬유)",
    summary:
      "속이 더부룩하다면? 장 건강에 좋은 음식을 정리했습니다. 김치·요구르트 등 발효식품, 마늘·양파 프리바이오틱스, 통곡물·콩 식이섬유와 피해야 할 음식, 생활습관까지.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/gut-health-foods.html",
    image: "/img/gut-health-foods-1.jpg",
  },
  {
    id: "migraine-relief",
    title: "편두통 완화 방법 총정리 (휴식·냉찜질·생활습관)",
    summary:
      "한쪽 머리가 지끈거리는 편두통, 집에서 할 수 있는 완화 방법을 정리했습니다. 어둡고 조용한 휴식·냉찜질·수분·카페인 조절과 생활습관, 병원 가야 할 위험 신호까지.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/migraine-relief.html",
    image: "/img/migraine-relief-1.jpg",
  },
  {
    id: "menopause-foods",
    title: "갱년기에 좋은 음식 총정리 (콩·두부·유제품)",
    summary:
      "얼굴 화끈거림·불면이 잦아지는 갱년기, 콩·두부·유제품·등푸른생선 등 갱년기에 좋은 음식과 줄여야 할 음식, 칼슘·비타민D 뼈 건강 팁까지 정리했습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/menopause-foods.html",
    image: "/img/menopause-foods-1.jpg",
  },
  {
    id: "winter-dry-skin-itch",
    title: "겨울 피부 건조 가려움증 관리법 (보습·샤워·습도)",
    summary:
      "긁을수록 심해지는 겨울 피부 건조 가려움증, 원인과 관리법을 정리했습니다. 샤워 직후 3분 보습, 미지근한 물, 실내 습도 40~60%, 주의사항과 병원 가야 할 신호까지.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/winter-dry-skin-itch.html",
    image: "/img/winter-dry-skin-itch-1.jpg",
  },
  {
    id: "nasal-congestion-relief",
    title: "코막힘 뚫는 법 7가지 (식염수·증기·자세)",
    summary:
      "밤에 코가 막혀 괴롭다면? 코막힘 원인과 집에서 할 수 있는 코막힘 뚫는 법(생리식염수 세척·증기·온찜질·자세·습도), 약 주의점과 병원 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/nasal-congestion-relief.html",
    image: "/img/nasal-congestion-relief-1.jpg",
  },
  {
    id: "hangover-relief-foods",
    title: "숙취 해소에 좋은 음식과 피해야 할 것 (북엇국·물)",
    summary:
      "연말 회식 다음 날, 숙취 해소에 좋은 음식을 근거 위주로 정리했습니다. 물·북엇국·콩나물·맑은 국물과 피해야 할 해장술·커피·찬 음식, 가장 확실한 방법까지.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/hangover-relief-foods.html",
    image: "/img/hangover-relief-foods-1.jpg",
  },
  {
    id: "cholesterol-lowering-foods",
    title: "콜레스테롤 낮추는 음식 총정리 (귀리·콩·견과)",
    summary:
      "LDL 콜레스테롤이 걱정된다면? 귀리·콩·등푸른생선·견과 등 콜레스테롤 낮추는 음식과 줄여야 할 음식(포화·트랜스지방), 생활습관까지 정리했습니다.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/cholesterol-lowering-foods.html",
    image: "/img/cholesterol-lowering-foods-1.jpg",
  },
  {
    id: "magnesium-foods-guide",
    title: "마그네슘 많은 음식 총정리 (호박씨·시금치·콩)",
    summary:
      "다리에 쥐가 자주 난다면? 마그네슘 많은 음식과 식품별 함량, 하루 권장 섭취량, 음식으로 챙기는 팁까지 정리했습니다. 호박씨·잎채소·콩·통곡물 중심으로.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/magnesium-foods-guide.html",
    image: "/img/magnesium-foods-guide-1.jpg",
  },
  {
    id: "winter-joint-pain-care",
    title: "겨울철 관절 통증, 왜 심해질까? 원인과 집에서 하는 관리법",
    summary:
      "겨울에 무릎·손가락 관절 통증이 심해지는 이유와 집에서 하는 관리법을 정리했습니다. 보온·스트레칭·적정 활동·체중 관리, 병원에 가야 할 신호까지.",
    category: "info",
    date: "2026-11-24",
    url: "/posts/winter-joint-pain-care.html",
    image: "/img/winter-joint-pain-care-1.jpg",
  },
  {
    id: "hypertension-foods-sodium",
    title: "고혈압에 좋은 음식과 나트륨 줄이는 법",
    summary:
      "고혈압에 좋은 칼륨 풍부 음식과 DASH 식단, 나트륨 줄이는 실천법, 피해야 할 음식까지 혈압 관리 식단을 한눈에 정리했습니다.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/hypertension-foods-sodium.html",
    image: "/img/hypertension-foods-sodium-1.jpg",
  },
  {
    id: "omega3-foods-benefits",
    title: "오메가3 많은 음식과 효능 (심혈관·염증·눈·뇌)",
    summary:
      "오메가3가 많은 음식(고등어·연어·정어리·들기름·견과류)과 EPA·DHA의 심혈관·염증·눈·뇌 효능, 섭취 요령과 주의점을 정리했습니다.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/omega3-foods-benefits.html",
    image: "/img/omega3-foods-benefits-1.jpg",
  },
  {
    id: "winter-dry-eye-relief",
    title: "겨울 안구건조증 완화 방법 7가지 (집·사무실에서)",
    summary:
      "난방으로 건조한 겨울, 안구건조증 완화 방법을 정리했습니다. 실내 습도·온도, 의식적 깜빡임, 눈 휴식, 온찜질과 인공눈물 올바른 사용법, 안과 가야 할 신호까지.",
    category: "info",
    date: "2026-11-24",
    url: "/posts/winter-dry-eye-relief.html",
    image: "/img/winter-dry-eye-relief-1.jpg",
  },
  {
    id: "cold-hands-feet-foods",
    title: "수족냉증에 좋은 음식 7가지와 피해야 할 음식",
    summary:
      "겨울 손발이 차가운 수족냉증, 생강·마늘·등푸른생선 등 몸을 덥히는 음식과 피해야 할 음식, 생활습관, 병원 가야 할 신호까지 정리했습니다.",
    category: "food",
    date: "2026-11-24",
    url: "/posts/cold-hands-feet-foods.html",
    image: "/img/cold-hands-feet-foods-1.jpg",
  },
  {
    id: "winter-vitamin-d-foods",
    title: "겨울 비타민D 많은 음식 총정리 (연어·버섯·달걀)",
    summary:
      "햇빛이 부족한 겨울, 비타민D 많은 음식으로 채우는 법. 연어·고등어·달걀 노른자·버섯 등 공급원과 하루 권장 섭취량, 흡수 높이는 습관까지 정리했습니다.",
    category: "food",
    date: "2026-11-23",
    url: "/posts/winter-vitamin-d-foods.html",
    image: "/img/winter-vitamin-d-foods-1.jpg",
  },
  {
    id: "vitamin-d-deficiency",
    title: "비타민D 결핍 증상과 보충 방법 (햇빛·음식)",
    summary:
      "피로·뼈 통증·잦은 감기처럼 애매하게 나타나는 비타민D 결핍 증상과, 햇빛·음식·보충제로 채우는 현실적인 방법을 정리했습니다.",
    category: "info",
    date: "2026-11-21",
    url: "/posts/vitamin-d-deficiency.html",
    image: "/img/vitamin-d-deficiency-1.jpg",
  },
  {
    id: "insomnia-sleep-quality",
    title: "불면증 원인과 숙면하는 방법 (잠 잘 오는 습관)",
    summary:
      "누워도 잠이 안 오는 불면증의 흔한 원인과, 약 없이 수면의 질을 높이는 숙면 습관(빛·카페인·기상 시간 관리)을 정리했습니다.",
    category: "info",
    date: "2026-11-21",
    url: "/posts/insomnia-sleep-quality.html",
    image: "/img/insomnia-sleep-quality-1.jpg",
  },
  {
    id: "reflux-esophagitis-symptoms",
    title: "역류성 식도염 증상과 생활습관 (목 이물감·속쓰림)",
    summary:
      "가슴 쓰림과 목 이물감, 마른기침까지 놓치기 쉬운 역류성 식도염 증상과 원인, 약 없이도 도움이 되는 생활습관을 정리했습니다.",
    category: "info",
    date: "2026-11-21",
    url: "/posts/reflux-esophagitis-symptoms.html",
    image: "/img/reflux-esophagitis-symptoms-1.jpg",
  },
  {
    id: "eye-health-foods-lutein",
    title: "눈 건강에 좋은 음식과 루테인 (눈 피로·시력)",
    summary:
      "스마트폰·모니터로 지친 눈을 위한 눈 건강에 좋은 음식(시금치·당근·노른자·연어·블루베리)과 루테인, 눈 피로를 더는 생활 팁을 정리했습니다.",
    category: "food",
    date: "2026-11-21",
    url: "/posts/eye-health-foods-lutein.html",
    image: "/img/eye-health-foods-lutein-1.jpg",
  },
  {
    id: "constipation-good-foods",
    title: "변비에 좋은 음식 6가지와 생활습관",
    summary:
      "묵은 변을 밀어내는 변비에 좋은 음식 6가지(사과·고구마·미역·요구르트·키위·물)와 아침 습관 하나로 달라지는 배변 생활습관을 정리했습니다.",
    category: "food",
    date: "2026-11-21",
    url: "/posts/constipation-good-foods.html",
    image: "/img/constipation-good-foods-1.jpg",
  },
  {
    id: "magnesium-rich-foods",
    title: "마그네슘 많은 음식과 마그네슘 부족 증상",
    summary:
      "눈 떨림·근육 경련으로 알아채기 쉬운 마그네슘 부족 증상과, 하루 권장량을 채워주는 마그네슘 많은 음식(견과류·시금치·두부·바나나)을 정리했습니다.",
    category: "food",
    date: "2026-11-21",
    url: "/posts/magnesium-rich-foods.html",
    image: "/img/magnesium-rich-foods-1.jpg",
  },
  {
    id: "protein-rich-foods",
    title: "단백질이 풍부한 음식과 단백질 부족 증상",
    summary:
      "탈모·손톱 약화·잦은 피로로 나타나는 단백질 부족 증상과, 끼니마다 챙기기 좋은 고단백 음식(닭가슴살·달걀·두부·그릭요거트)을 정리했습니다.",
    category: "food",
    date: "2026-11-20",
    url: "/posts/protein-rich-foods.html",
    image: "/img/protein-rich-foods-1.jpg",
  },
  {
    id: "blood-sugar-lowering-foods",
    title: "혈당 낮추는 데 좋은 음식과 식사 습관 (당뇨 예방)",
    summary:
      "식후 쏟아지는 졸음, 혈당 스파이크 때문일 수 있어요. 혈당을 천천히 올리는 음식과 식사 순서·습관으로 당뇨를 예방하는 방법을 정리했습니다.",
    category: "food",
    date: "2026-11-20",
    url: "/posts/blood-sugar-lowering-foods.html",
    image: "/img/blood-sugar-lowering-foods-1.jpg",
  },
  {
    id: "liver-health-foods",
    title: "간에 좋은 음식과 간 건강 관리 (피로·지방간)",
    summary:
      "이유 없는 피로와 더딘 숙취 회복은 간이 지쳤다는 신호일 수 있어요. 간에 좋은 음식(브로콜리·마늘·커피·베리류)과 지방간을 줄이는 습관을 정리했습니다.",
    category: "food",
    date: "2026-11-19",
    url: "/posts/liver-health-foods.html",
    image: "/img/liver-health-foods-1.jpg",
  },
  {
    id: "immunity-boosting-foods",
    title: "면역력에 좋은 음식과 환절기 관리",
    summary:
      "환절기마다 감기를 달고 사는 분들을 위한 면역력에 좋은 음식(발효식품·마늘·버섯·제철 과채)과, 음식만큼 중요한 잠·체온 관리 습관을 정리했습니다.",
    category: "food",
    date: "2026-11-19",
    url: "/posts/immunity-boosting-foods.html",
    image: "/img/immunity-boosting-foods-1.jpg",
  },
  {
    id: "gastritis-good-foods",
    title: "위염에 좋은 음식과 피해야 할 음식 (속쓰림·더부룩함)",
    summary:
      "속이 쓰리고 더부룩한 위염, 뭘 먹느냐가 회복을 좌우합니다. 위 점막을 달래는 음식(양배추·마·죽·바나나)과 피해야 할 음식을 정리했습니다.",
    category: "food",
    date: "2026-11-18",
    url: "/posts/gastritis-good-foods.html",
    image: "/img/gastritis-good-foods-1.jpg",
  },
  {
    id: "calcium-rich-foods",
    title: "칼슘이 풍부한 음식과 뼈 건강 (골다공증 예방)",
    summary:
      "우유 말고도 칼슘 보충 방법은 많아요. 칼슘이 풍부한 음식(멸치·두부·치즈·녹색채소)과 칼슘 흡수를 돕는 비타민D·생활습관을 정리했습니다.",
    category: "food",
    date: "2026-11-18",
    url: "/posts/calcium-rich-foods.html",
    image: "/img/calcium-rich-foods-1.jpg",
  },
  {
    id: "anemia-iron-foods",
    title: "빈혈에 좋은 음식과 철분 흡수 높이는 법",
    summary:
      "일어설 때 핑 도는 어지럼증은 철분 부족 때문일 수 있어요. 빈혈에 좋은 음식(소고기·굴·시금치·달걀)과 철분 흡수를 높이는 먹는 법을 정리했습니다.",
    category: "food",
    date: "2026-11-17",
    url: "/posts/anemia-iron-foods.html",
    image: "/img/anemia-iron-foods-1.jpg",
  },
  {
    id: "turtle-neck-stretch",
    title: "거북목·목 어깨 결림 원인과 스트레칭",
    summary:
      "모니터·스마트폰에 시달린 목과 어깨. 거북목·어깨 결림의 원인과 틈틈이 따라 하기 좋은 목 스트레칭·자세 교정법을 정리했습니다.",
    category: "info",
    date: "2026-11-17",
    url: "/posts/turtle-neck-stretch.html",
    image: "/img/turtle-neck-stretch-1.jpg",
  },
  {
    id: "plantar-fasciitis",
    title: "족저근막염 증상과 관리 방법 (아침 발뒤꿈치 통증)",
    summary:
      "아침 첫발을 디딜 때 발뒤꿈치가 찌릿하다면 족저근막염일 수 있어요. 증상과 원인, 집에서 하는 스트레칭·관리법을 정리했습니다.",
    category: "info",
    date: "2026-11-16",
    url: "/posts/plantar-fasciitis.html",
    image: "/img/plantar-fasciitis-1.jpg",
  },
  {
    id: "hypothyroidism-symptoms",
    title: "갑상선 기능저하증 증상과 관리 (피로·체중 증가)",
    summary:
      "늘 춥고 피곤하고 살이 찐다면? 쉽게 지나치는 갑상선 기능저하증의 증상과 원인, 검사와 생활 관리 방법을 정리했습니다.",
    category: "info",
    date: "2026-11-16",
    url: "/posts/hypothyroidism-symptoms.html",
    image: "/img/hypothyroidism-symptoms-1.jpg",
  },
  {
    id: "dizziness-bppv",
    title: "어지럼증 원인과 이석증 (빙글빙글 도는 어지러움)",
    summary:
      "자세를 바꿀 때 세상이 빙글빙글 돈다면 이석증일 수 있어요. 어지럼증의 다양한 원인과 이석증의 특징, 대처법을 정리했습니다.",
    category: "info",
    date: "2026-11-15",
    url: "/posts/dizziness-bppv.html",
    image: "/img/dizziness-bppv-1.jpg",
  },
  {
    id: "bad-breath-causes",
    title: "입냄새(구취) 원인과 없애는 방법",
    summary:
      "양치를 해도 가시지 않는 입냄새, 원인이 입안에만 있는 게 아닐 수 있어요. 구취의 다양한 원인(설태·구강건조·비염 등)과 없애는 방법을 정리했습니다.",
    category: "info",
    date: "2026-11-15",
    url: "/posts/bad-breath-causes.html",
    image: "/img/bad-breath-causes-1.jpg",
  },
  {
    id: "stye-eye-causes",
    title: "눈 다래끼 원인과 치료·예방 (눈꺼풀 붓고 아플 때)",
    summary:
      "눈꺼풀이 붓고 콕콕 아픈 다래끼, 짜도 될까요? 다래끼가 생기는 원인과 집에서 하는 온찜질 관리, 병원에 가야 할 때와 예방법을 정리했습니다.",
    category: "info",
    date: "2026-11-14",
    url: "/posts/stye-eye-causes.html",
    image: "/img/stye-eye-causes-1.jpg",
  },
  {
    id: "snoring-causes-improvement",
    title: "코골이 원인과 개선 방법 (수면무호흡 주의)",
    summary:
      "단순 습관이 아닐 수 있는 코골이. 코골이의 원인과 집에서 할 수 있는 개선 방법, 수면무호흡을 의심해야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-11-14",
    url: "/posts/snoring-causes-improvement.html",
    image: "/img/snoring-causes-improvement-1.jpg",
  },
];

/* 전역 노출 */
window.CATEGORIES = CATEGORIES;
window.NAV_ORDER = NAV_ORDER;
window.POSTS = POSTS;
