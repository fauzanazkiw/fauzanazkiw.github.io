import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sortWork } from '../lib/markdown';
import { links, profile, statusLabel } from '../data/site';
import { baseUrl } from '../lib/base';

export const GET: APIRoute = async ({ site }) => {
  const root = baseUrl(site);
  const work = sortWork(await getCollection('work'));
  const link = (label: string) => links.find((l) => l.label === label)!.href;

  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.tagline}`,
    '',
    profile.bio,
    '',
    '## Pages',
    '',
    `- [Home](${root}): profile, experience, projects, questions and contact.`,
    `- [Home as markdown](${root}index.md)`,
    `- [Everything as one plain-text file](${root}llms-full.txt)`,
    `- [Resume (PDF)](${root}resume.pdf)`,
    '',
    '## Projects',
    '',
    ...work.map((w) => {
      const d = w.data;
      return `- [${d.title}](${root}work/${w.id}.md): ${d.summary} (${statusLabel[d.status].text} · ${d.role} · ${d.years})`;
    }),
    '',
    '## Contact',
    '',
    `- Email: ${profile.email}`,
    `- GitHub: ${link('GitHub')}`,
    `- LinkedIn: ${link('LinkedIn')}`,
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
