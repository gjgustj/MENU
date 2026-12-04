import { LockedStampHint, StampItem } from '../types/food';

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
    name: '샐러드',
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
];

export interface RouletteDishTemplate {
  name: string;
  shortLabel: string;
  emoji: string;
  calories: string;
  category: string;
  mood: string;
  desc: string;
  imageUrl: string;
  icon: string;
  categoryId: string;
}

export interface RouletteWheelItem extends RouletteDishTemplate {
  centerAngle: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  textColorClass: string;
}

const ROULETTE_SLICE_COLORS = [
  { fill: '#EC6809', textColorClass: 'text-white' },
  { fill: '#FAA264', textColorClass: 'text-[#2A1405]' },
  { fill: '#F9F6EF', textColorClass: 'text-[#231A14]' },
  { fill: '#D6C7B8', textColorClass: 'text-[#231A14]' },
  { fill: '#FFE4CE', textColorClass: 'text-[#2A1405]' },
  { fill: '#C84E00', textColorClass: 'text-white' },
];

export const ROULETTE_MENUS_BY_CATEGORY: Record<string, RouletteDishTemplate[]> = {
  korean: [
    {
      name: '떡볶이',
      shortLabel: '떡볶이',
      emoji: '🥘',
      calories: '약 520 kcal',
      category: '한식·분식',
      mood: '매콤달콤 소울푸드',
      desc: '쫄깃한 떡과 어묵에 매콤달콤한 양념이 쏙 배어든 인기 만점 메뉴예요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'kebab_dining',
      categoryId: 'korean',
    },
    {
      name: '국밥',
      shortLabel: '국밥',
      emoji: '🍲',
      calories: '약 560 kcal',
      category: '한식·국물',
      mood: '진하고 뜨끈한 한 그릇',
      desc: '오랜 시간 우려낸 진한 육수에 밥을 말아 김치와 함께 든든하게 즐기는 한 끼예요.',
      imageUrl: DESIGN_IMAGES.korean,
      icon: 'soup_kitchen',
      categoryId: 'korean',
    },
    {
      name: '갈비탕',
      shortLabel: '갈비탕',
      emoji: '🍖',
      calories: '약 540 kcal',
      category: '한식·보양식',
      mood: '깊고 맑은 감칠맛',
      desc: '부드럽게 푹 고아낸 갈비와 시원하고 깊은 국물이 어우러진 든든한 보양식이에요.',
      imageUrl: DESIGN_IMAGES.korean,
      icon: 'soup_kitchen',
      categoryId: 'korean',
    },
    {
      name: '삼겹살',
      shortLabel: '삼겹살',
      emoji: '🥓',
      calories: '약 680 kcal',
      category: '한식·구이',
      mood: '기력 충전 100%',
      desc: '노릇노릇 바삭하게 구워내 육즙 가득! 파절이와 쌈장 조합으로 든든한 한 끼를 완성하세요.',
      imageUrl: DESIGN_IMAGES.korean,
      icon: 'outdoor_grill',
      categoryId: 'korean',
    },
    {
      name: '불고기',
      shortLabel: '불고기',
      emoji: '🥩',
      calories: '약 550 kcal',
      category: '한식·일품',
      mood: '달콤짭짤 밥도둑',
      desc: '감칠맛 나는 간장 양념에 부드러운 소고기를 볶아 누구나 좋아하는 든든한 메뉴예요.',
      imageUrl: DESIGN_IMAGES.korean,
      icon: 'restaurant',
      categoryId: 'korean',
    },
  ],
  japanese: [
    {
      name: '돈가스',
      shortLabel: '돈가스',
      emoji: '🍛',
      calories: '약 690 kcal',
      category: '일식·카츠',
      mood: '바삭하고 촉촉한 식감',
      desc: '황금빛으로 바삭하게 튀겨낸 두툼한 등심 카츠와 특제 소스의 완벽한 조화예요.',
      imageUrl: DESIGN_IMAGES.katsuHero,
      icon: 'lunch_dining',
      categoryId: 'japanese',
    },
    {
      name: '초밥',
      shortLabel: '초밥',
      emoji: '🍣',
      calories: '약 490 kcal',
      category: '일식·해산물',
      mood: '깔끔하고 담백한',
      desc: '신선한 연어와 참치, 광어가 얹어진 정갈한 초밥 한 판으로 산뜻하게 즐겨보세요.',
      imageUrl: DESIGN_IMAGES.japanese,
      icon: 'set_meal',
      categoryId: 'japanese',
    },
    {
      name: '라멘',
      shortLabel: '라멘',
      emoji: '🍜',
      calories: '약 540 kcal',
      category: '일식·면류',
      mood: '진한 육수와 차슈의 풍미',
      desc: '깊게 우려낸 육수와 탱글한 면발, 반숙 계란과 차슈가 어우러진 따끈한 한 그릇이에요.',
      imageUrl: DESIGN_IMAGES.ramenHero,
      icon: 'ramen_dining',
      categoryId: 'japanese',
    },
    {
      name: '우동',
      shortLabel: '우동',
      emoji: '🍲',
      calories: '약 460 kcal',
      category: '일식·면류',
      mood: '따뜻하고 부드러운 면발',
      desc: '시원한 가쓰오부시 국물에 쫄깃한 우동 면발이 어우러져 속을 편안하게 달래줘요.',
      imageUrl: DESIGN_IMAGES.ramenThumb,
      icon: 'ramen_dining',
      categoryId: 'japanese',
    },
    {
      name: '규동',
      shortLabel: '규동',
      emoji: '🥣',
      calories: '약 610 kcal',
      category: '일식·덮밥',
      mood: '짭조름한 소고기 덮밥',
      desc: '달콤짭짤한 특제 소스에 졸인 부드러운 소고기와 양파를 밥 위에 듬뿍 얹었어요.',
      imageUrl: DESIGN_IMAGES.japanese,
      icon: 'rice_bowl',
      categoryId: 'japanese',
    },
    {
      name: '덮밥',
      shortLabel: '덮밥',
      emoji: '🍱',
      calories: '약 580 kcal',
      category: '일식·덮밥',
      mood: '한 그릇으로 완벽한 한 끼',
      desc: '신선한 토핑과 특제 소스가 밥과 어우러져 간편하면서도 든든한 일식 덮밥이에요.',
      imageUrl: DESIGN_IMAGES.japanese,
      icon: 'rice_bowl',
      categoryId: 'japanese',
    },
  ],
  western: [
    {
      name: '파스타',
      shortLabel: '파스타',
      emoji: '🍝',
      calories: '약 560 kcal',
      category: '양식·면류',
      mood: '감성 가득 힐링',
      desc: '진한 소스와 탱글하게 삶아낸 면발의 풍미가 살아있는 클래식 파스타예요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'dinner_dining',
      categoryId: 'western',
    },
    {
      name: '피자',
      shortLabel: '피자',
      emoji: '🍕',
      calories: '약 670 kcal',
      category: '양식·화덕',
      mood: '치즈 듬뿍 고소함',
      desc: '쫄깃한 도우 위에 진한 토마토 소스와 쭉 늘어나는 모짜렐라 치즈를 듬뿍 올렸어요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'local_pizza',
      categoryId: 'western',
    },
    {
      name: '스테이크',
      shortLabel: '스테이크',
      emoji: '🥩',
      calories: '약 720 kcal',
      category: '양식·그릴',
      mood: '프리미엄 미식 타임',
      desc: '겉은 노릇하고 속은 육즙이 가득한 스테이크로 근사하고 든든한 식사를 즐겨보세요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'restaurant',
      categoryId: 'western',
    },
    {
      name: '햄버거',
      shortLabel: '햄버거',
      emoji: '🍔',
      calories: '약 710 kcal',
      category: '양식·버거',
      mood: '육즙 가득한 한 입',
      desc: '두툼한 패티와 고소한 치즈, 신선한 채소가 폭신한 번에 담긴 든든한 수제 버거예요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'lunch_dining',
      categoryId: 'western',
    },
    {
      name: '리조또',
      shortLabel: '리조또',
      emoji: '🍛',
      calories: '약 570 kcal',
      category: '양식·라이스',
      mood: '크리미하고 부드러운 맛',
      desc: '부드러운 크림과 치즈, 버섯의 향이 쌀알 하나하나에 배어든 고급스러운 리조또예요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'dinner_dining',
      categoryId: 'western',
    },
    {
      name: '오므라이스',
      shortLabel: '오므라이스',
      emoji: '🍳',
      calories: '약 590 kcal',
      category: '양식·라이스',
      mood: '포근한 반숙 계란 이불',
      desc: '고소한 볶음밥 위에 몽글몽글 부드러운 오믈렛과 진한 데미글라스 소스를 올렸어요.',
      imageUrl: DESIGN_IMAGES.western,
      icon: 'egg_alt',
      categoryId: 'western',
    },
  ],
  chinese: [
    {
      name: '짜장면',
      shortLabel: '짜장면',
      emoji: '🍜',
      calories: '약 660 kcal',
      category: '중식·면류',
      mood: '진하고 달콤한 춘장 풍미',
      desc: '윤기 흐르는 진한 춘장 소스에 쫄깃한 면발을 비벼 먹는 부동의 인기 메뉴예요.',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'ramen_dining',
      categoryId: 'chinese',
    },
    {
      name: '짬뽕',
      shortLabel: '짬뽕',
      emoji: '🍲',
      calories: '약 610 kcal',
      category: '중식·면류',
      mood: '불향 가득 얼큰한 국물',
      desc: '센 불에 볶아낸 해물과 채소의 깊은 감칠맛, 칼칼하고 시원한 국물이 일품이에요.',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'local_fire_department',
      categoryId: 'chinese',
    },
    {
      name: '마라탕',
      shortLabel: '마라탕',
      emoji: '🌶️',
      calories: '약 590 kcal',
      category: '중식·마라',
      mood: '얼얼하고 중독적인 매운맛',
      desc: '알싸한 마라 향신료와 고소한 사골 육수에 원하는 재료를 듬뿍 넣어 즐기는 한 그릇!',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'local_fire_department',
      categoryId: 'chinese',
    },
    {
      name: '볶음밥',
      shortLabel: '볶음밥',
      emoji: '🍚',
      calories: '약 630 kcal',
      category: '중식·밥류',
      mood: '고슬고슬한 웍의 불맛',
      desc: '강한 화력으로 고슬고슬 볶아낸 계란 볶음밥에 짜장 소스나 짬뽕 국물을 곁들여 보세요.',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'rice_bowl',
      categoryId: 'chinese',
    },
    {
      name: '마파두부',
      shortLabel: '마파두부',
      emoji: '🥘',
      calories: '약 530 kcal',
      category: '중식·일품',
      mood: '부드러운 두부와 매콤 양념',
      desc: '매콤짭짤한 두반장 소스에 부드러운 두부와 다진 고기가 어우러진 밥도둑 중식 메뉴예요.',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'soup_kitchen',
      categoryId: 'chinese',
    },
    {
      name: '마라샹궈',
      shortLabel: '마라샹궈',
      emoji: '🔥',
      calories: '약 650 kcal',
      category: '중식·마라',
      mood: '화끈하게 볶아낸 중독성',
      desc: '다양한 채소와 고기, 분모자를 매콤얼얼한 마라 소스에 바짝 볶아낸 매력적인 요리예요.',
      imageUrl: DESIGN_IMAGES.chinese,
      icon: 'whatshot',
      categoryId: 'chinese',
    },
  ],
  'snack-asian': [
    {
      name: '떡볶이',
      shortLabel: '떡볶이',
      emoji: '🥘',
      calories: '약 520 kcal',
      category: '분식·스트릿',
      mood: '스트레스 해소 소울푸드',
      desc: '쫄깃한 떡에 매콤달콤 비법 양념이 쏙 배어든 한국인의 대표 소울푸드예요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'kebab_dining',
      categoryId: 'snack-asian',
    },
    {
      name: '김밥',
      shortLabel: '김밥',
      emoji: '🍙',
      calories: '약 450 kcal',
      category: '분식·라이스',
      mood: '알차고 간편한 한 줄',
      desc: '고소한 참기름 향과 아삭한 채소, 계란, 햄이 조화롭게 말린 든든한 김밥이에요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'lunch_dining',
      categoryId: 'snack-asian',
    },
    {
      name: '라볶이',
      shortLabel: '라볶이',
      emoji: '🍜',
      calories: '약 580 kcal',
      category: '분식·면류',
      mood: '떡과 라면의 완벽한 만남',
      desc: '매콤달콤한 떡볶이 국물에 꼬들꼬들 라면 사리가 쏙 배어든 거부할 수 없는 조합이에요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'ramen_dining',
      categoryId: 'snack-asian',
    },
    {
      name: '쫄면',
      shortLabel: '쫄면',
      emoji: '🥗',
      calories: '약 480 kcal',
      category: '분식·면류',
      mood: '새콤달콤 쫄깃한 식감',
      desc: '아삭한 양배추·콩나물과 탱글한 면발을 새콤매콤한 특제 양념장에 비벼 먹는 별미예요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'ramen_dining',
      categoryId: 'snack-asian',
    },
    {
      name: '라면',
      shortLabel: '라면',
      emoji: '🍲',
      calories: '약 510 kcal',
      category: '분식·국물',
      mood: '언제 먹어도 완벽한 맛',
      desc: '얼큰한 국물과 꼬들꼬들한 면발에 계란까지 톡! 간편하지만 최고의 만족감을 줘요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'soup_kitchen',
      categoryId: 'snack-asian',
    },
    {
      name: '오뎅',
      shortLabel: '오뎅',
      emoji: '🍢',
      calories: '약 380 kcal',
      category: '분식·국물',
      mood: '따끈하고 시원한 어묵 국물',
      desc: '진한 무·멸치 육수에 푹 익은 쫄깃한 꼬치 어묵으로 몸을 따뜻하게 녹여보세요.',
      imageUrl: DESIGN_IMAGES.snackAsian,
      icon: 'kebab_dining',
      categoryId: 'snack-asian',
    },
  ],
  salad: [
    {
      name: '닭가슴살 샐러드',
      shortLabel: '닭가슴살',
      emoji: '🥗',
      calories: '약 340 kcal',
      category: '샐러드·헬시',
      mood: '담백하고 깔끔한 단백질',
      desc: '촉촉한 수비드 닭가슴살과 아삭한 신선 채소에 산뜻한 드레싱을 곁들인 클린 식단이에요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'spa',
      categoryId: 'salad',
    },
    {
      name: '연어포케',
      shortLabel: '연어포케',
      emoji: '🥑',
      calories: '약 460 kcal',
      category: '샐러드·포케',
      mood: '신선한 연어와 아보카도',
      desc: '고소한 생연어와 부드러운 아보카도, 현미밥이 어우러진 하와이안 포케 볼이에요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'rice_bowl',
      categoryId: 'salad',
    },
    {
      name: '서브웨이',
      shortLabel: '서브웨이',
      emoji: '🥖',
      calories: '약 410 kcal',
      category: '샐러드·샌드위치',
      mood: '취향대로 커스텀 한 끼',
      desc: '갓 구운 빵에 신선한 야채와 원하는 토핑, 소스를 조합해 가볍고 맛있게 즐기는 샌드위치예요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'bakery_dining',
      categoryId: 'salad',
    },
    {
      name: '새우포케',
      shortLabel: '새우포케',
      emoji: '🍤',
      calories: '약 430 kcal',
      category: '샐러드·포케',
      mood: '탱글한 쉬림프 & 프레시',
      desc: '탱글탱글한 갈릭 쉬림프와 다채로운 토핑, 상큼한 폰즈 드레싱이 어우러진 포케예요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'rice_bowl',
      categoryId: 'salad',
    },
    {
      name: '리코타 치즈 샐러드',
      shortLabel: '리코타치즈',
      emoji: '🧀',
      calories: '약 390 kcal',
      category: '샐러드·치즈',
      mood: '고소하고 부드러운 풍미',
      desc: '꾸덕하고 담백한 리코타 치즈와 견과류, 발사믹 글레이즈가 어우러진 인기 샐러드예요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'spa',
      categoryId: 'salad',
    },
    {
      name: '시저 치킨 샐러드',
      shortLabel: '시저치킨',
      emoji: '🥬',
      calories: '약 420 kcal',
      category: '샐러드·클래식',
      mood: '고소한 시저 드레싱 조화',
      desc: '아삭한 로메인과 그릴드 치킨, 파마산 치즈와 크루통이 어우러진 클래식 샐러드예요.',
      imageUrl: DESIGN_IMAGES.salad,
      icon: 'spa',
      categoryId: 'salad',
    },
  ],
};

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = Math.floor(seed * 2147483647) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildRouletteItems(
  selectedCategories: string[],
  seed = 0.5
): RouletteWheelItem[] {
  const validCategories = selectedCategories.filter(
    (id) => Boolean(ROULETTE_MENUS_BY_CATEGORY[id])
  );
  const activeCategories =
    validCategories.length > 0
      ? validCategories
      : Object.keys(ROULETTE_MENUS_BY_CATEGORY);

  let chosen: RouletteDishTemplate[] = [];

  if (activeCategories.length === 1) {
    chosen = [...ROULETTE_MENUS_BY_CATEGORY[activeCategories[0]]];
  } else {
    const pools = activeCategories.map((catId, idx) =>
      shuffleWithSeed(ROULETTE_MENUS_BY_CATEGORY[catId], seed + (idx + 1) * 0.137)
    );
    const seen = new Set<string>();
    const targetCount = 6;
    const maxLen = Math.max(...pools.map((p) => p.length));

    for (let round = 0; round < maxLen && chosen.length < targetCount; round++) {
      for (let c = 0; c < pools.length && chosen.length < targetCount; c++) {
        const candidate = pools[c][round];
        if (candidate && !seen.has(candidate.name)) {
          seen.add(candidate.name);
          chosen.push(candidate);
        }
      }
    }
  }

  const sliceAngle = 360 / chosen.length;
  return chosen.map((item, idx) => {
    const startAngle = idx * sliceAngle;
    const endAngle = (idx + 1) * sliceAngle;
    const centerAngle = (idx + 0.5) * sliceAngle;
    const color = ROULETTE_SLICE_COLORS[idx % ROULETTE_SLICE_COLORS.length];
    return {
      ...item,
      startAngle,
      endAngle,
      centerAngle,
      fill: color.fill,
      textColorClass: color.textColorClass,
    };
  });
}

