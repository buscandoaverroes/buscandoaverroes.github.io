// Quick local sanity check for settings.json. Run with: npm run check
// (which also runs a full build afterwards). No dependencies.
import { readFileSync, existsSync } from 'node:fs';

const file = 'settings.json';
const raw = readFileSync(file, 'utf8');
const problems = [];

// 1. Is it valid JSON? Report the line and column, not just a character offset.
let settings;
try {
  settings = JSON.parse(raw);
} catch (err) {
  const pos = Number((err.message.match(/position (\d+)/) || [])[1]);
  let where = '';
  if (!Number.isNaN(pos)) {
    const before = raw.slice(0, pos).split('\n');
    const line = before.length;
    const col = before[before.length - 1].length + 1;
    const text = raw.split('\n')[line - 1];
    where = `\n  line ${line}, column ${col}:\n    ${text.trim()}\n  (often a missing or extra comma on this line or the one above, or an unescaped ")`;
  }
  console.error(`✗ ${file} is not valid JSON: ${err.message}${where}`);
  process.exit(1);
}

// 2. Required fields that the components read.
const required = [
  'site.name', 'site.title', 'site.language',
  'hero.name', 'hero.headline', 'hero.photo',
  'features', 'theme.colorScheme', 'colorSchemes',
  'workHistory', 'about', 'links',
];
for (const path of required) {
  const value = path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), settings);
  if (value === undefined || value === '') problems.push(`missing "${path}"`);
}

// 3. The selected colour scheme must exist, and every category must have a colour.
const scheme = settings.colorSchemes?.[settings.theme?.colorScheme];
if (!scheme) {
  problems.push(`theme.colorScheme is "${settings.theme?.colorScheme}", but colorSchemes has no entry with that name (available: ${Object.keys(settings.colorSchemes || {}).join(', ')})`);
}
(settings.workHistory || []).forEach((item, i) => {
  if (!item.role) problems.push(`workHistory[${i}] has no "role"`);
  if (scheme && !scheme[`timeline-${item.category}`]) {
    problems.push(`workHistory[${i}] ("${item.role}") has category "${item.category}"; expected work, education or teaching`);
  }
});

// 4. Image paths must point at real files in public/.
const images = [];
if (settings.hero?.photo?.enabled) images.push(['hero.photo.src', settings.hero.photo.src]);
if (settings.about?.enablePhotoAccents) images.push(['about.photoSrc', settings.about.photoSrc]);
for (const [name, src] of images) {
  if (!src || !existsSync(`public${src}`)) problems.push(`${name} is "${src}", but public${src} doesn't exist`);
}

// 5. Links need URLs.
(settings.links || []).forEach((link, i) => {
  if (!/^(https?:|mailto:)/.test(link.url || '')) problems.push(`links[${i}] ("${link.name}") needs a url starting with https:// or mailto:`);
});

if (problems.length) {
  console.error(`✗ ${file} has ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`✓ ${file} looks good`);
