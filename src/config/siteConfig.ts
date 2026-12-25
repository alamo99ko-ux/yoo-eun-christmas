import {
  FamilyPartyPhoto,
  FeaturedSocialLink,
  GrowthItem,
  GrowthVideo,
  GuestbookEntry,
  MomentItem,
  SocialLinksConfig,
} from '../types/keepsake';
import heroImg from '../assets/images/hero_christmas_evening_1797659137940.jpg';
import imgRudolph from '../assets/images/moment_rudolph_lights_1797659138497.jpg';
import imgCart from '../assets/images/moment_wooden_cart_elf_1797659139162.jpg';
import imgRedHat from '../assets/images/moment_red_hat_smile_1797659140033.jpg';
import imgPlayground from '../assets/images/moment_orange_playground_1797659140475.jpg';
import imgTreeCape from '../assets/images/moment_tree_cape_santa_1797659140571.jpg';
import imgFirstBiteSmile from '../assets/images/moment_first_bite_smile.jpg';
import imgStrawCup from '../assets/images/moment_straw_cup.jpg';
import imgSpoonFirstBite from '../assets/images/moment_spoon_first_bite.jpg';
import imgBowlSelfFeed from '../assets/images/moment_bowl_self_feed.jpg';
import imgFamilyCakeLookdown from '../assets/images/moment_family_cake_lookdown.jpg';
import imgFamilyCakeFront from '../assets/images/moment_family_cake_front.jpg';

export const HERO_IMAGE_URL = heroImg;

export const SITE_URL = 'https://yoo-eun-christmas.pages.dev';

export const BLESSING_QUOTE =
  '늘 산타할아버지께 좋은 선물 받고 건강과 축복 속에 자라기를 소망합니다';

/**
 * 고유은 전용 새 채널 @skyalamo (유튜브·인스타그램).
 * 아래 URL은 웹페이지 하단의 '링크 URL 설정' 버튼에서 직접 입력해 저장할 수도 있습니다.
 */
export const DEFAULT_SOCIAL_LINKS: SocialLinksConfig = {
  youtubeShortsUrl: 'https://www.youtube.com/@skyalamo',
  instagramUrl: 'https://www.instagram.com/skyalamo/',
};

/** 화면에 보여 주는 새 채널 핸들 */
export const SOCIAL_HANDLES = {
  youtube: '@skyalamo',
  instagram: '@skyalamo',
} as const;

/** 새 채널에 올린 이번 크리스마스 영상·사진 바로 가기 */
export const FEATURED_SOCIAL_LINKS: FeaturedSocialLink[] = [
  {
    id: 'youtube-first-christmas',
    platform: 'youtube',
    tag: 'YouTube · 30초 쇼츠',
    title: '고유은의 첫 번째 크리스마스',
    url: 'https://youtube.com/shorts/jdcz1-AAyQk',
  },
  {
    id: 'youtube-family-video',
    platform: 'youtube',
    tag: 'YouTube · 48초',
    title: '2026 크리스마스 가족 식탁과 유은이 배밀이',
    url: 'https://youtu.be/H5Z_9GHGTl0',
  },
  {
    id: 'instagram-first-reel',
    platform: 'instagram',
    tag: 'Instagram · 30초 릴스',
    title: '고유은의 첫 번째 크리스마스',
    url: 'https://www.instagram.com/reel/DhXr2Jwvt0X/',
  },
  {
    id: 'instagram-family-reel',
    platform: 'instagram',
    tag: 'Instagram · 가족 릴스',
    title: '2026 크리스마스 가족 식탁과 유은이의 배밀이',
    url: 'https://www.instagram.com/reel/DhXtAhOtpST/',
  },
  {
    id: 'instagram-family-photos',
    platform: 'instagram',
    tag: 'Instagram · 사진 2장',
    title: '루돌프 케이크와 함께한 크리스마스 가족사진',
    url: 'https://www.instagram.com/p/DhXsWZjmbBO/',
  },
];

