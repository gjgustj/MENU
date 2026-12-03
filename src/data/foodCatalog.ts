import { LockedStampHint, RestaurantSpot, StampItem } from '../types/food';

export const DESIGN_IMAGES = {
  homeHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBAG5dIrxrJEvtpK2M3J3jtn4nWBgvxgdp2SnwgGH_haDhWkAbo6OetZavFihTVGF5dp-VFFhWBX-DlM5UsmBzDxZMl10y3dPMw_OSUN7PkFzUtXejovnLUpVYPG-1W63egbl3BsTmLd1aj83xAdm7B94wNyDF98tC1FEyGk85czXbJpiGOcpm10rhhWul6lo88SqAc0a-2c_n64Xok-qnn1bDdhR6U3yndLPvQphuu',
  korean:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDus5MPX3NzGxmLwuAoPhDsJ2vX26UxFzgfkRJV7yNThsqi3reEUbcUUn1_YBpNo3w1tqBpS1daYZ8vJ2_fGMDbOsNGb8cS-qu2kPDJwvUU087bEoIYghvfgliSclZKVFf3INHbxp6oKPi1Z4RliE3ZCDvzGOHX3HTv0vxcZMPCUeF-vhbxGVgfMgvwrWHpI50WugbHZjTFhJ9S8f4jxslNjuhEGS4ObRZsVfHc4mGh',
  japanese:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBIVVd_Ec0cQGJXJpAw9cO2pGWXovYcK3xFP5LqIomMFnUIifH9gNrNVYx-pehumsAOqRFr2O4SptLUFYKZ5NR4UlUVaEM104Z3KBF46e3CH-sVybgxq1mMX1XeJbwNBczVFW7q5uzTMtcbF8WBND0-k-tp8erZ0artdc0dxZAK4sBandTrQwrVnuYMJQTos8rbJON4kyOwuaAVSw1XY9J7dVaYuBfYrDORcXDiY-K9',
  western:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAFDPQI32ZBIsZxdrYyiHJCJPUpF7Zklm_WDWo1R9-nL5QLBdr5-u7ZAeS5iXYypU1WUNEJ-SL_qyxSmJBDW0FxqyKX3bgoRxfHV7j3UhU2LEPtdtk00wk59fJYJydBq0w1IijVUKyI_eBsRZPk0IN1IbcE_TNH4Ry7yOgiDpt006sL6So5mfGLRnhXFETwXN_X-vx8Scm-d_H1IKSHM6fpV9t2BqnfLGKGXkRkA1lk',
  chinese:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAJm2xq5oZQAmOyFdAFZ-N2buSpMnEH6Lv4kmw_4wrzBoYVQrggdQOZ7YAGP6XdB1Z9GWPkDE8g6vtTMNWZdkakbji-SKg9R-7z_VfawGKo_S3vAnfywkX7x4e7P334_eXMJ5v911PBcGPoVYy102HLae52X5xSmQvfeYuewhCiQkia2nmKIcxT27wdoPoqiOf1r152sIuJkOLHpRwdOUNB_ih9oYNSjEVsIMi2fIF2',
  snackAsian:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAyen51nZMPCd6RKCY75mVI3MmFtHpMP7mM2DB6NGvwqQ8dtHgVQuw5GF4x2Y8AebzbksK-bZoFmI3MoJC9e90Vp9iHa70yccliOAs2jzzXJnMMS0VI2sJ-s0DIu-eVJ3MoxFD753lVifiyIUD2mpX7q0GcqO7JOL8FmQOEZ3XcjUhIlWYYC2XYdFlzevzuqa0YT692TIqVXZE1aoDRnfArg2wcItXvLcmHeOZEjjcD',
  salad:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBpA_fTkafIH-5J40vUBcoolAWAkhddYRjowXk1lOHJxNrNwxrPW9UKMPi6CCz5xaiPObg7g-7AlHcJpJXRQ261xlNsEWjbHOFk_-3ZUpltzw9tQta85QzRhQokI2BCOSmI0-b7qDL0KX4FR968l7dOq960D2XZJV_wGBz1DK83f_IB8kPdzAtrYEh_m0OpxF3buMNa_Cvz7SIHjTjW3rNxOBmWf6aFSckvgrMswk_P',
  ramenHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBQI9WdfQXbxoFMSVi1FknuHWhMX8TwRsvYhCnQ5ABays-fAPAVY15SBKqyDbQntIsLuc0CSx3bCxGHInYaz2z4R7JwfkCapVNm5vsKrtB6XRtGNRFocuKRo7pA0EXRmfGR5ykMv4vLoRE6XRCMjrjFyFoDjhx7ku_dKYFTrsq9Hsle-f0-VNLGVqklQ9_adsHWBj-O_qE4BcVFKrBxiMEpqPNdwtsbmOmU211ClTVT',
  katsuHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAm1Ckuy6OxcVDvjE1z7uEMhctC7oGuD_lYC-XOc3VhXNOO7ZkebreikAluova4zZX_DxJy6hLsNJ-YqmWr1dSKqu3RuR8T7wkayNM89uhSVmyPLLYfGkdNNxAvY9ROlpw2rrRTX3393uuWY_l7CJLgbt42nGa-hSwrW3qJoEXcTo9o6P_a65HXqtjg854pKRKOr_d1w1zlkcQ5VjqHuwaVhe9rxjxeBtnKCqIGA8St',
  mapBg:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD74bR-T0i4Qk8bMEahH-7HoGzYOnhdhk4fdJGNpSgQdPFm6lSNNTzUEFk4yahnCPs26qlPYi-HAXmc6jZ4Sp0lzuQBC0EcfNmJVqLZ9K6kXxDDFWY-93xVDB9I8W1_Vm-Yno6x88P1T5FSG9fAJUgYpx5JCjgPFMBloX3l2Eu8IeMZlrwIhxQ9FX2Nz6uOjJ0-OCDTnWRF1hM8vVRuVfaA171kEasDqqyNLvosBbkK',
  ramenThumb:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZy03h2jeo9rfu-TOd2-Bnq1LNgB2XOELYzqXjcvGR3JTyv565WkZR0RxkhlDTyBPxrVO4QyAlEar0NHsgOHyviHv5TxiPV4swcf6Zex6p5HRA3K-GJ1ZT4qcAkRMQsgg9citG5gh_Eiq5VJB4tH4eDSQ9uc3Mpouna_rG0GsD4nc7ALcg-ANmmVylp66q5yhmXLOcT25KOMjsSj1ZvH0pn17E3VmPO3oEnQmsnkLw',
};

