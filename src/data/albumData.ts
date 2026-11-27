export interface TrackItem {
  number: string;
  title: string;
  isTitle?: boolean;
  duration: string;
  bpm: number;
  mood: string;
  credits: string;
  synthPreset: 'tnt' | 'redred' | 'acai' | 'ycc' | 'wassup' | 'mood';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export interface MusicVideoItem {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  youtubeId: string;
  youtubeUrl: string;
  director: string;
  description: string;
}

export interface StreamingPlatform {
  id: string;
  name: string;
  url: string;
}

export interface AlbumEdition {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  inclusions: string;
}

export interface OfflineStoreItem {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  stockNote: string;
}

export const NAV_LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'tracklist', label: 'TRACK' },
  { id: 'visual', label: 'VISUAL' },
  { id: 'video', label: 'VIDEO' },
  { id: 'store', label: 'STORE' },
] as const;

export const ABOUT_COPY = {
  heading: 'ABOUT GREENGREEN',
  lines: [
    '거침없이, 솔직하게.',
    "'REDRED'는 남들이 정한 기준이 아닌, 코르티스가 믿는 취향과 방향을 노래한다.",
    "거친 사운드와 중독적인 멜로디가 만나 '가장 코르티스다운 에너지'를 완성했다.",
  ],
  tags: [
    {
      label: 'REDRED',
      note: "Lead Single — 거친 베이스라인과 훅이 폭발하는 타이틀 트랙",
      targetTrack: '02',
    },
    {
      label: 'YCC',
      note: "Young Creator Crew — 다섯 멤버가 직접 주도하는 크리에이티브 크루 사운드",
      targetTrack: '04',
    },
    {
      label: 'Fun',
      note: "틀에 갇히지 않은 자유분방한 에너지와 즉흥적 리듬",
      targetTrack: '05',
    },
    {
      label: 'CORTIS',
      note: "2nd EP 'GREENGREEN'으로 여는 두 번째 챕터",
      targetTrack: '01',
    },
  ],
};

export const TRACKLIST: TrackItem[] = [
  {
    number: '01',
    title: 'TNT',
    duration: '02:41',
    bpm: 134,
    mood: 'Industrial Grunge / Heavy 808',
    credits: 'Produced by CORTIS · Mixed in Seoul',
    synthPreset: 'tnt',
  },
  {
    number: '02',
    title: 'REDRED',
    isTitle: true,
    duration: '02:58',
    bpm: 126,
    mood: 'Alt-Punk Electro / High Energy',
    credits: 'Lead Single from 2nd EP [GREENGREEN]',
    synthPreset: 'redred',
  },
  {
    number: '03',
    title: 'ACAI',
    duration: '03:09',
    bpm: 112,
    mood: 'Groovy Synth-Pop / Bouncy Bass',
    credits: 'Written & Arranged by YCC',
    synthPreset: 'acai',
  },
  {
    number: '04',
    title: 'YOUNGCREATORCREW',
    duration: '02:49',
    bpm: 140,
    mood: 'Gritty Electro Hip-Hop',
    credits: 'Crew Anthem · All Members Featured',
    synthPreset: 'ycc',
  },
  {
    number: '05',
    title: 'Wassup',
    duration: '02:36',
    bpm: 122,
    mood: 'Garage House / Street Funk',
    credits: 'Recorded Live Session Take',
    synthPreset: 'wassup',
  },
  {
    number: '06',
    title: 'Mood Sampler',
    duration: '01:54',
    bpm: 96,
    mood: 'Analog Tape Ambience / Outro',
    credits: 'EP Epilogue · Tape Loop Edit',
    synthPreset: 'mood',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'street-trio',
    src: '/assets/cortis/gallery-1.png',
    alt: 'CORTIS Visual Gallery Cut 01',
    caption: 'GREENGREEN Concept Photo — Urban Concrete Cut #01',
    location: 'Seongsu Street Set',
  },
  {
    id: 'underpass-group',
    src: '/assets/cortis/gallery-2.png',
    alt: 'CORTIS Visual Gallery Cut 02',
    caption: 'REDRED Lead Single Key Visual — Underpass Overpass #02',
    location: 'Hannam Underpass',
  },
  {
    id: 'curbside-rest',
    src: '/assets/cortis/gallery-3.png',
    alt: 'CORTIS Visual Gallery Cut 03',
    caption: 'GREENGREEN Concept Photo — Parking Lot Afternoon #03',
    location: 'Los Angeles Lot',
  },
];