export function buildLadderItems(
  selectedCategories: string[],
  seed = 0.5
): RouletteDishTemplate[] {
  const validCategories = selectedCategories.filter(
    (id) => Boolean(ROULETTE_MENUS_BY_CATEGORY[id])
  );
  const baseCategories =
    validCategories.length > 0
      ? validCategories
      : Object.keys(ROULETTE_MENUS_BY_CATEGORY);

  const orderedCategories = shuffleWithSeed(baseCategories, seed + 0.073);
  const pools = orderedCategories.map((catId, idx) =>
    shuffleWithSeed(ROULETTE_MENUS_BY_CATEGORY[catId], seed + (idx + 1) * 0.193)
  );

  const chosen: RouletteDishTemplate[] = [];
  const seen = new Set<string>();
  const targetCount = 4;
  const maxLen = Math.max(...pools.map((p) => p.length));

  for (let round = 0; round < maxLen && chosen.length < targetCount; round++) {
    for (let c = 0; c < pools.length && chosen.length < targetCount; c++) {
      const candidate = pools[c][round];
      if (candidate && !seen.has(candidate.name)) {
        seen.add(candidate.name);
        chosen.push(candidate);
      }
    }
  }

  return shuffleWithSeed(chosen, seed + 0.311);
}

export function buildDrawItems(
  selectedCategories: string[],
  seed = 0.5
): RouletteDishTemplate[] {
  const validCategories = selectedCategories.filter(
    (id) => Boolean(ROULETTE_MENUS_BY_CATEGORY[id])
  );
  const baseCategories =
    validCategories.length > 0
      ? validCategories
      : Object.keys(ROULETTE_MENUS_BY_CATEGORY);

  const orderedCategories = shuffleWithSeed(baseCategories, seed + 0.119);
  const pools = orderedCategories.map((catId, idx) =>
    shuffleWithSeed(ROULETTE_MENUS_BY_CATEGORY[catId], seed + (idx + 1) * 0.251)
  );

  const chosen: RouletteDishTemplate[] = [];
  const seen = new Set<string>();
  const targetCount = 5;
  const maxLen = Math.max(...pools.map((p) => p.length));

  for (let round = 0; round < maxLen && chosen.length < targetCount; round++) {
    for (let c = 0; c < pools.length && chosen.length < targetCount; c++) {
      const candidate = pools[c][round];
      if (candidate && !seen.has(candidate.name)) {
        seen.add(candidate.name);
        chosen.push(candidate);
      }
    }
  }

  return shuffleWithSeed(chosen, seed + 0.417);
}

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