export const MOMENTS: MomentItem[] = [
  {
    id: 'rudolph-lights',
    number: '01',
    title: '루돌프 산타 머리띠와 반짝이는 전구',
    shortTag: '첫 번째 밤 · 반짝임',
    blessing: '온 방을 수놓은 금빛 전구처럼, 유은이의 앞날에도 따뜻한 빛이 가득하길 바랍니다.',
    storyNote:
      '작은 머리에 쏙 맞는 루돌프 머리띠를 쓰고, 반짝이는 조명 앞에서 호기심 가득한 눈망울을 반짝이던 순간입니다. 올겨울 가장 포근했던 첫 번째 크리스마스 이브의 기억을 담았습니다.',
    defaultImage: imgRudolph,
    imageAlt: '루돌프 산타 머리띠를 쓰고 반짝이는 전구 앞에서 웃는 고유은 아기',
  },
  {
    id: 'wooden-cart-elf',
    number: '02',
    title: '나무 카트 속 줄무늬 요정',
    shortTag: '따스한 아침 · 동화',
    blessing: '빨간 줄무늬 요정처럼, 매일이 동화 같은 웃음과 설렘으로 채워지길 기도합니다.',
    storyNote:
      '포근한 햇살이 스며드는 아침, 작은 나무 카트 안에 쏙 앉아 환하게 웃어 보이던 사랑스러운 요정님입니다. 유은이가 머무는 곳마다 기쁨이 함께 자라나기를 바랍니다.',
    defaultImage: imgCart,
    imageAlt: '나무 카트 속에 앉아 빨간 줄무늬 니트 요정 옷을 입고 웃는 아기',
  },
  {
    id: 'red-hat-smile',
    number: '03',
    title: '트리 앞 빨간 모자 미소',
    shortTag: '거실 트리 · 웃음꽃',
    blessing: '보고만 있어도 마음이 녹아내리는 그 해맑은 미소를 오래오래 지켜주고 싶습니다.',
    storyNote:
      '반짝이는 트리 앞에서 포근한 빨간 털모자를 쓰고 까르르 웃어준 날. 유은이의 작은 미소 하나가 가족 모두에게 가장 큰 크리스마스 선물이 되었습니다.',
    defaultImage: imgRedHat,
    imageAlt: '크리스마스 트리 앞에서 빨간 털모자를 쓰고 활짝 웃는 아기',
  },
  {
    id: 'orange-playground',
    number: '04',
    title: '주황색 놀이터 탐험',
    shortTag: '겨울 산책 · 씩씩함',
    blessing: '새로운 세상을 향해 씩씩하게 한 걸음씩 내딛는 건강하고 용감한 아이로 자라나렴.',
    storyNote:
      '맑은 겨울 햇살 아래 알록달록 주황빛 놀이터를 탐색하던 활기찬 오후입니다. 유은이의 호기심 가득한 발걸음마다 따뜻한 응원이 늘 함께하기를 소망합니다.',
    defaultImage: imgPlayground,
    imageAlt: '겨울 햇살 아래 주황색 놀이터에서 환하게 웃으며 노는 아기',
  },
  {
    id: 'tree-cape-santa',
    number: '05',
    title: '초록 트리 망토 아기 산타',
    shortTag: '성탄 인사 · 축복',
    blessing: '세상에서 가장 작은 트리이자 가장 큰 선물인 유은이, 늘 사랑받고 축복받기를.',
    storyNote:
      '앙증맞은 방울이 달린 초록 트리 망토를 두르고 포근한 담요 위에 앉은 아기 산타입니다. 올 한 해 무럭무럭 자라준 고마움과 내년의 행복을 담아 전합니다.',
    defaultImage: imgTreeCape,
    imageAlt: '초록색 크리스마스 트리 망토를 입고 미소 짓는 아기 산타',
  },
];