export const MUSIC_VIDEOS: MusicVideoItem[] = [
  {
    id: 'mv-redred',
    title: 'RED RED',
    subtitle: 'Official MV',
    thumbnail: '/assets/cortis/mv-redred.png',
    youtubeId: 'U6BDbXIah-Y',
    youtubeUrl: 'https://www.youtube.com/watch?v=U6BDbXIah-Y',
    director: 'HYBE LABELS · BIGHIT MUSIC',
    description:
      "CORTIS (코르티스) 'REDRED' Official MV — 로우앵글 피시아이 카메라와 모노크롬 질감으로 담아낸 타이틀곡 공식 뮤직비디오.",
  },
  {
    id: 'mv-acai',
    title: 'ACAI',
    subtitle: 'Official MV',
    thumbnail: '/assets/cortis/mv-acai.png',
    youtubeId: 'nCElUD0jvgo',
    youtubeUrl: 'https://www.youtube.com/watch?v=nCElUD0jvgo',
    director: 'HYBE LABELS · BIGHIT MUSIC',
    description:
      "CORTIS (코르티스) 'ACAI' Official MV — 광활한 사막 언덕 위에서 펼쳐지는 자유로운 여정과 생동감 넘치는 사운드를 담은 공식 뮤직비디오.",
  },
  {
    id: 'mv-fashion',
    title: 'FaSHioN',
    subtitle: 'Official MV',
    thumbnail: '/assets/cortis/mv-fashion.png',
    youtubeId: '42wfEs7oIP8',
    youtubeUrl: 'https://www.youtube.com/watch?v=42wfEs7oIP8',
    director: 'HYBE LABELS · BIGHIT MUSIC',
    description:
      "CORTIS (코르티스) 'FaSHioN' Official MV — 눈 덮인 설원 위에서 강렬한 퍼포먼스와 거침없는 애티튜드를 보여주는 공식 뮤직비디오.",
  },
];

export const STREAMING_PLATFORMS: StreamingPlatform[] = [
  { id: 'apple', name: 'apple music', url: 'https://music.apple.com' },
  { id: 'spotify', name: 'spotify', url: 'https://open.spotify.com' },
  { id: 'melon', name: 'melon', url: 'https://www.melon.com' },
  { id: 'youtube', name: 'youtube music', url: 'https://music.youtube.com' },
  { id: 'bugs', name: 'bugs', url: 'https://music.bugs.co.kr' },
  { id: 'genie', name: 'genie', url: 'https://www.genie.co.kr' },
];

export const ALBUM_EDITIONS: AlbumEdition[] = [
  {
    id: 'redred-ver',
    name: "GREENGREEN [REDRED Ver.]",
    subtitle: 'Standard Photobook + Halftone CD + Random Photocard (2 of 5)',
    price: 22900,
    image: '/assets/cortis/about-photo.png',
    inclusions: '96p Photobook · Torn Sticker Pack · Folded Poster',
  },
  {
    id: 'greengreen-ver',
    name: "GREENGREEN [RAW CREW Ver.]",
    subtitle: 'Special Zine Edition + Limited Halftone Vinyl-Style CD',
    price: 25900,
    image: '/assets/cortis/gallery-2.png',
    inclusions: '112p Zine · Crew Polaroid Set · Red Thread Bookmark',
  },
  {
    id: 'cd-only-ver',
    name: "REDRED [COMPACT DISC]",
    subtitle: 'Minimalist Halftone Disc Jewel Case + Lyric Sheet',
    price: 16500,
    image: '/assets/cortis/cd-disc.png',
    inclusions: 'Halftone Printed CD · 16p Lyric Booklet · Unit Card',
  },
];

export const OFFLINE_STORES: OfflineStoreItem[] = [
  {
    id: 'seongsu-popup',
    name: 'CORTIS [GREENGREEN] POP-UP',
    city: 'SEOUL · SEONGSU',
    address: '서울특별시 성동구 연무장길 42',
    hours: '11:00 – 20:00 (Daily)',
    stockNote: '전 버전 재고 보유 · 현장 럭키드로우',
  },
  {
    id: 'yongsan-kpop',
    name: 'SOUNDWAVE YONGSAN',
    city: 'SEOUL · YONGSAN',
    address: '서울특별시 용산구 한강대로23길 55',
    hours: '10:30 – 21:00',
    stockNote: 'REDRED / RAW CREW Ver. 입고 완료',
  },
  {
    id: 'gangnam-record',
    name: 'SYNNARA RECORD GANGNAM',
    city: 'SEOUL · GANGNAM',
    address: '서울특별시 서초구 사평대로 205',
    hours: '10:30 – 21:30',
    stockNote: '초도 한정 포스터 증정',
  },
];