export const DISLIKE_OPTIONS = [
  { id: '회', emoji: '🍣', label: '회' },
  { id: '곱창/내장', emoji: '🥓', label: '곱창/내장' },
  { id: '해산물', emoji: '🦐', label: '해산물' },
  { id: '향신료 강한 음식', emoji: '🌿', label: '향신료 강한 음식' },
  { id: '매운 음식', emoji: '🌶️', label: '매운 음식' },
  { id: '채소 위주', emoji: '🥗', label: '채소 위주' },
  { id: '느끼한 음식', emoji: '🧀', label: '느끼한 음식' },
  { id: '날것', emoji: '🥩', label: '날것 (육회 등)' },
];

export const ALLERGY_OPTIONS = [
  { id: '계란', emoji: '🥚', label: '계란' },
  { id: '유제품', emoji: '🥛', label: '유제품' },
  { id: '밀', emoji: '🌾', label: '밀가루' },
  { id: '메밀', emoji: '🍜', label: '메밀' },
  { id: '땅콩', emoji: '🥜', label: '땅콩' },
  { id: '견과류', emoji: '🌰', label: '견과류' },
  { id: '대두', emoji: '🫘', label: '대두(콩)' },
  { id: '갑각류', emoji: '🦀', label: '갑각류' },
  { id: '생선', emoji: '🐟', label: '생선' },
  { id: '쇠고기', emoji: '🥩', label: '쇠고기' },
  { id: '돼지고기', emoji: '🐷', label: '돼지고기' },
  { id: '닭고기', emoji: '🍗', label: '닭고기' },
];

