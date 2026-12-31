// Build the year-end snapshot from newsletter front matter, not rendered HTML.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const categories = {
  'Models & Releases': 'models',
  'Products & Hardware': 'products',
  'Research & Resources': 'research',
  'Research & Papers': 'research',
  'People & Business': 'business',
  'Policy & Ethics': 'policy',
};
export const topics = [...new Set(Object.values(categories))];

export function weekly(root) {
  const dir = join(root, 'content/newsletter');
  const rows = [], sources = {};
  const labs = ['OpenAI', 'Anthropic', 'Google', 'Meta'];
  const mentions = Object.fromEntries(labs.map(lab => [lab, 0]));
  for (const issue of readdirSync(dir).filter(name => /^2026-\d\d-\d\d$/.test(name)).sort()) {
    const raw = readFileSync(join(dir, issue, 'index.md'), 'utf8');
    const { draft, date, news } = parse(raw.split(/^---\s*$/m)[1]);
    if (draft || date > '2026-12-26') continue;
    const row = { date, ...Object.fromEntries(topics.map(t => [t, 0])), stories: 0, source: issue };
    for (const { category, items } of news) {
      const topic = categories[category];
      if (!topic) throw new Error(`Unmapped category in ${issue}: ${category}`);
      row[topic] += items.length;
      row.stories += items.length;
      for (const lab of labs) {
        const name = new RegExp(`\\b${lab}\\b`, 'i');
        mentions[lab] += items.filter(item => name.test(item.title)).length;
      }
    }
    rows.push(row);
    sources[issue] = [`AI Weekly, ${date}`, `https://deepakbaby.in/newsletter/${issue}/`];
  }
  const total = rows.reduce((n, row) => n + row.stories, 0);
  console.log('AI Weekly:', rows.length, 'editions,', total, 'stories. Headline mentions:', mentions);
  const data = {
    id: 'ai-weekly-topics',
    title: 'What I shared in AI Weekly in 2026',
    subtitle: `Share of ${total} newsletter items by topic and publication month, March to December 2026`,
    note: 'Each item counts once in its original section. Research includes both Papers and Resources. August had only one edition. The mix reflects my reading choices, not overall industry activity.',
    credit: `Source: Deepak Baby, AI Weekly, ${rows.length} published editions, 14 March to 26 December 2026`,
    as_of: '2026-12-26', columns: ['date', ...topics, 'stories'], sources, rows,
  };
  writeFileSync(join(root, 'data/ai2026/weekly.json'), JSON.stringify(data, null, 2) + '\n');
  return data;
}
