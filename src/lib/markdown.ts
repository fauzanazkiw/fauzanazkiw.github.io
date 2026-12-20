import type { CollectionEntry } from 'astro:content';
import { profile, links, education, experience, questions, statusLabel, stackIcons, certifications } from '../data/site';

type Work = CollectionEntry<'work'>;

const link = (label: string) => links.find((l) => l.label === label)!.href;

export function sortWork(entries: Work[]): Work[] {
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

// Markdown for the home page. Built from site.ts and the work collection.
export function homeMarkdown(root: string, work: Work[]): string {
  const L: string[] = [];
  const add = (...lines: string[]) => L.push(...lines, '');

  add(`# ${profile.name}`);
  add(`> ${profile.title} · ${profile.city} · ${profile.workModes}`);
  add(profile.bio);
  add(
    `**Email:** ${profile.email}`,
    `**Links:** [GitHub](${link('GitHub')}) · [LinkedIn](${link('LinkedIn')}) · [Resume (PDF)](${root}resume.pdf)`,
  );

  add('## Before you hire me');
  for (const { q, a } of questions) add(`### ${q}`, a);

  add('## Experience');
  add(`### ${experience.role}, ${experience.company} (${experience.dates})`);
  add(experience.tldr);
  add(...experience.long.map((l) => `- **${l.when}:** ${l.text}`));

  add('## Projects');
  for (const w of sortWork(work)) {
    const d = w.data;
    add(
      `### [${d.title}](${root}work/${w.id})`,
      `**Status:** ${statusLabel[d.status].text} · **Role:** ${d.role} · **When:** ${d.years}`,
      d.summary,
      `Case study (markdown): ${root}work/${w.id}.md`,
    );
  }

  add('## Education');
  add(`### ${education.school}`, `${education.degree} · GPA ${education.cgpa}/4.00 · ${education.years}`);

  add('## Training and certifications');
  for (const c of certifications) add(`### ${c.name}`, `${c.issuer} · ${c.date}`, c.note);

  add('## Skills');
  add(stackIcons.map((s) => s.label).join(', '));

  add('## Contact');
  add(
    `- Email: ${profile.email}`,
    `- GitHub: ${link('GitHub')}`,
    `- LinkedIn: ${link('LinkedIn')}`,
  );

  return L.join('\n').trimEnd() + '\n';
}

// Markdown for one case study. Frontmatter-free; the body is the entry's raw markdown.
export function workMarkdown(root: string, entry: Work): string {
  const d = entry.data;
  const L: string[] = [];
  const add = (...lines: string[]) => L.push(...lines, '');

  add(`# ${d.title}`);
  add(`**Status:** ${statusLabel[d.status].text} · **Role:** ${d.role} · **When:** ${d.years}`);
  add(`**Stack:** ${d.stack.join(', ')}`);
  if (d.live) add(`**Live site:** ${d.live}`);
  add(`By [${profile.name}](${root})`);
  add(d.summary);
  if (d.stats.length) add(...d.stats.map((s) => `- **${s.value}** ${s.label}`));
  add((entry.body ?? '').trim());

  return L.join('\n').trimEnd() + '\n';
}
