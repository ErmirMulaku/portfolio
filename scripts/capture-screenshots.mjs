// Capture live screenshots of each project's site and save them to public/screenshots.
//
//   node scripts/capture-screenshots.mjs                        # every site, every size
//   node scripts/capture-screenshots.mjs --only tablet,mobile   # just some sizes
//   node scripts/capture-screenshots.mjs --sites eduwo          # just some sites
//
// Uses the installed Google Chrome (Playwright's `chrome` channel), so no browser download is
// needed. Screenshots feed the device frames on the work cards and the project detail pages
// (see src/components/ui/device-frame.tsx). Re-run whenever a site's design changes.

import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'screenshots');

// NOTE: Scan2Order's screenshots (s2o-menu / s2o-app / s2o-desktop-app) are provided
// manually — its web-menu URL is an NFC gate, so it can't be auto-captured here.
/** @type {{slug: string, url: string}[]} */
const sites = [
  { slug: 'eduwo', url: 'https://eduwo.ch/en' },
  { slug: 'tutorhub', url: 'https://tutorhub-marketplace.vercel.app/en' },
  { slug: 'spicy-analytics', url: 'https://www.spicyanalytics.com/en' },
  { slug: 'three60-music', url: 'https://www.three60-music.com/' },
];

const DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';
const IPAD_UA =
  'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const IPHONE_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

/** File suffix + browser context per size. Desktop keeps the plain `<slug>.png` name. */
const variants = {
  desktop: {
    suffix: '',
    context: {
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 2,
      userAgent: DESKTOP_UA,
    },
  },
  tablet: {
    suffix: '-tablet',
    context: {
      viewport: { width: 820, height: 1180 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      userAgent: IPAD_UA,
    },
  },
  mobile: {
    suffix: '-mobile',
    context: {
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
      userAgent: IPHONE_UA,
    },
  },
};

// Privacy-preserving: decline non-essential cookies (necessary-only). Never "accept all".
const CONSENT_TEXTS = [
  'Only necessary',
  'Accept Neccessary', // note: some sites ship this typo
  'Accept Necessary',
  'Accept required',
  'Erforderliches akzeptieren',
  'Reject all',
  'Reject',
  'Decline',
  'Continue without accepting',
  'Ablehnen',
  'Nur notwendige',
  'Refuser',
  'Save choices',
  'Got it',
];

async function dismissConsent(page) {
  for (const text of CONSENT_TEXTS) {
    try {
      const btn = page.getByRole('button', { name: new RegExp(`^\\s*${text}`, 'i') }).first();
      if (await btn.isVisible({ timeout: 800 })) {
        await btn.click({ timeout: 1500 });
        await page.waitForTimeout(400);
        return;
      }
    } catch {
      // try next candidate
    }
  }
}

/** `--only tablet,mobile` / `--sites eduwo` → list, or null when the flag is absent. */
function listArg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : process.argv[i + 1].split(',').map((s) => s.trim());
}

async function main() {
  const onlyVariants = listArg('only') ?? Object.keys(variants);
  const onlySites = listArg('sites');
  for (const v of onlyVariants) {
    if (!variants[v]) throw new Error(`Unknown size "${v}" (use ${Object.keys(variants)})`);
  }

  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });

  for (const site of sites.filter((s) => !onlySites || onlySites.includes(s.slug))) {
    for (const name of onlyVariants) {
      const { suffix, context: options } = variants[name];
      const file = `${site.slug}${suffix}.png`;
      const context = await browser.newContext(options);
      const page = await context.newPage();
      try {
        await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45000 });
        await dismissConsent(page);
        await page.waitForTimeout(1500); // let fonts/images settle
        await page.screenshot({ path: join(outDir, file) });
        console.log(`✓ ${file}  <-  ${site.url}`);
      } catch (err) {
        console.error(`✗ ${file}  <-  ${site.url}\n   ${err.message}`);
      } finally {
        await context.close();
      }
    }
  }

  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
