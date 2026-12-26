/**
 * Ankush & Yamini Wedding Experience Logic
 * Includes Scratch Card, Confetti Physics, Live Countdown, Calendar Sync & Wishes Wall
 */

import './audio.js';
import {
  subscribeToWishes,
  subscribeToPendingWishes,
  subscribeToApprovedWishes,
  submitWish,
  approveWish,
  deleteWish,
  isFirebaseConfigured
} from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial Film Loader & Gate
  initFilmLoader();

  // 2. Countdown & Interactive Scratch Card
  initCountdownAndScratch();

  // 3. Dynamic Calendar Integration (Apple ICS & Google Calendar)
  initCalendarDownload();

  // 4. Photo Gallery Lightbox Modal
  initGalleryLightbox();

  // 5. Interactive Wishes & Blessings Wall
  initWishesWall();

  // 6. Navigation & Mobile Menu
  initNavigation();

  // 7. Background Music Controller
  initAudioController();

  // 8. Hero Video Autoplay Management
  initHeroVideoAutoplay();

  // 9. RSVP Copy Phone Number
  initRsvpCopy();

  // 10. Copy Wedding Hashtag & Venue Address
  initHashtagCopy();
  initVenueAddressCopy();
});

/* ==========================================================================
   1. Opening Film Loader
   ========================================================================== */
function initFilmLoader() {
  const loader = document.getElementById('film-loader');
  if (!loader) return;

  // Skip loader gate directly when opening Admin Review link (?review=true)
  if (window.location.search.includes('review=') || window.location.search.includes('admin=')) {
    document.documentElement.classList.remove('is-locked');
    document.body.classList.remove('is-locked');
    loader.style.display = 'none';
    const musicBtn = document.getElementById('music-toggle-btn');
    if (musicBtn) musicBtn.classList.add('is-visible');
    return;
  }

  const fill = document.getElementById('loader-fill');
  const pct = document.getElementById('loader-pct');
  const track = document.getElementById('loader-track');
  const envelopeStage = document.getElementById('envelope-stage');
  const sealBtn = document.getElementById('envelope-seal-btn');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const tapHint = document.getElementById('envelope-tap-hint');

  // Prevent browser scroll restoration and ensure starting strictly at (0, 0)
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  const snapToTop = () => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = prev;
  };
  snapToTop();

  document.documentElement.classList.add('is-locked');
  document.body.classList.add('is-locked');

  const preventScrollEvent = (e) => {
    if (document.body.classList.contains('is-locked')) {
      e.preventDefault();
    }
  };
  const preventScrollKeys = (e) => {
    if (document.body.classList.contains('is-locked')) {
      if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT')) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Space') {
          return;
        }
      }
      if (['ArrowUp', 'ArrowDown', 'Space', ' ', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
      }
    }
  };
  const enforceScrollTop = () => {
    if (document.body.classList.contains('is-locked') && (window.scrollY !== 0 || window.scrollX !== 0)) {
      snapToTop();
    }
  };

  window.addEventListener('wheel', preventScrollEvent, { passive: false });
  window.addEventListener('touchmove', preventScrollEvent, { passive: false });
  window.addEventListener('keydown', preventScrollKeys, { passive: false });
  window.addEventListener('scroll', enforceScrollTop, { passive: true });

  let progress = 0;
  let isReadyToUnseal = false;
  let isUnsealed = false;

  const markEnvelopeReady = () => {
    if (isReadyToUnseal) return;
    isReadyToUnseal = true;
    if (track) track.style.display = 'none';
    if (pct) pct.style.display = 'none';
    if (tapHint) tapHint.style.display = 'inline-flex';
    if (sealBtn) {
      sealBtn.classList.add('is-ready');
    }
  };

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 20) + 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (fill) fill.style.transform = 'scaleX(1)';
      if (pct) pct.textContent = '100%';
      setTimeout(markEnvelopeReady, 220);
    } else {
      if (fill) fill.style.transform = `scaleX(${progress / 100})`;
      if (pct) pct.textContent = `${progress}%`;
    }
  }, 85);

  const openEnvelopeAndEnterSite = () => {
    if (isUnsealed) return;
    isUnsealed = true;
    clearInterval(interval);
    markEnvelopeReady();

    // Start music & prime hero video right on the user's seal-tap gesture
    if (window.weddingAudio) {
      window.weddingAudio.play();
      const musicBtn = document.getElementById('music-toggle-btn');
      if (musicBtn) {
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.innerHTML = '<span>⏸</span>';
      }
    }
    if (window.ensureHeroVideoPlay) {
      window.ensureHeroVideoPlay();
    }

    if (envelopeStage) {
      // 1. Seal bursts & dissolves; top flap swings open in 3D
      envelopeStage.classList.add('is-unsealed');

      // 2. Card slides smoothly up out of the open envelope pocket
      setTimeout(() => {
        envelopeStage.classList.add('is-card-emerging');
      }, 380);

      // 3. Card centers forward while envelope recedes
      setTimeout(() => {
        envelopeStage.classList.add('is-card-presented');
      }, 1150);

      // 4. Smoothly transition into the live website
      setTimeout(() => {
        envelopeStage.classList.add('is-entering-site');
        window.removeEventListener('wheel', preventScrollEvent);
        window.removeEventListener('touchmove', preventScrollEvent);
        window.removeEventListener('keydown', preventScrollKeys);
        window.removeEventListener('scroll', enforceScrollTop);
        document.documentElement.classList.remove('is-locked');
        document.body.classList.remove('is-locked');
        snapToTop();

        if (loader) {
          loader.classList.add('is-done');
          setTimeout(() => {
            loader.style.display = 'none';
          }, 850);
        }
        const musicBtn = document.getElementById('music-toggle-btn');
        if (musicBtn) {
          musicBtn.classList.add('is-visible');
        }
        if (window.ensureHeroVideoPlay) {
          window.ensureHeroVideoPlay();
        }
      }, 2050);
    }
  };

  if (sealBtn) {
    sealBtn.addEventListener('click', openEnvelopeAndEnterSite);
  }
  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', (e) => {
      if (!isUnsealed && e.target !== sealBtn) {
        openEnvelopeAndEnterSite();
      }
    });
  }
}

