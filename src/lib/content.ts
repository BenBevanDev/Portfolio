import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Project = CollectionEntry<'projects'>;
export type Category = CollectionEntry<'categories'>;

/** Drafts are visible in `astro dev` only, so unfinished work never ships. */
const showDrafts = import.meta.env.DEV;

/** Pages CMS may store a reference as a path or a name; reduce it to the entry id. */
export const refId = (v?: string) => (v ? v.split('/').pop()!.replace(/\.[^.]+$/, '') : '');

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => data.published || showDrafts);
  return all.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || a.data.title.localeCompare(b.data.title));
}

export async function getCategories(): Promise<Category[]> {
  return (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
}

export const categoryOf = (p: Project, cats: Category[]) => cats.find((c) => c.id === refId(p.data.category));

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/media/**/*.{jpg,jpeg,png,webp,avif,gif}', { eager: true });
/** Resolve a CMS image path (e.g. /src/assets/media/x.jpg) to optimisable image metadata. */
export function img(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  return images[path.startsWith('/') ? path : `/${path}`]?.default;
}

/** Accepts itch.io's iframe snippet or a bare src URL. Returns null unless the address is https on itch.io. */
export function parseItchEmbed(raw?: string) {
  if (!raw?.trim()) return null;
  const src = raw.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1] ?? raw.trim();
  let url: URL;
  try { url = new URL(src.replace(/&amp;/g, '&')); } catch { return null; }
  if (url.protocol !== 'https:' || !(url.hostname === 'itch.io' || url.hostname.endsWith('.itch.io'))) return null;
  const dim = (n: string) => Number(raw.match(new RegExp(`\\b${n}\\s*=\\s*["']?(\\d{2,5})`, 'i'))?.[1]) || 0;
  return { src: url.toString(), width: dim('width') || 960, height: dim('height') || 540 };
}

/** YouTube and Vimeo only. Anything else returns null and is not rendered. */
export function parseVideo(raw?: string): string | null {
  try {
    const u = new URL(raw ?? '');
    const host = u.hostname.replace(/^www\./, '');
    const yt = host === 'youtu.be' ? u.pathname.slice(1) : host === 'youtube.com' ? u.searchParams.get('v') : null;
    if (yt) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}`;
    const vm = host === 'vimeo.com' ? u.pathname.match(/^\/(\d+)/)?.[1] : null;
    if (vm) return `https://player.vimeo.com/video/${vm}`;
  } catch { /* not a URL */ }
  return null;
}

export type Devlog = CollectionEntry<'devlogs'>;
export async function getDevlogs(): Promise<Devlog[]> {
  const all = await getCollection('devlogs', ({ data }) => data.published || showDrafts);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
