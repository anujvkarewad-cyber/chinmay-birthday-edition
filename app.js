import {
  DEFAULT_CONFIG,
  PHOTO_SLOT_LABELS,
  loadConfig,
  saveConfig,
  resetConfig,
} from './data.js';
import {
  WAX_HEART_SEAL_SVG,
  BINDER_CLIP_DARK_SVG,
  GOLD_STAR_SVG,
  MINI_HEART_ENVELOPE_SVG,
  SWIRL_STAR_SVG,
  CASSETTE_MINIMAL_SVG,
  HAND_ARROW_LEFT,
  HAND_ARROW_RIGHT,
  ANIMATED_HEART_RING_SVG,
} from './assets.js';
import { scrapbookAudio } from './audio.js';
import { initCinemaBroll } from './broll.js';

let config = loadConfig();
let currentViewIdx = 0; // 0 = Cover, 1 = 2-3, 2 = 4-5, 3 = 6-7, 4 = 8-9, 5 = Page 10
const unsealedNotes = new Set();
let sheetElements = [];
let rigElement = null;
let spineElement = null;

const brollCanvas = document.getElementById('brollCanvas');
const bookStage = document.getElementById('bookStage');
const prevSpreadBtn = document.getElementById('prevSpreadBtn');
const nextSpreadBtn = document.getElementById('nextSpreadBtn');
const pageDots = document.getElementById('pageDots');
const pageCounter = document.getElementById('pageCounter');
const viewerTitle = document.getElementById('viewerTitle');

const musicToggleBtn = document.getElementById('musicToggleBtn');
const musicToggleLabel = document.getElementById('musicToggleLabel');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const fullscreenLabel = document.getElementById('fullscreenLabel');
const gridOverviewBtn = document.getElementById('gridOverviewBtn');
const gridModal = document.getElementById('gridModal');
const gridThumbnails = document.getElementById('gridThumbnails');
const closeGridBtn = document.getElementById('closeGridBtn');

const customizerDrawer = document.getElementById('customizerDrawer');
const openCustomizerBtn = document.getElementById('openCustomizerBtn');
const closeCustomizerBtn = document.getElementById('closeCustomizerBtn');
const photoUploadGrid = document.getElementById('photoUploadGrid');
const exportConfigBtn = document.getElementById('exportConfigBtn');
const importConfigInput = document.getElementById('importConfigInput');
const resetConfigBtn = document.getElementById('resetConfigBtn');
const audioUploadInput = document.getElementById('audioUploadInput');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== CONFETTI ENGINE ====================
const confettiCanvas = document.getElementById('confettiCanvas');
const cCtx = confettiCanvas.getContext('2d');
let particles = [];
let animId = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti(count = 60) {
  const colors = ['#f6efe4', '#e5b8b7', '#7b1419', '#fde68a', '#ffffff'];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: window.innerWidth * (0.3 + Math.random() * 0.4),
      y: window.innerHeight * 0.45,
      vx: (Math.random() - 0.5) * 9,
      vy: -(Math.random() * 8 + 3),
      size: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      life: 1,
    });
  }
  if (!animId) tickConfetti();
}

function tickConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles = particles.filter((p) => p.life > 0.02 && p.y < confettiCanvas.height + 20);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.rot += p.vRot;
    p.life -= 0.009;
    cCtx.save();
    cCtx.globalAlpha = Math.max(0, p.life);
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
    cCtx.restore();
  }
  if (particles.length > 0) {
    animId = requestAnimationFrame(tickConfetti);
  } else {
    animId = null;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// ==================== 10-PAGE CONTENT (5 DOUBLE-SIDED SHEETS) ====================
function getPagesData() {
  const p = config.photos;
  const reasons = (config.reasons || []).slice(0, 10);
  const leftReasons = reasons.slice(0, 4);
  const rightReasons = reasons.slice(4, 10);
  const traits = (config.shadesTraits || DEFAULT_CONFIG.shadesTraits).slice(0, 6);
  const leftTraits = traits.slice(0, 3);
  const rightTraits = traits.slice(3, 6);
  const captions = config.thingsCaptions?.length
    ? config.thingsCaptions
    : DEFAULT_CONFIG.thingsCaptions;

  const headingParts = String(config.shadesHeading || 'SHADES OF CHINMAY').trim().split(' ');
  const smallLine = headingParts.length > 1 ? headingParts.slice(0, -1).join(' ') : 'SHADES OF';
  const bigName = headingParts[headingParts.length - 1] || 'CHINMAY';

  const dayNum = Number(config.birthDay) || 21;
  const dows = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const monthNames = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
  ];
  const mIdx = monthNames.indexOf(String(config.birthMonth || '').trim().toUpperCase());
  const yr = parseInt(config.birthYear, 10) || 2026;
  const startOffset = mIdx >= 0 ? new Date(yr, mIdx, 1).getDay() : 2;
  const totalDays = mIdx >= 0 ? new Date(yr, mIdx + 1, 0).getDate() : 31;
  const blanks = Array.from({ length: startOffset }, () => '<div class="cal-day"></div>');
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const noteMeta = [
    { key: 'wish', prompt: 'Open for a wish', label: 'A Birthday Wish', text: config.noteWish },
    { key: 'reminder', prompt: 'Open for a reminder', label: 'A Little Reminder', text: config.noteReminder },
    { key: 'promise', prompt: 'Open for a promise', label: 'My Promise', text: config.notePromise },
  ];

  // 5 Physical Double-Sided Sheets = 10 Pages
  const sheets = [
    {
      // SHEET 0: Page 1 (Front) & Page 2 (Back)
      front: `
        <div class="page cover-page js-cover-flip" title="Click or drag corner to flip open">
          <img class="cover-hero-img ken-burns" src="${esc(p.coverHero)}" alt="Cover portrait" />
          <div class="cover-scrim"></div>
          <div class="cover-gloss"></div>
          <div class="cover-frame-rule"></div>
          <div class="cover-overlay">
            <div class="cover-top-meta">
              <div class="cover-kicker-row">
                <span class="cover-edition">${esc(config.editionTitle)}</span>
                <span class="cover-vol">${esc(config.volumeLabel)}</span>
              </div>
              <p class="cover-subtitle">${esc(config.coverSubtitle)}</p>
            </div>
            <div class="cover-bottom-meta">
              <div>
                <span class="featuring-label">Featuring</span>
                <span class="featuring-name">${esc(config.featuringName)}</span>
              </div>
              <span class="cover-turn-hint">Flip Open →</span>
            </div>
          </div>
          <div class="corner-zone next-corner js-next-corner" title="Flip page"><div class="corner-peel"></div></div>
        </div>`,
      back: `
        <div class="page bg-beige">
          <span class="page-folio left">02</span>
          <div class="p2-stage">
            <div class="p2-polaroid">
              <div class="washi-minimal"></div>
              <img src="${esc(p.page2Polaroid)}" alt="Our Polaroid" />
              <div class="p2-polaroid-cap">${esc(config.page2PolaroidCaption)}</div>
            </div>

            <div class="p2-torn-wrapper">
              <div class="p2-binder-clip" aria-hidden="true">${BINDER_CLIP_DARK_SVG}</div>
              <div class="p2-gold-star" aria-hidden="true">${GOLD_STAR_SVG}</div>
              <div class="p2-mini-envelope" aria-hidden="true">${MINI_HEART_ENVELOPE_SVG}</div>
              <div class="p2-swirl-star" aria-hidden="true">${SWIRL_STAR_SVG}</div>

              <div class="p2-torn-paper">
                <h2 class="p2-note-heading">Editor's Note</h2>
                <p class="p2-note-body">${esc(config.editorsNote)}</p>
                <div class="p2-cassette-bottom" aria-hidden="true">${CASSETTE_MINIMAL_SVG}</div>
              </div>
            </div>
          </div>
          <div class="corner-zone prev-corner js-prev-corner" title="Previous page"><div class="corner-peel"></div></div>
        </div>`,
    },
    {
      // SHEET 1: Page 3 (Front) & Page 4 (Back)
      front: `
        <div class="page bg-shades-dark">
          <span class="page-folio right" style="color:var(--cream);">03</span>
          <div class="shades-stage">
            <h2 class="shades-title">
              <span>${esc(smallLine)}</span>
              ${esc(bigName)}
            </h2>
            <div class="shades-board">
              <div class="shades-col left">
                ${leftTraits
                  .map(
                    (t) => `
                  <div class="trait-callout">
                    <span class="trait-label">${esc(t)}</span>
                    ${HAND_ARROW_LEFT}
                  </div>`
                  )
                  .join('')}
              </div>
              <div class="shades-center-photo">
                <span class="shades-sparkle sp1">✦</span>
                <span class="shades-sparkle sp2">✧</span>
                <span class="shades-sparkle sp3">✦</span>
                <img class="ken-burns" src="${esc(p.page3Childhood)}" alt="Childhood photo of Chinmay" />
              </div>
              <div class="shades-col right">
                ${rightTraits
                  .map(
                    (t) => `
                  <div class="trait-callout">
                    <span class="trait-label">${esc(t)}</span>
                    ${HAND_ARROW_RIGHT}
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
          <div class="corner-zone next-corner js-next-corner" title="Next page"><div class="corner-peel"></div></div>
        </div>`,
      back: `
        <div class="page collage-page">
          <span class="page-folio left">04</span>
          <div class="collage-grid-left">
            <div class="collage-tile"><img class="ken-burns" src="${esc(p.collage1)}" alt="Memory 1" /></div>
            <div class="collage-tile tile-tall"><img src="${esc(p.collage2)}" alt="Memory 2" /></div>
            <div class="collage-tile"><img src="${esc(p.collage3)}" alt="Memory 3" /></div>
            <div class="collage-word-card collage-word-crimson">${esc(config.collageLeftWord)}</div>
            <div class="collage-tile">
              <img class="ken-burns" src="${esc(p.collage4)}" alt="B-Roll Drive" />
              <span class="broll-rec-badge"><i></i>B-ROLL</span>
            </div>
            <div class="collage-tile tile-wide"><img src="${esc(p.collage5)}" alt="Memory 5" /></div>
            <div class="collage-tile"><img src="${esc(p.collage6)}" alt="Memory 6" /></div>
            <div class="collage-tile tile-wide"><img src="${esc(p.collage7)}" alt="Memory 7" /></div>
            <div class="collage-tile"><img src="${esc(p.collage8)}" alt="Memory 8" /></div>
          </div>
          <div class="corner-zone prev-corner js-prev-corner" title="Previous page"><div class="corner-peel"></div></div>
        </div>`,
    },
    {
      // SHEET 2: Page 5 (Front) & Page 6 (Back)
      front: `
        <div class="page collage-page">
          <span class="page-folio right">05</span>
          <div class="collage-grid-right">
            <div class="collage-tile tile-wide"><img class="ken-burns" src="${esc(p.collage8)}" alt="Memory 8" /></div>
            <div class="collage-tile tile-tall"><img src="${esc(p.collage9)}" alt="Memory 9" /></div>
            <div class="collage-tile"><img src="${esc(p.collage10)}" alt="Memory 10" /></div>
            <div class="collage-word-card collage-word-beige">${esc(config.collageRightWord)}</div>
            <div class="collage-tile tile-wide">
              <img class="ken-burns" src="${esc(p.collage4)}" alt="D-Roll Scene" />
              <span class="broll-rec-badge"><i></i>24FPS</span>
            </div>
            <div class="collage-tile"><img src="${esc(p.collage1)}" alt="Memory 12" /></div>
            <div class="collage-tile tile-wide"><img src="${esc(p.collage3)}" alt="Memory 13" /></div>
            <div class="collage-tile"><img src="${esc(p.collage5)}" alt="Memory 14" /></div>
          </div>
          <div class="corner-zone next-corner js-next-corner" title="Next page"><div class="corner-peel"></div></div>
        </div>`,
      back: `
        <div class="page bg-crimson">
          <span class="page-folio left" style="color:var(--cream);">06</span>
          <div class="crimson-10-col">
            <div class="crimson-top-row">
              <div class="taped-polaroid-sm">
                <div class="washi-minimal"></div>
                <img src="${esc(p.loveLeftPhoto)}" alt="Candid smile" />
              </div>
              <h2 class="ten-heading">10 THINGS<br/>I LOVE<br/>ABOUT YOU</h2>
            </div>
            ${leftReasons
              .map(
                (txt, i) => `
              <div class="balloon-row ${i % 2 === 1 ? 'alt' : ''}">
                <span class="silver-balloon">${i + 1}</span>
                <span class="balloon-text">${esc(txt)}</span>
              </div>`
              )
              .join('')}
          </div>
          <div class="corner-zone prev-corner js-prev-corner" title="Previous page"><div class="corner-peel"></div></div>
        </div>`,
    },
    {
      // SHEET 3: Page 7 (Front) & Page 8 (Back)
      front: `
        <div class="page bg-crimson">
          <span class="page-folio right" style="color:var(--cream);">07</span>
          <div class="crimson-10-col">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div class="balloon-row" style="flex:1;">
                <span class="silver-balloon">5</span>
                <span class="balloon-text">${esc(rightReasons[0] || '')}</span>
              </div>
              <div class="taped-polaroid-sm" style="transform:rotate(3deg);width:90px;">
                <div class="washi-minimal"></div>
                <img src="${esc(p.loveRightPhoto)}" alt="Quiet night" />
              </div>
            </div>
            ${rightReasons
              .slice(1)
              .map(
                (txt, i) => `
              <div class="balloon-row ${i % 2 === 0 ? 'alt' : ''}">
                <span class="silver-balloon">${i + 6}</span>
                <span class="balloon-text">${esc(txt)}</span>
              </div>`
              )
              .join('')}
          </div>
          <div class="corner-zone next-corner js-next-corner" title="Next page"><div class="corner-peel"></div></div>
        </div>`,
      back: `
        <div class="page bg-crimson">
          <span class="page-folio left" style="color:var(--cream);">08</span>
          <div class="three-notes-page">
            <h2 class="three-notes-title">Three little notes for you</h2>
            <div class="wax-envelopes-stack">
              ${noteMeta
                .map((n) => renderEnvelopeHTML(n, unsealedNotes.has(n.key)))
                .join('')}
            </div>
            <span class="unseal-caption">CLICK AN ENVELOPE TO UNSEAL • DRAFT PREVIEW</span>
          </div>
          <div class="corner-zone prev-corner js-prev-corner" title="Previous page"><div class="corner-peel"></div></div>
        </div>`,
    },
    {
      // SHEET 4: Page 9 (Front) & Page 10 (Back)
      front: `
        <div class="page bg-beige">
          <span class="page-folio right">09</span>
          <div class="things-loves-page">
            <h2 class="things-heading">${esc(config.thingsLovesHeading)}</h2>
            <div class="things-grid">
              ${[1, 2, 3, 4]
                .map(
                  (num, idx) => `
                <div class="thing-polaroid" style="transform:rotate(${idx % 2 === 0 ? '-1.5deg' : '1.5deg'})">
                  <img src="${esc(p[`lovesItem${num}`])}" alt="${esc(captions[idx] || '')}" />
                  <div class="thing-caption">${esc(captions[idx] || '')}</div>
                </div>`
                )
                .join('')}
            </div>
            <p class="things-footer">${esc(config.thingsLovesFooter)}</p>
          </div>
          <div class="corner-zone next-corner js-next-corner" title="Last page"><div class="corner-peel"></div></div>
        </div>`,
      back: `
        <div class="page bg-beige">
          <span class="page-folio left">10</span>
          <div class="cal-page-wrap">
            <div class="cal-header">
              <span class="cal-month">${esc(config.birthMonth)}</span>
              <span class="cal-year">${esc(config.birthYear)}</span>
            </div>
            <div class="cal-grid">
              ${dows.map((d) => `<div class="cal-dow">${d}</div>`).join('')}
              ${blanks.join('')}
              ${days
                .map((d) =>
                  d === dayNum
                    ? `<div class="cal-day birthday-day">${d}${ANIMATED_HEART_RING_SVG}</div>`
                    : `<div class="cal-day">${d}</div>`
                )
                .join('')}
            </div>
            <div class="cal-footer">
              <p class="cal-wish-text">${esc(config.calendarWish)}</p>
              <button type="button" class="mini-btn js-back-cover" style="background:var(--crimson);color:var(--cream);">
                ↺ Back to Cover
              </button>
            </div>
          </div>
          <div class="corner-zone prev-corner js-prev-corner" title="Previous page"><div class="corner-peel"></div></div>
        </div>`,
    },
  ];

  const viewsMeta = [
    { title: 'Page 1 • Cover', subtitle: `${config.editionTitle} (${config.volumeLabel})`, pageRange: 'Page 1 of 10 • A4' },
    { title: "Pages 2–3 • Editor's Note & Shades of Chinmay", subtitle: 'Torn Note + Childhood Portrait', pageRange: 'Pages 2–3 of 10 • A4' },
    { title: 'Pages 4–5 • Photo Collage', subtitle: `${config.collageLeftWord} & ${config.collageRightWord}`, pageRange: 'Pages 4–5 of 10 • A4' },
    { title: 'Pages 6–7 • 10 Things I Love', subtitle: 'Wine-Crimson Spread & Silver Numerals', pageRange: 'Pages 6–7 of 10 • A4' },
    { title: 'Pages 8–9 • Draft Preview (Decide Later)', subtitle: 'Wax-Sealed Notes & Things Chinmay Loves', pageRange: 'Pages 8–9 of 10 • A4' },
    { title: `Page 10 • ${config.birthMonth} ${config.birthDay}`, subtitle: 'December 21 Heart Calendar', pageRange: 'Page 10 of 10 • A4' },
  ];

  return { sheets, viewsMeta };
}

function renderEnvelopeHTML(n, isOpen) {
  return `
    <button type="button" class="wax-envelope-btn js-wax-note ${isOpen ? 'unsealed' : ''}" data-note-key="${n.key}">
      <div class="wax-envelope-flap" aria-hidden="true"></div>
      ${
        isOpen
          ? `<div class="wax-revealed-note">
               <span class="wax-revealed-label">${n.label} ♥ (click to fold)</span>
               ${esc(n.text)}
             </div>`
          : `<div class="wax-flap-line">
               <div class="wax-seal-wrap">${WAX_HEART_SEAL_SVG}</div>
               <span class="wax-prompt">${n.prompt}</span>
             </div>`
      }
    </button>`;
}

// ==================== PERMANENT 5-SHEET BOOK MOUNT & ZERO-REFRESH FLIPS ====================
function buildBookDOM() {
  const { sheets, viewsMeta } = getPagesData();

  bookStage.innerHTML = `
    <div class="a4-rig" id="activeRig">
      <div class="a4-desk-shadow"></div>
      ${sheets
        .map(
          (s, i) => `
        <div class="a4-sheet" data-sheet="${i}">
          <div class="sheet-face front">
            ${s.front}
            <div class="sheet-lighting"></div>
          </div>
          <div class="sheet-face back">
            ${s.back}
            <div class="sheet-lighting"></div>
          </div>
        </div>`
        )
        .join('')}
      <div class="a4-spine-crease" id="spineCrease"></div>
    </div>`;

  rigElement = document.getElementById('activeRig');
  spineElement = document.getElementById('spineCrease');
  sheetElements = [...bookStage.querySelectorAll('.a4-sheet')];

  // Hydrate persistent interactions ONCE
  const coverFlip = bookStage.querySelector('.js-cover-flip');
  if (coverFlip) {
    coverFlip.addEventListener('click', (e) => {
      if (e.target.closest('.corner-zone')) return;
      goToView(1);
    });
  }

  bookStage.querySelectorAll('.js-next-corner').forEach((c) =>
    c.addEventListener('click', (e) => {
      e.stopPropagation();
      goToView(currentViewIdx + 1);
    })
  );

  bookStage.querySelectorAll('.js-prev-corner').forEach((c) =>
    c.addEventListener('click', (e) => {
      e.stopPropagation();
      goToView(currentViewIdx - 1);
    })
  );

  bookStage.querySelectorAll('.js-wax-note').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.noteKey;
      const map = {
        wish: { key: 'wish', prompt: 'Open for a wish', label: 'A Birthday Wish', text: config.noteWish },
        reminder: { key: 'reminder', prompt: 'Open for a reminder', label: 'A Little Reminder', text: config.noteReminder },
        promise: { key: 'promise', prompt: 'Open for a promise', label: 'My Promise', text: config.notePromise },
      };
      const isOpen = unsealedNotes.has(key);
      if (isOpen) {
        unsealedNotes.delete(key);
      } else {
        unsealedNotes.add(key);
        launchConfetti(42);
      }
      // Update ONLY this envelope cleanly without touching the book
      btn.outerHTML = renderEnvelopeHTML(map[key], !isOpen);
      const freshBtn = bookStage.querySelector(`.js-wax-note[data-note-key="${key}"]`);
      freshBtn?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const openNow = unsealedNotes.has(key);
        if (openNow) unsealedNotes.delete(key);
        else {
          unsealedNotes.add(key);
          launchConfetti(42);
        }
        // Re-bind via lightweight rebuild of Page 8 note container
        const stack = freshBtn.parentElement;
        if (stack) {
          stack.innerHTML = ['wish', 'reminder', 'promise']
            .map((k) => renderEnvelopeHTML(map[k], unsealedNotes.has(k)))
            .join('');
          hydrateWaxButtons(stack);
        }
      });
    });
  });

  const backCoverBtn = bookStage.querySelector('.js-back-cover');
  if (backCoverBtn) {
    backCoverBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToView(0);
    });
  }

  applyBookState(currentViewIdx, null);
  updateNavChrome(viewsMeta);
}

function hydrateWaxButtons(stackEl) {
  const map = {
    wish: { key: 'wish', prompt: 'Open for a wish', label: 'A Birthday Wish', text: config.noteWish },
    reminder: { key: 'reminder', prompt: 'Open for a reminder', label: 'A Little Reminder', text: config.noteReminder },
    promise: { key: 'promise', prompt: 'Open for a promise', label: 'My Promise', text: config.notePromise },
  };
  stackEl.querySelectorAll('.js-wax-note').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.noteKey;
      if (unsealedNotes.has(key)) {
        unsealedNotes.delete(key);
      } else {
        unsealedNotes.add(key);
        launchConfetti(42);
      }
      stackEl.innerHTML = ['wish', 'reminder', 'promise']
        .map((k) => renderEnvelopeHTML(map[k], unsealedNotes.has(k)))
        .join('');
      hydrateWaxButtons(stackEl);
    });
  });
}

function applyBookState(targetIdx, prevIdx) {
  if (!rigElement || !sheetElements.length) return;

  // Rig position: centered on cover, open spread, or centered on page 10
  rigElement.classList.toggle('pos-cover', targetIdx === 0);
  rigElement.classList.toggle('pos-back', targetIdx === 5);

  if (spineElement) {
    spineElement.classList.toggle('hidden-spine', targetIdx === 0 || targetIdx === 5);
  }

  const movingSheetIdx =
    prevIdx === null
      ? -1
      : targetIdx > prevIdx
        ? targetIdx - 1
        : targetIdx;

  sheetElements.forEach((sheet, i) => {
    const isFlipped = i < targetIdx;
    sheet.classList.toggle('flipped', isFlipped);
    sheet.style.transform = ''; // let CSS class .flipped drive smooth rotation

    const isTurning =
      prevIdx !== null &&
      ((targetIdx > prevIdx && i >= prevIdx && i < targetIdx) ||
        (targetIdx < prevIdx && i >= targetIdx && i < prevIdx));

    sheet.classList.toggle('turning', isTurning);

    // Z-index layering: turning sheets float cleanly above both stacks
    if (isTurning) {
      sheet.style.zIndex = String(40 + (targetIdx > prevIdx ? i : 10 - i));
    } else if (isFlipped) {
      sheet.style.zIndex = String(10 + i);
    } else {
      sheet.style.zIndex = String(20 - i);
    }

    // Mobile responsive visibility (<= 860px)
    const frontFace = sheet.querySelector('.sheet-face.front');
    const backFace = sheet.querySelector('.sheet-face.back');
    if (targetIdx === 0) {
      sheet.classList.toggle('mobile-hidden', i !== 0);
      frontFace?.classList.remove('mobile-hide-face');
      backFace?.classList.add('mobile-hide-face');
    } else if (targetIdx === 5) {
      sheet.classList.toggle('mobile-hidden', i !== 4);
      frontFace?.classList.add('mobile-hide-face');
      backFace?.classList.remove('mobile-hide-face');
    } else {
      const leftSheet = targetIdx - 1;
      const rightSheet = targetIdx;
      const visible = i === leftSheet || i === rightSheet;
      sheet.classList.toggle('mobile-hidden', !visible);
      if (i === leftSheet) {
        frontFace?.classList.add('mobile-hide-face');
        backFace?.classList.remove('mobile-hide-face');
      } else if (i === rightSheet) {
        frontFace?.classList.remove('mobile-hide-face');
        backFace?.classList.add('mobile-hide-face');
      }
    }
  });

  // Settle turning z-indices cleanly after flip completes without any DOM replacement
  if (prevIdx !== null && movingSheetIdx >= 0) {
    clearTimeout(applyBookState._timer);
    applyBookState._timer = setTimeout(() => {
      sheetElements.forEach((sheet, i) => {
        sheet.classList.remove('turning');
        const isFlipped = i < currentViewIdx;
        sheet.style.zIndex = isFlipped ? String(10 + i) : String(20 - i);
      });
    }, 840);
  }
}

function updateNavChrome(viewsMeta) {
  const active = viewsMeta[currentViewIdx];
  viewerTitle.textContent = `${config.editionTitle} • ${config.volumeLabel}`;
  prevSpreadBtn.disabled = currentViewIdx === 0;
  nextSpreadBtn.disabled = currentViewIdx === viewsMeta.length - 1;
  pageCounter.textContent = `${active.pageRange} • Drag corner or use ← →`;

  pageDots.innerHTML = viewsMeta
    .map(
      (v, idx) =>
        `<button type="button" class="page-dot ${idx === currentViewIdx ? 'active' : ''}" data-idx="${idx}" title="${esc(v.title)}"></button>`
    )
    .join('');

  gridThumbnails.innerHTML = viewsMeta
    .map(
      (v, idx) =>
        `<button type="button" class="grid-thumb ${idx === currentViewIdx ? 'active' : ''}" data-idx="${idx}">
          <strong>${esc(v.title)}</strong>
          <span>${esc(v.subtitle)}</span>
        </button>`
    )
    .join('');
}

function goToView(targetIdx) {
  const { viewsMeta } = getPagesData();
  const next = Math.max(0, Math.min(targetIdx, viewsMeta.length - 1));
  if (next === currentViewIdx) return;

  const prev = currentViewIdx;
  currentViewIdx = next;
  scrapbookAudio.playPageFlip();
  applyBookState(next, prev);
  updateNavChrome(viewsMeta);
}

// ==================== CONTINUOUS ZERO-REFRESH DRAG-TO-FLIP ====================
function initDragToFlip() {
  let drag = null;

  bookStage.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 860 || !rigElement) return;
    if (e.target.closest('button, input, textarea, .js-wax-note, .js-back-cover, .corner-zone')) return;

    const rect = rigElement.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;

    const canNext = currentViewIdx < 5 && relX > 0.52;
    const canPrev = currentViewIdx > 0 && relX < 0.48 && currentViewIdx !== 0;

    if (!canNext && !canPrev) return;

    const sheetIdx = canNext ? currentViewIdx : currentViewIdx - 1;
    const sheet = sheetElements[sheetIdx];
    if (!sheet) return;

    drag = {
      startX: e.clientX,
      rect,
      dir: canNext ? 'forward' : 'backward',
      sheetIdx,
      sheet,
      active: false,
      progress: 0,
    };
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;

    if (!drag.active) {
      if (Math.abs(dx) < 10) return;
      if (drag.dir === 'forward' && dx > 0) { drag = null; return; }
      if (drag.dir === 'backward' && dx < 0) { drag = null; return; }

      drag.active = true;
      drag.sheet.classList.add('is-dragging', 'turning');
      drag.sheet.style.zIndex = '50';
      scrapbookAudio.playPageFlip();
    }

    const halfWidth = drag.rect.width * 0.5;
    const raw = drag.dir === 'forward' ? -dx / halfWidth : dx / halfWidth;
    const p = Math.max(0, Math.min(1, raw));
    drag.progress = p;

    const angle = drag.dir === 'forward' ? -p * 180 : -180 + p * 180;
    drag.sheet.style.transform = `rotateY(${angle}deg)`;
  });

  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.active) return;

    d.sheet.classList.remove('is-dragging');
    d.sheet.style.transform = '';

    const shouldComplete = d.progress > 0.22;
    if (shouldComplete) {
      const target = d.dir === 'forward' ? currentViewIdx + 1 : currentViewIdx - 1;
      const prev = currentViewIdx;
      currentViewIdx = target;
      applyBookState(target, prev);
      updateNavChrome(getPagesData().viewsMeta);
    } else {
      applyBookState(currentViewIdx, currentViewIdx);
    }
  });
}

// ==================== CUSTOMIZER ====================
function populateCustomizerInputs() {
  document.querySelectorAll('#customizerBody [data-field]').forEach((el) => {
    const key = el.dataset.field;
    if (key in config) el.value = config[key];
  });
  document.getElementById('shadesTraitsTextarea').value = (config.shadesTraits || []).join('\n');
  document.getElementById('reasonsTextarea').value = (config.reasons || []).join('\n');
  document.getElementById('thingsCaptionsInput').value = (config.thingsCaptions || []).join(', ');

  photoUploadGrid.innerHTML = Object.entries(PHOTO_SLOT_LABELS)
    .map(
      ([slot, label]) => `
      <label class="photo-slot-btn">
        <img src="${esc(config.photos[slot])}" alt="${esc(label)}" />
        <span>${esc(label)}</span>
        <input type="file" accept="image/*" data-photo-slot="${slot}" hidden />
      </label>`
    )
    .join('');
}

function compressImageToDataUrl(file, maxDim = 960) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function init() {
  initCinemaBroll(brollCanvas, bookStage);
  buildBookDOM();
  initDragToFlip();

  if (config.customAudioUrl) {
    scrapbookAudio.setCustomAudio(config.customAudioUrl);
  }

  scrapbookAudio.onStateChange = (playing) => {
    musicToggleBtn.classList.toggle('active', playing);
    musicToggleLabel.textContent = playing ? 'Pause Music' : 'Play Music';
  };

  prevSpreadBtn.addEventListener('click', () => goToView(currentViewIdx - 1));
  nextSpreadBtn.addEventListener('click', () => goToView(currentViewIdx + 1));

  pageDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.page-dot');
    if (dot) goToView(Number(dot.dataset.idx));
  });

  musicToggleBtn.addEventListener('click', () => scrapbookAudio.toggle());

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreenLabel.textContent = document.fullscreenElement ? 'Exit Full' : 'Fullscreen';
  });

  gridOverviewBtn.addEventListener('click', () => gridModal.classList.remove('hidden'));
  closeGridBtn.addEventListener('click', () => gridModal.classList.add('hidden'));
  gridModal.addEventListener('click', (e) => {
    if (e.target === gridModal) gridModal.classList.add('hidden');
  });
  gridThumbnails.addEventListener('click', (e) => {
    const thumb = e.target.closest('.grid-thumb');
    if (!thumb) return;
    gridModal.classList.add('hidden');
    goToView(Number(thumb.dataset.idx));
  });

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight') goToView(currentViewIdx + 1);
    if (e.key === 'ArrowLeft') goToView(currentViewIdx - 1);
  });

  openCustomizerBtn.addEventListener('click', () => {
    populateCustomizerInputs();
    customizerDrawer.classList.remove('hidden');
  });
  closeCustomizerBtn.addEventListener('click', () => customizerDrawer.classList.add('hidden'));

  document.getElementById('customizerBody').addEventListener('input', (e) => {
    const field = e.target.dataset.field;
    if (field) {
      config[field] = e.target.value;
    } else if (e.target.id === 'shadesTraitsTextarea') {
      config.shadesTraits = e.target.value.split('\n').filter((l) => l.trim() !== '').slice(0, 6);
    } else if (e.target.id === 'reasonsTextarea') {
      config.reasons = e.target.value.split('\n').filter((l) => l.trim() !== '').slice(0, 10);
    } else if (e.target.id === 'thingsCaptionsInput') {
      config.thingsCaptions = e.target.value.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4);
    }
    saveConfig(config);
    buildBookDOM();
  });

  photoUploadGrid.addEventListener('change', async (e) => {
    const input = e.target.closest('input[data-photo-slot]');
    if (!input || !input.files?.[0]) return;
    const slot = input.dataset.photoSlot;
    try {
      const dataUrl = await compressImageToDataUrl(input.files[0]);
      config.photos[slot] = dataUrl;
      saveConfig(config);
      populateCustomizerInputs();
      buildBookDOM();
    } catch (err) {
      console.error('Image upload error:', err);
    }
  });

  audioUploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    scrapbookAudio.setCustomAudio(url);
    scrapbookAudio.play();
  });

  exportConfigBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'chinmay-birthday-edition-vol22.json';
    a.click();
  });

  importConfigInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        config = {
          ...structuredClone(DEFAULT_CONFIG),
          ...parsed,
          photos: { ...DEFAULT_CONFIG.photos, ...(parsed.photos || {}) },
        };
        saveConfig(config);
        populateCustomizerInputs();
        buildBookDOM();
      } catch {
        alert('Invalid JSON configuration file.');
      }
    };
    reader.readAsText(file);
  });

  resetConfigBtn.addEventListener('click', () => {
    config = resetConfig();
    unsealedNotes.clear();
    populateCustomizerInputs();
    buildBookDOM();
  });
}

init();