export const CATEGORY_OPTIONS = [
  {
    id: 'korean',
    name: '한식',
    tags: ['#김치찌개', '#제육볶음', '#비빔밥'],
    icon: 'soup_kitchen',
    iconColorClass: 'text-primary',
    imageUrl: DESIGN_IMAGES.korean,
    imageAlt: '보글보글 끓는 정통 김치찌개와 한식 상차림',
  },
  {
    id: 'japanese',
    name: '일식',
    tags: ['#초밥', '#돈카츠', '#라멘'],
    icon: 'set_meal',
    iconColorClass: 'text-primary',
    imageUrl: DESIGN_IMAGES.japanese,
    imageAlt: '신선한 연어 초밥과 진한 돈코츠 라멘',
  },
  {
    id: 'western',
    name: '양식',
    tags: ['#파스타', '#화덕피자', '#스테이크'],
    icon: 'dinner_dining',
    iconColorClass: 'text-primary',
    imageUrl: DESIGN_IMAGES.western,
    imageAlt: '크리미한 트러플 파스타와 수제 버거',
  },
  {
    id: 'chinese',
    name: '중식',
    tags: ['#마라탕', '#짜장·짬뽕', '#딤섬'],
    icon: 'local_fire_department',
    iconColorClass: 'text-primary',
    imageUrl: DESIGN_IMAGES.chinese,
    imageAlt: '따끈한 딤섬과 얼큰한 짬뽕',
  },
  {
    id: 'snack-asian',
    name: '분식',
    tags: ['#떡볶이', '#김밥'],
    icon: 'ramen_dining',
    iconColorClass: 'text-primary',
    imageUrl: DESIGN_IMAGES.snackAsian,
    imageAlt: '매콤달콤 떡볶이와 바삭한 튀김',
  },
  {
    id: 'salad',
    name: '샐러드 · 가벼운 식사',
    tags: ['#연어포케', '#그릭요거트', '#닭가슴살'],
    icon: 'spa',
    iconColorClass: 'text-tertiary',
    imageUrl: DESIGN_IMAGES.salad,
    imageAlt: '신선한 연어 아보카도 포케 볼',
  },
];

export const PRIORITY_OPTIONS = [
  {
    id: 'taste',
    emoji: '⭐',
    title: '맛과 풍미',
    desc: '한 끼라도 제대로 된 미식 경험',
  },
  {
    id: 'adventure',
    emoji: '🧭',
    title: '새로운 음식 도전',
    desc: '안 가본 곳, 낯선 이색 메뉴 탐험',
  },
  {
    id: 'cost',
    emoji: '💰',
    title: '가성비와 합리성',
    desc: '부담 없는 가격의 든든한 한 상',
  },
  {
    id: 'speed',
    emoji: '⚡',
    title: '빠른 시간과 간편함',
    desc: '기다림 없이 신속하게 해결',
  },
  {
    id: 'volume',
    emoji: '🍲',
    title: '든든함과 푸짐한 양',
    desc: '배부르게 꽉 차는 식사',
  },
  {
    id: 'health',
    emoji: '🥗',
    title: '건강과 클린식',
    desc: '속이 편안한 저염·식물성 위주',
  },
  {
    id: 'comfort',
    emoji: '🛋️',
    title: '익숙하고 편안한 맛',
    desc: '실패 없는 아는 맛의 편안함',
  },
];

