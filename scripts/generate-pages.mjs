import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const root = process.cwd();
const template = readFileSync(resolve(root, 'src/invite.template.html'), 'utf8');

const SAGAN_ICON = `<span class="function-icon-wrap" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="9.2" cy="14.2" r="5" stroke="#c88f36" stroke-width="1.9" /><circle cx="14.8" cy="14.2" r="5" stroke="#b37a24" stroke-width="1.9" /><polygon points="14.8,4.2 17.3,6.4 14.8,8.7 12.3,6.4" fill="#eef6ff" stroke="#c88f36" stroke-width="1.2" stroke-linejoin="round" /><path d="M10.5 6.4L11.6 7.5M19.1 6.4L18 7.5M14.8 2.2V3.4" stroke="#d49c3d" stroke-width="1.2" stroke-linecap="round" /></svg></span>`;

const HALDI_ICON = `<span class="function-icon-wrap" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="4.5" cy="7" r="1.4" fill="#fbbf24" /><circle cx="19.5" cy="6.2" r="1.3" fill="#f59e0b" /><circle cx="19.2" cy="17.8" r="1.5" fill="#fde047" stroke="#d97706" stroke-width="0.6" /><circle cx="4.8" cy="17.4" r="1.2" fill="#ea580c" opacity="0.8" /><path d="M7.5 18.8C9.2 17 10.6 17.3 11.4 18.6C9.8 19.6 8.3 19.5 7.5 18.8Z" fill="#4d7c0f" /><path d="M16.5 18.8C14.8 17 13.4 17.3 12.6 18.6C14.2 19.6 15.7 19.5 16.5 18.8Z" fill="#65a30d" /><ellipse cx="12" cy="7" rx="2.1" ry="3.2" fill="#fbbf24" /><ellipse cx="12" cy="17" rx="2.1" ry="3.2" fill="#fbbf24" /><ellipse cx="7" cy="12" rx="3.2" ry="2.1" fill="#f59e0b" /><ellipse cx="17" cy="12" rx="3.2" ry="2.1" fill="#f59e0b" /><ellipse cx="8.5" cy="8.5" rx="2.6" ry="2" transform="rotate(45 8.5 8.5)" fill="#fcd34d" /><ellipse cx="15.5" cy="8.5" rx="2.6" ry="2" transform="rotate(-45 15.5 8.5)" fill="#fcd34d" /><ellipse cx="8.5" cy="15.5" rx="2.6" ry="2" transform="rotate(-45 8.5 15.5)" fill="#f59e0b" /><ellipse cx="15.5" cy="15.5" rx="2.6" ry="2" transform="rotate(45 15.5 15.5)" fill="#f59e0b" /><circle cx="12" cy="12" r="2.7" fill="#d97706" /><circle cx="12" cy="12" r="1.4" fill="#fde047" /></svg></span>`;

const WEDDING_KNOT_ICON = `<span class="function-icon-wrap function-icon-wrap--wedding" aria-hidden="true"><img src="images/wedding-knot.png" alt="" /></span>`;