export const GROWTH_MOMENTS: GrowthItem[] = [
  {
    id: 'first-bite-smile',
    number: '01',
    title: '첫 이유식을 기다리는 환한 웃음',
    shortTag: '첫 식탁 · 설렘',
    caption:
      '식탁 의자에 앉아 입을 크게 벌리고 환하게 웃어 보인 순간. 첫 이유식을 앞둔 유은이의 설렘이 그대로 전해집니다.',
    defaultImage: imgFirstBiteSmile,
    imageAlt: '아기 식탁의자에 앉아 입을 벌려 환하게 웃는 고유은 아기',
  },
  {
    id: 'straw-cup',
    number: '02',
    title: '분홍 빨대컵으로 씩씩하게 한 모금',
    shortTag: '빨대컵 · 첫 마실',
    caption:
      '분홍 빨대컵을 두 손으로 꼭 잡고 씩씩하게 한 모금. 입가에 묻은 이유식까지 사랑스러운 순간입니다.',
    defaultImage: imgStrawCup,
    imageAlt: '분홍 빨대컵을 두 손으로 잡고 이유식을 마시는 고유은 아기',
  },
  {
    id: 'spoon-first-bite',
    number: '03',
    title: '분홍 스푼으로 맛보는 첫 이유식',
    shortTag: '분홍 스푼 · 한 입',
    caption:
      '분홍 스푼을 쏙 내밀자 입을 벌려 맛을 음미하는 모습. 이유식의 새로운 맛이 호기심 가득한 표정으로 전해집니다.',
    defaultImage: imgSpoonFirstBite,
    imageAlt: '분홍 스푼으로 이유식을 먹는 고유은 아기',
  },
  {
    id: 'bowl-self-feed',
    number: '04',
    title: '유리그릇을 꼭 잡고 스스로 먹어요',
    shortTag: '스스로 · 씩씩함',
    caption:
      '유리그릇을 두 손으로 꼭 잡고 스스로 떠먹어 보려는 씩씩한 순간. 손에 묻은 이유식만큼 무럭무럭 자라고 있습니다.',
    defaultImage: imgBowlSelfFeed,
    imageAlt: '유리그릇을 꼭 잡고 스스로 이유식을 먹으려는 고유은 아기',
  },
];

export const GROWTH_VIDEO: GrowthVideo = {
  src: '/videos/yoo-eun-play.mp4',
  poster: '/videos/yoo-eun-play-poster.jpg',
  title: '나무 장난감을 만지며 노는 시간',
  shortTag: '놀이 영상 · 17초',
  caption:
    '따뜻한 담요 위에 엎드려 나무 장난감을 두 손으로 열심히 만지던 유은이의 17초 놀이 기록입니다.',
};

export const FAMILY_PARTY_PHOTOS: FamilyPartyPhoto[] = [
  {
    id: 'family-cake-lookdown',
    number: '01',
    title: '루돌프 케이크를 내려다보는 유은이',
    shortTag: '가족사진 · HOLIDAY Lights on',
    caption:
      '엄마 아빠 품에 안긴 채 루돌프 케이크를 궁금한 눈으로 내려다보던 순간입니다.',
    defaultImage: imgFamilyCakeLookdown,
    imageAlt:
      '빨간 옷을 입은 엄마와 검은 옷을 입은 아빠가 줄무늬 옷을 입은 고유은을 안고 루돌프 케이크 앞에서 사진을 찍는 모습',
  },
  {
    id: 'family-cake-front',
    number: '02',
    title: '카메라를 바라보는 유은이',
    shortTag: '가족사진 · 정면 컷',
    caption:
      '같은 케이크 앞에서 고개를 돌려 카메라를 똑바로 바라보던 유은이의 또 다른 한 컷입니다.',
    defaultImage: imgFamilyCakeFront,
    imageAlt: '루돌프 케이크 앞에서 엄마 아빠 품에 안겨 카메라를 바라보는 줄무늬 옷 고유은',
  },
];

export const FAMILY_PARTY_VIDEO: GrowthVideo = {
  src: '/videos/yoo-eun-family.mp4',
  poster: '/videos/yoo-eun-family-poster.jpg',
  title: '성탄 가족 식탁과 매트 위 배밀이',
  shortTag: '가족 영상 · 48초',
  caption:
    '성탄절 가족 식탁으로 시작해, 줄무늬 크리스마스 옷을 입고 매트 위를 배밀이해 천 책으로 향하는 유은이의 48초 기록입니다.',
};

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [
  {
    id: 'pinned-parents',
    name: '엄마 · 아빠',
    relation: '가족',
    message:
      '유은아, 우리 곁에 와주어서 정말 고마워. 첫 번째 크리스마스처럼 앞으로의 모든 겨울이 따뜻하고 반짝이도록 엄마 아빠가 늘 사랑으로 함께할게.',
    createdAt: '2026년 12월 25일',
    pinned: true,
  },
];

export const STORAGE_KEYS = {
  guestbook: 'yoo_eun_xmas_guestbook_v1',
  blessCount: 'yoo_eun_xmas_bless_count_v1',
  blessSent: 'yoo_eun_xmas_bless_sent_v1',
  customPhotos: 'yoo_eun_xmas_custom_photos_v1',
  // v2: 2026-12-25 새 @skyalamo 채널 링크 반영 — 예전에 자동 저장된 옛 링크가 새 기본값을 덮지 않도록 키를 올렸다.
  socialLinks: 'yoo_eun_xmas_social_links_v2',
} as const;