export interface AiBalanceQuestion {
  id: string;
  title: string;
  oTags: string[];
  xTags: string[];
}

const DISH_FLAVOR_TAGS: Record<string, string[]> = {
  떡볶이: ['spicy', 'street', 'hearty', 'sweet'],
  국밥: ['soup', 'warm', 'rice', 'hearty', 'meat', 'mild'],
  갈비탕: ['soup', 'warm', 'meat', 'mild', 'hearty'],
  삼겹살: ['grill', 'meat', 'hearty', 'mild'],
  불고기: ['grill', 'meat', 'mild', 'sweet', 'rice'],
  돈가스: ['crispy', 'meat', 'hearty', 'mild'],
  초밥: ['fresh', 'seafood', 'light', 'mild', 'rice'],
  라멘: ['soup', 'warm', 'noodle', 'hearty', 'meat'],
  우동: ['soup', 'warm', 'noodle', 'light', 'mild'],
  규동: ['rice', 'meat', 'warm', 'sweet', 'hearty'],
  덮밥: ['rice', 'warm', 'light', 'mild'],
  파스타: ['noodle', 'cheese', 'warm', 'mild'],
  피자: ['cheese', 'crispy', 'hearty', 'handheld'],
  스테이크: ['grill', 'meat', 'hearty', 'warm'],
  햄버거: ['meat', 'handheld', 'hearty', 'crispy'],
  리조또: ['rice', 'cheese', 'warm', 'mild'],
  오므라이스: ['rice', 'warm', 'mild', 'sweet'],
  짜장면: ['noodle', 'sweet', 'mild', 'hearty'],
  짬뽕: ['noodle', 'soup', 'spicy', 'seafood', 'warm'],
  마라탕: ['soup', 'spicy', 'warm', 'hearty'],
  볶음밥: ['rice', 'grill', 'mild', 'hearty'],
  마파두부: ['rice', 'spicy', 'warm', 'mild'],
  마라샹궈: ['grill', 'spicy', 'hearty', 'meat'],
  김밥: ['rice', 'light', 'mild', 'handheld'],
  라볶이: ['spicy', 'noodle', 'street', 'hearty'],
  쫄면: ['spicy', 'noodle', 'fresh'],
  라면: ['soup', 'noodle', 'spicy', 'warm'],
  오뎅: ['soup', 'warm', 'light', 'mild', 'street'],
  '닭가슴살 샐러드': ['fresh', 'meat', 'light', 'mild'],
  연어포케: ['fresh', 'seafood', 'rice', 'light'],
  서브웨이: ['fresh', 'handheld', 'hearty', 'meat'],
  새우포케: ['fresh', 'seafood', 'rice', 'spicy'],
  '리코타 치즈 샐러드': ['fresh', 'cheese', 'light', 'sweet'],
  '시저 치킨 샐러드': ['fresh', 'meat', 'cheese', 'light'],
};

