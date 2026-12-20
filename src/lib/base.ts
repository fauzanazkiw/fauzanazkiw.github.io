// GitHub Pages serves this repository as a project site:
// https://fauzanazkiw.github.io/portfolio/
// `base` is '' when the site is served from a domain root instead.
const configured = import.meta.env.BASE_URL || '/';
export const base = configured.replace(/\/+$/, '');

export const SITE = 'https://fauzanazkiw.github.io';

/** Prefix a root-absolute path with the deployment base. External URLs and hashes pass through. */
export function href(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return base + path;
}

/** The site root including the base path, always with a trailing slash. */
export function baseUrl(site?: URL | string | null): string {
  const origin = typeof site === 'string' ? site : site?.href ?? SITE;
  return new URL(href('/'), origin).href;
}

/** Absolute URL for a root-absolute path. */
export function absolute(path: string, site?: URL | string | null): string {
  return new URL(href(path), baseUrl(site)).href;
}

/** True when a pathname is the home page, with or without the base prefix. */
export function isHome(pathname: string): boolean {
  return pathname === base + '/' || (base !== '' && pathname === base);
}

/** Strip the deployment base from a pathname. */
export function localPath(pathname: string): string {
  if (base && pathname.startsWith(base + '/')) return pathname.slice(base.length);
  if (base && pathname === base) return '/';
  return pathname || '/';
}
