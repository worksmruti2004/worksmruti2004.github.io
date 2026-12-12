import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { schemas } from '../src/types';

// Validates every JSON content file and cross-checks file references. Exits non-zero on errors.
const dir = join(process.cwd(), 'src/data');
const pub = join(process.cwd(), 'public');
let errors = 0;
const warn: string[] = [];
const data: Record<string, unknown> = {};

for (const [name, schema] of Object.entries(schemas)) {
  const res = schema.safeParse(JSON.parse(readFileSync(join(dir, `${name}.json`), 'utf8')));
  if (!res.success) {
    errors++;
    console.error(`✗ ${name}.json`);
    for (const i of res.error.issues) console.error(`    ${i.path.join('.')}: ${i.message}`);
  } else {
    data[name] = res.data;
    console.log(`✓ ${name}.json`);
  }
}

if (!errors) {
  const projects = data.projects as { slug: string; id: string; state: string; thumbnail?: string | null; categories: string[]; certificates: string[] }[];
  const settings = data.settings as { projectCategories: { id: string }[] };
  const certs = data.certificates as { id: string }[];
  const slugs = new Set<string>();
  for (const p of projects) {
    if (slugs.has(p.slug)) { errors++; console.error(`✗ duplicate project slug: ${p.slug}`); }
    slugs.add(p.slug);
    for (const c of p.categories) if (!settings.projectCategories.some((x) => x.id === c)) { errors++; console.error(`✗ ${p.id}: unknown category "${c}"`); }
    for (const c of p.certificates) if (!certs.some((x) => x.id === c)) { errors++; console.error(`✗ ${p.id}: unknown certificate "${c}"`); }
  }
  // Referenced local files should exist (missing files only warn: the site degrades gracefully).
  const walk = (v: unknown) => {
    if (typeof v === 'string' && /^(images|videos|documents|models)\/.+\.[a-z0-9]+$/i.test(v) && !existsSync(join(pub, v))) warn.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(data);
  for (const w of warn) console.warn(`! referenced file not found in public/: ${w}`);
}
if (errors) { console.error(`\n${errors} error(s)`); process.exit(1); }
console.log('\nContent OK');