export const AI_BALANCE_QUESTIONS_BY_CATEGORY: Record<string, AiBalanceQuestion[]> = {
  korean: [
    {
      id: 'kr-1',
      title: '오늘은 뜨끈한 국물 요리가 끌리나요?',
      oTags: ['soup', 'warm', 'rice'],
      xTags: ['grill', 'street', 'spicy'],
    },
    {
      id: 'kr-2',
      title: '매콤달콤한 양념이 입맛을 돋우나요?',
      oTags: ['spicy', 'sweet', 'street'],
      xTags: ['mild', 'soup', 'meat'],
    },
    {
      id: 'kr-3',
      title: '노릇하게 구워 먹는 고기 요리가 좋은가요?',
      oTags: ['meat', 'grill', 'hearty'],
      xTags: ['soup', 'street'],
    },
    {
      id: 'kr-4',
      title: '밥과 함께 든든하게 한 그릇 먹고 싶나요?',
      oTags: ['rice', 'soup', 'hearty'],
      xTags: ['street', 'sweet'],
    },
    {
      id: 'kr-5',
      title: '보양식처럼 깊고 진한 육수가 당기나요?',
      oTags: ['soup', 'mild', 'meat'],
      xTags: ['spicy', 'street'],
    },
    {
      id: 'kr-6',
      title: '달콤짭짤한 간장 양념 풍미가 끌리나요?',
      oTags: ['sweet', 'mild', 'meat'],
      xTags: ['spicy', 'soup'],
    },
  ],
  japanese: [
    {
      id: 'jp-1',
      title: '바삭바삭하게 튀긴 요리가 먹고 싶나요?',
      oTags: ['crispy', 'meat', 'hearty'],
      xTags: ['soup', 'fresh', 'light'],
    },
    {
      id: 'jp-2',
      title: '후루룩 넘기는 따끈한 면 요리가 끌리나요?',
      oTags: ['soup', 'noodle', 'warm'],
      xTags: ['crispy', 'rice', 'fresh'],
    },
    {
      id: 'jp-3',
      title: '신선한 해산물이나 깔끔한 맛을 원하나요?',
      oTags: ['fresh', 'seafood', 'light'],
      xTags: ['meat', 'hearty', 'crispy'],
    },
    {
      id: 'jp-4',
      title: '밥 위에 토핑이 올라간 덮밥류가 당기나요?',
      oTags: ['rice', 'warm', 'sweet'],
      xTags: ['noodle', 'fresh'],
    },
    {
      id: 'jp-5',
      title: '부담 없이 가볍고 담백한 식사를 원하나요?',
      oTags: ['light', 'mild', 'fresh'],
      xTags: ['hearty', 'crispy', 'meat'],
    },
    {
      id: 'jp-6',
      title: '진하고 묵직한 육수의 깊은 풍미가 끌리나요?',
      oTags: ['soup', 'meat', 'hearty'],
      xTags: ['light', 'fresh'],
    },
  ],
  western: [
    {
      id: 'ws-1',
      title: '고소하고 진한 치즈나 크림 풍미가 끌리나요?',
      oTags: ['cheese', 'mild', 'noodle'],
      xTags: ['grill', 'meat', 'handheld'],
    },
    {
      id: 'ws-2',
      title: '돌돌 말아 먹는 파스타 면 요리가 먹고 싶나요?',
      oTags: ['noodle', 'warm', 'cheese'],
      xTags: ['rice', 'handheld', 'grill'],
    },
    {
      id: 'ws-3',
      title: '한 손에 들고 간편하게 먹는 메뉴가 좋나요?',
      oTags: ['handheld', 'crispy', 'hearty'],
      xTags: ['noodle', 'rice', 'grill'],
    },
    {
      id: 'ws-4',
      title: '두툼한 고기와 육즙 가득한 요리가 당기나요?',
      oTags: ['meat', 'grill', 'hearty'],
      xTags: ['mild', 'cheese', 'rice'],
    },
    {
      id: 'ws-5',
      title: '부드럽고 포근한 라이스 메뉴가 끌리나요?',
      oTags: ['rice', 'sweet', 'mild'],
      xTags: ['crispy', 'handheld'],
    },
    {
      id: 'ws-6',
      title: '바삭하게 구운 도우나 번의 식감을 원하나요?',
      oTags: ['crispy', 'cheese', 'handheld'],
      xTags: ['noodle', 'rice'],
    },
  ],
  chinese: [
    {
      id: 'cn-1',
      title: '얼얼하고 화끈한 마라·매운맛이 당기나요?',
      oTags: ['spicy', 'hearty'],
      xTags: ['mild', 'sweet'],
    },
    {
      id: 'cn-2',
      title: '속이 확 풀리는 따끈한 국물 요리가 끌리나요?',
      oTags: ['soup', 'warm'],
      xTags: ['grill', 'rice'],
    },
    {
      id: 'cn-3',
      title: '쫄깃한 면발을 호로록 먹고 싶나요?',
      oTags: ['noodle'],
      xTags: ['rice', 'grill'],
    },
    {
      id: 'cn-4',
      title: '센 불로 볶아낸 고소한 웍 불향이 좋나요?',
      oTags: ['grill', 'rice', 'meat'],
      xTags: ['soup', 'noodle'],
    },
    {
      id: 'cn-5',
      title: '달콤짭짤하고 친숙한 춘장 풍미가 끌리나요?',
      oTags: ['sweet', 'mild'],
      xTags: ['spicy', 'seafood'],
    },
    {
      id: 'cn-6',
      title: '해물이나 두부가 들어간 감칠맛 요리가 당기나요?',
      oTags: ['seafood', 'soup', 'rice'],
      xTags: ['sweet', 'meat'],
    },
  ],
  'snack-asian': [
    {
      id: 'sn-1',
      title: '매콤달콤하게 스트레스 풀리는 맛을 원하나요?',
      oTags: ['spicy', 'street', 'sweet'],
      xTags: ['mild', 'light'],
    },
    {
      id: 'sn-2',
      title: '따끈한 국물을 호로록 마시고 싶나요?',
      oTags: ['soup', 'warm'],
      xTags: ['rice', 'fresh'],
    },
    {
      id: 'sn-3',
      title: '쫄깃한 떡볶이·라볶이 스타일이 끌리나요?',
      oTags: ['street', 'sweet', 'spicy'],
      xTags: ['light', 'rice'],
    },
    {
      id: 'sn-4',
      title: '탱글탱글한 면발이 들어간 메뉴가 좋나요?',
      oTags: ['noodle'],
      xTags: ['rice', 'street'],
    },
    {
      id: 'sn-5',
      title: '김밥이나 어묵처럼 부담 없이 간편한 게 좋나요?',
      oTags: ['light', 'mild', 'handheld'],
      xTags: ['spicy', 'hearty'],
    },
    {
      id: 'sn-6',
      title: '새콤달콤하고 아삭한 비빔 스타일이 당기나요?',
      oTags: ['fresh', 'noodle', 'spicy'],
      xTags: ['soup', 'warm'],
    },
  ],
  salad: [
    {
      id: 'sl-1',
      title: '신선한 연어나 새우 같은 해산물 토핑이 좋나요?',
      oTags: ['seafood', 'fresh', 'rice'],
      xTags: ['meat', 'cheese'],
    },
    {
      id: 'sl-2',
      title: '촉촉한 닭가슴살이나 치킨 토핑이 끌리나요?',
      oTags: ['meat', 'light'],
      xTags: ['seafood', 'cheese'],
    },
    {
      id: 'sl-3',
      title: '한 손에 들고 먹기 편한 샌드위치 스타일이 좋나요?',
      oTags: ['handheld', 'hearty'],
      xTags: ['light', 'rice'],
    },
    {
      id: 'sl-4',
      title: '현미밥이 들어가 든든한 포케 스타일이 당기나요?',
      oTags: ['rice', 'seafood'],
      xTags: ['handheld', 'cheese'],
    },
    {
      id: 'sl-5',
      title: '고소하고 진한 치즈 풍미가 더해지면 좋을까요?',
      oTags: ['cheese', 'sweet'],
      xTags: ['seafood', 'spicy'],
    },
    {
      id: 'sl-6',
      title: '칼로리가 가볍고 산뜻한 샐러드 볼을 원하나요?',
      oTags: ['light', 'fresh', 'mild'],
      xTags: ['handheld', 'hearty'],
    },
  ],
};