/* ==========================================================================
   2. Countdown Timer & Scratch-off Foil
   ========================================================================== */
const WEDDING_TIMESTAMP = new Date('2027-01-28T10:00:00+05:30').getTime();

function initCountdownAndScratch() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  function updateClock() {
    const now = Date.now();
    const diff = Math.max(0, WEDDING_TIMESTAMP - now);

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(m).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(s).padStart(2, '0');
  }

  updateClock();
  setInterval(updateClock, 1000);

  // Scratch Foil Logic
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const wrapper = canvas.parentElement;
  const resetBtn = document.getElementById('scratch-reset-btn');
  const hint = document.getElementById('scratch-hint');
  const instruction = document.getElementById('scratch-instruction');

  let isScratching = false;
  let isRevealed = false;
  let lastX = null;
  let lastY = null;
  let scratchCheckCounter = 0;
  let lastFoilWidth = 0;

  function setupFoil() {
    const rect = wrapper.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    lastFoilWidth = rect.width;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'source-over';

    // Paint antique gold gradient foil
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#c88f36');
    grad.addColorStop(0.3, '#dfaf5d');
    grad.addColorStop(0.6, '#f3d99d');
    grad.addColorStop(0.85, '#d49b42');
    grad.addColorStop(1, '#a67228');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle metallic vertical pinstripes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    for (let i = 0; i < rect.width; i += 24) {
      ctx.fillRect(i, 0, 1.5, rect.height);
    }

    // Centered foil typography
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 13px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1;
    ctx.fillText('✧ SCRATCH TO REVEAL ✧', rect.width / 2, rect.height / 2);
    ctx.shadowColor = 'transparent';
  }

  setupFoil();

  // Protect against mobile scroll / address-bar collapse erasing the scratched foil
  window.addEventListener('resize', () => {
    if (isRevealed) return;
    const currentWidth = wrapper.getBoundingClientRect().width;
    if (Math.abs(currentWidth - lastFoilWidth) > 20) {
      setupFoil();
    }
  });

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }
    return {
      x: (clientX ?? rect.left + rect.width / 2) - rect.left,
      y: (clientY ?? rect.top + rect.height / 2) - rect.top,
    };
  }

  function scratchPoint(x, y) {
    if (isRevealed) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 46;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (lastX !== null && lastY !== null) {
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, 23, 0, Math.PI * 2);
    ctx.fill();

    lastX = x;
    lastY = y;

    scratchCheckCounter++;
    if (scratchCheckCounter % 6 === 0) {
      checkClearing();
    }
  }

  function startScratch(e) {
    if (isRevealed) return;
    isScratching = true;
    const pos = getCanvasCoords(e);
    lastX = pos.x;
    lastY = pos.y;
    scratchPoint(pos.x, pos.y);
  }

  function moveScratch(e) {
    if (!isScratching || isRevealed) return;
    if (e.cancelable) {
      e.preventDefault();
    }
    const pos = getCanvasCoords(e);
    scratchPoint(pos.x, pos.y);
  }

  function endScratch() {
    if (!isScratching) return;
    isScratching = false;
    lastX = null;
    lastY = null;
    checkClearing();
  }

  function revealCountdown() {
    if (isRevealed) return;
    isRevealed = true;
    isScratching = false;

    canvas.style.transition = 'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
    canvas.style.opacity = '0';
    canvas.style.pointerEvents = 'none';

    setTimeout(() => {
      canvas.style.display = 'none';
      if (resetBtn) resetBtn.style.display = 'inline-flex';
    }, 650);

    if (hint) {
      hint.textContent = '✨ Ready to celebrate together on 28th January 2027!';
    }
    if (instruction) {
      instruction.textContent = 'Live Countdown to the Wedding Day';
    }

    const rect = canvas.getBoundingClientRect();
    triggerConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function checkClearing() {
    if (isRevealed) return;
    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      let transparentPixels = 0;
      const totalSampled = data.length / 16;

      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 128) transparentPixels++;
      }

      // Automatically reveal once ~20% has been scratched off
      if (transparentPixels / totalSampled > 0.20) {
        revealCountdown();
      }
    } catch (_) {
      // Fallback if canvas context query is restricted
      revealCountdown();
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      isRevealed = false;
      isScratching = false;
      lastX = null;
      lastY = null;
      canvas.style.display = 'block';
      canvas.style.pointerEvents = 'auto';
      canvas.style.transition = 'none';
      canvas.style.opacity = '1';
      setupFoil();
      resetBtn.style.display = 'none';
      if (hint) hint.textContent = '✧ Scratch the foil to reveal the live wedding countdown ✧';
      if (instruction) instruction.textContent = 'Drag or swipe across the card to scratch';
    });
  }

  // Universal Pointer Events (handles Touch, Mouse, and Stylus flawlessly)
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
    startScratch(e);
  });
  canvas.addEventListener('pointermove', moveScratch);
  canvas.addEventListener('pointerup', (e) => {
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) { }
    endScratch();
  });
  canvas.addEventListener('pointercancel', (e) => {
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) { }
    endScratch();
  });

  // Touch Events Fallback (with passive: false to prevent mobile page scrolling while scratching)
  canvas.addEventListener('touchstart', (e) => {
    if (e.cancelable) e.preventDefault();
    startScratch(e);
  }, { passive: false });
  canvas.addEventListener('touchmove', (e) => {
    if (e.cancelable) e.preventDefault();
    moveScratch(e);
  }, { passive: false });
  window.addEventListener('touchend', endScratch);
  window.addEventListener('touchcancel', endScratch);

  // Mouse Events Fallback
  canvas.addEventListener('mousedown', startScratch);
  window.addEventListener('mousemove', (e) => {
    if (isScratching) moveScratch(e);
  });
  window.addEventListener('mouseup', endScratch);

  // Optional tap on instruction/hint to reveal for accessibility
  if (hint) {
    hint.addEventListener('click', () => {
      if (!isRevealed) revealCountdown();
    });
  }
}

