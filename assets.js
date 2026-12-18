// Bespoke crisp vector ornaments (wax seal, Editor's Note clips/stickers, hand-drawn arrow/heart strokes)

export const WAX_HEART_SEAL_SVG = `
<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="wax-seal-svg">
  <circle cx="24" cy="24" r="20" fill="#9E1B1E" stroke="#6F1013" stroke-width="2"/>
  <circle cx="24" cy="24" r="15.5" fill="#B52126" stroke="#7F1316" stroke-width="1"/>
  <path d="M24 31.5 C17.5 26.8, 14 23.2, 14 19.3 C14 16.3, 16.4 14, 19.3 14 C21.3 14, 23 15.1, 24 16.7 C25 15.1, 26.7 14, 28.7 14 C31.6 14, 34 16.3, 34 19.3 C34 23.2, 30.5 26.8, 24 31.5 Z" fill="#FDF6EC"/>
</svg>`;

export const BINDER_CLIP_DARK_SVG = `
<svg viewBox="0 0 76 54" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M27 22 C24 5, 36 3, 38 20" stroke="#94A3B8" stroke-width="2.6" fill="none"/>
  <path d="M49 22 C52 5, 40 3, 38 20" stroke="#94A3B8" stroke-width="2.6" fill="none"/>
  <path d="M12 22 L64 22 L60 44 C59.5 47, 16.5 47, 16 44 Z" fill="#1E293B" stroke="#0F172A" stroke-width="1.5"/>
  <rect x="16" y="20" width="44" height="5" rx="2" fill="#334155"/>
</svg>`;

export const GOLD_STAR_SVG = `
<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="goldStar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="55%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
  </defs>
  <path d="M22 3 L27.5 15.2 L40.8 16.7 L30.8 25.8 L33.6 39 L22 32.3 L10.4 39 L13.2 25.8 L3.2 16.7 L16.5 15.2 Z" fill="url(#goldStar)" stroke="#B45309" stroke-width="1"/>
</svg>`;

export const MINI_HEART_ENVELOPE_SVG = `
<svg viewBox="0 0 48 34" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="2" width="44" height="30" rx="2" fill="#F5EFE6" stroke="#CBBBA4" stroke-width="1.4"/>
  <path d="M2 3 L24 20 L46 3" stroke="#CBBBA4" stroke-width="1.4" fill="#EFE4D3"/>
  <path d="M24 21.5 C21 19, 19 17.2, 19 15.2 C19 13.7, 20.2 12.6, 21.6 12.6 C22.6 12.6, 23.5 13.2, 24 14 C24.5 13.2, 25.4 12.6, 26.4 12.6 C27.8 12.6, 29 13.7, 29 15.2 C29 17.2, 27 19, 24 21.5 Z" fill="#9E1B1E"/>
</svg>`;

export const SWIRL_STAR_SVG = `
<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="crimsonStripe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="3" height="6" fill="#8B1E24"/>
      <rect x="3" width="3" height="6" fill="#F5EFE6"/>
    </pattern>
  </defs>
  <path d="M24 3 L29.5 16.5 L44 18 L33 27.5 L36.2 42 L24 34.5 L11.8 42 L15 27.5 L4 18 L18.5 16.5 Z" fill="url(#crimsonStripe)" stroke="#7B1419" stroke-width="1.2"/>
</svg>`;

export const CASSETTE_MINIMAL_SVG = `
<svg viewBox="0 0 180 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="3" width="174" height="90" rx="6" fill="#1E1B18" stroke="#0F0D0C" stroke-width="1.8"/>
  <rect x="13" y="11" width="154" height="58" rx="3" fill="#EFE8DB"/>
  <text x="90" y="25" text-anchor="middle" fill="#241B19" font-size="8.5" font-family="Courier Prime, monospace" font-weight="bold" letter-spacing="1.2">THE BIRTHDAY EDITION</text>
  <text x="90" y="35" text-anchor="middle" fill="#7B1419" font-size="7" font-family="Courier Prime, monospace" font-weight="bold" letter-spacing="1">VOL 22 • CHINMAY</text>
  <rect x="44" y="42" width="92" height="20" rx="10" fill="#2B2623"/>
  <circle cx="62" cy="52" r="7.5" fill="#FAF6EE"/>
  <circle cx="118" cy="52" r="7.5" fill="#FAF6EE"/>
  <rect x="74" y="47" width="32" height="10" fill="#141110"/>
  <path d="M36 93 L43 74 H137 L144 93 Z" fill="#12100E"/>
  <circle cx="58" cy="83" r="3" fill="#78716C"/>
  <circle cx="122" cy="83" r="3" fill="#78716C"/>
</svg>`;

export const HAND_ARROW_LEFT = `
<svg viewBox="0 0 54 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hand-arrow-svg">
  <path d="M4 15 C16 4, 24 22, 35 12 C40 7, 45 10, 50 12" stroke="#F6EFE4" stroke-width="1.6" stroke-linecap="round" class="draw-stroke"/>
  <path d="M44 7 L51 12 L44 16" stroke="#F6EFE4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="draw-stroke"/>
</svg>`;

export const HAND_ARROW_RIGHT = `
<svg viewBox="0 0 54 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hand-arrow-svg">
  <path d="M50 15 C38 4, 30 22, 19 12 C14 7, 9 10, 4 12" stroke="#F6EFE4" stroke-width="1.6" stroke-linecap="round" class="draw-stroke"/>
  <path d="M10 7 L3 12 L10 16" stroke="#F6EFE4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="draw-stroke"/>
</svg>`;

export const ANIMATED_HEART_RING_SVG = `
<svg viewBox="0 0 56 50" fill="none" xmlns="http://www.w3.org/2000/svg" class="cal-heart-svg">
  <path d="M28 45 C14 35, 4 25, 4 15 C4 7.5, 10.5 3, 17.5 3 C22.5 3, 26.2 6, 28 9.5 C29.8 6, 33.5 3, 38.5 3 C45.5 3, 52 7.5, 52 15 C52 25, 42 35, 28 45 Z" stroke="#7B1419" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="heart-draw-path"/>
</svg>`;
