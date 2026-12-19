import { GuestbookEntry, MomentItem, SocialLinksConfig } from '../types/keepsake';
import heroImg from '../assets/images/hero_christmas_evening_1797659137940.jpg';
import imgRudolph from '../assets/images/moment_rudolph_lights_1797659138497.jpg';
import imgCart from '../assets/images/moment_wooden_cart_elf_1797659139162.jpg';
import imgRedHat from '../assets/images/moment_red_hat_smile_1797659140033.jpg';
import imgPlayground from '../assets/images/moment_orange_playground_1797659140475.jpg';
import imgTreeCape from '../assets/images/moment_tree_cape_santa_1797659140571.jpg';

export const HERO_IMAGE_URL = heroImg;

export const BLESSING_QUOTE =
  '늘 산타할아버지께 좋은 선물 받고 건강과 축복 속에 자라기를 소망합니다';

/**
 * 추후 실제 채널 주소를 연결할 때 아래 URL만 수정하거나,
 * 웹페이지 하단의 '링크 URL 설정' 버튼에서 직접 입력해 저장할 수 있습니다.
 */
export const DEFAULT_SOCIAL_LINKS: SocialLinksConfig = {
  youtubeShortsUrl: 'https://youtube.com/shorts/9n8uG29u3-4',
  instagramUrl: 'https://www.instagram.com/sky787home/',
};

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
  socialLinks: 'yoo_eun_xmas_social_links_v1',
} as const;