/* ==========================================================================
   Confetti Physics Burst
   ========================================================================== */
function triggerConfetti(originX, originY) {
  let canvas = document.getElementById('confetti-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.className = 'confetti-canvas';
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  const colors = ['#dca34b', '#c88f36', '#415e3f', '#284427', '#fbf8f2', '#eaf0e8'];
  const particleCount = 140;
  const particles = Array.from({ length: particleCount }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 10;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    };
  });

  const startTime = performance.now();
  function render(now) {
    const elapsed = (now - startTime) / 1000;
    ctx.clearRect(0, 0, width, height);

    let active = false;
    particles.forEach(p => {
      p.vy += 0.22; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life = Math.max(0, 1 - elapsed / 2.5);

      if (p.life > 0) {
        active = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (active) {
      requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }

  requestAnimationFrame(render);
}

/* ==========================================================================
   3. Calendar Download (Smart Apple ICS / Google Calendar)
   ========================================================================== */
function initCalendarDownload() {
  const saveBtn = document.getElementById('save-calendar-btn');
  if (!saveBtn) return;

  const tier = document.body.dataset.inviteTier || 'shw';
  const venue = 'Krishna Greens By Mapple Gold, Block H-1, Dwarka Link Rd, Pushpanjali Farms, New Delhi - 110061';
  const baseDesc =
    'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj\nWedding Celebrations of Ankush & Yamini\nVenue: ' +
    venue +
    '\nMaps: https://maps.app.goo.gl/RjMbq8UqU9RUXnbd8\nFor RSVP/Assistance: Rakesh Puri (Bobby) +91 9999266222';

  const tierEvents = {
    shw: {
      filename: 'Ankush_Yamini_Celebrations_27_28Jan2027.ics',
      gcalTitle: 'Ankush & Yamini — Shagna Di Raat, Phoolon Ki Mehfil (Haldi) & Varmala & Vows',
      gcalDates: '20270127T133000Z/20270128T213000Z',
      gcalDetails:
        'Shagna Di Raat: 27 Jan · 7:00 PM | Phoolon Ki Mehfil (Haldi): 28 Jan · 11:00 AM | Varmala & Vows (28 Jan): Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein\n' +
        baseDesc,
      icsEvents: [
        {
          uid: 'ankush-yamini-sagan-2027@celebration',
          start: '20270127T133000Z',
          end: '20270127T180000Z',
          summary: 'Ankush & Yamini — Shagna Di Raat (7:00 PM)'
        },
        {
          uid: 'ankush-yamini-haldi-2027@celebration',
          start: '20270128T053000Z',
          end: '20270128T093000Z',
          summary: 'Ankush & Yamini — Phoolon Ki Mehfil (Haldi) (11:00 AM)'
        },
        {
          uid: 'ankush-yamini-wedding-2027@celebration',
          start: '20270128T123000Z',
          end: '20270128T213000Z',
          summary: 'Ankush & Yamini — Varmala & Vows (Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein)'
        }
      ]
    },
    sw: {
      filename: 'Ankush_Yamini_ShagnaDiRaat_Wedding_27_28Jan2027.ics',
      gcalTitle: 'Ankush & Yamini — Shagna Di Raat & Varmala & Vows',
      gcalDates: '20270127T133000Z/20270128T213000Z',
      gcalDetails:
        'Shagna Di Raat: 27 Jan · 7:00 PM | Varmala & Vows (28 Jan): Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein\n' +
        baseDesc,
      icsEvents: [
        {
          uid: 'ankush-yamini-sagan-2027@celebration',
          start: '20270127T133000Z',
          end: '20270127T180000Z',
          summary: 'Ankush & Yamini — Shagna Di Raat (7:00 PM)'
        },
        {
          uid: 'ankush-yamini-wedding-2027@celebration',
          start: '20270128T123000Z',
          end: '20270128T213000Z',
          summary: 'Ankush & Yamini — Varmala & Vows (Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein)'
        }
      ]
    },
    w: {
      filename: 'Ankush_Yamini_Varmala_Vows_28Jan2027.ics',
      gcalTitle: 'Ankush & Yamini — Varmala & Vows',
      gcalDates: '20270128T123000Z/20270128T213000Z',
      gcalDetails:
        'Varmala & Vows (28 Jan): Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein\n' +
        baseDesc,
      icsEvents: [
        {
          uid: 'ankush-yamini-wedding-2027@celebration',
          start: '20270128T123000Z',
          end: '20270128T213000Z',
          summary: 'Ankush & Yamini — Varmala & Vows (Sehrabandi 6:00 PM · Dinner 8:00 PM · Pheras Taaron Ki Chhaon Mein)'
        }
      ]
    }
  };

  const config = tierEvents[tier] || tierEvents.shw;

  saveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);

    if (isApple) {
      const escapedDesc = baseDesc.replace(/\n/g, '\\n');
      const vevents = config.icsEvents.flatMap((ev) => [
        'BEGIN:VEVENT',
        `UID:${ev.uid}`,
        'DTSTAMP:20261021T000000Z',
        `DTSTART:${ev.start}`,
        `DTEND:${ev.end}`,
        `SUMMARY:${ev.summary}`,
        `DESCRIPTION:${escapedDesc}`,
        `LOCATION:${venue}`,
        'STATUS:CONFIRMED',
        'END:VEVENT'
      ]);

      const icsData = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//AnkushYaminiWedding//EN',
        'CALSCALE:GREGORIAN',
        ...vevents,
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = config.filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } else {
      const gcalUrl = new URL('https://calendar.google.com/calendar/render');
      gcalUrl.searchParams.set('action', 'TEMPLATE');
      gcalUrl.searchParams.set('text', config.gcalTitle);
      gcalUrl.searchParams.set('dates', config.gcalDates);
      gcalUrl.searchParams.set('details', config.gcalDetails);
      gcalUrl.searchParams.set('location', venue);
      window.open(gcalUrl.toString(), '_blank', 'noopener,noreferrer');
    }
  });
}

