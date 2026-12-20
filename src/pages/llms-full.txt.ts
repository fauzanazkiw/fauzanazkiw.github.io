import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { homeMarkdown, sortWork, workMarkdown } from '../lib/markdown';
import { baseUrl } from '../lib/base';

export const GET: APIRoute = async ({ site }) => {
  const root = baseUrl(site);
  const work = sortWork(await getCollection('work'));
  const parts = [homeMarkdown(root, work), ...work.map((w) => workMarkdown(root, w))];
  return new Response(parts.join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