export const ROULETTE_MENU_ITEMS = [
  {
    name: '삼겹살구이',
    shortLabel: '삼겹살',
    emoji: '🥓',
    centerAngle: 30,
    fill: '#eba239',
    textColorClass: 'text-on-primary-fixed',
    calories: '약 680 kcal',
    category: '고기·구이',
    mood: '기력 충전 100%',
    desc: '노릇노릇 바삭하게 구워내 육즙 가득! 파절이와 쌈장 조합으로 든든한 한 끼를 완성하세요.',
    imageUrl: DESIGN_IMAGES.korean,
    icon: 'outdoor_grill',
    allergens: ['돼지고기'],
    dislikes: [],
  },
  {
    name: '얼큰 김치찌개',
    shortLabel: '김치찌개',
    emoji: '🍲',
    centerAngle: 90,
    fill: '#a33c35',
    textColorClass: 'text-on-secondary',
    calories: '약 450 kcal',
    category: '찌개·국물',
    mood: '칼칼하고 깊은 맛',
    desc: '묵은지와 두툼한 돼지고기를 푹 끓여낸 진한 국물. 갓 지은 하얀 쌀밥과 완벽한 궁합!',
    imageUrl: DESIGN_IMAGES.korean,
    icon: 'soup_kitchen',
    allergens: ['돼지고기', '대두'],
    dislikes: ['매운 음식'],
  },
  {
    name: '감베로니 파스타',
    shortLabel: '파스타',
    emoji: '🍝',
    centerAngle: 150,
    fill: '#ffddb6',
    textColorClass: 'text-on-primary-fixed',
    calories: '약 560 kcal',
    category: '양식·면류',
    mood: '감성 가득 힐링',
    desc: '통통한 새우와 마늘 오일의 진한 풍미가 깃든 파스타. 씹을수록 고소한 면발의 향연.',
    imageUrl: DESIGN_IMAGES.western,
    icon: 'dinner_dining',
    allergens: ['밀', '갑각류'],
    dislikes: ['해산물', '느끼한 음식'],
  },
  {
    name: '특선 모듬초밥',
    shortLabel: '초밥',
    emoji: '🍣',
    centerAngle: 210,
    fill: '#586400',
    textColorClass: 'text-on-tertiary',
    calories: '약 490 kcal',
    category: '일식·해산물',
    mood: '깔끔하고 담백한',
    desc: '신선한 연어와 참치, 광어가 얹어진 정갈한 초밥 한 판. 부담 없이 산뜻한 식사.',
    imageUrl: DESIGN_IMAGES.japanese,
    icon: 'set_meal',
    allergens: ['생선'],
    dislikes: ['회', '해산물', '날것'],
  },
  {
    name: '매콤 떡볶이와 튀김',
    shortLabel: '떡볶이',
    emoji: '🥘',
    centerAngle: 270,
    fill: '#fe8075',
    textColorClass: 'text-on-secondary-container',
    calories: '약 580 kcal',
    category: '분식·스트릿',
    mood: '스트레스 해소제',
    desc: '쫄깃한 쌀떡에 매콤달콤 비법 양념이 쏙 배어든 한국인의 소울푸드! 바삭한 튀김 곁들임.',
    imageUrl: DESIGN_IMAGES.snackAsian,
    icon: 'kebab_dining',
    allergens: ['밀', '계란'],
    dislikes: ['매운 음식'],
  },
  {
    name: '아보카도 가든 샐러드',
    shortLabel: '샐러드',
    emoji: '🥗',
    centerAngle: 330,
    fill: '#daec6b',
    textColorClass: 'text-on-tertiary-fixed',
    calories: '약 320 kcal',
    category: '건강·프레시',
    mood: '가볍고 상쾌한 오후',
    desc: '싱싱한 케일과 부드러운 아보카도, 구운 견과류에 오리엔탈 드레싱을 얹은 산뜻한 식사.',
    imageUrl: DESIGN_IMAGES.salad,
    icon: 'rice_bowl',
    allergens: ['견과류'],
    dislikes: ['채소 위주'],
  },
];

export const LADDER_PLAYERS = [
  { id: 0, name: '소피아', icon: 'face_3' },
  { id: 1, name: '친구1', icon: 'sentiment_satisfied' },
  { id: 2, name: '친구2', icon: 'mood' },
  { id: 3, name: '나', icon: 'sentiment_very_satisfied' },
];