/* ==========================================================================
   4. Photo Gallery Lightbox
   ========================================================================== */
function initGalleryLightbox() {
  const dialog = document.getElementById('lightbox-dialog');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close-btn');

  if (!dialog || !imgEl) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-img-src') || item.querySelector('img')?.src;
      const title = item.getAttribute('data-caption') || item.querySelector('img')?.alt;
      if (src) {
        imgEl.src = src;
        if (captionEl) captionEl.textContent = title || '';
        dialog.showModal();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ==========================================================================
   5. Wishes & Blessings Wall (Real-Time Firestore Sync)
   ========================================================================== */
const HONORARY_WISHES = [];

function initWishesWall() {
  const containerEl = document.getElementById('wishes-container') || document.querySelector('.wishes-container');
  const wallWrapperEl = document.getElementById('wishes-wall-wrapper') || document.querySelector('.wishes-wall-wrapper');
  const listEl = document.getElementById('wishes-list');
  const form = document.getElementById('wish-form');
  const counterEl = document.getElementById('wishes-counter');
  const loadMoreBtn = document.getElementById('wishes-load-more');
  const remainingCountEl = document.getElementById('wishes-remaining-count');
  const eyebrowEl = document.querySelector('.wishes-section .eyebrow');

  // Moderation Dialog elements
  const reviewDialog = document.getElementById('review-dialog');
  const reviewCloseBtn = document.getElementById('review-close-btn');
  const reviewAuthBox = document.getElementById('review-auth-box');
  const reviewAuthForm = document.getElementById('review-auth-form');
  const reviewPasscodeInput = document.getElementById('review-passcode-input');
  const reviewAuthError = document.getElementById('review-auth-error');
  const reviewPanelBody = document.getElementById('review-panel-body');
  const reviewActionBanner = document.getElementById('review-action-banner');
  const openReviewBtn = document.getElementById('open-review-btn');
  const tabPendingBtn = document.getElementById('tab-pending-btn');
  const tabApprovedBtn = document.getElementById('tab-approved-btn');
  const reviewPendingList = document.getElementById('review-pending-list');
  const reviewApprovedList = document.getElementById('review-approved-list');
  const pendingBadgeCount = document.getElementById('pending-badge-count');
  const approvedBadgeCount = document.getElementById('approved-badge-count');

  if (!listEl) return;

  const PAGE_SIZE = 6;
  let currentLimit = PAGE_SIZE;
  let allApprovedWishes = [];
  let pendingWishesList = [];

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  /* ---------------- Public Wishes Wall (Only Approved Wishes) ---------------- */
  function renderPublicWishes() {
    const visibleWishes = allApprovedWishes.slice(0, currentLimit);

    if (visibleWishes.length === 0) {
      listEl.innerHTML = '';
      if (wallWrapperEl) wallWrapperEl.style.display = 'none';
      if (containerEl) containerEl.classList.add('is-empty');
    } else {
      if (wallWrapperEl) wallWrapperEl.style.display = '';
      if (containerEl) containerEl.classList.remove('is-empty');
      listEl.innerHTML = visibleWishes.map(w => `
        <article class="wish-card" data-wish-id="${escapeHtml(w.id)}">
          <div class="wish-card-header">
            <h4 class="wish-author">${escapeHtml(w.author)}</h4>
            ${w.id && !w.id.startsWith('honorary_') ? `
              <button type="button" class="wish-delete-btn" data-delete-id="${escapeHtml(w.id)}" aria-label="Remove wish">
                🗑️ Remove
              </button>
            ` : ''}
          </div>
          <p class="wish-text">${escapeHtml(w.message)}</p>
          <span class="wish-time">${escapeHtml(w.time || 'Blessing')}</span>
        </article>
      `).join('');
    }

    // Attach inline delete listeners (active in admin mode)
    listEl.querySelectorAll('.wish-delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-delete-id');
        if (!id) return;
        if (confirm('Are you sure you want to remove this wish? It will be removed from all screens.')) {
          try {
            btn.textContent = 'Removing...';
            btn.disabled = true;
            await deleteWish(id);
          } catch (err) {
            console.error('Failed to delete wish:', err);
            alert('Failed to remove wish: ' + (err.message || 'Error'));
            btn.textContent = '🗑️ Remove';
            btn.disabled = false;
          }
        }
      });
    });

    // Update Counter
    if (counterEl) {
      const count = allApprovedWishes.length;
      counterEl.textContent = count === 0
        ? ''
        : (count === 1 ? '1 Heartfelt Blessing' : `${count} Heartfelt Blessings`);
    }

    // Update Load More Button
    if (loadMoreBtn) {
      const remaining = allApprovedWishes.length - currentLimit;
      if (remaining > 0) {
        loadMoreBtn.style.display = 'inline-flex';
        if (remainingCountEl) {
          remainingCountEl.textContent = `(${remaining} more)`;
        }
      } else {
        loadMoreBtn.style.display = 'none';
      }
    }
  }

  // Load More button click
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      currentLimit += PAGE_SIZE;
      renderPublicWishes();
    });
  }

  /* ---------------- Real-time Listeners ---------------- */

  // Public listener: only receives APPROVED wishes!
  subscribeToWishes(
    (approvedList) => {
      const existingIds = new Set(approvedList.map(w => w.id));
      const filteredHonorary = HONORARY_WISHES.filter(hw => !existingIds.has(hw.id));
      allApprovedWishes = [...approvedList, ...filteredHonorary];
      renderPublicWishes();
      renderApprovedReviewList(allApprovedWishes);
    },
    (err) => {
      console.warn('Real-time sync error:', err);
    }
  );

  // Admin listener: receives PENDING wishes for approval
  subscribeToPendingWishes(
    (pendingList) => {
      pendingWishesList = pendingList;
      renderPendingReviewList(pendingWishesList);
    },
    (err) => {
      console.warn('Pending wishes listener error:', err);
    }
  );

  /* ---------------- Admin Review Moderation Modal ---------------- */
  const reviewUrlParams = new URLSearchParams(window.location.search);
  const urlAction = reviewUrlParams.get('action');
  const urlWishId = reviewUrlParams.get('id');
  let urlActionProcessed = false;

  async function runPendingUrlAction() {
    if (urlActionProcessed || !urlAction || !urlWishId) return;
    if (localStorage.getItem('ay_admin_authenticated') !== 'true') return;
    urlActionProcessed = true;

    try {
      if (urlAction === 'approve') {
        await approveWish(urlWishId);
        if (reviewActionBanner) {
          reviewActionBanner.className = 'review-action-banner is-success';
          reviewActionBanner.textContent = '✅ Wish approved and published live on both websites!';
          reviewActionBanner.style.display = 'block';
        }
        if (tabApprovedBtn) tabApprovedBtn.click();
      } else if (urlAction === 'decline') {
        await deleteWish(urlWishId);
        if (reviewActionBanner) {
          reviewActionBanner.className = 'review-action-banner is-declined';
          reviewActionBanner.textContent = '❌ Wish declined and removed.';
          reviewActionBanner.style.display = 'block';
        }
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, '', `${window.location.pathname}?review=true`);
      }
    } catch (err) {
      console.error('Could not process review action link:', err);
      if (reviewActionBanner) {
        reviewActionBanner.className = 'review-action-banner is-error';
        reviewActionBanner.textContent = '⚠️ Could not complete action automatically. Please use Approve / Decline below.';
        reviewActionBanner.style.display = 'block';
      }
    }
  }

  function syncReviewAuthState() {
    const isAuthed = localStorage.getItem('ay_admin_authenticated') === 'true';
    if (isAuthed) {
      document.body.classList.add('admin-mode');
      if (reviewAuthBox) reviewAuthBox.style.display = 'none';
      if (reviewPanelBody) reviewPanelBody.style.display = 'flex';
      runPendingUrlAction();
    } else {
      if (reviewAuthBox) reviewAuthBox.style.display = 'block';
      if (reviewPanelBody) reviewPanelBody.style.display = 'none';
      if (reviewAuthError) reviewAuthError.style.display = 'none';
    }
  }

  function openReviewModal() {
    if (!reviewDialog) return;
    syncReviewAuthState();
    if (!reviewDialog.open) {
      reviewDialog.showModal();
    }
    if (localStorage.getItem('ay_admin_authenticated') !== 'true' && reviewPasscodeInput) {
      setTimeout(() => reviewPasscodeInput.focus(), 60);
    }
  }

  if (reviewAuthForm) {
    reviewAuthForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = reviewPasscodeInput ? reviewPasscodeInput.value.trim() : '';
      if (pin === '2027' || pin === 'admin') {
        localStorage.setItem('ay_admin_authenticated', 'true');
        if (reviewPasscodeInput) reviewPasscodeInput.value = '';
        syncReviewAuthState();
      } else if (reviewAuthError) {
        reviewAuthError.textContent = 'Incorrect passcode. Please try again.';
        reviewAuthError.style.display = 'block';
      }
    });
  }

  // Auto-open if ?review=true or ?admin=1 is in URL
  if (window.location.search.includes('review=') || window.location.search.includes('admin=')) {
    setTimeout(() => openReviewModal(), 200);
  }

  if (openReviewBtn) {
    openReviewBtn.addEventListener('click', openReviewModal);
  }

  // Eyebrow 5-tap trigger
  let tapCount = 0;
  let tapTimer = null;
  if (eyebrowEl) {
    eyebrowEl.style.cursor = 'pointer';
    eyebrowEl.title = 'Moderation access';
    eyebrowEl.addEventListener('click', () => {
      tapCount++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { tapCount = 0; }, 1500);
      if (tapCount >= 5) {
        tapCount = 0;
        openReviewModal();
      }
    });
  }

  // Close review dialog
  if (reviewCloseBtn && reviewDialog) {
    reviewCloseBtn.addEventListener('click', () => reviewDialog.close());
    reviewDialog.addEventListener('click', (e) => {
      if (e.target === reviewDialog) reviewDialog.close();
    });
  }

  // Tab switching in review modal
  if (tabPendingBtn && tabApprovedBtn) {
    tabPendingBtn.addEventListener('click', () => {
      tabPendingBtn.classList.add('is-active');
      tabApprovedBtn.classList.remove('is-active');
      if (reviewPendingList) reviewPendingList.style.display = 'flex';
      if (reviewApprovedList) reviewApprovedList.style.display = 'none';
    });

    tabApprovedBtn.addEventListener('click', () => {
      tabApprovedBtn.classList.add('is-active');
      tabPendingBtn.classList.remove('is-active');
      if (reviewApprovedList) reviewApprovedList.style.display = 'flex';
      if (reviewPendingList) reviewPendingList.style.display = 'none';
    });
  }

  function renderPendingReviewList(pendingWishes) {
    if (pendingBadgeCount) pendingBadgeCount.textContent = pendingWishes.length;
    if (!reviewPendingList) return;

    if (pendingWishes.length === 0) {
      reviewPendingList.innerHTML = `
        <div class="wishes-empty-state">
          <p>✨ No pending wishes. All wishes have been reviewed!</p>
        </div>
      `;
      return;
    }

    reviewPendingList.innerHTML = pendingWishes.map(w => `
      <article class="review-card">
        <div class="review-card-header">
          <h4 class="review-card-author">${escapeHtml(w.author)}</h4>
          <span class="review-card-time">${escapeHtml(w.time || 'Pending Review')}</span>
        </div>
        <p class="review-card-text">${escapeHtml(w.message)}</p>
        <div class="review-actions">
          <button type="button" class="btn-approve" data-approve-id="${escapeHtml(w.id)}">
            <span>✅ Approve & Publish</span>
          </button>
          <button type="button" class="btn-reject" data-reject-id="${escapeHtml(w.id)}">
            <span>❌ Decline</span>
          </button>
        </div>
      </article>
    `).join('');

    // Attach approve listeners
    reviewPendingList.querySelectorAll('[data-approve-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-approve-id');
        btn.disabled = true;
        btn.innerHTML = '<span>Publishing...</span>';
        try {
          await approveWish(id);
        } catch (err) {
          console.error('Failed to approve wish:', err);
          alert('Could not approve wish: ' + (err.message || 'Error'));
          btn.disabled = false;
          btn.innerHTML = '<span>✅ Approve & Publish</span>';
        }
      });
    });

    // Attach reject listeners
    reviewPendingList.querySelectorAll('[data-reject-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-reject-id');
        if (confirm('Decline and permanently remove this wish?')) {
          btn.disabled = true;
          btn.innerHTML = '<span>Removing...</span>';
          try {
            await deleteWish(id);
          } catch (err) {
            console.error('Failed to decline wish:', err);
            btn.disabled = false;
            btn.innerHTML = '<span>❌ Decline</span>';
          }
        }
      });
    });
  }

  function renderApprovedReviewList(approvedWishes) {
    if (approvedBadgeCount) approvedBadgeCount.textContent = approvedWishes.length;
    if (!reviewApprovedList) return;

    if (approvedWishes.length === 0) {
      reviewApprovedList.innerHTML = `
        <div class="wishes-empty-state">
          <p>No published wishes yet.</p>
        </div>
      `;
      return;
    }

    reviewApprovedList.innerHTML = approvedWishes.map(w => `
      <article class="review-card">
        <div class="review-card-header">
          <h4 class="review-card-author">${escapeHtml(w.author)}</h4>
          <span class="review-card-time">${escapeHtml(w.time || 'Live')}</span>
        </div>
        <p class="review-card-text">${escapeHtml(w.message)}</p>
        <div class="review-actions">
          <button type="button" class="btn-reject" data-unpublish-id="${escapeHtml(w.id)}">
            <span>🗑️ Remove from Live Site</span>
          </button>
        </div>
      </article>
    `).join('');

    reviewApprovedList.querySelectorAll('[data-unpublish-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-unpublish-id');
        if (confirm('Remove this wish from the live website?')) {
          btn.disabled = true;
          btn.innerHTML = '<span>Removing...</span>';
          try {
            await deleteWish(id);
          } catch (err) {
            console.error('Failed to remove wish:', err);
            btn.disabled = false;
            btn.innerHTML = '<span>🗑️ Remove from Live Site</span>';
          }
        }
      });
    });
  }

  /* ---------------- Form Submission ---------------- */
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('[name="sender_name"]');
      const msgInput = form.querySelector('[name="text_content"]');
      const submitBtn = form.querySelector('button[type="submit"]');

      const author = nameInput.value.trim();
      const message = msgInput.value.trim();

      if (!author || !message) return;

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending your blessing...</span> <span>🕊️</span>';
      }

      try {
        await submitWish({ author, message });

        nameInput.value = '';
        msgInput.value = '';

        // Trigger flower celebration
        if (submitBtn) {
          const rect = submitBtn.getBoundingClientRect();
          triggerConfetti(rect.left + rect.width / 2, rect.top);
        }

        // Show elegant confirmation note to guest
        const formCard = form.closest('.wish-form-card');
        if (formCard) {
          const existingNote = formCard.querySelector('.wish-success-note');
          if (existingNote) existingNote.remove();

          const note = document.createElement('div');
          note.className = 'wish-success-note';
          note.innerHTML = `
            <span class="success-icon">🕊️</span>
            <h4>Thank You, ${escapeHtml(author)}!</h4>
            <p>Your loving blessing has been received by Ankush & Yamini with warmth and gratitude.</p>
          `;
          form.insertAdjacentElement('afterend', note);
          setTimeout(() => { note.remove(); }, 12000);
        }
      } catch (err) {
        console.error('Failed to submit wish:', err);
        alert('Could not submit wish. Please check your connection and try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
}

/* ==========================================================================
   6. Navigation & Mobile Menu
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const siteNav = document.querySelector('.site-nav');

  if (toggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('mobile-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '☰';
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.innerHTML = isOpen ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (siteNav && !siteNav.contains(e.target)) {
        if (navLinks.classList.contains('mobile-open')) {
          closeMenu();
        }
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('mobile-open')) {
        closeMenu();
      }
    });
  }
}

/* ==========================================================================
   7. Background Audio Controller
   ========================================================================== */
function initAudioController() {
  const musicBtn = document.getElementById('music-toggle-btn');
  if (!musicBtn || !window.weddingAudio) return;

  let lastTriggerTime = 0;
  const handleToggle = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const now = Date.now();
    // 250ms debounce window prevents double-triggering across touch + synthetic click
    if (now - lastTriggerTime < 250) return;
    lastTriggerTime = now;

    window.weddingAudio.toggle();
  };

  // If loader is absent or already dismissed, reveal button immediately
  const loader = document.getElementById('film-loader');
  if (!loader || loader.classList.contains('is-done')) {
    musicBtn.classList.add('is-visible');
  }

  // Bind pointerup, touchend, and click to ensure instant response on every device & OS
  musicBtn.addEventListener('pointerup', handleToggle);
  musicBtn.addEventListener('touchend', handleToggle, { passive: false });
  musicBtn.addEventListener('click', handleToggle);
}