export function buildAiBalanceQuestions(
  selectedCategories: string[],
  sessionCount = 0
): AiBalanceQuestion[] {
  const validCategories = selectedCategories.filter(
    (id) => Boolean(AI_BALANCE_QUESTIONS_BY_CATEGORY[id])
  );
  const activeCategories =
    validCategories.length > 0
      ? validCategories
      : Object.keys(AI_BALANCE_QUESTIONS_BY_CATEGORY);

  // Gather interleaved questions across selected categories
  const pools = activeCategories.map((catId, idx) =>
    shuffleWithSeed(
      AI_BALANCE_QUESTIONS_BY_CATEGORY[catId],
      0.17 + Math.floor(sessionCount / 2) * 0.29 + idx * 0.13
    )
  );

  const combined: AiBalanceQuestion[] = [];
  const maxLen = Math.max(...pools.map((p) => p.length));
  for (let round = 0; round < maxLen; round++) {
    for (let c = 0; c < pools.length; c++) {
      if (pools[c][round]) {
        combined.push(pools[c][round]);
      }
    }
  }

  const startOffset = (sessionCount * 3) % combined.length;
  const result: AiBalanceQuestion[] = [];
  for (let i = 0; i < 3; i++) {
    result.push(combined[(startOffset + i) % combined.length]);
  }
  return result;
}

