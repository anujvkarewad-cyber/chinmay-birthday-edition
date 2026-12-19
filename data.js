const STORAGE_KEY = 'birthday_magazine_chinmay_v8';

export const PHOTO_SLOT_LABELS = {
  coverHero: 'Page 1 — Magazine Cover Artwork',
  page2Art: 'Page 2 — Editor\'s Note Artwork',
  page3Art: 'Page 3 — Shades of Chinmay Artwork',
  page9Art: 'Page 9 — Playlist Collage Artwork',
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
  collage11: 'Pages 4–5 — Collage 11',
  collage12: 'Pages 4–5 — Collage 12 (Page 5 Hero)',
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
    'I love the way you handle my mood swings, my crazy demands and my endless stupid arguments.',
    'Seeing your cute face instantly brightens my day.',
    "I love how comfortable, safe and happy I'm being around you.",
    'I love how a part of you is constantly looking for me to share things.',
    'Being by your side makes me calm, chill and brings out the little kid inside me.',
    'I love how you cheer me up on the days I literally gave up & you were the one supporting me constantly.',
    'The way you take care of me and my random little actions.',
    'Seeing youu soo sure about me and working hard just because you can fulfill all my wishes and gift me my favourite things.',
    'I love the dreams and future we are building for us together.',
    "Most importantly, The human you areee, I'll love this person today tomorrow. and alwaysss.",
  ],

  noteWish:
    "Dher saara pyaar aur khushiyan all your way, baby! 🫶🏻💗 May all the dreams you've been working so hard for come true soon. And I wish to be right beside you through every ups & down, cheering for you always. You deserve the entire universe and a little extra love from me, every single day. Love youuu, Gattu! 💗🧿",
  noteReminder:
    '"Never forget how special you are, how loved you are and how proud I am of you. You\'re doing better than you think,Chinuu. And haan, someone is always crushing on you! Hehe.🥹"\n~You are my favourite human,forever🧿♾️',
  notePromise:
    "I promise to keep choosing you, annoying you, and loving you through this beautiful life of ours. Aise hi ladte-jhagadte, rote-muskurate, har haal mein humesha saath rahenge. From dreaming together to making every dream come true, we'll work hard, hand in hand, side by side.🫂\n~Always yours, in every lifetime!",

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
    page9Art: 'media/page9-art.jpg',
    page2Polaroid: 'media/couple-golden.jpg',
    page3Childhood: 'media/childhood-boy.jpg',
    collage1: 'media/collage-1.jpg',
    collage2: 'media/collage-2.jpg',
    collage3: 'media/collage-3.jpg',
    collage4: 'media/collage-4.jpg',
    collage5: 'media/collage-5.jpg',
    collage6: 'media/collage-6.jpg',
    collage7: 'media/collage-7.jpg',
    collage8: 'media/collage-8.jpg',
    collage9: 'media/collage-9.jpg',
    collage10: 'media/collage-10.jpg',
    collage11: 'media/collage-11.jpg',
    collage12: 'media/collage-12.jpg',
    loveLeftPhoto: 'media/love-left.jpg',
    loveRightPhoto: 'media/love-right.jpg',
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