export const LADDER_DESTINATIONS = [
  { id: 0, title: '돈카츠', desc: '바삭바삭 두툼한 안심 돈카츠', icon: 'lunch_dining', imageUrl: DESIGN_IMAGES.katsuHero },
  { id: 1, title: '해물순두부', desc: '얼큰하고 든든한 뚝배기 한 그릇', icon: 'soup_kitchen', imageUrl: DESIGN_IMAGES.korean },
  { id: 2, title: '마라탕', desc: '얼얼하고 중독적인 알싸한 맛', icon: 'ramen_dining', imageUrl: DESIGN_IMAGES.chinese },
  { id: 3, title: '버거 세트', desc: '갓 튀긴 감자튀김과 치즈버거', icon: 'fastfood', imageUrl: DESIGN_IMAGES.western },
];

export interface DrawFoodItem {
  name: string;
  category: string;
  luck: string;
  match: string;
  desc: string;
  calories: string;
  tags: string[];
  icon: string;
  colorClass: string;
  imageUrl: string;
}

export const DRAW_FOOD_SETS: DrawFoodItem[][] = [
  [
    {
      name: '따끈한 소고기 쌀국수',
      category: '베트남 / 아시안',
      luck: '대박 당첨!',
      match: '입맛 매칭률 98%',
      desc: '진하고 담백한 양지 육수에 레몬즙 톡! 속을 포근하게 달래주는 오늘 최고의 한 끼.',
      calories: '490 kcal',
      tags: ['#따스한국물', '#가벼운포만감'],
      icon: 'soup_kitchen',
      colorClass: 'text-primary',
      imageUrl: DESIGN_IMAGES.snackAsian,
    },
    {
      name: '신선한 연어 아보카도 포케',
      category: '하와이안 샐러드',
      luck: '행운 당첨!',
      match: '입맛 매칭률 92%',
      desc: '고소한 생연어와 부드러운 아보카도, 산뜻한 특제 폰즈 드레싱의 싱그러운 하모니.',
      calories: '460 kcal',
      tags: ['#클린식단', '#오메가3충전'],
      icon: 'nutrition',
      colorClass: 'text-tertiary',
      imageUrl: DESIGN_IMAGES.salad,
    },
    {
      name: '바삭 촉촉 눈꽃 치즈 돈카츠',
      category: '일식 프리미엄 카츠',
      luck: '특급 행운!',
      match: '입맛 매칭률 95%',
      desc: '황금빛으로 튀겨낸 두툼한 한돈 등심 위에 사르르 녹아내린 듬뿍 그라나파다노 치즈.',
      calories: '720 kcal',
      tags: ['#바삭스트레스해소', '#고기러버'],
      icon: 'lunch_dining',
      colorClass: 'text-primary',
      imageUrl: DESIGN_IMAGES.katsuHero,
    },
    {
      name: '칼칼하고 깊은 순두부찌개',
      category: '정통 한식',
      luck: '단골 당첨!',
      match: '입맛 매칭률 97%',
      desc: '몽글몽글 부드러운 순두부에 신선한 바지락과 달걀노른자가 퐁당! 입맛 돋우는 칼칼함.',
      calories: '430 kcal',
      tags: ['#밥도둑', '#얼큰개운'],
      icon: 'local_fire_department',
      colorClass: 'text-secondary',
      imageUrl: DESIGN_IMAGES.korean,
    },
  ],
  [
    {
      name: '트러플 버섯 크림 리조또',
      category: '이탈리안 비스트로',
      luck: '풍미 당첨!',
      match: '입맛 매칭률 94%',
      desc: '은은한 생트러플 오일 향과 구운 양송이, 파르미지아노 치즈의 부드럽고 진한 풍미.',
      calories: '580 kcal',
      tags: ['#고급스러운맛', '#크리미'],
      icon: 'restaurant',
      colorClass: 'text-primary',
      imageUrl: DESIGN_IMAGES.western,
    },
    {
      name: '얼큰 칼칼 수제 탄탄멘',
      category: '중화 / 누들',
      luck: '자극 당첨!',
      match: '입맛 매칭률 96%',
      desc: '고소한 땅콩 소스와 알싸한 마라 고추기름이 어우러져 중독성 넘치는 탱글 볶음면.',
      calories: '680 kcal',
      tags: ['#매콤고소', '#중독적인맛'],
      icon: 'ramen_dining',
      colorClass: 'text-secondary',
      imageUrl: DESIGN_IMAGES.chinese,
    },
    {
      name: '수비드 닭가슴살 시저 랩',
      category: '프레시 델리',
      luck: '활력 당첨!',
      match: '입맛 매칭률 90%',
      desc: '촉촉하게 조리된 허브 닭가슴살과 로메인, 베이컨칩을 또띠아에 꽉 채운 간편 한 끼.',
      calories: '390 kcal',
      tags: ['#가뿐한오후', '#단백질뿜뿜'],
      icon: 'spa',
      colorClass: 'text-tertiary',
      imageUrl: DESIGN_IMAGES.salad,
    },
    {
      name: '불향 가득 차돌 깍두기 볶음밥',
      category: '한식 별미',
      luck: '대박 당첨!',
      match: '입맛 매칭률 99%',
      desc: '새콤아삭한 깍두기와 고소한 차돌박이를 센 불에 볶아 반숙 프라이를 얹은 소울푸드.',
      calories: '620 kcal',
      tags: ['#K푸드진리', '#누룽지바삭'],
      icon: 'local_dining',
      colorClass: 'text-primary',
      imageUrl: DESIGN_IMAGES.korean,
    },
  ],
];

