import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { homeMarkdown } from '../lib/markdown';
import { baseUrl } from '../lib/base';

export const GET: APIRoute = async ({ site }) => {
  const root = baseUrl(site);
  const work = await getCollection('work');
  return new Response(homeMarkdown(root, work), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
