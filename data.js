const STORAGE_KEY = 'birthday_magazine_chinmay_v4';

export const PHOTO_SLOT_LABELS = {
  coverHero: 'Page 1 — Magazine Cover Artwork',
  page2Art: 'Page 2 — Editor\'s Note Artwork',
  page3Art: 'Page 3 — Shades of Chinmay Artwork',
  collage1: 'Pages 4–5 — Collage 1',
  collage2: 'Pages 4–5 — Collage 2',
  collage3: 'Pages 4–5 — Collage 3',
  collage4: 'Pages 4–5 — Collage 4',
  collage5: 'Pages 4–5 — Collage 5',
  collage6: 'Pages 4–5 — Collage 6',
  collage7: 'Pages 4–5 — Collage 7',
  collage8: 'Pages 4–5 — Collage 8',
  collage9: 'Pages 4–5 — Collage 9',
  collage10: 'Pages 4–5 — Collage 10',
  loveLeftPhoto: 'Page 6 — 10 Things Left Polaroid',
  loveRightPhoto: 'Page 7 — 10 Things Right Polaroid',
  lovesItem1: 'Page 9 — Things He Loves 1',
  lovesItem2: 'Page 9 — Things He Loves 2',
  lovesItem3: 'Page 9 — Things He Loves 3',
  lovesItem4: 'Page 9 — Things He Loves 4',
};

export const DEFAULT_CONFIG = {
  editionTitle: 'The Birthday Edition',
  volumeLabel: 'Vol 22',
  coverSubtitle: "The issue I'd love to read forever",
  featuringName: 'CHINMAY',

  page2PolaroidCaption: 'my favourite human ♥',
  editorsNote:
    "To my favourite human, ♥\nI honestly don't know how I got so lucky to have a person like you in my life. You're not just my best friend; you're my unpaid therapist, my partner in crime, my personal gossip partner and sometimes my biggest headache!\n\nThank you for being there through my weirdest moods, endless rants, stupid jokes and random life updates. Life feels a little less complicated and a lot more beautiful with you around.\n\nHere's to more memories, endless laughter and a friendship that never gets old. Love you, idiot!",

  shadesHeading: 'SHADES OF CHINMAY',
  shadesTraits: [
    'Explorer at heart',
    'Behind the camera',
    'Collecting memories',
    'Food before mood',
    'Curious soul',
    'Always up for something new',
  ],

  collageLeftWord: 'YOU & ME',
  collageRightWord: 'MINE. YOURS. FOREVER.',

  reasons: [
    'I love the way you make even ordinary days feel special.',
    'I love your smile because it instantly brightens my day.',
    'I love the way you care for everyone around you.',
    'I love how safe, comfortable, and loved I feel with you.',
    'I love your laugh — it never fails to make me smile.',
    'I love how you always support and believe in me.',
    'Our little moments we share that become my fav memories.',
    "I love that I can always be myself when I'm with you.",
    "I love the dreams and future we're building together.",
    'Most of all, I love you exactly as you are, today and always.',
  ],

  noteWish:
    'I wish you a year where every quiet dream you keep to yourself starts coming true—with zero stress and all the peace you deserve.',
  noteReminder:
    'Whenever life gets loud or overwhelming, remember you never have to carry anything alone. I am always in your corner.',
  notePromise:
    'I promise to keep celebrating your smallest wins, teasing you forever, and showing up for you in every season.',

  thingsLovesHeading: 'Things that Chinmay loves',
  thingsCaptions: ['GOLDEN HOUR', 'GOOD COFFEE', 'LATE NIGHT DRIVES', 'CANDLELIT NIGHTS'],
  thingsLovesFooter: 'Every little detail that makes you, you ♥',

  birthMonth: 'DECEMBER',
  birthYear: '2026',
  birthDay: 21,
  calendarWish: 'Marked with a heart—the day the world got a little brighter.',

  photos: {
    coverHero: 'media/cover-hero.jpg',
    page2Art: 'media/page2-art.jpg',
    page3Art: 'media/page3-art.jpg',
    page2Polaroid: 'media/couple-golden.jpg',
    page3Childhood: 'media/childhood-boy.jpg',
    collage1: 'media/couple-golden.jpg',
    collage2: 'media/cover-hero.jpg',
    collage3: 'media/still-life.jpg',
    collage4: 'media/dusk-drive.jpg',
    collage5: 'media/candle-cake.jpg',
    collage6: 'media/childhood-boy.jpg',
    collage7: 'media/dusk-drive.jpg',
    collage8: 'media/couple-golden.jpg',
    collage9: 'media/still-life.jpg',
    collage10: 'media/candle-cake.jpg',
    loveLeftPhoto: 'media/couple-golden.jpg',
    loveRightPhoto: 'media/dusk-drive.jpg',
    lovesItem1: 'media/cover-hero.jpg',
    lovesItem2: 'media/still-life.jpg',
    lovesItem3: 'media/dusk-drive.jpg',
    lovesItem4: 'media/candle-cake.jpg',
  },
  customAudioUrl: '',
};

export function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_CONFIG),
      ...parsed,
      photos: {
        ...DEFAULT_CONFIG.photos,
        ...(parsed.photos || {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

export function saveConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch (err) {
    console.warn('Could not save config to localStorage:', err);
  }
}

export function resetConfig() {
  localStorage.removeItem(STORAGE_KEY);
  return structuredClone(DEFAULT_CONFIG);
}