export interface AiQuizRound {
  title: string;
  options: [
    { label: string; sub: string; icon: string },
    { label: string; sub: string; icon: string },
  ];
  resultsByChoice: [
    {
      name: string;
      calories: string;
      priceTier: string;
      priceNote: string;
      category: string;
      reason: string;
      imageUrl: string;
      waitTime: string;
      nearbyCount: string;
      reorderRate: string;
      icon: string;
    },
    {
      name: string;
      calories: string;
      priceTier: string;
      priceNote: string;
      category: string;
      reason: string;
      imageUrl: string;
      waitTime: string;
      nearbyCount: string;
      reorderRate: string;
      icon: string;
    },
  ];
}

export const AI_QUIZ_POOL: AiQuizRound[] = [
  {
    title: '지금 가장 끌리는 식감과 온도는?',
    options: [
      { label: '바삭바삭 튀김', sub: '고소하고 크런치한 맛', icon: 'bakery_dining' },
      { label: '따끈한 국물', sub: '깊고 진한 든든함', icon: 'soup_kitchen' },
    ],
    resultsByChoice: [
      {
        name: '눈꽃 치즈 안심 돈카츠',
        calories: '680 kcal',
        priceTier: '₩₩',
        priceNote: '만족도 최상',
        category: '일식 / 바삭한 카츠',
        reason:
          '바삭한 식감이 당기는 지금! 기름짐 없이 담백하게 튀겨낸 국내산 안심 카츠에 고소한 치즈를 더해 스트레스까지 날려주는 메뉴예요.',
        imageUrl: DESIGN_IMAGES.katsuHero,
        waitTime: '조리 대기 약 10분',
        nearbyCount: '반경 600m 내 4곳',
        reorderRate: '재주문율 95%',
        icon: 'lunch_dining',
      },
      {
        name: '진한 돈코츠 라멘',
        calories: '540 kcal',
        priceTier: '₩₩',
        priceNote: '가성비 우수',
        category: '일식 / 따끈한 면 요리',
        reason:
          '쌀쌀해진 저녁 날씨에 체온을 돋워주는 든든한 국물! 온보딩 기피 재료를 완벽히 배제하고 만 원대 가성비와 평점 4.8 이상 맛집 데이터셋과 정확히 일치해요.',
        imageUrl: DESIGN_IMAGES.ramenHero,
        waitTime: '조리 대기 약 12분',
        nearbyCount: '반경 600m 내 3곳',
        reorderRate: '재주문율 94%',
        icon: 'ramen_dining',
      },
    ],
  },
  {
    title: '오늘 식사의 맵기 강도는?',
    options: [
      { label: '스트레스 풀리는 매콤함', sub: '화끈하고 얼큰한 자극', icon: 'whatshot' },
      { label: '담백하고 고소함', sub: '속 편안한 힐링 식사', icon: 'spa' },
    ],
    resultsByChoice: [
      {
        name: '치즈 듬뿍 매운 갈비찜',
        calories: '620 kcal',
        priceTier: '₩₩₩',
        priceNote: '프리미엄 한 끼',
        category: '한식 / 일품 요리',
        reason:
          '오늘의 스트레스 지수를 완벽하게 해소할 특제 숙성 양념과 고소한 모짜렐라의 조합! 매콤한 감칠맛으로 든든한 한 끼를 보장해요.',
        imageUrl: DESIGN_IMAGES.korean,
        waitTime: '조리 대기 약 15분',
        nearbyCount: '반경 600m 내 2곳',
        reorderRate: '재주문율 96%',
        icon: 'local_fire_department',
      },
      {
        name: '트러플 버섯 크림 파스타',
        calories: '560 kcal',
        priceTier: '₩₩',
        priceNote: '부드러운 풍미',
        category: '양식 / 파스타',
        reason:
          '자극적이지 않고 부드럽게 감싸주는 크림 소스와 트러플 오일의 은은한 향! 속이 편안하면서도 기분 전환이 되는 힐링 메뉴예요.',
        imageUrl: DESIGN_IMAGES.western,
        waitTime: '조리 대기 약 11분',
        nearbyCount: '반경 600m 내 5곳',
        reorderRate: '재주문율 92%',
        icon: 'dinner_dining',
      },
    ],
  },
  {
    title: '식사 후 가벼움 vs 든든한 포만감?',
    options: [
      { label: '단백질 충전 포케 볼', sub: '신선하고 가벼운 에너지', icon: 'nutrition' },
      { label: '두툼한 수제 버거', sub: '육즙 가득 풍성한 만족감', icon: 'lunch_dining' },
    ],
    resultsByChoice: [
      {
        name: '생연어 아보카도 포케 볼',
        calories: '430 kcal',
        priceTier: '₩₩',
        priceNote: '클린 & 헬시',
        category: '샐러드 / 헬시 푸드',
        reason:
          '오후 일정에 방해 없는 산뜻한 포만감! 오메가-3가 풍부한 생연어와 신선한 아보카도, 현미밥 구성으로 건강과 미각을 모두 만족시키는 최적의 식단이에요.',
        imageUrl: DESIGN_IMAGES.salad,
        waitTime: '조리 대기 약 7분',
        nearbyCount: '반경 600m 내 4곳',
        reorderRate: '재주문율 93%',
        icon: 'rice_bowl',
      },
      {
        name: '브리오슈 더블 치즈버거',
        calories: '740 kcal',
        priceTier: '₩₩',
        priceNote: '든든한 한 끼',
        category: '양식 / 수제 버거',
        reason:
          '육즙을 꽉 잡은 소고기 패티와 버터향 가득한 브리오슈 번의 조화! 한 입 베어 무는 순간 포만감과 행복감이 동시에 차오릅니다.',
        imageUrl: DESIGN_IMAGES.western,
        waitTime: '조리 대기 약 9분',
        nearbyCount: '반경 600m 내 3곳',
        reorderRate: '재주문율 91%',
        icon: 'lunch_dining',
      },
    ],
  },
];

