import { useMemo } from 'react';
import { posts } from './posts';
import { useSubstack, type FetchState } from './substack';

/**
 * Hand-written articles and Substack posts, flattened into one shape so the
 * landing panel and the writing section can treat them the same.
 *
 * An article opens on this site (#/blog/<slug>); a Substack post is an
 * external link, because Substack is where it lives.
 */
export interface WritingItem {
  key: string;
  source: 'Article' | 'Substack';
  title: string;
  date: string;        // ISO date, may be empty
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  href: string;        // in-site hash route, or the full Substack URL
  external: boolean;
  /** Reading time in minutes. Only known for in-site articles. */
  readingTime?: number;
}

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

    const remote = substack.map<WritingItem>(p => ({
      key: `substack:${p.link}`,
      source: 'Substack',
      title: p.title,
      date: p.date,
      excerpt: p.excerpt,
      cover: p.image,
      href: p.link,
      external: true,
    }));

    return [...local, ...remote].sort((a, b) => b.date.localeCompare(a.date));
  }, [substack]);

  return { items, state };
}