const PRIORITY_FLAVOR_TAGS: Record<string, string[]> = {
  taste: ['mild', 'cheese', 'meat'],
  adventure: ['spicy', 'seafood', 'street'],
  cost: ['soup', 'noodle', 'street'],
  speed: ['handheld', 'rice', 'light'],
  volume: ['hearty', 'meat', 'grill'],
};

export function pickAiRecommendedDish(
  selectedCategories: string[],
  selectedPriorities: string[] = [],
  sessionCount = 0
): RouletteDishTemplate {
  const validCategories = selectedCategories.filter(
    (id) => Boolean(ROULETTE_MENUS_BY_CATEGORY[id])
  );
  const activeCategories =
    validCategories.length > 0
      ? validCategories
      : Object.keys(ROULETTE_MENUS_BY_CATEGORY);

  const pool: RouletteDishTemplate[] = [];
  const seen = new Set<string>();
  activeCategories.forEach((catId) => {
    ROULETTE_MENUS_BY_CATEGORY[catId].forEach((dish) => {
      if (!seen.has(dish.name)) {
        seen.add(dish.name);
        pool.push(dish);
      }
    });
  });

  const priorityTags = selectedPriorities.flatMap(
    (p) => PRIORITY_FLAVOR_TAGS[p] ?? []
  );

  const scored = shuffleWithSeed(pool, 0.23).sort((a, b) => {
    const aTags = DISH_FLAVOR_TAGS[a.name] ?? [];
    const bTags = DISH_FLAVOR_TAGS[b.name] ?? [];
    const aScore = priorityTags.reduce((acc, t) => acc + (aTags.includes(t) ? 1 : 0), 0);
    const bScore = priorityTags.reduce((acc, t) => acc + (bTags.includes(t) ? 1 : 0), 0);
    return bScore - aScore;
  });

  return scored[sessionCount % scored.length];
}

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

export function getGoogleMapsSearchUrl(dishName: string): string {
  const query = dishName.trim() || '맛집';
  return `https://www.google.co.kr/maps/search/?api=1&query=${encodeURIComponent(query)}&entry=ttu`;
}