export const INITIAL_STAMPS: StampItem[] = [
  {
    id: 'ramen',
    name: '진한 돈코츠 라멘',
    date: '2026.08.24',
    icon: 'ramen_dining',
    bgClass: 'bg-primary-fixed/80',
    textClass: 'text-on-primary-fixed-variant',
    isNew: true,
    category: '일식',
  },
  {
    id: 'samgyeopsal',
    name: '삼겹살구이',
    date: '2026.08.22',
    icon: 'outdoor_grill',
    bgClass: 'bg-secondary-fixed/80',
    textClass: 'text-on-secondary-fixed-variant',
    category: '한식',
  },
  {
    id: 'kimchi',
    name: '김치찌개',
    date: '2026.08.20',
    icon: 'soup_kitchen',
    bgClass: 'bg-primary-container/30',
    textClass: 'text-primary',
    category: '한식',
  },
  {
    id: 'sushi',
    name: '모듬초밥',
    date: '2026.08.18',
    icon: 'set_meal',
    bgClass: 'bg-tertiary-fixed/70',
    textClass: 'text-on-tertiary-fixed-variant',
    category: '일식',
  },
  {
    id: 'pasta',
    name: '크림파스타',
    date: '2026.08.15',
    icon: 'dinner_dining',
    bgClass: 'bg-primary-fixed/80',
    textClass: 'text-on-primary-fixed-variant',
    category: '양식',
  },
  {
    id: 'malatang',
    name: '마라탕',
    date: '2026.08.12',
    icon: 'local_fire_department',
    bgClass: 'bg-secondary-fixed/80',
    textClass: 'text-secondary',
    category: '중식',
  },
  {
    id: 'tteokbokki',
    name: '떡볶이',
    date: '2026.08.10',
    icon: 'kebab_dining',
    bgClass: 'bg-primary-container/30',
    textClass: 'text-on-primary-container',
    category: '분식',
  },
  {
    id: 'poke',
    name: '연어 포케',
    date: '2026.08.08',
    icon: 'rice_bowl',
    bgClass: 'bg-tertiary-fixed/70',
    textClass: 'text-tertiary',
    category: '샐러드',
  },
];

