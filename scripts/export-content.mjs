// Exports portfolio content and metrics to /exports as JSON and CSV.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const c = JSON.parse(readFileSync(new URL('../src/data/content.json', import.meta.url)));
mkdirSync(new URL('../exports/', import.meta.url), { recursive: true });
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const out = (name, s) => writeFileSync(new URL(`../exports/${name}`, import.meta.url), s);

const metrics = [['scope', 'project', 'value', 'label', 'draft']];
c.hero.metrics.forEach((m) => metrics.push(['hero', m.source, `${m.prefix}${m.value}${m.suffix}`, m.label, !!m.draft]));
c.projects.forEach((p) => p.impact.forEach((m) => metrics.push(['project', p.name, m.value, m.label, !!m.draft])));
out('metrics.csv', metrics.map((r) => r.map(q).join(',')).join('\n') + '\n');

const star = [['project', 'situation', 'task', 'action', 'result']];
c.projects.forEach((p) => star.push([p.name, p.star.situation, p.star.task, p.star.action.join(' | '), p.star.result]));
out('star_case_studies.csv', star.map((r) => r.map(q).join(',')).join('\n') + '\n');

const tm = [['role', 'quote', 'featured', 'draft']];
c.testimonials.forEach((t) => tm.push([t.role, t.quote, !!t.featured, !!t.draft]));
out('testimonials.csv', tm.map((r) => r.map(q).join(',')).join('\n') + '\n');

out('content.json', JSON.stringify(c, null, 2) + '\n');
console.log('Exported: exports/content.json, metrics.csv, star_case_studies.csv, testimonials.csv');
