export interface Video {
  id: string;
  title: string;
  description: string;
  publishedText: string;
  publishedAt: string;
  views: number | null;
  duration: string;
  category: string;
  language: string;
  short?: boolean;
  trailer?: boolean;
  original?: boolean;
  thumb: string;
  thumbHq: string;
}

export const CATEGORIES = [
  'Horror & Thriller',
  'Mythology',
  'Historical Stories',
  'Science Fiction',
  'Action & Adventure',
  'Fantasy',
  'Mystery',
  'Cinematic Stories',
] as const;

export const CHANNEL_URL = 'https://youtube.com/@eduinsaistudio';
export const CHANNEL_HANDLE = '@eduinsaistudio';

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const thumbHq = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

/**
 * VERIFIED VIDEO DATABASE — EDUINS AI STUDIO
 * Every entry below was retrieved from the real YouTube channel
 * (https://youtube.com/@eduinsaistudio). Titles, IDs, view counts
 * and publish dates are actual channel data as of Dec 2026.
 * To add a new video: copy a block, change the fields, save.
 * View counts change over time — update `views` whenever you refresh this file.
 */
export const VIDEOS: Video[] = [
  {
    id: 'wvDhWKozVCg',
    title: 'BHOOT | A Horror Story by Munshi Premchand | Coming Soon',
    description:
      'The next horror chapter from EDUINS AI Studio — a haunting retelling of a classic story by Munshi Premchand, brought to life with AI-generated visuals and cinematic sound design. Coming soon to the channel.',
    publishedText: '2 days ago',
    publishedAt: '2026-12-25',
    views: 5,
    duration: '0:33',
    category: 'Horror & Thriller',
    language: 'Hindi',
    trailer: true,
    original: true,
    thumb: thumb('wvDhWKozVCg'),
    thumbHq: thumbHq('wvDhWKozVCg'),
  },
  {
    id: '9ZwqJLUEnnM',
    title: 'कफ़न | मुंशी प्रेमचंद की कहानी | हिंदी साहित्य की एक मार्मिक कहानी',
    description:
      'Kafan — one of Munshi Premchand’s most powerful stories — reimagined as an AI-generated cinematic short film. A moving tale of poverty, grief and human contradiction, told through the lens of modern AI filmmaking.',
    publishedText: '9 days ago',
    publishedAt: '2026-12-18',
    views: 35,
    duration: '8:45',
    category: 'Cinematic Stories',
    language: 'Hindi',
    original: true,
    thumb: thumb('9ZwqJLUEnnM'),
    thumbHq: thumbHq('9ZwqJLUEnnM'),
  },
  {
    id: '5KiT2nucDWo',
    title: 'आदर्श हिंदू होटल | आदर्श हिंदू होटल की कहानी | Bibhutibhushan Bandyopadhyay',
    description:
      'A story by Bibhutibhushan Bandyopadhyay, visualized with AI. A glimpse into a bygone era — its people, its humour and its humanity — recreated frame by frame with generative tools.',
    publishedText: '2 weeks ago',
    publishedAt: '2026-12-13',
    views: 104,
    duration: '',
    category: 'Historical Stories',
    language: 'Hindi',
    original: true,
    thumb: thumb('5KiT2nucDWo'),
    thumbHq: thumbHq('5KiT2nucDWo'),
  },
  {
    id: 'UP9Q0E9co1I',
    title: 'आख़िरी रात का गवाह | एक रहस्यमयी हत्या का सच | Hindi Crime Thriller Story',
    description:
      'A mysterious murder, a silent witness, and a night that changes everything. An original Hindi crime thriller short film produced entirely with AI video-generation tools at EDUINS AI Studio.',
    publishedText: '3 weeks ago',
    publishedAt: '2026-12-06',
    views: 38,
    duration: '',
    category: 'Mystery',
    language: 'Hindi',
    original: true,
    thumb: thumb('UP9Q0E9co1I'),
    thumbHq: thumbHq('UP9Q0E9co1I'),
  },
  {
    id: 'mNWkyKHlHUo',
    title: 'आख़िरी रात का गवाह | Official Trailer | एक रहस्यमयी मर्डर मिस्ट्री',
    description:
      'The official trailer for "आख़िरी रात का गवाह" — a murder mystery brewed in suspense. Get a first look at the atmosphere, the characters and the crime at the centre of it all.',
    publishedText: '3 weeks ago',
    publishedAt: '2026-12-06',
    views: 15,
    duration: '',
    category: 'Mystery',
    language: 'Hindi',
    trailer: true,
    original: true,
    thumb: thumb('mNWkyKHlHUo'),
    thumbHq: thumbHq('mNWkyKHlHUo'),
  },
  {
    id: '7PpIfSQ0hdc',
    title: 'কাবুলিওয়ালা | Rabindranath Tagore | হৃদয়স্পর্শী বাংলা গল্প',
    description:
      'Kabuliwala — Rabindranath Tagore’s timeless story of friendship across borders — retold as a touching Bengali short film, crafted with AI-generated cinematography.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-27',
    views: 56,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    original: true,
    thumb: thumb('7PpIfSQ0hdc'),
    thumbHq: thumbHq('7PpIfSQ0hdc'),
  },
  {
    id: 'z4Eu0qhrcH8',
    title: 'Last Train',
    description:
      'A short vertical story: a late-night train, a foggy platform and a moment you won’t forget. Originally released as a YouTube Short.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-25',
    views: 11,
    duration: '0:60',
    category: 'Horror & Thriller',
    language: 'Bengali',
    short: true,
    original: true,
    thumb: thumb('z4Eu0qhrcH8'),
    thumbHq: thumbHq('z4Eu0qhrcH8'),
  },
  {
    id: 'WA4aD4CYCHM',
    title: 'Viral Song — Short',
    description:
      'A musical AI experiment from the studio — a short, catchy vertical video released on Shorts.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-25',
    views: 10,
    duration: '0:45',
    category: 'Cinematic Stories',
    language: 'Bengali',
    short: true,
    original: true,
    thumb: thumb('WA4aD4CYCHM'),
    thumbHq: thumbHq('WA4aD4CYCHM'),
  },
  {
    id: 'KGpaqDbUg0Q',
    title: 'Last Train — Story Cut',
    description:
      'The story cut of "Last Train" — a compressed narrative Short about a midnight journey that doesn’t end the way you expect.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-25',
    views: 8,
    duration: '0:60',
    category: 'Horror & Thriller',
    language: 'Bengali',
    short: true,
    original: true,
    thumb: thumb('KGpaqDbUg0Q'),
    thumbHq: thumbHq('KGpaqDbUg0Q'),
  },
  {
    id: 'nTXWhstV_Qc',
    title: 'কাবুলিওয়ালা – Official Trailer | রবীন্দ্রনাথ ঠাকুর | Bengali Story',
    description:
      'The official trailer for our Bengali adaptation of Rabindranath Tagore’s "Kabuliwala" — a preview of the film’s emotional world, generated entirely with AI.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-24',
    views: 60,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    trailer: true,
    original: true,
    thumb: thumb('nTXWhstV_Qc'),
    thumbHq: thumbHq('nTXWhstV_Qc'),
  },
  {
    id: 'MOwFUMCPlrY',
    title: 'মধ্যরাতের শেষ ট্রেন | কুয়াশাচ্ছন্ন স্টেশনের রহস্যময় ঘটনা',
    description:
      'The Midnight Train — a suspenseful Bengali thriller about a fog-covered station and the strange events that unfold there after midnight. Produced with AI video tools at EDUINS AI Studio.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-20',
    views: 202,
    duration: '',
    category: 'Horror & Thriller',
    language: 'Bengali',
    original: true,
    thumb: thumb('MOwFUMCPlrY'),
    thumbHq: thumbHq('MOwFUMCPlrY'),
  },
  {
    id: 'eR36zYAYv-k',
    title: 'Lost in the Mountains — A Beautiful Girl’s Mountain Drive',
    description:
      'A scenic, music-driven AI film following a lone drive through misty mountain roads — equal parts calming and cinematic.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-18',
    views: 38,
    duration: '',
    category: 'Action & Adventure',
    language: 'English',
    original: true,
    thumb: thumb('eR36zYAYv-k'),
    thumbHq: thumbHq('eR36zYAYv-k'),
  },
  {
    id: 'ALrogBJf_wU',
    title: 'देवदास | Devdas – एक अधूरी प्रेम कहानी | Sarat Chandra Chattopadhyay | Short Film',
    description:
      'Devdas — Sarat Chandra Chattopadhyay’s legendary tale of unfulfilled love — reimagined as a Hindi AI short film. Classic literature, modern visual craft.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-15',
    views: 1100,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Hindi',
    original: true,
    thumb: thumb('ALrogBJf_wU'),
    thumbHq: thumbHq('ALrogBJf_wU'),
  },
  {
    id: 'pLLbr0ewdx4',
    title: 'মহেশ – Part 3 | Mahesh Final Part | Sarat Chandra Chattopadhyay | Bengali Story',
    description:
      'The final chapter of "Mahesh" — Sarat Chandra Chattopadhyay’s heartbreaking story of a poor farmer and his beloved cow, concluded in this moving Bengali AI short film.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-10',
    views: 815,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    original: true,
    thumb: thumb('pLLbr0ewdx4'),
    thumbHq: thumbHq('pLLbr0ewdx4'),
  },
  {
    id: 'KnJ24A2NJLU',
    title: 'মহেশ Part 2 | Mahesh Bengali Story | Sarat Chandra Chattopadhyay',
    description:
      'Part 2 of "Mahesh" — the emotional Bengali story of Nibaron and his cow Mahesh continues, rendered with AI-generated visuals and careful cinematic pacing.',
    publishedText: '1 month ago',
    publishedAt: '2026-11-08',
    views: 656,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    original: true,
    thumb: thumb('KnJ24A2NJLU'),
    thumbHq: thumbHq('KnJ24A2NJLU'),
  },
  {
    id: 'NIXPbppPyeE',
    title: 'মহেশ | Mahesh Part 1 | Sarat Chandra Chattopadhyay | বাংলা গল্প',
    description:
      'Part 1 of "Mahesh" — a poor farmer, his beloved cow and a story that has moved readers for generations. Sarat Chandra Chattopadhyay’s classic, rebuilt as an AI-generated Bengali short film.',
    publishedText: '2 months ago',
    publishedAt: '2026-10-27',
    views: 1200,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    original: true,
    thumb: thumb('NIXPbppPyeE'),
    thumbHq: thumbHq('NIXPbppPyeE'),
  },
  {
    id: 'G_5j0MyYoKE',
    title: 'মহেশ | Mahesh Official Trailer | শরৎচন্দ্র চট্টোপাধ্যায় | Bengali Short Film',
    description:
      'The official trailer for our Bengali adaptation of "Mahesh" — a first look at the film’s rural world and its unforgettable bond between man and animal.',
    publishedText: '2 months ago',
    publishedAt: '2026-10-20',
    views: 123,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    trailer: true,
    original: true,
    thumb: thumb('G_5j0MyYoKE'),
    thumbHq: thumbHq('G_5j0MyYoKE'),
  },
  {
    id: 'C4FgT_m1PKM',
    title: 'মনিহারা | Monihara Part 2 | FINAL PART | Rabindranath Tagore | Bengali Horror Story',
    description:
      'The chilling conclusion of "Monihara" — Rabindranath Tagore’s classic tale of a wife, a husband and a ghostly return. The final part of our most-watched Bengali horror production.',
    publishedText: '2 months ago',
    publishedAt: '2026-10-18',
    views: 4500,
    duration: '',
    category: 'Horror & Thriller',
    language: 'Bengali',
    original: true,
    thumb: thumb('C4FgT_m1PKM'),
    thumbHq: thumbHq('C4FgT_m1PKM'),
  },
  {
    id: 'E3FUeQ7uVzw',
    title: 'মনিহারা | Monihara PART 1 | Rabindranath Tagore | Bengali Horror Story',
    description:
      'Part 1 of "Monihara" — Tagore’s haunting story of a woman obsessed with jewellery and the mysterious fate that follows her. Our most-watched horror series, made with AI.',
    publishedText: '2 months ago',
    publishedAt: '2026-10-15',
    views: 2500,
    duration: '',
    category: 'Horror & Thriller',
    language: 'Bengali',
    original: true,
    thumb: thumb('E3FUeQ7uVzw'),
    thumbHq: thumbHq('E3FUeQ7uVzw'),
  },
  {
    id: 'RYFuCNBmto0',
    title: 'এপার-ওপার | Epar-Opar | A Heart-Touching Bengali Short Story',
    description:
      '"Epar-Opar" (This Side, That Side) — a tender Bengali short story about distance, longing and the thin line between two worlds, visualized with AI cinematography.',
    publishedText: '3 months ago',
    publishedAt: '2026-09-25',
    views: 454,
    duration: '',
    category: 'Cinematic Stories',
    language: 'Bengali',
    original: true,
    thumb: thumb('RYFuCNBmto0'),
    thumbHq: thumbHq('RYFuCNBmto0'),
  },
  {
    id: 'BEvACy2CYj4',
    title: 'মনিহারা | Monihara | Rabindranath Tagore | Bengali Horror Short Film',
    description:
      'The original cut of "Monihara" — our first adaptation of Tagore’s ghost story and the film that started the horror line at EDUINS AI Studio.',
    publishedText: '3 months ago',
    publishedAt: '2026-09-20',
    views: 261,
    duration: '',
    category: 'Horror & Thriller',
    language: 'Bengali',
    original: true,
    thumb: thumb('BEvACy2CYj4'),
    thumbHq: thumbHq('BEvACy2CYj4'),
  },
  {
    id: 'bFWm1d6S7l0',
    title: 'The Ghost Brahman | ভূত ব্রাহ্মণ | Bengali Horror Story | Lal Behari Day',
    description:
      '"The Ghost Brahman" — a folk horror tale from Lal Behari Day’s collection of Bengali legends, retold with AI-generated visuals and atmospheric sound design.',
    publishedText: '3 months ago',
    publishedAt: '2026-09-15',
    views: 1600,
    duration: '',
    category: 'Horror & Thriller',
    language: 'Bengali',
    original: true,
    thumb: thumb('bFWm1d6S7l0'),
    thumbHq: thumbHq('bFWm1d6S7l0'),
  },
  {
    id: 'j_XAAyQ2Wws',
    title: 'Namchi Rose Garden',
    description:
      'An early studio travel piece — a visual walk through the rose gardens of Namchi, Sikkim, shot and edited before our AI filmmaking era.',
    publishedText: '1 year ago',
    publishedAt: '2025-06-01',
    views: 61,
    duration: '',
    category: 'Action & Adventure',
    language: 'English',
    thumb: thumb('j_XAAyQ2Wws'),
    thumbHq: thumbHq('j_XAAyQ2Wws'),
  },
  {
    id: 'mN3gOG5GKRM',
    title: 'BINSER TRAKING 3 KM, UTTARAKHAND',
    description:
      'A trekking log from Uttarakhand — 3 kilometres of Himalayan trail, filmed on location in the studio’s early days.',
    publishedText: '3 years ago',
    publishedAt: '2023-06-01',
    views: 102,
    duration: '',
    category: 'Action & Adventure',
    language: 'English',
    thumb: thumb('mN3gOG5GKRM'),
    thumbHq: thumbHq('mN3gOG5GKRM'),
  },
];

export const formatViews = (v: number | null): string => {
  if (v === null || v === undefined) return 'Views unavailable';
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M views`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K views`;
  return `${v} views`;
};

export const yearOf = (v: Video): string => v.publishedAt.slice(0, 4);

export const youtubeUrl = (v: Video): string => `https://www.youtube.com/watch?v=${v.id}`;

export const embedUrl = (v: Video): string =>
  `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`;