export const LOCKED_STAMP_HINTS: LockedStampHint[] = [
  { id: 'locked-1', hint: '미지의 한식', icon: 'restaurant' },
  { id: 'locked-2', hint: '숨은 디저트', icon: 'cake' },
  { id: 'locked-3', hint: '매콤한 야식', icon: 'nights_stay' },
  { id: 'locked-4', hint: '바삭한 튀김', icon: 'fastfood' },
];

export const MAP_RESTAURANTS: RestaurantSpot[] = [
  {
    id: 'menya-sandaime',
    name: '멘야 산다이메 홍대점',
    shortName: '멘야 산다이메',
    valueBadge: '가성비 우수',
    rating: 4.9,
    ratingLabel: '4.9 (320)',
    distanceMeters: 380,
    distanceLabel: '도보 5분 (380m)',
    hours: '영업 중 · 21:30 라스트오더',
    price: '돈코츠 라멘 10,500원',
    priceNumeric: 10500,
    dishKeywords: ['라멘', '돈코츠', '일식'],
    imageUrl: DESIGN_IMAGES.ramenThumb,
    pinPosition: { top: '28%', left: '24%' },
  },
  {
    id: 'hakata-bunko',
    name: '하카타 분코 상수점',
    shortName: '하카타 분코',
    valueBadge: '진한 육수',
    rating: 4.8,
    ratingLabel: '4.8 (214)',
    distanceMeters: 510,
    distanceLabel: '도보 7분 (510m)',
    hours: '영업 중 · 22:00 라스트오더',
    price: '인라멘 11,000원',
    priceNumeric: 11000,
    dishKeywords: ['라멘', '돈코츠', '일식'],
    imageUrl: DESIGN_IMAGES.ramenHero,
    pinPosition: { top: '38%', left: '78%' },
  },
  {
    id: 'ramentruck',
    name: '라멘 트럭 연남점',
    shortName: '라멘 트럭',
    valueBadge: '차슈 맛집',
    rating: 4.7,
    ratingLabel: '4.7 (189)',
    distanceMeters: 580,
    distanceLabel: '도보 8분 (580m)',
    hours: '영업 중 · 21:00 라스트오더',
    price: '차슈 라멘 10,000원',
    priceNumeric: 10000,
    dishKeywords: ['라멘', '돈코츠', '일식'],
    imageUrl: DESIGN_IMAGES.japanese,
    pinPosition: { top: '72%', left: '34%' },
  },
];
