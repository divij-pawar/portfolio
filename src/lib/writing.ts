import { useMemo } from 'react';
import { posts } from './posts';
import { useSubstack, type FetchState } from './substack';
import type { WritingEntry, WritingSource } from '../types';

/**
 * Hand-written articles, linked posts and the live Substack feed, flattened
 * into one shape so the landing panel and the writing section can treat them
 * the same.
 *
 * An article opens on this site (#/blog/<slug>); everything else is an
 * external link, because that is where it lives.
 */
export interface WritingItem {
  key: string;
  source: WritingSource;
  title: string;
  date: string;        // ISO date, may be empty
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  href: string;        // in-site hash route, or the full external URL
  external: boolean;
  /** Reading time in minutes, when known. */
  readingTime?: number;
}

/**
 * Posts written up as files in src/content/writing/: Substack posts the live
 * feed does not carry (other publications, older posts), LinkedIn posts, and
 * so on. Adding one is a new file.
 */
const entryFiles = import.meta.glob<{ default: WritingEntry }>('../content/writing/*.ts', { eager: true });

const curated: WritingItem[] = Object.entries(entryFiles).map(([path, mod]) => {
  const slug = path.split('/').pop()!.replace(/\.ts$/, '');
  const e = mod.default;
  return {
    key: `${e.source.toLowerCase()}:${slug}`,
    source: e.source,
    title: e.title,
    date: e.date,
    excerpt: e.excerpt,
    cover: e.cover,
    coverAlt: e.coverAlt,
    href: e.href,
    external: true,
    readingTime: e.readingTime,
  };
});

/** The same post can be linked with or without a query string, a trailing
 *  slash or a different host case, so compare on host and path only. */
function urlKey(href: string): string {
  try {
    const u = new URL(href);
    return `${u.hostname.toLowerCase()}${u.pathname.replace(/\/+$/, '')}`;
  } catch {
    return href;
  }
}

const curatedKeys = new Set(curated.map(c => urlKey(c.href)));

export function useWriting(): { items: WritingItem[]; state: FetchState } {
  const { posts: substack, state } = useSubstack();

  const items = useMemo<WritingItem[]>(() => {
    const local = posts.map<WritingItem>(p => ({
      key: `article:${p.slug}`,
      source: 'Article',
      title: p.title,
      date: p.date,
      excerpt: p.excerpt,
      cover: p.cover,
      coverAlt: p.coverAlt,
      href: `/blog/${p.slug}`,
      external: false,
      readingTime: p.readingTime,
    }));

    // A post that has its own file wins over the same post in the feed.
    const remote = substack
      .filter(p => !curatedKeys.has(urlKey(p.link)))
      .map<WritingItem>(p => ({
        key: `substack:${p.link}`,
        source: 'Substack',
        title: p.title,
        date: p.date,
        excerpt: p.excerpt,
        cover: p.image,
        href: p.link,
        external: true,
      }));

    return [...local, ...curated, ...remote].sort((a, b) => b.date.localeCompare(a.date));
  }, [substack]);

  return { items, state };
}