/* ==========================================================================
   8. Hero Video Autoplay Management
   ========================================================================== */
function initHeroVideoAutoplay() {
  const video = document.getElementById('hero-main-video');
  if (!video) return;

  // Guarantee muted + inline state on properties and attributes (required for Safari & Chrome autoplay)
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  const startPlayback = () => {
    video.muted = true;
    video.defaultMuted = true;
    if (video.readyState === 0) {
      video.load();
    }
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Will retry on media ready / user gesture / visibility change
      });
    }
  };

  window.ensureHeroVideoPlay = startPlayback;

  // Attempt play immediately and on media ready events
  startPlayback();
  ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'].forEach((evt) => {
    video.addEventListener(evt, () => {
      if (video.paused) startPlayback();
    });
  });

  // Resume if video is visible in viewport and paused
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && video.paused) {
            startPlayback();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && video.paused) {
      startPlayback();
    }
  });

  // Interaction fallback (keeps trying until video actually starts playing)
  const onInteraction = () => {
    if (video.paused) {
      startPlayback();
    } else {
      window.removeEventListener('touchstart', onInteraction);
      window.removeEventListener('click', onInteraction);
      window.removeEventListener('scroll', onInteraction);
    }
  };
  window.addEventListener('touchstart', onInteraction, { passive: true });
  window.addEventListener('click', onInteraction);
  window.addEventListener('scroll', onInteraction, { passive: true });
}

