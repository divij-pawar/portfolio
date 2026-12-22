import { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import type { SubstackPost } from '../types';

export type FetchState = 'loading' | 'ready' | 'error';

function stripHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent?.trim() ?? '';
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

/**
 * Substack's RSS feed sends no CORS headers, so a browser cannot read it
 * directly. rss2json's free proxy sits in between, which keeps this working on
 * any static host with no backend.
 *
 * The request is memoised at module level: the landing panel and the writing
 * section both want the same list, and they should cost one network call.
 */
let request: Promise<SubstackPost[]> | null = null;

function loadFeed(): Promise<SubstackPost[]> {
  if (!request) {
    const feedUrl = `${personalInfo.substack}/feed`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

    request = fetch(apiUrl)
      .then(r => r.json())
      .then(data => {
        if (data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('bad feed');
        return data.items.map((item: Record<string, string>): SubstackPost => ({
          title: item.title,
          link: item.link,
          // rss2json gives "2026-08-01 14:03:00"; keep the date part only.
          date: (item.pubDate || '').slice(0, 10),
          excerpt: truncate(stripHtml(item.description || ''), 180),
          image: item.thumbnail || undefined,
        }));
      })
      .catch(err => {
        request = null;   // let a later mount retry
        throw err;
      });
  }
  return request;
}

export function useSubstack(): { posts: SubstackPost[]; state: FetchState } {
  const [posts, setPosts] = useState<SubstackPost[]>([]);
  const [state, setState] = useState<FetchState>('loading');

  useEffect(() => {
    let cancelled = false;
    loadFeed()
      .then(p => { if (!cancelled) { setPosts(p); setState('ready'); } })
      .catch(() => { if (!cancelled) setState('error'); });
    return () => { cancelled = true; };
  }, []);

  return { posts, state };
}
