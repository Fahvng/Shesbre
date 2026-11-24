// llms.txt: a plain-text map of the site for AI assistants (ChatGPT, Perplexity, Claude...).
import site from '../data/site.json';
import { getCollection } from 'astro:content';
export async function GET() {
  const cases = await getCollection('cases', (c) => !c.data.draft);
  const guides = await getCollection('guides', (g) => !g.data.draft);
  const body = [
    `# ${site.name}: ${site.showName}`,
    '',
    `> ${site.intro}`,
    '',
    '## Guides',
    ...guides.map((g) => `- [${g.data.title}](${site.url}/guides/${g.id}/): ${g.data.answer}`),
    '',
    '## Case files',
    ...cases.map((c) => `- [${c.data.title}](${site.url}/cases/${c.id}/): ${c.data.summary}`),
    '',
    '## Contact',
    `- Submit a story: ${site.url}/submit/`,
    `- Email: ${site.email}`,
    `- YouTube: ${site.youtubeUrl}`,
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