/* ==========================================================================
   9. RSVP Copy Phone Number & Wedding Hashtag Copy
   ========================================================================== */
function copyTextToClipboard(text, onSuccess) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopyText(text, onSuccess));
  } else {
    fallbackCopyText(text, onSuccess);
  }
}

function fallbackCopyText(text, callback) {
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
  } catch (err) { }
  document.body.removeChild(temp);
}

function initRsvpCopy() {
  const copyButtons = document.querySelectorAll('.copy-phone-btn');
  if (!copyButtons.length) return;

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const phone = btn.getAttribute('data-phone');
      const textSpan = btn.querySelector('.copy-phone-text') || btn.querySelector('span:last-child');
      const originalText = textSpan ? textSpan.textContent : 'Copy Number';

      if (!phone || phone.includes('[') || phone.includes('number')) {
        if (textSpan) {
          textSpan.textContent = 'Coming soon';
          setTimeout(() => { textSpan.textContent = originalText; }, 2000);
        }
        return;
      }

      copyTextToClipboard(phone, () => {
        if (textSpan) textSpan.textContent = 'Copied!';
        btn.style.borderColor = 'var(--gold-amber)';
        setTimeout(() => {
          if (textSpan) textSpan.textContent = originalText;
          btn.style.borderColor = '';
        }, 2500);
      });
    });
  });
}