const CLOCK_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" /><path d="M12 7v5l3.2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>`;

const SAGAN_CARD = `        <!-- 1. Shagna Di Raat -->
        <article class="function-card">
          <div class="function-image-wrap">
            <img src="images/sagan.jpg" alt="Ankush and Yamini dressed for Shagna Di Raat" loading="lazy" />
            <span class="function-badge-tag">Ring Ceremony</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">Blessings &amp; Sweets</span>
            <h3 class="function-title">Shagna Di Raat</h3>
            <p class="function-date">
              ${SAGAN_ICON}
              <span>Wednesday, 27 January 2027</span>
            </p>
            <div class="function-time-row">
              <span class="function-time-pill">${CLOCK_ICON}<span>7:00 PM</span></span>
            </div>
            <p class="function-desc">
              As two families come together in warmth and joy, join us for an enchanting evening of blessings, sweets, and ring ceremony celebrations.
            </p>
          </div>
        </article>`;

const HALDI_CARD = `        <!-- 2. Phoolon Ki Mehfil -->
        <article class="function-card">
          <div class="function-image-wrap">
            <img src="images/haldi.jpg" alt="Ankush and Yamini dressed for Phoolon Ki Mehfil" loading="lazy" />
            <span class="function-badge-tag">Sunshine &amp; Turmeric</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">Marigolds &amp; Splashes</span>
            <h3 class="function-title">Phoolon Ki Mehfil (Haldi)</h3>
            <p class="function-date">
              ${HALDI_ICON}
              <span>Thursday, 28 January 2027</span>
            </p>
            <div class="function-time-row">
              <span class="function-time-pill">${CLOCK_ICON}<span>11:00 AM</span></span>
            </div>
            <p class="function-desc">
              A sun-lit morning of turmeric, marigolds, laughter, and playful splashes — come dressed to glow and celebrate with us.
            </p>
          </div>
        </article>`;

const WEDDING_CARD = `        <!-- 3. Varmala & Vows -->
        <article class="function-card featured-wedding">
          <div class="function-image-wrap">
            <img src="images/wedding.jpg" alt="Ankush and Yamini in Royal Wedding Finery" loading="lazy" />
            <span class="function-badge-tag">The Auspicious Day</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">The Sacred Nuptials</span>
            <h3 class="function-title" style="font-size: 2.3rem;">Varmala &amp; Vows</h3>
            <p class="function-date" style="font-size: 1.15rem; color: var(--gold-amber); font-weight: 600;">
              ${WEDDING_KNOT_ICON}
              <span>Thursday, 28 January 2027</span>
            </p>
            <p class="function-desc" style="font-size: 1.02rem; margin-bottom: 1.15rem;">
              The sacred day we have been waiting for — join us with your love and blessings as we unite beneath a canopy of stars.
            </p>
            <div class="function-wedding-schedule" aria-label="Wedding ceremony timings">
              <div class="wedding-schedule-row">
                <span class="wedding-schedule-label">Sehrabandi</span>
                <span class="wedding-schedule-dots" aria-hidden="true"></span>
                <span class="wedding-schedule-time">6:00 PM</span>
              </div>
              <div class="wedding-schedule-row">
                <span class="wedding-schedule-label">Dinner</span>
                <span class="wedding-schedule-dots" aria-hidden="true"></span>
                <span class="wedding-schedule-time">8:00 PM</span>
              </div>
              <div class="wedding-schedule-row wedding-schedule-row--star">
                <span class="wedding-schedule-label">Pheras</span>
                <span class="wedding-schedule-dots" aria-hidden="true"></span>
                <span class="wedding-schedule-time">Taaron Ki Chhaon Mein ✦</span>
              </div>
            </div>
          </div>
        </article>`;

const TIERS = [
  {
    file: 'shw.html',
    tier: 'shw',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us for the Shagna Di Raat, Phoolon Ki Mehfil (Haldi) & Varmala & Vows celebrations of Ankush & Yamini · #JabMiniMetKush.',
    cards: [SAGAN_CARD, HALDI_CARD, WEDDING_CARD].join('\n\n')
  },
  {
    file: 'sw.html',
    tier: 'sw',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us for the Shagna Di Raat & Varmala & Vows celebrations of Ankush & Yamini · #JabMiniMetKush.',
    cards: [SAGAN_CARD, WEDDING_CARD].join('\n\n')
  },
  {
    file: 'w.html',
    tier: 'w',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us for the Varmala & Vows of Ankush & Yamini on 28 January 2027 · #JabMiniMetKush.',
    cards: WEDDING_CARD
  }
];

for (const cfg of TIERS) {
  const html = template
    .replaceAll('{{TIER}}', cfg.tier)
    .replaceAll('{{OG_DESCRIPTION}}', cfg.ogDescription)
    .replaceAll('{{FESTIVITIES_CARDS}}', cfg.cards);

  writeFileSync(resolve(root, cfg.file), html, 'utf8');
  console.log(`Generated ${cfg.file} (tier: ${cfg.tier})`);
}

