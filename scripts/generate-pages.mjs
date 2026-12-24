import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const root = process.cwd();
const template = readFileSync(resolve(root, 'src/invite.template.html'), 'utf8');

const SAGAN_CARD = `        <!-- 1. Sagan -->
        <article class="function-card">
          <div class="function-image-wrap">
            <img src="images/sagan.jpg" alt="Ankush and Yamini dressed for Sagan" loading="lazy" />
            <span class="function-badge-tag">Ring Ceremony</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">Blessings &amp; Sweets</span>
            <h3 class="function-title">Sagan</h3>
            <p class="function-date">
              <span>🗓</span>
              <span>Wednesday, 27 January 2027</span>
            </p>
            <p class="function-desc">
              The families come together to bless the union. An afternoon of warmth, sweets and first celebrations.
            </p>
          </div>
        </article>`;

const HALDI_CARD = `        <!-- 2. Haldi -->
        <article class="function-card">
          <div class="function-image-wrap">
            <img src="images/haldi.jpg" alt="Ankush and Yamini dressed for Haldi" loading="lazy" />
            <span class="function-badge-tag">Sunshine &amp; Turmeric</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">Marigolds &amp; Splashes</span>
            <h3 class="function-title">Haldi</h3>
            <p class="function-date">
              <span>🗓</span>
              <span>Thursday, 28 January 2027</span>
            </p>
            <p class="function-desc">
              Turmeric, marigolds and a lot of joyful chaos. Come dressed to be adorned (and splashed).
            </p>
          </div>
        </article>`;

const WEDDING_CARD = `        <!-- 3. The Wedding -->
        <article class="function-card featured-wedding">
          <div class="function-image-wrap">
            <img src="images/wedding.jpg" alt="Ankush and Yamini in Royal Wedding Finery" loading="lazy" />
            <span class="function-badge-tag">The Auspicious Day</span>
          </div>
          <div class="function-details">
            <span class="function-eyebrow">The Sacred Nuptials</span>
            <h3 class="function-title" style="font-size: 2.3rem;">The Wedding</h3>
            <p class="function-date" style="font-size: 1.15rem; color: var(--gold-amber); font-weight: 600;">
              <span>💍</span>
              <span>Thursday, 28 January 2027</span>
            </p>
            <p class="function-desc" style="font-size: 1.05rem;">
              The day we’ve been waiting for. Join us as we take our vows, surrounded by blessings.
            </p>
          </div>
        </article>`;

const TIERS = [
  {
    file: 'shw.html',
    tier: 'shw',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us for the Sagan, Haldi & Wedding celebrations of Ankush & Yamini · #JabMiniMetKush.',
    cards: [SAGAN_CARD, HALDI_CARD, WEDDING_CARD].join('\n\n')
  },
  {
    file: 'sw.html',
    tier: 'sw',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us for the Sagan & Wedding celebrations of Ankush & Yamini · #JabMiniMetKush.',
    cards: [SAGAN_CARD, WEDDING_CARD].join('\n\n')
  },
  {
    file: 'w.html',
    tier: 'w',
    ogDescription:
      'With the divine blessings of H. H. Sant Rajinder Singh Ji Maharaj, join us to celebrate the wedding of Ankush & Yamini on 28 January 2027 · #JabMiniMetKush.',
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