function initHashtagCopy() {
  const hashtagBtns = document.querySelectorAll('.moments-hashtag-btn');
  if (!hashtagBtns.length) return;

  hashtagBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const hashtag = btn.getAttribute('data-hashtag') || '#JabMiniMetKush';
      const hintSpan = btn.querySelector('.hashtag-copy-hint');
      const originalText = hintSpan ? hintSpan.textContent : 'Tap to copy';

      copyTextToClipboard(hashtag, () => {
        btn.classList.add('is-copied');
        if (hintSpan) hintSpan.textContent = 'Copied! ✓';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (hintSpan) hintSpan.textContent = originalText;
        }, 2200);
      });
    });
  });
}

function initVenueAddressCopy() {
  const copyBtns = document.querySelectorAll('.venue-copy-btn');
  if (!copyBtns.length) return;

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const address = btn.getAttribute('data-copy-address');
      const labelSpan = btn.querySelector('span');
      const originalText = labelSpan ? labelSpan.textContent : 'Copy Address';
      if (!address) return;

      copyTextToClipboard(address, () => {
        if (labelSpan) labelSpan.textContent = 'Address Copied ✓';
        btn.classList.add('is-copied');
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = originalText;
          btn.classList.remove('is-copied');
        }, 2200);
      });
    });
  });
}

